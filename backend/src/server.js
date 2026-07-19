import "dotenv/config";
import app from "./app.js";
import { testDatabaseConnection } from "./config/database.js";

const PORT = Number(process.env.PORT) || 4000;

async function startServer() {
  try {
    // No inicia la API hasta confirmar que PostgreSQL responde correctamente.
    await testDatabaseConnection();

    console.log("Conexión con PostgreSQL establecida");

    const server = app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });

    // Controla errores del servidor, por ejemplo cuando el puerto ya esta ocupado.
    server.on("error", (error) => {
      console.error("No se pudo iniciar el servidor:", error.message);
      process.exit(1);
    });
  } catch (error) {
    console.error("No se pudo conectar con PostgreSQL:", error.message);
    process.exit(1);
  }
}

// Punto de entrada del backend.
startServer();
