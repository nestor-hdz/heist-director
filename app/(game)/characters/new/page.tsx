import type { Metadata } from 'next'
import { CharacterCreator } from '@/components/character/character-creator'
import { PRESET_CHARACTERS } from '@/lib/data/presets'

export const metadata: Metadata = {
  title: 'Nuevo Operativo — Heist Director',
}

interface NewCharacterPageProps {
  searchParams: Promise<{ tab?: string; preset?: string }>
}

/*
  Página de creación de personajes.
  Server Component: determina el tab inicial y el preset pre-cargado
  desde los searchParams, y pasa esos datos al componente cliente.

  ?tab=presets → abre directamente en el tab de presets
  ?preset=la_sombra → pre-rellena el form con ese preset
*/
export default async function NewCharacterPage({ searchParams }: NewCharacterPageProps) {
  const params = await searchParams
  const initialTab = params.tab === 'presets' ? 'presets' : 'custom'

  // Si viene un preset en la URL, buscarlo en la lista
  const preloadedPreset = params.preset
    ? PRESET_CHARACTERS.find((p) => p.preset_id === params.preset) ?? null
    : null

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 border-b border-noir-smoke pb-6">
        <p className="text-xs text-noir-gold tracking-[0.4em] uppercase mb-1">
          Archivo / Nuevo
        </p>
        <h1 className="text-2xl font-mono text-noir-white tracking-wide">
          Nuevo Operativo
        </h1>
      </div>

      <CharacterCreator
        initialTab={initialTab}
        preloadedPreset={preloadedPreset}
        allPresets={PRESET_CHARACTERS}
      />
    </div>
  )
}
