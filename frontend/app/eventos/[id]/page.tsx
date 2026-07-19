"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getEvent, deleteEvent, Event } from "@/services/eventService";
import {
    getParticipants,
    createParticipant,
    Participant,
    ParticipantInput,
} from "@/services/participantService";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorAlert from "@/components/ErrorAlert";
import ParticipantList from "@/components/ParticipantList";
import ParticipantForm from "@/components/ParticipantForm";

export default function EventDetailPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const [event, setEvent] = useState<Event | null>(null);
    const [participants, setParticipants] = useState<Participant[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadData() {
        setLoading(true);
        setError("");

        try {
            const [eventData, participantsData] = await Promise.all([
                getEvent(id),
                getParticipants(id),
            ]);
            setEvent(eventData);
            setParticipants(participantsData);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al cargar el evento");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        let cancelled = false;

        Promise.all([getEvent(id), getParticipants(id)])
            .then(([eventData, participantsData]) => {
                if (cancelled) return;

                setEvent(eventData);
                setParticipants(participantsData);
            })
            .catch((err) => {
                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Error al cargar el evento"
                    );
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [id]);

    async function handleAddParticipant(data: ParticipantInput) {
        await createParticipant(id, data);
        await loadData();
    }

    async function handleDelete() {
        if (!confirm("¿Seguro que quieres eliminar este evento?")) return;

        try {
            await deleteEvent(id);
            router.push("/");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al eliminar el evento");
        }
    }

    if (loading) return <LoadingSpinner />;
    if (error) return <main className="container py-4"><ErrorAlert message={error} /></main>;
    if (!event) return null;

    return (
        <main className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="h3 mb-0">{event.nombre}</h1>
                <div className="d-flex gap-2">
                    <Link href={`/eventos/${id}/editar`} className="btn btn-outline-primary">
                        Editar
                    </Link>
                    <button className="btn btn-outline-danger" onClick={handleDelete}>
                        Eliminar
                    </button>
                </div>
            </div>

            <div className="row mb-4">
                <div className="col-md-8">
                    <p>{event.descripcion}</p>
                    <ul className="list-unstyled">
                        <li><strong>Código:</strong> {event.codigo}</li>
                        <li><strong>Categoría:</strong> {event.categoria}</li>
                        <li><strong>Fecha:</strong> {event.fecha}</li>
                        <li><strong>Hora:</strong> {event.hora}</li>
                        <li><strong>Lugar:</strong> {event.lugar}</li>
                    </ul>
                </div>
                <div className="col-md-4">
                    <div className="card">
                        <div className="card-body text-center">
                            <h6 className="text-muted">Vacantes disponibles</h6>
                            <p className="display-6">
                                {event.vacantes_disponibles} / {event.aforo_maximo}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <hr />

            <h2 className="h5 mb-3">Participantes ({participants.length})</h2>

            <ParticipantForm
                disabled={event.vacantes_disponibles <= 0}
                existingParticipants={participants}
                onSubmit={handleAddParticipant}
            />

            <ParticipantList participants={participants} />
        </main>
    );
}
