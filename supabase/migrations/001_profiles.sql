-- ═══════════════════════════════════════════════════════════
-- MIGRACIÓN 001 — Perfil de usuario
-- Módulo: Auth
-- ═══════════════════════════════════════════════════════════

-- ─── Tabla de perfiles ───────────────────────────────────────
--
-- Extiende `auth.users` de Supabase (que no podemos modificar).
-- La FK `REFERENCES auth.users(id)` garantiza que cada perfil
-- tiene exactamente un usuario de auth detrás.
-- ON DELETE CASCADE: si se elimina el usuario de auth, se elimina
-- el perfil (y por cascade, sus personajes y películas).

CREATE TABLE IF NOT EXISTS profiles (
  id                  UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,

  -- username: slug público, aparece en /profile/el-fantasma
  -- UNIQUE + NOT NULL — no puede haber dos iguales
  username            TEXT UNIQUE NOT NULL,

  -- alias: nombre de pantalla en el juego (puede tener espacios)
  alias               TEXT,

  avatar_url          TEXT,

  -- Idioma de la narrativa. NULL = no ha pasado por onboarding todavía.
  -- Se valida con CHECK para evitar valores inválidos.
  preferred_language  TEXT CHECK (
    preferred_language IN ('es', 'en', 'fr', 'pt', 'de', 'it', 'ja')
  ),

  -- Stats acumuladas (se actualizan al guardar cada película)
  missions_completed  INTEGER NOT NULL DEFAULT 0,
  success_count       INTEGER NOT NULL DEFAULT 0,

  -- Mejor veredicto histórico (ordenados de mejor a peor):
  -- clean_success > dirty_success > flee > failure > capture
  best_verdict        TEXT CHECK (
    best_verdict IN ('clean_success', 'dirty_success', 'failure', 'capture', 'flee')
  ),

  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ─── Row Level Security ───────────────────────────────────────
--
-- Sin RLS, cualquier usuario autenticado podría leer y modificar
-- perfiles ajenos. Con RLS, Supabase añade una cláusula WHERE
-- automática a cada query.

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Cualquiera puede leer cualquier perfil (son públicos)
CREATE POLICY "profiles_public_read"
  ON profiles
  FOR SELECT
  USING (true);

-- Solo el dueño puede insertar su propio perfil
-- (el trigger de abajo lo hace automáticamente en el signup)
CREATE POLICY "profiles_own_insert"
  ON profiles
  FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Solo el dueño puede actualizar su propio perfil
CREATE POLICY "profiles_own_update"
  ON profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);


-- ─── Trigger: crear perfil automáticamente al registrarse ────
--
-- Cuando Supabase crea un usuario en `auth.users` (signup),
-- este trigger crea el perfil correspondiente en `profiles`.
--
-- Username generado: parte antes del @ del email + 4 primeros
-- chars del UUID. Ej: nestor@correo.com + id abc1… → nestor_abc1
-- Esto garantiza unicidad sin requerir que el usuario elija username
-- en el momento del registro.
--
-- SECURITY DEFINER: la función corre con los permisos del dueño
-- (postgres), no del usuario que dispara el trigger. Necesario
-- porque `auth.users` no es accesible normalmente desde el cliente.

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  base_username TEXT;
  final_username TEXT;
  suffix INT := 0;
BEGIN
  -- Extraer la parte local del email y limpiarla
  base_username := LOWER(
    REGEXP_REPLACE(
      SPLIT_PART(NEW.email, '@', 1),
      '[^a-z0-9_]',  -- eliminar caracteres no permitidos
      '',
      'g'
    )
  );

  -- Si el email era todo caracteres raros, usar 'operativo'
  IF LENGTH(base_username) < 2 THEN
    base_username := 'operativo';
  END IF;

  -- Truncar a 15 chars para dejar espacio al sufijo
  base_username := LEFT(base_username, 15);

  -- Añadir sufijo del UUID para unicidad
  final_username := base_username || '_' || LEFT(NEW.id::TEXT, 4);

  -- En el improbable caso de colisión, añadir número incremental
  WHILE EXISTS (SELECT 1 FROM public.profiles WHERE username = final_username) LOOP
    suffix := suffix + 1;
    final_username := base_username || '_' || LEFT(NEW.id::TEXT, 4) || suffix::TEXT;
  END LOOP;

  INSERT INTO public.profiles (id, username, alias)
  VALUES (
    NEW.id,
    final_username,
    -- Para Google OAuth, usamos el nombre real si está disponible
    COALESCE(
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'name',
      final_username
    )
  );

  RETURN NEW;
END;
$$;

-- Disparar el trigger después de cada INSERT en auth.users
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();


-- ─── Índice para búsqueda por username ───────────────────────
-- Las URLs /profile/[username] hacen queries por username frecuentemente
CREATE INDEX IF NOT EXISTS profiles_username_idx ON profiles (username);
