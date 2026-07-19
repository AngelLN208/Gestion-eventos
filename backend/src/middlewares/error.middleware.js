// Centraliza las respuestas de error de toda la API.
export function errorHandler(error, req, res, next) {
  let statusCode = error.statusCode || error.status || 500;
  let message = error.message || "Error interno del servidor";

  // Código de PostgreSQL para valores únicos duplicados.
  if (error.code === "23505") {
    statusCode = 409;
    message = "Ya existe un registro con los mismos datos";
  }

  // Código de PostgreSQL para una restricción CHECK inválida.
  if (error.code === "23514") {
    statusCode = 400;
    message = "Los datos no cumplen las reglas establecidas";
  }

  // Los errores esperados del cliente no necesitan llenar la consola de trazas.
  if (statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message
  });
}
