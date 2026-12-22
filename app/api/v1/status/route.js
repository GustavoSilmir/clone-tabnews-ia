import { query } from "../../../../infra/database";

const headers = { "Cache-Control": "no-store" };

async function getDatabaseStatus() {
  // server_version pode vir com o pacote junto, como "19.0 (Debian 19.0-2)".
  const { rows } = await query(`
    SELECT
      split_part(current_setting('server_version'), ' ', 1) AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections
  `);
  return rows[0];
}

export async function GET() {
  try {
    const database = await getDatabaseStatus();

    return Response.json(
      { updated_at: new Date().toISOString(), dependencies: { database } },
      { headers },
    );
  } catch (error) {
    console.error("Falha ao consultar o status do banco:", error);

    return Response.json(
      { error: "Não foi possível consultar o banco de dados." },
      { status: 503, headers },
    );
  }
}
