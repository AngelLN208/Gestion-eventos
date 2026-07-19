BEGIN;

-- Tabla principal de eventos.
CREATE TABLE eventos (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT NOT NULL,
    categoria VARCHAR(80) NOT NULL,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    lugar VARCHAR(150) NOT NULL,
    aforo_maximo INTEGER NOT NULL,

    -- Campos utilizados para la eliminación lógica.
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    eliminado_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_eventos_aforo_positivo
        CHECK (aforo_maximo > 0),

    CONSTRAINT chk_eventos_codigo_no_vacio
        CHECK (BTRIM(codigo) <> ''),

    CONSTRAINT chk_eventos_nombre_no_vacio
        CHECK (BTRIM(nombre) <> ''),

    -- Garantiza que activo y eliminado_at sean coherentes.
    CONSTRAINT chk_eventos_eliminacion_logica
        CHECK (
            (activo = TRUE AND eliminado_at IS NULL)
            OR
            (activo = FALSE AND eliminado_at IS NOT NULL)
        )
);

-- Participantes registrados en cada evento.
CREATE TABLE participantes (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    evento_id BIGINT NOT NULL,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    documento VARCHAR(20) NOT NULL,
    correo VARCHAR(150),
    telefono VARCHAR(20),
    fecha_registro TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_participantes_evento
        FOREIGN KEY (evento_id)
        REFERENCES eventos(id)
        ON DELETE CASCADE,

    -- Una persona no puede registrarse dos veces en el mismo evento.
    CONSTRAINT uq_participante_documento_evento
        UNIQUE (evento_id, documento),

    CONSTRAINT chk_participantes_nombres_no_vacios
        CHECK (BTRIM(nombres) <> ''),

    CONSTRAINT chk_participantes_apellidos_no_vacios
        CHECK (BTRIM(apellidos) <> ''),

    CONSTRAINT chk_participantes_documento_no_vacio
        CHECK (BTRIM(documento) <> '')
);

-- Índices para búsquedas y filtros de eventos activos.
CREATE INDEX idx_eventos_activos_fecha
    ON eventos(fecha)
    WHERE activo = TRUE;

CREATE INDEX idx_eventos_activos_categoria
    ON eventos(categoria)
    WHERE activo = TRUE;

CREATE INDEX idx_participantes_evento
    ON participantes(evento_id);

COMMIT;