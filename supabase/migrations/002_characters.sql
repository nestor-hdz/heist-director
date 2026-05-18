-- ═══════════════════════════════════════════════════════════
-- MIGRACIÓN 002 — Personajes
-- Módulo: Characters
-- ═══════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS characters (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,

  -- ── Nivel 1: Rápido (único campo obligatorio) ──
  name            TEXT NOT NULL,
  creation_level  TEXT NOT NULL CHECK (creation_level IN ('quick', 'medium', 'full')),

  -- ── Nivel 2: Medio ──
  appearance      TEXT,
  motivation      TEXT,

  -- ── Nivel 3: Completo ──
  alias           TEXT,
  style           TEXT,
  strength        TEXT,
  weakness        TEXT,
  backstory       TEXT,

  -- Si se creó copiando un preset, guardamos qué preset fue.
  -- Permite mostrar el origen en la UI ("basado en El Fantasma").
  -- NULL = personaje creado desde cero.
  preset_id       TEXT,

  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Índice para listar personajes de un usuario ─────────
CREATE INDEX IF NOT EXISTS characters_user_id_idx ON characters (user_id);

-- ─── Row Level Security ───────────────────────────────────
--
-- Los personajes son completamente privados.
-- Solo el dueño puede ver, crear, modificar y borrar los suyos.
-- Una sola policy "USING (auth.uid() = user_id)" cubre SELECT,
-- UPDATE y DELETE. Para INSERT usamos WITH CHECK.

ALTER TABLE characters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "characters_own_select"
  ON characters FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "characters_own_insert"
  ON characters FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "characters_own_update"
  ON characters FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "characters_own_delete"
  ON characters FOR DELETE
  USING (auth.uid() = user_id);
