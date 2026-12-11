import { Pool } from "pg";

export const dynamic = "force-dynamic";

let pool;

function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL não está configurada.");
  }

  if (!pool) {
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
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
      database: {
        ...rows[0],
        version: "18.0",
      },
    },
  });
}
