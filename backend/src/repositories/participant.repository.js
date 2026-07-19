import pool from "../config/database.js";

// Obtiene los participantes registrados en un evento.
export async function findParticipantsByEventId(eventId) {
  const query = `
    SELECT
      id,
      evento_id,
      nombres,
      apellidos,
      documento,
      correo,
      telefono,
      fecha_registro
    FROM participantes
    WHERE evento_id = $1
    ORDER BY apellidos ASC, nombres ASC
  `;

  const { rows } = await pool.query(query, [eventId]);
  return rows;
}

// Busca un participante especifico dentro de un evento.
export async function findParticipantById(eventId, participantId) {
  const query = `
    SELECT *
    FROM participantes
    WHERE id = $1
      AND evento_id = $2
  `;

  const { rows } = await pool.query(query, [participantId, eventId]);
  return rows[0] ?? null;
}

// Busca un documento dentro de un evento para evitar duplicados.
export async function findParticipantByDocument(eventId, documento) {
  const query = `
    SELECT *
    FROM participantes
    WHERE evento_id = $1
      AND documento = $2
  `;

  const { rows } = await pool.query(query, [eventId, documento]);
  return rows[0] ?? null;
}

// Cuenta las personas registradas en un evento.
export async function countParticipantsByEventId(eventId) {
  const query = `
    SELECT COUNT(*)::INTEGER AS total
    FROM participantes
    WHERE evento_id = $1
  `;

  const { rows } = await pool.query(query, [eventId]);
  return rows[0].total;
}

// Registra un participante en un evento.
export async function createParticipant(eventId, participant) {
  const { nombres, apellidos, documento, correo, telefono } = participant;

  const query = `
    INSERT INTO participantes (
      evento_id,
      nombres,
      apellidos,
      documento,
      correo,
      telefono
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `;

  const values = [
    eventId,
    nombres,
    apellidos,
    documento,
    correo,
    telefono
  ];

  const { rows } = await pool.query(query, values);
  return rows[0];
}

// Actualiza un participante, siempre dentro del evento al que pertenece.
export async function updateParticipant(
  eventId,
  participantId,
  participant
) {
  const { nombres, apellidos, documento, correo, telefono } = participant;

  const query = `
    UPDATE participantes
    SET
      nombres = $1,
      apellidos = $2,
      documento = $3,
      correo = $4,
      telefono = $5
    WHERE id = $6
      AND evento_id = $7
    RETURNING *
  `;

  const values = [
    nombres,
    apellidos,
    documento,
    correo,
    telefono,
    participantId,
    eventId
  ];

  const { rows } = await pool.query(query, values);
  return rows[0] ?? null;
}
