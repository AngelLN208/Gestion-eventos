import pool from "../config/database.js";

// Calcula los indicadores a partir de eventos activos y sus participantes.
export async function findDashboardSummary() {
  const query = `
    WITH event_summary AS (
      SELECT
        e.id,
        e.aforo_maximo,
        COUNT(p.id)::INTEGER AS participantes_registrados
      FROM eventos e
      LEFT JOIN participantes p
        ON p.evento_id = e.id
      WHERE e.activo = TRUE
      GROUP BY e.id
    )
    SELECT
      COUNT(*)::INTEGER AS total_eventos,
      COUNT(*) FILTER (
        WHERE participantes_registrados < aforo_maximo
      )::INTEGER AS eventos_disponibles,
      COUNT(*) FILTER (
        WHERE participantes_registrados >= aforo_maximo
      )::INTEGER AS eventos_sin_vacantes,
      COALESCE(
        SUM(participantes_registrados),
        0
      )::INTEGER AS total_participantes
    FROM event_summary
  `;

  const { rows } = await pool.query(query);
  return rows[0];
}
