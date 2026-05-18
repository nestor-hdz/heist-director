import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

/*
  Cliente de Supabase para el SERVIDOR (Server Components, API Routes,
  Server Actions, middleware).

  Se crea una instancia NUEVA por cada request — esto es intencional.
  Cada request tiene sus propias cookies con la sesión del usuario.

  El bloque `setAll` intenta escribir cookies actualizadas (tras un
  token refresh). En Server Components esto falla silenciosamente
  (las cookies son read-only allí); el middleware es quien realmente
  escribe las cookies actualizadas.

  IMPORTANTE: usar `getUser()` para verificar identidad, nunca
  `getSession()` — getSession() no verifica el token con el servidor
  y puede ser falsificado por un cliente malicioso.
*/
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Falla en Server Components — el middleware lo maneja
          }
        },
      },
    }
  )
}
