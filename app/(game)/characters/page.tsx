import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import type { Metadata } from 'next'
import { CharacterCard } from '@/components/character/character-card'
import type { Character } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Mis Operativos — Heist Director',
}

/*
  Lista de personajes del usuario.
  Server Component: fetcha directamente de Supabase sin pasar por API.
  Los datos se muestran ordenados por fecha de creación (más reciente primero).
*/
export default async function CharactersPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: characters } = await supabase
    .from('characters')
    .select('*')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })

  const list = (characters ?? []) as Character[]

  return (
    <div className="flex flex-col gap-8">

      {/* Cabecera */}
      <div className="flex items-end justify-between border-b border-noir-smoke pb-6">
        <div>
          <p className="text-xs text-noir-gold tracking-[0.4em] uppercase mb-1">
            Archivo
          </p>
          <h1 className="text-2xl font-mono text-noir-white tracking-wide">
            Mis Operativos
          </h1>
        </div>
        <Link
          href="/characters/new"
          className="
            inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase
            border border-noir-gold text-noir-gold px-5 py-2.5
            hover:bg-noir-gold/10 transition-colors
          "
        >
          + Nuevo operativo
        </Link>
      </div>

      {/* Lista vacía */}
      {list.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 gap-6">
          <p className="text-noir-dim text-xs tracking-widest uppercase">
            Ningún operativo en archivo
          </p>
          <p className="text-noir-muted text-sm text-center max-w-xs leading-relaxed">
            Crea tu primer personaje o elige uno de nuestros archivos clasificados.
          </p>
          <div className="flex gap-4">
            <Link
              href="/characters/new"
              className="
                font-mono text-xs tracking-widest uppercase
                border border-noir-gold text-noir-gold px-5 py-2.5
                hover:bg-noir-gold/10 transition-colors
              "
            >
              Crear operativo
            </Link>
            <Link
              href="/characters/new?tab=presets"
              className="
                font-mono text-xs tracking-widest uppercase
                border border-noir-smoke text-noir-muted px-5 py-2.5
                hover:border-noir-light hover:text-noir-light transition-colors
              "
            >
              Ver presets
            </Link>
          </div>
        </div>
      )}

      {/* Grid de personajes */}
      {list.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}

    </div>
  )
}
