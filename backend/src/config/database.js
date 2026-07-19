import "dotenv/config";
import pg from "pg";

const { Pool, types } = pg;

// Mantiene estable el contrato JSON: identificadores numéricos y fechas YYYY-MM-DD.
types.setTypeParser(20, (value) => Number(value));
types.setTypeParser(1082, (value) => value);

// Mantiene un conjunto reutilizable de conexiones con PostgreSQL.
const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD
});

// Informa errores ocurridos en conexiones que no estan siendo usadas directamente.
pool.on("error", (error) => {
  console.error("Error inesperado en PostgreSQL:", error.message);
});

// Comprueba la conexion al iniciar el servidor y libera el cliente al terminar.
export async function testDatabaseConnection() {
  const client = await pool.connect();

  try {
    await client.query("SELECT 1");
  } finally {
    client.release();
  }
}

export default pool;
