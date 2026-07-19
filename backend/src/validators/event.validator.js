// Comprueba que una fecha tenga formato YYYY-MM-DD y exista realmente.
export function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

// Comprueba horas en formato HH:mm o HH:mm:ss.
function isValidTime(value) {
  return /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(value);
}

// Devuelve una lista de errores encontrados en los datos del evento.
export function validateEventData(data) {
  const errors = [];

  const requiredTextFields = [
    "codigo",
    "nombre",
    "descripcion",
    "categoria",
    "fecha",
    "hora",
    "lugar"
  ];

  for (const field of requiredTextFields) {
    if (typeof data[field] !== "string" || data[field].trim() === "") {
      errors.push(`El campo ${field} es obligatorio`);
    }
  }

  const maximumLengths = {
    codigo: 20,
    nombre: 150,
    categoria: 80,
    lugar: 150
  };

  for (const [field, maximum] of Object.entries(maximumLengths)) {
    if (
      typeof data[field] === "string" &&
      data[field].trim().length > maximum
    ) {
      errors.push(
        `El campo ${field} no puede superar los ${maximum} caracteres`
      );
    }
  }

  const capacity = Number(data.aforoMaximo);

  if (!Number.isInteger(capacity) || capacity <= 0) {
    errors.push("El aforo máximo debe ser un número entero mayor que cero");
  }

  if (typeof data.fecha === "string" && !isValidDate(data.fecha)) {
    errors.push("La fecha debe ser válida y usar el formato YYYY-MM-DD");
  }

  if (typeof data.hora === "string" && !isValidTime(data.hora)) {
    errors.push("La hora debe usar el formato HH:mm");
  }

  return errors;
}
