"use client";

import { useState } from "react";
import { ParticipantInput } from "@/services/participantService";

interface ParticipantFormProps {
    disabled?: boolean;
    onSubmit: (data: ParticipantInput) => Promise<void>;
}

const emptyForm: ParticipantInput = {
    nombres: "",
    apellidos: "",
    documento: "",
    correo: "",
    telefono: "",
};

export default function ParticipantForm({ disabled, onSubmit }: ParticipantFormProps) {
    const [formData, setFormData] = useState<ParticipantInput>(emptyForm);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await onSubmit(formData);
            setFormData(emptyForm);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al registrar participante");
        } finally {
            setSubmitting(false);
        }
    }

    if (disabled) {
        return (
            <div className="alert alert-warning">
                Este evento ya no tiene vacantes disponibles.
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="row g-2 mb-4">
            {error && (
                <div className="col-12">
                    <div className="alert alert-danger">{error}</div>
                </div>
            )}

            <div className="col-md-3">
                <input
                    type="text"
                    name="nombres"
                    className="form-control"
                    placeholder="Nombres"
                    value={formData.nombres}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="col-md-3">
                <input
                    type="text"
                    name="apellidos"
                    className="form-control"
                    placeholder="Apellidos"
                    value={formData.apellidos}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="col-md-2">
                <input
                    type="text"
                    name="documento"
                    className="form-control"
                    placeholder="Documento"
                    value={formData.documento}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="col-md-2">
                <input
                    type="email"
                    name="correo"
                    className="form-control"
                    placeholder="Correo (opcional)"
                    value={formData.correo}
                    onChange={handleChange}
                />
            </div>
            <div className="col-md-2">
                <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
                    {submitting ? "..." : "Inscribir"}
                </button>
            </div>
        </form>
    );
}