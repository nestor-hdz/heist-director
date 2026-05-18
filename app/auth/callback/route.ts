import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

/*
  Callback de OAuth (Google).

  Cuando el usuario hace login con Google, Supabase redirige al browser
  a esta URL con un `code` en los query params. Este route handler:
  1. Intercambia el `code` por una sesión real
  2. Supabase escribe las cookies de sesión
  3. Redirigimos al usuario a /dashboard (o donde quería ir)

  Esta ruta DEBE estar registrada en Supabase Dashboard →
  Authentication → URL Configuration → Redirect URLs:
    http://localhost:3000/auth/callback
    https://tu-dominio.vercel.app/auth/callback
*/
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/dashboard'
  const error = searchParams.get('error')

  // Supabase puede devolver error si el usuario cancela el OAuth
  if (error) {
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(error)}`)
  }

  if (code) {
    const cookieStore = await cookies()

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          },
        },
      }
    )

    const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)

    if (!exchangeError) {
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // Si algo falla, redirige a login con mensaje de error
  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`)
}
