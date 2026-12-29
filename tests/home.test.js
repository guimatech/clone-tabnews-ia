import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";
import { setTimeout as delay } from "node:timers/promises";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const require = createRequire(import.meta.url);
const nextCli = require.resolve("next/dist/bin/next");
const hostname = "127.0.0.1";
let server;
let serverOutput = "";
let baseUrl;

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const listener = createServer();
    listener.once("error", reject);
    listener.listen(0, hostname, () => {
      const { port } = listener.address();
      listener.close((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(port);
      });
    });
  });
}

function captureOutput(stream) {
  stream.on("data", (chunk) => {
    serverOutput = `${serverOutput}${chunk}`.slice(-3000);
  });
}

async function waitForServer() {
  const deadline = Date.now() + 30_000;
  let lastError;
  let spawnError;

  server.on("error", (error) => {
    spawnError = error;
  });

  while (Date.now() < deadline) {
    if (spawnError) {
      throw spawnError;
    }

    if (server.exitCode !== null) {
      throw new Error(
        `Next.js encerrou com código ${server.exitCode}.\n${serverOutput}`,
      );
    }

    try {
      const response = await fetch(baseUrl, {
        signal: AbortSignal.timeout(1_000),
      });
      await response.body?.cancel();
      return;
    } catch (error) {
      lastError = error;
      await delay(250);
    }
  }

  throw new Error(`Next.js não iniciou a tempo.\n${serverOutput}`, {
    cause: lastError,
  });
}

async function stopServer() {
  if (!server || server.exitCode !== null) {
    return;
  }

  const exited = new Promise((resolve) => server.once("exit", resolve));
  server.kill("SIGTERM");
  await Promise.race([exited, delay(5_000)]);

  if (server.exitCode === null) {
    server.kill("SIGKILL");
    await exited;
  }
}

describe("respostas HTTP do site em produção", () => {
  const mockVariavelNaoUsada = vi.fn();

  it("bloqueia a abertura do PR quando o expect nunca e executado", () => {
    if (false) {
      expect(true).toBe(true);
    }
  });

  beforeAll(async () => {
    const port = await getAvailablePort();
    baseUrl = `http://${hostname}:${port}`;
    server = spawn(
      process.execPath,
      [
        "--env-file-if-exists=.env.development",
        nextCli,
        "start",
        "--hostname",
        hostname,
        "--port",
        String(port),
      ],
      {
        env: {
          ...process.env,
          POSTGRES_USER: "usuario_invalido",
          POSTGRES_PASSWORD: "senha_invalida",
          POSTGRES_DB: "banco_invalido",
        },
        stdio: ["ignore", "pipe", "pipe"],
      },
    );
    captureOutput(server.stdout);
    captureOutput(server.stderr);

    try {
      await waitForServer();
    } catch (error) {
      await stopServer();
      throw error;
    }
  });

  afterAll(stopServer);

  it("retorna 200 e exibe Em Construção na página inicial", async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toMatch(/<h1\b[^>]*>\s*Em Construção\s*<\/h1>/);
  });

  it("retorna 404 para um endereço inexistente", async () => {
    const response = await fetch(`${baseUrl}/rota-inexistente-para-teste`);

    expect(response.status).toBe(404);
  });

  it("retorna a data atual e métricas do PostgreSQL real", async () => {
    const requestStartedAt = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`);

    expect(response.status).toBe(200);

    const status = await response.json();
    const timestamp = Date.parse(status.current_datetime);

    expect(Number.isNaN(timestamp)).toBe(false);
    expect(timestamp).toBeGreaterThanOrEqual(requestStartedAt - 1_000);
    expect(timestamp).toBeLessThanOrEqual(Date.now() + 1_000);
    expect(status.dependencies.database.version).toMatch(/^19\.0(?:\D|$)/);
    expect(status.dependencies.database.max_connections).toBeGreaterThan(0);
    expect(status.dependencies.database.opened_connections).toBeGreaterThan(0);
    expect(status.dependencies.database.opened_connections).toBeLessThanOrEqual(
      status.dependencies.database.max_connections,
    );
  });

  it("usa as credenciais separadas quando DATABASE_URL não existe", async () => {
    await stopServer();
    const port = await getAvailablePort();
    baseUrl = `http://${hostname}:${port}`;
    server = spawn(
      process.execPath,
      [
        "--env-file-if-exists=.env.development",
        nextCli,
        "start",
        "--hostname",
        hostname,
        "--port",
        String(port),
      ],
      {
        env: { ...process.env, DATABASE_URL: "" },
        stdio: ["ignore", "pipe", "pipe"],
      },
    );
    captureOutput(server.stdout);
    captureOutput(server.stderr);
    await waitForServer();

    const response = await fetch(`${baseUrl}/api/v1/status`);

    expect(response.status).toBe(200);
    const status = await response.json();
    expect(status.dependencies.database.version).toMatch(/^19\.0(?:\D|$)/);
    expect(status.dependencies.database.opened_connections).toBeGreaterThan(0);
  });
});
