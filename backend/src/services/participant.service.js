import { getEventById } from "./event.service.js";

import {
  countParticipantsByEventId,
  createParticipant,
  findParticipantByDocument,
  findParticipantById,
  findParticipantsByEventId,
  updateParticipant as updateParticipantRepository
} from "../repositories/participant.repository.js";

import { validateParticipantData } from "../validators/participant.validator.js";

// Crea un error con el codigo HTTP que debera devolver la API.
function createServiceError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

// Convierte y limpia los datos antes de enviarlos a PostgreSQL.
function normalizeParticipantData(data) {
  return {
    nombres: data.nombres.trim(),
    apellidos: data.apellidos.trim(),
    documento: data.documento.trim().toUpperCase(),
    correo: data.correo ? String(data.correo).trim().toLowerCase() : null,
    telefono: data.telefono ? String(data.telefono).trim() : null
  };
}

function parseParticipantId(id) {
  const participantId = Number(id);

  if (!Number.isInteger(participantId) || participantId <= 0) {
    throw createServiceError(
      "El identificador del participante no es valido",
      400
    );
  }

  return participantId;
}

// Lista los participantes de un evento activo.
export async function listParticipants(eventId) {
  const event = await getEventById(eventId);
  return findParticipantsByEventId(event.id);
}

// Obtiene un participante y comprueba que pertenezca al evento indicado.
export async function getParticipantById(eventId, participantId) {
  const event = await getEventById(eventId);
  const validParticipantId = parseParticipantId(participantId);

  const participant = await findParticipantById(
    event.id,
    validParticipantId
  );

  if (!participant) {
    throw createServiceError("Participante no encontrado", 404);
  }

  return participant;
}

// Registra un participante si el evento tiene vacantes.
export async function registerParticipant(eventId, data) {
  const event = await getEventById(eventId);
  const errors = validateParticipantData(data);

  if (errors.length > 0) {
    throw createServiceError(errors.join(". "), 400);
  }

  const normalizedParticipant = normalizeParticipantData(data);

  const existingParticipant = await findParticipantByDocument(
    event.id,
    normalizedParticipant.documento
  );

  if (existingParticipant) {
    throw createServiceError(
      "El participante ya esta registrado en este evento",
      409
    );
  }

  const registeredParticipants = await countParticipantsByEventId(event.id);

  if (registeredParticipants >= Number(event.aforo_maximo)) {
    throw createServiceError("El evento ya no tiene vacantes", 409);
  }

  return createParticipant(event.id, normalizedParticipant);
}

// Valida y actualiza los datos de un participante.
export async function editParticipant(eventId, participantId, data) {
  const currentParticipant = await getParticipantById(
    eventId,
    participantId
  );

  const errors = validateParticipantData(data);

  if (errors.length > 0) {
    throw createServiceError(errors.join(". "), 400);
  }

  const normalizedParticipant = normalizeParticipantData(data);

  const participantWithSameDocument = await findParticipantByDocument(
    currentParticipant.evento_id,
    normalizedParticipant.documento
  );

  if (
    participantWithSameDocument &&
    Number(participantWithSameDocument.id) !== Number(currentParticipant.id)
  ) {
    throw createServiceError(
      "Ya existe otro participante con el mismo documento en este evento",
      409
    );
  }

  const updatedParticipant = await updateParticipantRepository(
    currentParticipant.evento_id,
    currentParticipant.id,
    normalizedParticipant
  );

  if (!updatedParticipant) {
    throw createServiceError("Participante no encontrado", 404);
  }

  return updatedParticipant;
}
