"use client";

import { useState } from "react";
import { ParticipantInput, Participant } from "@/services/participantService";

interface ParticipantFormProps {
    disabled?: boolean;
    existingParticipants: Participant[];
    onSubmit: (data: ParticipantInput) => Promise<void>;
}

const emptyForm: ParticipantInput = {
    nombres: "",
    apellidos: "",
    documento: "",
    correo: "",
    telefono: "",
};

function validateParticipantForm(
    data: ParticipantInput,
    existingParticipants: Participant[]
): string[] {
    const errors: string[] = [];

    const requiredFields: { field: keyof ParticipantInput; label: string }[] = [
        { field: "nombres", label: "Los nombres" },
        { field: "apellidos", label: "Los apellidos" },
        { field: "documento", label: "El documento" },
    ];

    // filter: agrupa de una vez los campos obligatorios que llegaron vacíos.
    const emptyFields = requiredFields.filter(
        ({ field }) => !String(data[field] ?? "").trim()
    );
    emptyFields.forEach(({ label }) => errors.push(`${label} es obligatorio`));

    if (data.nombres.trim().length > 100) {
        errors.push("Los nombres no pueden superar los 100 caracteres");
    }

    if (data.apellidos.trim().length > 100) {
        errors.push("Los apellidos no pueden superar los 100 caracteres");
    }

    if (data.documento && !/^[A-Za-z0-9-]{6,20}$/.test(data.documento.trim())) {
        errors.push("El documento debe tener entre 6 y 20 caracteres alfanuméricos");
    }

    // find: revisa si alguno de los participantes ya cargados tiene el mismo
    // documento, para avisar antes de mandar la solicitud al backend.
    const duplicate = existingParticipants.find(
        (p) => p.documento.toUpperCase() === data.documento.trim().toUpperCase()
    );
    if (duplicate) {
        errors.push("Ya existe un participante con ese documento en este evento");
    }

    if (data.correo) {
        const email = data.correo.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.push("El correo no tiene un formato válido");
        }
        if (email.length > 150) {
            errors.push("El correo no puede superar los 150 caracteres");
        }
    }

    if (data.telefono) {
        const phone = data.telefono.trim();
        if (!/^[0-9+\-\s]{7,20}$/.test(phone)) {
            errors.push("El teléfono no tiene un formato válido");
        }
    }

    return errors;
}

export default function ParticipantForm({
    disabled,
    existingParticipants,
    onSubmit,
}: ParticipantFormProps) {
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

        const validationErrors = validateParticipantForm(formData, existingParticipants);
        if (validationErrors.length > 0) {
            setError(validationErrors.join(". "));
            return;
        }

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
                <input
                    type="tel"
                    name="telefono"
                    className="form-control"
                    placeholder="Teléfono (opcional)"
                    value={formData.telefono}
                    onChange={handleChange}
                />
            </div>
            <div className="col-md-12">
                <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
                    {submitting ? "Guardando..." : "Inscribir"}
                </button>
            </div>
        </form>
    );
}