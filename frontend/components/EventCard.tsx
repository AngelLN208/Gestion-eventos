import Link from "next/link";
import { Event } from "@/services/eventService";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const sinVacantes = event.vacantes_disponibles <= 0;

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <span className="badge bg-secondary">{event.codigo}</span>
            {sinVacantes ? (
              <span className="badge bg-danger">Sin vacantes</span>
            ) : (
              <span className="badge bg-success">
                {event.vacantes_disponibles} vacantes
              </span>
            )}
          </div>

          <h5 className="card-title">{event.nombre}</h5>
          <h6 className="card-subtitle mb-2 text-muted">
            {event.categoria}
          </h6>

          <p className="card-text flex-grow-1">
            {event.descripcion.length > 100
              ? `${event.descripcion.slice(0, 100)}...`
              : event.descripcion}
          </p>

          <ul className="list-unstyled small text-muted mb-3">
            <li>📅 {event.fecha}</li>
            <li>🕒 {event.hora}</li>
            <li>📍 {event.lugar}</li>
            <li>
              👥 {event.participantes_registrados} / {event.aforo_maximo}
            </li>
          </ul>

          <Link
            href={`/eventos/${event.id}`}
            className="btn btn-primary mt-auto"
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  );
}