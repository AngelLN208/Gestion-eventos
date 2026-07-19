"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getEvents, Event, EventFilters as EventFiltersType } from "@/services/eventService";
import EventCard from "@/components/EventCard";
import EventFilters from "@/components/EventFilters";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorAlert from "@/components/ErrorAlert";

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadEvents(filters?: EventFiltersType) {
    setLoading(true);
    setError("");

    try {
      const data = await getEvents(filters);
      setEvents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar eventos");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    getEvents()
      .then((data) => {
        if (!cancelled) {
          setEvents(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Error al cargar eventos"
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
  }, []);

  // reduce: suma las vacantes disponibles de todos los eventos que están
  // visibles en pantalla (respetando los filtros aplicados).
  const totalVacantes = events.reduce(
    (total, event) => total + event.vacantes_disponibles,
    0
  );

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">Catálogo de eventos</h1>
        <div className="d-flex gap-2">
          <Link href="/dashboard" className="btn btn-outline-secondary">
            Dashboard
          </Link>
          <Link href="/eventos/nuevo" className="btn btn-success">
            + Nuevo evento
          </Link>
        </div>
      </div>

      <EventFilters onFilter={loadEvents} />

      {error && <ErrorAlert message={error} />}

      {loading ? (
        <LoadingSpinner />
      ) : events.length === 0 ? (
        <p className="text-muted">No hay eventos registrados todavía.</p>
      ) : (
        <>
          <p className="text-muted small">
            {events.length} evento(s) encontrados · {totalVacantes} vacante(s)
            disponibles en total
          </p>
          <div className="row">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
