-- ═══════════════════════════════════════════════════════════
-- MIGRACIÓN 003 — Misiones
-- Módulo: Missions
-- ═══════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS missions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type        TEXT NOT NULL CHECK (type IN ('bank','museum','casino','vault','train','penthouse')),
  title       TEXT NOT NULL,
  location    TEXT NOT NULL,
  objective   TEXT NOT NULL,

  -- Pool completo de pistas (ordenadas de más útil a menos útil).
  -- Estructura de cada pista: { id, text, category }
  -- category: 'security' | 'personnel' | 'layout' | 'timing' | 'escape'
  -- El filtrado por dificultad toma las primeras N pistas.
  clues       JSONB NOT NULL DEFAULT '[]',

  -- Modificadores físicos por dificultad.
  -- Describe el estado real de la misión según el nivel elegido.
  -- Se inyecta en el prompt del motor narrativo.
  -- Estructura: { easy: {...}, medium: {...}, hard: {...}, legendary: {...} }
  difficulty_modifiers JSONB NOT NULL DEFAULT '{}',

  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índice para listar misiones activas rápidamente
CREATE INDEX IF NOT EXISTS missions_active_idx ON missions (is_active, created_at);

-- ─── Row Level Security ───────────────────────────────────
-- Las misiones son públicas para todos los usuarios autenticados.
-- Solo un admin (service role) puede insertar/modificar.
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "missions_authenticated_read"
  ON missions FOR SELECT
  TO authenticated
  USING (is_active = TRUE);
