// Valida los datos requeridos para registrar o editar un participante.
export function validateParticipantData(data) {
  const errors = [];

  const requiredFields = ["nombres", "apellidos", "documento"];

  for (const field of requiredFields) {
    if (typeof data[field] !== "string" || data[field].trim() === "") {
      errors.push(`El campo ${field} es obligatorio`);
    }
  }

  if (typeof data.nombres === "string" && data.nombres.trim().length > 100) {
    errors.push("Los nombres no pueden superar los 100 caracteres");
  }

  if (
    typeof data.apellidos === "string" &&
    data.apellidos.trim().length > 100
  ) {
    errors.push("Los apellidos no pueden superar los 100 caracteres");
  }

  if (typeof data.documento === "string") {
    const document = data.documento.trim();

    if (!/^[A-Za-z0-9-]{6,20}$/.test(document)) {
      errors.push(
        "El documento debe tener entre 6 y 20 caracteres alfanumericos"
      );
    }
  }

  if (data.correo !== undefined && data.correo !== null && data.correo !== "") {
    const email = String(data.correo).trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push("El correo no tiene un formato valido");
    }

    if (email.length > 150) {
      errors.push("El correo no puede superar los 150 caracteres");
    }
  }

  if (
    data.telefono !== undefined &&
    data.telefono !== null &&
    data.telefono !== ""
  ) {
    const phone = String(data.telefono).trim();

    if (!/^[0-9+\-\s]{7,20}$/.test(phone)) {
      errors.push("El telefono no tiene un formato valido");
    }
  }

  return errors;
}
