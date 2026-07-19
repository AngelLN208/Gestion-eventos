# Gestión de eventos

Sistema para que un trabajador administre eventos y registre participantes.
El backend está construido con Express y PostgreSQL. El frontend se conectará a
esta API REST.

## Funcionalidades del backend

- Crear, listar, buscar, filtrar, consultar y editar eventos.
- Eliminar eventos de forma lógica, sin borrar su historial.
- Registrar, listar, consultar y editar participantes por evento.
- Evitar documentos duplicados dentro de un mismo evento.
- Impedir inscripciones cuando se completa el aforo.
- Mostrar indicadores generales para un dashboard.
- Validar datos y devolver errores HTTP consistentes.
- Probar todos los endpoints desde Swagger UI.

## Requisitos

- Node.js 20 o superior.
- PostgreSQL instalado y en ejecución.
- Una base de datos vacía llamada `gestion_eventos`.

## Configuración de PostgreSQL

Crear la base de datos desde pgAdmin o con `psql`:

```sql
CREATE DATABASE gestion_eventos;
```

Después, ejecutar el archivo `backend/database/schema.sql` dentro de esa base.
Desde una terminal con `psql` disponible:

```powershell
psql -U postgres -d gestion_eventos -f backend/database/schema.sql
```

El esquema crea las tablas `eventos` y `participantes`, sus restricciones e
índices. Debe ejecutarse una sola vez sobre una base nueva.

## Configuración del backend

Entrar a la carpeta del backend e instalar las dependencias:

```powershell
cd backend
npm install
```

Copiar `backend/.env.example` como `backend/.env` y colocar las credenciales
locales de PostgreSQL:

```env
PORT=4000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gestion_eventos
DB_USER=postgres
DB_PASSWORD=tu_contrasena
FRONTEND_URL=http://localhost:3000
```

El archivo `.env` es local y está excluido de Git.

## Ejecución

Durante el desarrollo:

```powershell
npm run dev
```

Ejecución normal:

```powershell
npm start
```

La API queda disponible en `http://localhost:4000`.

- Estado de la API: `http://localhost:4000/api/health`
- Swagger UI: `http://localhost:4000/api/docs`
- Documento OpenAPI: `http://localhost:4000/api/docs.json`

## Endpoints para el frontend

| Método | Endpoint | Uso |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Indicadores generales |
| `GET` | `/api/eventos` | Lista de eventos activos |
| `GET` | `/api/eventos?search=&categoria=&fecha=` | Búsqueda y filtros opcionales |
| `POST` | `/api/eventos` | Crear un evento |
| `GET` | `/api/eventos/:eventoId` | Detalle de un evento |
| `PUT` | `/api/eventos/:eventoId` | Editar un evento |
| `DELETE` | `/api/eventos/:eventoId` | Eliminación lógica |
| `GET` | `/api/eventos/:eventoId/participantes` | Participantes del evento |
| `POST` | `/api/eventos/:eventoId/participantes` | Registrar participante |
| `GET` | `/api/eventos/:eventoId/participantes/:participanteId` | Detalle del participante |
| `PUT` | `/api/eventos/:eventoId/participantes/:participanteId` | Editar participante |

Swagger contiene los cuerpos JSON, ejemplos y respuestas posibles de cada
operación.

## Convención de respuestas

Respuesta correcta:

```json
{
  "success": true,
  "data": {}
}
```

Respuesta con error:

```json
{
  "success": false,
  "message": "Descripción del error"
}
```

Los errores de validación usan `400`, los registros inexistentes `404` y los
conflictos como códigos o documentos duplicados y falta de vacantes usan `409`.

## Estructura del backend

```text
backend/
├── database/
│   └── schema.sql
└── src/
    ├── config/
    ├── controllers/
    ├── docs/
    ├── middlewares/
    ├── repositories/
    ├── routes/
    ├── services/
    ├── validators/
    ├── app.js
    └── server.js
```

El flujo de cada solicitud es `route -> controller -> service -> repository ->
PostgreSQL`. Las validaciones y reglas de negocio se mantienen en la capa de
servicios; las consultas SQL, en los repositorios.
