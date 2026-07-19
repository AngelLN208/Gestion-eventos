import {
  createEvent,
  deleteEvent as deleteEventRepository,
  findAllEvents,
  findEventByCode,
  findEventById,
  updateEvent as updateEventRepository
} from "../repositories/event.repository.js";

import {
  isValidDate,
  validateEventData
} from "../validators/event.validator.js";

// Crea un error con el código HTTP que deberá devolver la API.
function createServiceError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

// Limpia y normaliza los datos recibidos desde el frontend.
function normalizeEventData(data) {
  return {
    codigo: data.codigo.trim().toUpperCase(),
    nombre: data.nombre.trim(),
    descripcion: data.descripcion.trim(),
    categoria: data.categoria.trim(),
    fecha: data.fecha.trim(),
    hora: data.hora.trim(),
    lugar: data.lugar.trim(),
    aforoMaximo: Number(data.aforoMaximo)
  };
}

// Solicita al repositorio todos los eventos activos.
// Normaliza y valida los filtros antes de consultar PostgreSQL.
export async function listEvents(filters = {}) {
  const normalizedFilters = {
    search:
      typeof filters.search === "string"
        ? filters.search.trim()
        : "",
    categoria:
      typeof filters.categoria === "string"
        ? filters.categoria.trim()
        : "",
    fecha:
      typeof filters.fecha === "string"
        ? filters.fecha.trim()
        : ""
  };

  if (
    normalizedFilters.fecha &&
    !isValidDate(normalizedFilters.fecha)
  ) {
    throw createServiceError(
      "La fecha del filtro debe usar el formato YYYY-MM-DD",
      400
    );
  }

  return findAllEvents(normalizedFilters);
}

// Obtiene un evento activo y comprueba que exista.
export async function getEventById(id) {
  const eventId = Number(id);

  if (!Number.isInteger(eventId) || eventId <= 0) {
    throw createServiceError(
      "El identificador del evento no es válido",
      400
    );
  }

  const event = await findEventById(eventId);

  if (!event) {
    throw createServiceError("Evento no encontrado", 404);
  }

  return event;
}

// Valida y registra un nuevo evento.
export async function registerEvent(data) {
  const errors = validateEventData(data);

  if (errors.length > 0) {
    throw createServiceError(errors.join(". "), 400);
  }

  const normalizedEvent = normalizeEventData(data);
  const existingEvent = await findEventByCode(normalizedEvent.codigo);

  if (existingEvent) {
    throw createServiceError(
      "Ya existe un evento con el mismo código",
      409
    );
  }

  const createdEvent = await createEvent(normalizedEvent);

  // Devuelve el mismo formato enriquecido utilizado al listar y consultar.
  return getEventById(createdEvent.id);
}

// Valida y actualiza un evento existente.
export async function editEvent(id, data) {
  // También valida el identificador y comprueba que el evento esté activo.
  const currentEvent = await getEventById(id);

  const errors = validateEventData(data);

  if (errors.length > 0) {
    throw createServiceError(errors.join(". "), 400);
  }

  const normalizedEvent = normalizeEventData(data);
  const existingEvent = await findEventByCode(normalizedEvent.codigo);

  // Permite conservar el mismo código, pero no utilizar el de otro evento.
  if (
    existingEvent &&
    Number(existingEvent.id) !== Number(currentEvent.id)
  ) {
    throw createServiceError(
      "Ya existe otro evento con el mismo código",
      409
    );
  }

  const registeredParticipants =
    Number(currentEvent.participantes_registrados);

  // El nuevo aforo no puede dejar fuera a personas ya registradas.
  if (normalizedEvent.aforoMaximo < registeredParticipants) {
    throw createServiceError(
      `El aforo no puede ser menor que los ${registeredParticipants} participantes registrados`,
      409
    );
  }

  const updatedEvent = await updateEventRepository(
    currentEvent.id,
    normalizedEvent
  );

  if (!updatedEvent) {
    throw createServiceError("Evento no encontrado", 404);
  }

  // Vuelve a consultar para incluir participantes y vacantes calculadas.
  return getEventById(currentEvent.id);
}

// Realiza la eliminación lógica de un evento.
export async function removeEvent(id) {
  const currentEvent = await getEventById(id);

  const deletedEvent = await deleteEventRepository(currentEvent.id);

  if (!deletedEvent) {
    throw createServiceError("Evento no encontrado", 404);
  }

  return deletedEvent;
}
