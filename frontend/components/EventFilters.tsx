import { useState } from "react";
import { EventFilters as EventFiltersType } from "@/services/eventService";

interface EventFiltersProps {
    onFilter: (filters: EventFiltersType) => void;
}

export default function EventFilters({ onFilter }: EventFiltersProps) {
    const [search, setSearch] = useState("");
    const [categoria, setCategoria] = useState("");
    const [fecha, setFecha] = useState("");

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        onFilter({ search, categoria, fecha });
    }

    function handleClear() {
        setSearch("");
        setCategoria("");
        setFecha("");
        onFilter({});
    }

    return (
        <form onSubmit={handleSubmit} className="row g-2 mb-4 align-items-end">
            <div className="col-md-4">
                <label className="form-label small">Buscar por nombre</label>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Ej. Conferencia de JavaScript"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="col-md-3">
                <label className="form-label small">Categoría</label>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Ej. Tecnología"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                />
            </div>

            <div className="col-md-3">
                <label className="form-label small">Fecha</label>
                <input
                    type="date"
                    className="form-control"
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                />
            </div>

            <div className="col-md-2 d-flex gap-2">
                <button type="submit" className="btn btn-primary flex-fill">
                    Filtrar
                </button>
                <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={handleClear}
                >
                    Limpiar
                </button>
            </div>
        </form>
    );
}