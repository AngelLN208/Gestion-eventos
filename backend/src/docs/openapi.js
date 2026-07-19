// Definición central de la documentación OpenAPI.
const errorContent = {
  "application/json": {
    schema: { $ref: "#/components/schemas/ErrorResponse" }
  }
};

const eventIdParameter = {
  name: "eventoId",
  in: "path",
  required: true,
  description: "Identificador del evento",
  schema: { type: "integer", minimum: 1 }
};

const participantIdParameter = {
  name: "participanteId",
  in: "path",
  required: true,
  description: "Identificador del participante",
  schema: { type: "integer", minimum: 1 }
};

const openApiDocument = {
  openapi: "3.0.3",
  info: {
    title: "API de Gestión de Eventos",
    version: "1.0.0",
    description:
      "API REST para administrar eventos, participantes y los indicadores del panel."
  },
  servers: [
    {
      url: "http://localhost:4000",
      description: "Servidor local"
    }
  ],
  tags: [
    { name: "Sistema", description: "Estado y documentación de la API" },
    { name: "Dashboard", description: "Indicadores generales del sistema" },
    { name: "Eventos", description: "Administración de eventos" },
    {
      name: "Participantes",
      description: "Participantes registrados dentro de cada evento"
    }
  ],
  components: {
    schemas: {
      EventInput: {
        type: "object",
        required: [
          "codigo",
          "nombre",
          "descripcion",
          "categoria",
          "fecha",
          "hora",
          "lugar",
          "aforoMaximo"
        ],
        properties: {
          codigo: { type: "string", example: "EVT-001" },
          nombre: { type: "string", example: "Conferencia de JavaScript" },
          descripcion: {
            type: "string",
            example: "Conferencia sobre desarrollo web moderno."
          },
          categoria: { type: "string", example: "Tecnología" },
          fecha: { type: "string", format: "date", example: "2026-07-25" },
          hora: {
            type: "string",
            pattern: "^([01]\\d|2[0-3]):[0-5]\\d(:[0-5]\\d)?$",
            example: "18:00"
          },
          lugar: { type: "string", example: "Auditorio UTP" },
          aforoMaximo: { type: "integer", minimum: 1, example: 50 }
        }
      },
      Event: {
        type: "object",
        properties: {
          id: { type: "integer", format: "int64", example: 1 },
          codigo: { type: "string", example: "EVT-001" },
          nombre: { type: "string", example: "Conferencia de JavaScript" },
          descripcion: {
            type: "string",
            example: "Conferencia sobre desarrollo web moderno."
          },
          categoria: { type: "string", example: "Tecnología" },
          fecha: { type: "string", format: "date", example: "2026-07-25" },
          hora: { type: "string", example: "18:00:00" },
          lugar: { type: "string", example: "Auditorio UTP" },
          aforo_maximo: { type: "integer", example: 50 },
          activo: { type: "boolean", example: true },
          eliminado_at: {
            type: "string",
            format: "date-time",
            nullable: true,
            example: null
          },
          created_at: { type: "string", format: "date-time" },
          updated_at: { type: "string", format: "date-time" },
          participantes_registrados: { type: "integer", example: 10 },
          vacantes_disponibles: { type: "integer", example: 40 }
        }
      },
      ParticipantInput: {
        type: "object",
        required: ["nombres", "apellidos", "documento"],
        properties: {
          nombres: { type: "string", maxLength: 100, example: "Ana María" },
          apellidos: { type: "string", maxLength: 100, example: "Torres Ruiz" },
          documento: {
            type: "string",
            minLength: 6,
            maxLength: 20,
            pattern: "^[A-Za-z0-9-]+$",
            example: "76543210"
          },
          correo: {
            type: "string",
            format: "email",
            nullable: true,
            example: "ana@example.com"
          },
          telefono: {
            type: "string",
            nullable: true,
            example: "+51 987654321"
          }
        }
      },
      Participant: {
        allOf: [
          {
            type: "object",
            properties: {
              id: { type: "integer", format: "int64", example: 1 },
              evento_id: { type: "integer", format: "int64", example: 1 }
            }
          },
          { $ref: "#/components/schemas/ParticipantInput" },
          {
            type: "object",
            properties: {
              fecha_registro: { type: "string", format: "date-time" }
            }
          }
        ]
      },
      Dashboard: {
        type: "object",
        properties: {
          total_eventos: { type: "integer", example: 5 },
          eventos_disponibles: { type: "integer", example: 4 },
          eventos_sin_vacantes: { type: "integer", example: 1 },
          total_participantes: { type: "integer", example: 83 }
        }
      },
      ErrorResponse: {
        type: "object",
        required: ["success", "message"],
        properties: {
          success: { type: "boolean", example: false },
          message: { type: "string", example: "Descripción del error" }
        }
      }
    }
  },
  paths: {
    "/api/health": {
      get: {
        tags: ["Sistema"],
        summary: "Comprobar el funcionamiento de la API",
        responses: {
          200: {
            description: "La API está disponible",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" },
                    message: {
                      type: "string",
                      example: "API de gestión de eventos funcionando"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/dashboard": {
      get: {
        tags: ["Dashboard"],
        summary: "Obtener los indicadores del panel principal",
        responses: {
          200: {
            description: "Indicadores calculados sobre eventos activos",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: { $ref: "#/components/schemas/Dashboard" }
                  }
                }
              }
            }
          },
          500: { description: "Error interno", content: errorContent }
        }
      }
    },
    "/api/eventos": {
      get: {
        tags: ["Eventos"],
        summary: "Listar y filtrar eventos activos",
        parameters: [
          {
            name: "search",
            in: "query",
            description: "Texto contenido en el nombre",
            schema: { type: "string" },
            example: "JavaScript"
          },
          {
            name: "categoria",
            in: "query",
            description: "Categoría exacta sin distinguir mayúsculas",
            schema: { type: "string" },
            example: "Tecnología"
          },
          {
            name: "fecha",
            in: "query",
            description: "Fecha exacta en formato YYYY-MM-DD",
            schema: { type: "string", format: "date" },
            example: "2026-07-25"
          }
        ],
        responses: {
          200: {
            description: "Lista de eventos",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Event" }
                    }
                  }
                }
              }
            }
          },
          400: { description: "Filtro inválido", content: errorContent },
          500: { description: "Error interno", content: errorContent }
        }
      },
      post: {
        tags: ["Eventos"],
        summary: "Registrar un nuevo evento",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/EventInput" }
            }
          }
        },
        responses: {
          201: { description: "Evento registrado correctamente" },
          400: { description: "Datos inválidos", content: errorContent },
          409: { description: "Código de evento duplicado", content: errorContent },
          500: { description: "Error interno", content: errorContent }
        }
      }
    },
    "/api/eventos/{eventoId}": {
      parameters: [eventIdParameter],
      get: {
        tags: ["Eventos"],
        summary: "Obtener el detalle de un evento activo",
        responses: {
          200: {
            description: "Evento encontrado",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: { $ref: "#/components/schemas/Event" }
                  }
                }
              }
            }
          },
          400: { description: "Identificador inválido", content: errorContent },
          404: { description: "Evento no encontrado", content: errorContent },
          500: { description: "Error interno", content: errorContent }
        }
      },
      put: {
        tags: ["Eventos"],
        summary: "Actualizar un evento",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/EventInput" }
            }
          }
        },
        responses: {
          200: { description: "Evento actualizado correctamente" },
          400: { description: "Datos inválidos", content: errorContent },
          404: { description: "Evento no encontrado", content: errorContent },
          409: {
            description: "Código duplicado o aforo menor a los inscritos",
            content: errorContent
          },
          500: { description: "Error interno", content: errorContent }
        }
      },
      delete: {
        tags: ["Eventos"],
        summary: "Realizar la eliminación lógica de un evento",
        description: "Oculta el evento sin borrar sus participantes ni su historial.",
        responses: {
          200: { description: "Evento eliminado correctamente" },
          400: { description: "Identificador inválido", content: errorContent },
          404: {
            description: "Evento no encontrado o previamente eliminado",
            content: errorContent
          },
          500: { description: "Error interno", content: errorContent }
        }
      }
    },
    "/api/eventos/{eventoId}/participantes": {
      parameters: [eventIdParameter],
      get: {
        tags: ["Participantes"],
        summary: "Listar los participantes de un evento",
        responses: {
          200: {
            description: "Lista de participantes",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Participant" }
                    }
                  }
                }
              }
            }
          },
          400: { description: "Identificador inválido", content: errorContent },
          404: { description: "Evento no encontrado", content: errorContent },
          500: { description: "Error interno", content: errorContent }
        }
      },
      post: {
        tags: ["Participantes"],
        summary: "Registrar un participante en un evento",
        description: "Rechaza documentos duplicados y eventos sin vacantes.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ParticipantInput" }
            }
          }
        },
        responses: {
          201: { description: "Participante registrado correctamente" },
          400: { description: "Datos inválidos", content: errorContent },
          404: { description: "Evento no encontrado", content: errorContent },
          409: {
            description: "Documento duplicado o evento sin vacantes",
            content: errorContent
          },
          500: { description: "Error interno", content: errorContent }
        }
      }
    },
    "/api/eventos/{eventoId}/participantes/{participanteId}": {
      parameters: [eventIdParameter, participantIdParameter],
      get: {
        tags: ["Participantes"],
        summary: "Obtener un participante del evento",
        responses: {
          200: { description: "Participante encontrado" },
          400: { description: "Identificador inválido", content: errorContent },
          404: { description: "Evento o participante no encontrado", content: errorContent },
          500: { description: "Error interno", content: errorContent }
        }
      },
      put: {
        tags: ["Participantes"],
        summary: "Actualizar un participante del evento",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ParticipantInput" }
            }
          }
        },
        responses: {
          200: { description: "Participante actualizado correctamente" },
          400: { description: "Datos o identificador inválido", content: errorContent },
          404: { description: "Evento o participante no encontrado", content: errorContent },
          409: { description: "Documento duplicado", content: errorContent },
          500: { description: "Error interno", content: errorContent }
        }
      }
    }
  }
};

export default openApiDocument;
