import { query } from "../../../../infra/database";

// opened_connections conta só as conexões do banco da aplicação, incluindo a
// desta própria consulta.
const DATABASE_STATUS_QUERY = `
  SELECT
    split_part(current_setting('server_version'), ' ', 1) AS version,
    current_setting('max_connections')::int AS max_connections,
    (
      SELECT count(*)::int
      FROM pg_stat_activity
      WHERE datname = current_database()
    ) AS opened_connections
`;

export async function GET() {
  const updatedAt = new Date().toISOString();

  try {
    const { rows } = await query(DATABASE_STATUS_QUERY);

    return Response.json({
      updated_at: updatedAt,
      dependencies: { database: rows[0] },
    });
  } catch (error) {
    console.error("Falha ao consultar o status do banco de dados:", error);

    return Response.json(
      { updated_at: updatedAt, error: "Banco de dados indisponível" },
      { status: 503 },
    );
  }
}
