import { findDashboardSummary } from "../repositories/dashboard.repository.js";

// Obtiene los indicadores que utilizara el panel principal.
export async function getDashboardSummary() {
  return findDashboardSummary();
}
