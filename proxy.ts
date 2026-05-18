import { createServerClient } from '@supabase/ssr'
import { type NextRequest, NextResponse } from 'next/server'

/*
  proxy.ts — equivalente al middleware.ts en Next.js < 16.
  En Next.js 16 se renombró "Middleware" a "Proxy" para
  diferenciar mejor su rol de los middlewares de Express.

  Hace dos cosas:

  1. REFRESH de sesión: Los tokens JWT de Supabase expiran cada hora.
     Si el proxy no refresca el token, el usuario queda con una
     sesión inválida sin saber por qué. Aquí forzamos el refresh
     en cada navegación.

  2. PROTECCIÓN de rutas: Si un usuario no autenticado intenta entrar
     a /dashboard, /characters, /missions o /play, se le redirige a /login.
     Si un usuario autenticado va a /login o /signup, se le redirige a
     /dashboard (ya está dentro).

  NOTA sobre getUser() vs getClaims():
  getUser() hace una llamada al servidor de Supabase — es la única
  manera fiable de detectar sesiones revocadas. En producción, si el
  volumen es muy alto, se puede cambiar a getClaims() para validación
  local del JWT sin red, pero perdemos la detección de revocación.
*/

const PROTECTED_PATHS = ['/dashboard', '/characters', '/missions', '/play', '/onboarding']
const AUTH_PATHS = ['/login', '/signup']

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          // Paso 1: escribir en el request (para que el supabase client lo vea)
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          // Paso 2: propagar al response (para que el browser lo reciba)
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // getUser() refresca el token si está por expirar
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname

  // Sin sesión intentando rutas protegidas → /login
  const isProtected = PROTECTED_PATHS.some((p) => pathname.startsWith(p))
  if (!user && isProtected) {
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = '/login'
    loginUrl.searchParams.set('redirectTo', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Con sesión yendo a /login o /signup → /dashboard
  const isAuthPage = AUTH_PATHS.some((p) => pathname.startsWith(p))
  if (user && isAuthPage) {
    const dashboardUrl = request.nextUrl.clone()
    dashboardUrl.pathname = '/dashboard'
    return NextResponse.redirect(dashboardUrl)
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
