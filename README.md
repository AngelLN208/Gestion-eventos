# Gestión de eventos

Sistema para que un trabajador administre eventos y registre participantes.
El backend está construido con Express y PostgreSQL. El frontend está
construido con Next.js y consume la API REST del backend.

## Integrantes

| Rol | Nombre | Responsabilidad principal |
| --- | --- | --- |
| Integrante 1 | ____________________ | Coordinación general y administración del repositorio |
| Integrante 2 | ____________________ | Arquitectura, navegación y estructura del frontend |
| Integrante 3 | ____________________ | Componentes, formularios y diseño de interfaz |
| Integrante 4 | ____________________ | Servicios REST y desarrollo del backend |
| Integrante 5 | ____________________ | Pruebas, validaciones, documentación y control de calidad |

## Caso desarrollado

**Ejercicio 4: Sistema de Gestión de Eventos con Next.js y Express.**

## Link de la grabación

____________________ (pendiente)

## Funcionalidades del backend

- Crear, listar, buscar, filtrar, consultar y editar eventos.
- Eliminar eventos de forma lógica, sin borrar su historial.
- Registrar, listar, consultar y editar participantes por evento.
- Evitar documentos duplicados dentro de un mismo evento.
- Impedir inscripciones cuando se completa el aforo.
- Mostrar indicadores generales para un dashboard.
- Validar datos y devolver errores HTTP consistentes.
- Probar todos los endpoints desde Swagger UI.

## Funcionalidades del frontend

- Catálogo de eventos con búsqueda por nombre y filtros por categoría y fecha.
- Registro y edición de eventos mediante formulario con validaciones.
- Detalle de cada evento con indicador de vacantes disponibles.
- Registro de participantes por evento, bloqueado automáticamente cuando se
  completa el aforo máximo.
- Panel de indicadores (dashboard) con totales generales del sistema.
- Manejo de estados de carga y mensajes de error en todas las vistas.
- Diseño responsivo con Bootstrap.

## Tecnologías

- **Backend:** Node.js, Express 5, PostgreSQL, Swagger UI.
- **Frontend:** Next.js (App Router), TypeScript, Bootstrap 5.

## Requisitos

- Node.js 20 o superior.
- PostgreSQL instalado y en ejecución.
- Una base de datos vacía llamada `gestion_eventos`.

## Configuración de PostgreSQL

Crear la base de datos desde pgAdmin o con `psql`:

```sql
CREATE DATABASE gestion_eventos;
```

Después, ejecutar el archivo `backend/database/schema.sql` dentro de esa base
(puede hacerse con `psql` o pegando el contenido en el Query Tool de pgAdmin).
El esquema crea las tablas `eventos` y `participantes`, sus restricciones e
índices. Debe ejecutarse una sola vez sobre una base nueva.

## Configuración e instalación

### Backend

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

### Frontend

```powershell
cd frontend
npm install
```

Crear el archivo `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Ejecución

Se necesitan dos terminales corriendo en paralelo.

**Backend** (desde `backend/`):

```powershell
npm run dev
```

La API queda disponible en `http://localhost:4000`.

- Estado de la API: `http://localhost:4000/api/health`
- Swagger UI: `http://localhost:4000/api/docs`
- Documento OpenAPI: `http://localhost:4000/api/docs.json`

**Frontend** (desde `frontend/`):

```powershell
npm run dev
```

La aplicación queda disponible en `http://localhost:3000`.

## Endpoints del backend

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

## Estructura del proyecto

```text
Gestion-eventos/
├── backend/
│   ├── database/
│   │   └── schema.sql
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── docs/
│       ├── middlewares/
│       ├── repositories/
│       ├── routes/
│       ├── services/
│       ├── validators/
│       ├── app.js
│       └── server.js
└── frontend/
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── eventos/
    │   │   ├── nuevo/page.tsx
    │   │   └── [id]/
    │   │       ├── page.tsx
    │   │       └── editar/page.tsx
    │   └── dashboard/page.tsx
    ├── components/
    └── services/
```

El flujo del backend es `route -> controller -> service -> repository ->
PostgreSQL`. Las validaciones y reglas de negocio se mantienen en la capa de
servicios; las consultas SQL, en los repositorios.

El frontend consume la API a través de la capa `services/`, que centraliza el
manejo de errores y las llamadas HTTP.