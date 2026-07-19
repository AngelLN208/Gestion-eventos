"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getEvent, updateEvent, Event, EventInput } from "@/services/eventService";
import EventForm from "@/components/EventForm";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorAlert from "@/components/ErrorAlert";

export default function EditEventPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getEvent(id)
            .then(setEvent)
            .catch((err) =>
                setError(err instanceof Error ? err.message : "Error al cargar el evento")
            )
            .finally(() => setLoading(false));
    }, [id]);

    async function handleUpdate(data: EventInput) {
        await updateEvent(id, data);
        router.push(`/eventos/${id}`);
    }

    if (loading) return <LoadingSpinner />;
    if (error) return <main className="container py-4"><ErrorAlert message={error} /></main>;
    if (!event) return null;

    return (
        <main className="container py-4">
            <h1 className="h3 mb-4">Editar evento</h1>
            <EventForm initialData={event} onSubmit={handleUpdate} />
        </main>
    );
}