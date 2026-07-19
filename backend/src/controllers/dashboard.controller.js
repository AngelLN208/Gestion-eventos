import { getDashboardSummary } from "../services/dashboard.service.js";

// Responde con los indicadores generales del sistema.
export async function getDashboard(req, res, next) {
  try {
    const summary = await getDashboardSummary();

    res.status(200).json({
      success: true,
      data: summary
    });
  } catch (error) {
    next(error);
  }
}
