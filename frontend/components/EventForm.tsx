"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { EventInput, Event } from "@/services/eventService";

interface EventFormProps {
    initialData?: Event;
    onSubmit: (data: EventInput) => Promise<void>;
}

// Replica las mismas reglas del backend (event.validator.js) para dar
// retroalimentación inmediata sin esperar la respuesta del servidor.
function isValidDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
    );
}

function isValidTime(value: string): boolean {
    return /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(value);
}

function validateEventForm(data: EventInput): string[] {
    const errors: string[] = [];

    const requiredFields: { field: keyof EventInput; label: string }[] = [
        { field: "codigo", label: "El código" },
        { field: "nombre", label: "El nombre" },
        { field: "descripcion", label: "La descripción" },
        { field: "categoria", label: "La categoría" },
        { field: "fecha", label: "La fecha" },
        { field: "hora", label: "La hora" },
        { field: "lugar", label: "El lugar" },
    ];

    // filter: junta en un solo paso todos los campos obligatorios que vengan vacíos.
    const emptyFields = requiredFields.filter(
        ({ field }) => !String(data[field] ?? "").trim()
    );
    emptyFields.forEach(({ label }) => errors.push(`${label} es obligatorio`));

    const maxLengths: Partial<Record<keyof EventInput, number>> = {
        codigo: 20,
        nombre: 150,
        categoria: 80,
        lugar: 150,
    };

    (Object.keys(maxLengths) as (keyof EventInput)[]).forEach((field) => {
        const value = String(data[field] ?? "");
        const max = maxLengths[field]!;
        if (value.trim().length > max) {
            errors.push(`Este campo no puede superar los ${max} caracteres`);
        }
    });

    if (!Number.isInteger(data.aforoMaximo) || data.aforoMaximo <= 0) {
        errors.push("El aforo máximo debe ser un número entero mayor que cero");
    }

    if (data.fecha && !isValidDate(data.fecha)) {
        errors.push("La fecha debe ser válida y usar el formato YYYY-MM-DD");
    }

    if (data.hora && !isValidTime(data.hora)) {
        errors.push("La hora debe usar el formato HH:mm");
    }

    return errors;
}

export default function EventForm({ initialData, onSubmit }: EventFormProps) {
    const router = useRouter();
    const [formData, setFormData] = useState<EventInput>({
        codigo: initialData?.codigo ?? "",
        nombre: initialData?.nombre ?? "",
        descripcion: initialData?.descripcion ?? "",
        categoria: initialData?.categoria ?? "",
        fecha: initialData?.fecha ?? "",
        hora: initialData?.hora?.slice(0, 5) ?? "",
        lugar: initialData?.lugar ?? "",
        aforoMaximo: initialData?.aforo_maximo ?? 1,
    });
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === "aforoMaximo" ? Number(value) : value,
        }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        const validationErrors = validateEventForm(formData);
        if (validationErrors.length > 0) {
            setError(validationErrors.join(". "));
            return;
        }

        setSubmitting(true);
        try {
            await onSubmit(formData);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al guardar el evento");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="row g-3">
            {error && (
                <div className="col-12">
                    <div className="alert alert-danger">{error}</div>
                </div>
            )}

            <div className="col-md-4">
                <label className="form-label">Código</label>
                <input
                    type="text"
                    name="codigo"
                    className="form-control"
                    value={formData.codigo}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="col-md-8">
                <label className="form-label">Nombre</label>
                <input
                    type="text"
                    name="nombre"
                    className="form-control"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="col-12">
                <label className="form-label">Descripción</label>
                <textarea
                    name="descripcion"
                    className="form-control"
                    rows={3}
                    value={formData.descripcion}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="col-md-4">
                <label className="form-label">Categoría</label>
                <input
                    type="text"
                    name="categoria"
                    className="form-control"
                    value={formData.categoria}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="col-md-4">
                <label className="form-label">Fecha</label>
                <input
                    type="date"
                    name="fecha"
                    className="form-control"
                    value={formData.fecha}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="col-md-4">
                <label className="form-label">Hora</label>
                <input
                    type="time"
                    name="hora"
                    className="form-control"
                    value={formData.hora}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="col-md-8">
                <label className="form-label">Lugar</label>
                <input
                    type="text"
                    name="lugar"
                    className="form-control"
                    value={formData.lugar}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="col-md-4">
                <label className="form-label">Aforo máximo</label>
                <input
                    type="number"
                    name="aforoMaximo"
                    className="form-control"
                    min={1}
                    value={formData.aforoMaximo}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="col-12 d-flex gap-2 mt-4">
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? "Guardando..." : "Guardar"}
                </button>
                <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => router.back()}
                >
                    Cancelar
                </button>
            </div>
        </form>
    );
}