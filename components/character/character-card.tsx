'use client'

import { useActionState } from 'react'
import { deleteCharacterAction, type CharacterActionState } from '@/lib/actions/characters'
import type { Character } from '@/lib/types'

const LEVEL_LABELS = {
  quick:  'Básico',
  medium: 'Medio',
  full:   'Completo',
} as const

const LEVEL_COLORS = {
  quick:  'text-noir-dim border-noir-dim',
  medium: 'text-noir-muted border-noir-muted',
  full:   'text-noir-gold border-noir-gold',
} as const

interface CharacterCardProps {
  character: Character
}

export function CharacterCard({ character }: CharacterCardProps) {
  const [deleteState, deleteAction, isDeleting] = useActionState<CharacterActionState, FormData>(
    deleteCharacterAction,
    null
  )

  return (
    <div className="border border-noir-smoke bg-noir-gray flex flex-col">

      {/* Cabecera de la tarjeta */}
      <div className="p-5 flex-1">

        {/* Nivel + preset badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-xs border px-2 py-0.5 font-mono tracking-widest uppercase ${LEVEL_COLORS[character.creation_level]}`}>
            {LEVEL_LABELS[character.creation_level]}
          </span>
          {character.preset_id && (
            <span className="text-xs text-noir-dim tracking-wide">
              (preset)
            </span>
          )}
        </div>

        {/* Nombre principal */}
        <h3 className="text-noir-white font-mono text-lg tracking-wide leading-tight">
          {character.name}
        </h3>

        {/* Alias */}
        {character.alias && (
          <p className="text-noir-gold text-xs tracking-widest mt-0.5">
            "{character.alias}"
          </p>
        )}

        {/* Motivación o estilo (preview del contenido) */}
        {(character.motivation || character.style) && (
          <p className="text-noir-muted text-xs mt-3 leading-relaxed line-clamp-2">
            {character.motivation ?? character.style}
          </p>
        )}

        {/* Fortaleza / debilidad en nivel full */}
        {character.creation_level === 'full' && character.strength && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div>
              <p className="text-xs text-noir-dim tracking-widest uppercase mb-0.5">Fortaleza</p>
              <p className="text-xs text-noir-light line-clamp-1">{character.strength}</p>
            </div>
            {character.weakness && (
              <div>
                <p className="text-xs text-noir-dim tracking-widest uppercase mb-0.5">Debilidad</p>
                <p className="text-xs text-noir-light line-clamp-1">{character.weakness}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer con acciones */}
      <div className="border-t border-noir-smoke px-5 py-3 flex items-center justify-between">

        {/* TODO Módulo 3: botón "Usar en misión" */}
        <span className="text-xs text-noir-dim tracking-widest">
          {new Date(character.created_at).toLocaleDateString('es', {
            day: '2-digit', month: 'short', year: 'numeric'
          })}
        </span>

        {/* Eliminar */}
        <form action={deleteAction}>
          <input type="hidden" name="character_id" value={character.id} />
          <button
            type="submit"
            disabled={isDeleting}
            className="text-xs text-noir-dim hover:text-noir-red transition-colors tracking-widest uppercase disabled:opacity-40"
            onClick={(e) => {
              if (!confirm(`¿Eliminar a ${character.name}? Esta acción no se puede deshacer.`)) {
                e.preventDefault()
              }
            }}
          >
            {isDeleting ? 'Eliminando...' : 'Eliminar'}
          </button>
        </form>
      </div>

      {/* Error de eliminación */}
      {deleteState?.error && (
        <p className="px-5 pb-3 text-xs text-noir-red">{deleteState.error}</p>
      )}
    </div>
  )
}
