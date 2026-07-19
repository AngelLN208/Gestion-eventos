import pool from "../config/database.js";

// Obtiene los eventos activos aplicando búsqueda y filtros opcionales.
export async function findAllEvents(filters = {}) {
  const conditions = ["e.activo = TRUE"];
  const values = [];

  if (filters.search) {
    values.push(`%${filters.search}%`);
    conditions.push(`e.nombre ILIKE $${values.length}`);
  }

  if (filters.categoria) {
    values.push(filters.categoria);
    conditions.push(`LOWER(e.categoria) = LOWER($${values.length})`);
  }

  if (filters.fecha) {
    values.push(filters.fecha);
    conditions.push(`e.fecha = $${values.length}`);
  }

  const query = `
    SELECT
      e.*,
      COUNT(p.id)::INTEGER AS participantes_registrados,
      GREATEST(e.aforo_maximo - COUNT(p.id), 0)::INTEGER
        AS vacantes_disponibles
    FROM eventos e
    LEFT JOIN participantes p
      ON p.evento_id = e.id
    WHERE ${conditions.join(" AND ")}
    GROUP BY e.id
    ORDER BY e.fecha ASC, e.hora ASC
  `;

  const { rows } = await pool.query(query, values);
  return rows;
}

// Busca un evento activo por su identificador.
export async function findEventById(id) {
  const query = `
    SELECT
      e.*,
      COUNT(p.id)::INTEGER AS participantes_registrados,
      GREATEST(e.aforo_maximo - COUNT(p.id), 0)::INTEGER
        AS vacantes_disponibles
    FROM eventos e
    LEFT JOIN participantes p
      ON p.evento_id = e.id
    WHERE e.id = $1
      AND e.activo = TRUE
    GROUP BY e.id
  `;

  const { rows } = await pool.query(query, [id]);
  return rows[0] ?? null;
}

// Busca un evento por código para evitar registros duplicados.
export async function findEventByCode(codigo) {
  const query = `
    SELECT *
    FROM eventos
    WHERE codigo = $1
  `;

  const { rows } = await pool.query(query, [codigo]);
  return rows[0] ?? null;
}

// Registra un nuevo evento y devuelve la fila creada.
export async function createEvent(event) {
  const {
    codigo,
    nombre,
    descripcion,
    categoria,
    fecha,
    hora,
    lugar,
    aforoMaximo
  } = event;

  const query = `
    INSERT INTO eventos (
      codigo,
      nombre,
      descripcion,
      categoria,
      fecha,
      hora,
      lugar,
      aforo_maximo
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *
  `;

  const values = [
    codigo,
    nombre,
    descripcion,
    categoria,
    fecha,
    hora,
    lugar,
    aforoMaximo
  ];

  const { rows } = await pool.query(query, values);
  return rows[0];
}

// Actualiza todos los campos editables de un evento activo.
export async function updateEvent(id, event) {
  const {
    codigo,
    nombre,
    descripcion,
    categoria,
    fecha,
    hora,
    lugar,
    aforoMaximo
  } = event;

  const query = `
    UPDATE eventos
    SET
      codigo = $1,
      nombre = $2,
      descripcion = $3,
      categoria = $4,
      fecha = $5,
      hora = $6,
      lugar = $7,
      aforo_maximo = $8,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $9
      AND activo = TRUE
    RETURNING *
  `;

  const values = [
    codigo,
    nombre,
    descripcion,
    categoria,
    fecha,
    hora,
    lugar,
    aforoMaximo,
    id
  ];

  const { rows } = await pool.query(query, values);
  return rows[0] ?? null;
}

// Oculta el evento sin eliminar físicamente sus datos.
export async function deleteEvent(id) {
  const query = `
    UPDATE eventos
    SET
      activo = FALSE,
      eliminado_at = CURRENT_TIMESTAMP,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $1
      AND activo = TRUE
    RETURNING *
  `;

  const { rows } = await pool.query(query, [id]);
  return rows[0] ?? null;
}
