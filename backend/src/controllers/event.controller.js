import {
  editEvent,
  getEventById,
  listEvents,
  registerEvent,
  removeEvent
} from "../services/event.service.js";

// Devuelve todos los eventos activos.
export async function getEvents(req, res, next) {
  try {
    const events = await listEvents(req.query);

    res.status(200).json({
      success: true,
      data: events
    });
  } catch (error) {
    next(error);
  }
}

// Devuelve el detalle de un evento activo.
export async function getEvent(req, res, next) {
  try {
    const event = await getEventById(req.params.id);

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    next(error);
  }
}

// Registra un nuevo evento.
export async function postEvent(req, res, next) {
  try {
    const event = await registerEvent(req.body);

    res.status(201).json({
      success: true,
      message: "Evento registrado correctamente",
      data: event
    });
  } catch (error) {
    next(error);
  }
}

// Actualiza un evento existente.
export async function putEvent(req, res, next) {
  try {
    const event = await editEvent(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "Evento actualizado correctamente",
      data: event
    });
  } catch (error) {
    next(error);
  }
}

// Realiza la eliminación lógica de un evento.
export async function deleteEvent(req, res, next) {
  try {
    const event = await removeEvent(req.params.id);

    res.status(200).json({
      success: true,
      message: "Evento eliminado correctamente",
      data: {
        id: event.id,
        codigo: event.codigo,
        activo: event.activo,
        eliminado_at: event.eliminado_at
      }
    });
  } catch (error) {
    next(error);
  }
}