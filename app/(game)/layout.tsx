import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { signOutAction } from '@/lib/actions/auth'

/*
  Layout protegido para todas las rutas del juego.

  Hace dos cosas:
  1. Verifica auth — si no hay sesión, redirige a /login.
     (El middleware también lo hace, pero esta es la segunda barrera.)
  2. Comprueba si el usuario ya eligió idioma. Si preferred_language
     es null, el módulo de personajes mostrará la pantalla de selección.
     Por ahora dejamos pasar — TODO: redirect a /onboarding cuando
     ese módulo esté construido.

  El layout renderiza una barra de navegación mínima común a todas
  las páginas del juego.
*/

export default async function GameLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  // getUser() verifica la sesión con el servidor Supabase
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Obtener el perfil para el alias en la nav
  const { data: profile } = await supabase
    .from('profiles')
    .select('username, alias, preferred_language')
    .eq('id', user.id)
    .single()

  // Si el usuario nunca eligió idioma → pantalla de onboarding.
  // /onboarding NO está dentro de (game) para evitar loop infinito.
  if (!profile?.preferred_language) {
    redirect('/onboarding/language')
  }

  return (
    <div className="min-h-dvh flex flex-col">

      {/* ── Barra de navegación ── */}
      <header className="border-b border-noir-smoke sticky top-0 z-40 bg-noir-black/90 backdrop-blur-sm">
        <nav className="max-w-5xl mx-auto px-4 h-12 flex items-center justify-between">

          {/* Logo / home */}
          <a
            href="/dashboard"
            className="text-noir-gold font-mono text-xs tracking-[0.3em] uppercase hover:text-noir-gold/70 transition-colors"
          >
            Heist Director
          </a>

          {/* Acciones del usuario */}
          <div className="flex items-center gap-6">
            <a
              href="/films"
              className="text-noir-muted text-xs tracking-widest uppercase hover:text-noir-light transition-colors hidden sm:block"
            >
              Archivos
            </a>
            <a
              href={`/profile/${profile?.username ?? ''}`}
              className="text-noir-muted text-xs tracking-widest uppercase hover:text-noir-light transition-colors"
            >
              {profile?.alias ?? profile?.username ?? 'Operativo'}
            </a>
            {/* Cerrar sesión como form para usar Server Action */}
            <form action={signOutAction}>
              <button
                type="submit"
                className="text-noir-dim text-xs tracking-widest uppercase hover:text-noir-red transition-colors"
              >
                Salir
              </button>
            </form>
          </div>

        </nav>
      </header>

      {/* ── Contenido de la página ── */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {children}
      </main>

    </div>
  )
}
