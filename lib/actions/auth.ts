'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

/*
  Server Actions de autenticación.

  Corren exclusivamente en el servidor — las claves de Supabase nunca
  tocan el cliente. El resultado (error o redirect) se devuelve al
  componente via useActionState de React 19.

  `redirect()` de Next.js funciona dentro de Server Actions:
  lanza internamente una excepción especial que Next.js intercepta
  para hacer el redirect. Por eso el try/catch en las acciones debe
  re-lanzar esa excepción si la atrapa.
*/

export type AuthActionState = {
  error?: string
  message?: string
} | null

// ─── Login con email + contraseña ────────────────────────────

export async function signInAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const supabase = await createClient()

  const email    = formData.get('email') as string
  const password = formData.get('password') as string
  const redirectTo = formData.get('redirectTo') as string | null

  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    // Traducir mensajes de error de Supabase (vienen en inglés)
    const messages: Record<string, string> = {
      'Invalid login credentials': 'Email o contraseña incorrectos.',
      'Email not confirmed': 'Confirma tu email antes de entrar.',
      'Too many requests': 'Demasiados intentos. Espera unos minutos.',
    }
    return { error: messages[error.message] ?? 'Error al iniciar sesión.' }
  }

  redirect(redirectTo ?? '/dashboard')
}

// ─── Registro con email + contraseña ─────────────────────────

export async function signUpAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const supabase = await createClient()

  const email    = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // El trigger en la DB creará el perfil automáticamente.
      // emailRedirectTo solo aplica si tienes email confirmation activado.
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  })

  if (error) {
    const messages: Record<string, string> = {
      'User already registered': 'Ya existe una cuenta con este email.',
      'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres.',
      'Signup requires a valid password': 'La contraseña no es válida.',
    }
    return { error: messages[error.message] ?? 'Error al crear la cuenta.' }
  }

  // Si email confirmation está desactivado en Supabase, el usuario
  // ya está autenticado aquí y puede ir al dashboard.
  // Si está activado, mostraremos un mensaje en su lugar.
  redirect('/dashboard')
}

// ─── Login con Google OAuth ───────────────────────────────────

export async function signInWithGoogleAction(): Promise<AuthActionState> {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  })

  if (error || !data.url) {
    return { error: 'No se pudo conectar con Google.' }
  }

  // Redirigir al usuario a la pantalla de OAuth de Google
  redirect(data.url)
}

// ─── Cerrar sesión ────────────────────────────────────────────

export async function signOutAction(): Promise<void> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
