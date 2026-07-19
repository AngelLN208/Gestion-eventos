import "dotenv/config";
import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import openApiDocument from "./docs/openapi.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import eventRoutes from "./routes/event.routes.js";
import participantRoutes from "./routes/participant.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { notFoundHandler } from "./middlewares/not-found.middleware.js";

const app = express();

// Evita exponer que el servidor utiliza Express.
app.disable("x-powered-by");

// Permite solicitudes desde el frontend configurado.
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000"
  })
);

// Convierte cuerpos JSON en objetos JavaScript.
app.use(express.json());

// Ruta para comprobar que la API está disponible.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "API de gestión de eventos funcionando"
  });
});

// Permite consultar la definición OpenAPI como JSON.
app.get("/api/docs.json", (req, res) => {
  res.status(200).json(openApiDocument);
});

// Publica la interfaz Swagger UI.
app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(openApiDocument, {
    customSiteTitle: "Gestión de Eventos - API"
  })
);

// Rutas del módulo de eventos.
app.use(
  "/api/eventos/:eventoId/participantes",
  participantRoutes
);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/eventos", eventRoutes);

// Deben permanecer al final.
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
