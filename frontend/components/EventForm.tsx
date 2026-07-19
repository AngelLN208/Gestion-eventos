"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { EventInput, Event } from "@/services/eventService";

interface EventFormProps {
    initialData?: Event;
    onSubmit: (data: EventInput) => Promise<void>;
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
        setSubmitting(true);

        try {
            await onSubmit(formData);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al guardar el evento");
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
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                >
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