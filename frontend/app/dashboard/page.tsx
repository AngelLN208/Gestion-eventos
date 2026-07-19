"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/services/api";
import DashboardCards from "@/components/DashboardCards";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorAlert from "@/components/ErrorAlert";

interface DashboardSummary {
    total_eventos: number;
    eventos_disponibles: number;
    eventos_sin_vacantes: number;
    total_participantes: number;
}

export default function DashboardPage() {
    const [summary, setSummary] = useState<DashboardSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        api
            .get<DashboardSummary>("/api/dashboard")
            .then(setSummary)
            .catch((err) =>
                setError(err instanceof Error ? err.message : "Error al cargar el dashboard")
            )
            .finally(() => setLoading(false));
    }, []);

    return (
        <main className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="h3 mb-0">Dashboard</h1>
                <Link href="/" className="btn btn-outline-secondary">
                    ← Volver al catálogo
                </Link>
            </div>

            {error && <ErrorAlert message={error} />}

            {loading ? (
                <LoadingSpinner />
            ) : (
                summary && <DashboardCards summary={summary} />
            )}
        </main>
    );
}