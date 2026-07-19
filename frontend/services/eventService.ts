import { api } from "./api";

export interface Event {
  id: number;
  codigo: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  fecha: string;
  hora: string;
  lugar: string;
  aforo_maximo: number;
  activo: boolean;
  participantes_registrados: number;
  vacantes_disponibles: number;
}

export interface EventInput {
  codigo: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  fecha: string;
  hora: string;
  lugar: string;
  aforoMaximo: number;
}

export interface EventFilters {
  search?: string;
  categoria?: string;
  fecha?: string;
}

// Arma el query string solo con los filtros que vengan con valor.
function buildQuery(filters: EventFilters = {}): string {
  const params = new URLSearchParams();

  if (filters.search) params.set("search", filters.search);
  if (filters.categoria) params.set("categoria", filters.categoria);
  if (filters.fecha) params.set("fecha", filters.fecha);

  const query = params.toString();
  return query ? `?${query}` : "";
}

export function getEvents(filters?: EventFilters): Promise<Event[]> {
  return api.get<Event[]>(`/api/eventos${buildQuery(filters)}`);
}

export function getEvent(id: string | number): Promise<Event> {
  return api.get<Event>(`/api/eventos/${id}`);
}

export function createEvent(data: EventInput): Promise<Event> {
  return api.post<Event>("/api/eventos", data);
}

export function updateEvent(
  id: string | number,
  data: EventInput
): Promise<Event> {
  return api.put<Event>(`/api/eventos/${id}`, data);
}

export function deleteEvent(id: string | number) {
  return api.delete(`/api/eventos/${id}`);
}