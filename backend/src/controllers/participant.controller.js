import {
  editParticipant,
  getParticipantById,
  listParticipants,
  registerParticipant
} from "../services/participant.service.js";

// Devuelve los participantes registrados en un evento.
export async function getParticipants(req, res, next) {
  try {
    const participants = await listParticipants(req.params.eventoId);

    res.status(200).json({
      success: true,
      data: participants
    });
  } catch (error) {
    next(error);
  }
}

// Devuelve un participante especifico del evento.
export async function getParticipant(req, res, next) {
  try {
    const participant = await getParticipantById(
      req.params.eventoId,
      req.params.participanteId
    );

    res.status(200).json({
      success: true,
      data: participant
    });
  } catch (error) {
    next(error);
  }
}

// Registra un participante si el evento tiene vacantes.
export async function postParticipant(req, res, next) {
  try {
    const participant = await registerParticipant(
      req.params.eventoId,
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Participante registrado correctamente",
      data: participant
    });
  } catch (error) {
    next(error);
  }
}

// Actualiza los datos de un participante del evento.
export async function putParticipant(req, res, next) {
  try {
    const participant = await editParticipant(
      req.params.eventoId,
      req.params.participanteId,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Participante actualizado correctamente",
      data: participant
    });
  } catch (error) {
    next(error);
  }
}
