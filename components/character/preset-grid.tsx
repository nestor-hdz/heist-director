'use client'

import type { PresetCharacter } from '@/lib/data/presets'

interface PresetGridProps {
  presets: PresetCharacter[]
  onSelect: (preset: PresetCharacter) => void
}

/*
  Grid de personajes preset.
  Muestra tarjetas con el arquetipo, nombre, alias y un fragmento
  de la motivación. Al hacer clic, llama a onSelect que pre-rellena
  el form de creación.
*/
export function PresetGrid({ presets, onSelect }: PresetGridProps) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-noir-muted leading-relaxed">
        Elige un arquetipo como punto de partida. Se creará una copia en tu cuenta que puedes editar libremente.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {presets.map((preset) => (
          <button
            key={preset.preset_id}
            type="button"
            onClick={() => onSelect(preset)}
            className="
              text-left p-5
              border border-noir-smoke bg-noir-gray
              hover:border-noir-gold hover:bg-noir-smoke
              transition-colors duration-150
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-noir-gold
              group cursor-pointer
            "
          >
            {/* Arquetipo */}
            <p className="text-xs text-noir-gold tracking-widest uppercase mb-2">
              {preset.archetype}
            </p>

            {/* Nombre y alias */}
            <p className="font-mono text-noir-white text-base tracking-wide group-hover:text-noir-gold transition-colors">
              {preset.name}
            </p>
            <p className="text-noir-muted text-xs mt-0.5 tracking-wide">
              "{preset.alias}"
            </p>

            {/* Estilo */}
            <p className="text-noir-dim text-xs mt-3 leading-relaxed line-clamp-2">
              {preset.style}
            </p>

            {/* Fortaleza / Debilidad */}
            <div className="mt-3 pt-3 border-t border-noir-smoke/60 grid grid-cols-2 gap-2">
              <div>
                <p className="text-xs text-noir-dim tracking-widest uppercase mb-0.5">Fortaleza</p>
                <p className="text-xs text-noir-light line-clamp-1">{preset.strength}</p>
              </div>
              <div>
                <p className="text-xs text-noir-dim tracking-widest uppercase mb-0.5">Debilidad</p>
                <p className="text-xs text-noir-light line-clamp-1">{preset.weakness}</p>
              </div>
            </div>

            {/* CTA */}
            <p className="mt-4 text-xs text-noir-gold/60 group-hover:text-noir-gold tracking-widest uppercase transition-colors">
              Elegir este operativo →
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
