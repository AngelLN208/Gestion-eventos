import { api } from "./api";

export interface Participant {
    id: number;
    evento_id: number;
    nombres: string;
    apellidos: string;
    documento: string;
    correo: string | null;
    telefono: string | null;
    fecha_registro: string;
}

export interface ParticipantInput {
    nombres: string;
    apellidos: string;
    documento: string;
    correo?: string;
    telefono?: string;
}

export function getParticipants(
    eventId: string | number
): Promise<Participant[]> {
    return api.get<Participant[]>(`/api/eventos/${eventId}/participantes`);
}

export function getParticipant(
    eventId: string | number,
    participantId: string | number
): Promise<Participant> {
    return api.get<Participant>(
        `/api/eventos/${eventId}/participantes/${participantId}`
    );
}

export function createParticipant(
    eventId: string | number,
    data: ParticipantInput
): Promise<Participant> {
    return api.post<Participant>(
        `/api/eventos/${eventId}/participantes`,
        data
    );
}

export function updateParticipant(
    eventId: string | number,
    participantId: string | number,
    data: ParticipantInput
): Promise<Participant> {
    return api.put<Participant>(
        `/api/eventos/${eventId}/participantes/${participantId}`,
        data
    );
}
