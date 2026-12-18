import { Pool } from "pg";

export const dynamic = "force-dynamic";

let pool;

function getPool() {
  if (!pool) {
    const { DATABASE_URL, POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB } =
      process.env;

    if (DATABASE_URL) {
      const channelBinding = new URL(DATABASE_URL).searchParams.get(
        "channel_binding",
      );
      pool = new Pool({
        connectionString: DATABASE_URL,
        enableChannelBinding:
          channelBinding === "require" || channelBinding === "prefer",
      });
    } else {
      if (!POSTGRES_USER || !POSTGRES_PASSWORD || !POSTGRES_DB) {
        throw new Error(
          "Configure DATABASE_URL ou POSTGRES_USER, POSTGRES_PASSWORD e POSTGRES_DB.",
        );
      }

      pool = new Pool({
        host: process.env.POSTGRES_HOST || "localhost",
        port: process.env.POSTGRES_PORT || 5432,
        user: POSTGRES_USER,
        password: POSTGRES_PASSWORD,
        database: POSTGRES_DB,
      });
    }
  }

  return pool;
}

export async function GET() {
  const { rows } = await getPool().query(`
    SELECT
      current_setting('server_version') AS version,
      current_setting('max_connections')::integer AS max_connections,
      (
        SELECT COUNT(*)::integer
        FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections
  `);

  return Response.json({
    current_datetime: new Date().toISOString(),
    dependencies: {
      database: rows[0],
    },
  });
}
