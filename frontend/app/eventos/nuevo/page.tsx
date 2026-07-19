"use client";

import { useRouter } from "next/navigation";
import { createEvent, EventInput } from "@/services/eventService";
import EventForm from "@/components/EventForm";

export default function NewEventPage() {
    const router = useRouter();

    async function handleCreate(data: EventInput) {
        const event = await createEvent(data);
        router.push(`/eventos/${event.id}`);
    }

    return (
        <main className="container py-4">
            <h1 className="h3 mb-4">Registrar nuevo evento</h1>
            <EventForm onSubmit={handleCreate} />
        </main>
    );
}