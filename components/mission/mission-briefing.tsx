'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useGameStore } from '@/store/game-store'
import { ClueDisplay } from '@/components/mission/clue-display'
import { Button } from '@/components/ui/button'
import {
  DIFFICULTY_LABELS,
  DIFFICULTY_DESCRIPTIONS,
  DIFFICULTY_COLORS,
} from '@/lib/utils/clues'
import type { Character, Clue, Difficulty } from '@/lib/types'
import type { StoredMission } from '@/store/game-store'
import { cn } from '@/lib/utils/cn'

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard', 'legendary']

interface MissionBriefingProps {
  mission:           StoredMission
  characters:        Character[]
  userId:            string
  selectedDifficulty: Difficulty | null
  revealedClues:     Clue[]
  hiddenCluesCount:  number
  totalCluesCount:   number
}

/*
  Componente cliente principal del briefing.
  Recibe todos los datos desde el Server Component (ya filtrados).

  Gestiona:
  1. Selector de dificultad → cambia URL → Server re-renderiza con nuevos datos
  2. Selector de personaje → estado local
  3. Botón "Comenzar misión" → guarda en Zustand + navega a /play/[id]
*/
export function MissionBriefing({
  mission,
  characters,
  userId,
  selectedDifficulty,
  revealedClues,
  hiddenCluesCount,
  totalCluesCount,
}: MissionBriefingProps) {
  const router = useRouter()
  const startGame = useGameStore((s) => s.startGame)
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>(
    characters[0]?.id ?? ''
  )

  function handleDifficultyChange(diff: Difficulty) {
    router.push(`/missions/${mission.id}?difficulty=${diff}`)
  }

  function handleStart() {
    const character = characters.find((c) => c.id === selectedCharacterId)
    if (!character || !selectedDifficulty) return

    startGame({
      character,
      mission,
      difficulty: selectedDifficulty,
      revealedClues,
    })

    router.push(`/play/${mission.id}`)
  }

  return (
    <div className="flex flex-col gap-8">

      {/* ── Cabecera de misión ── */}
      <div className="border-b border-noir-smoke pb-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs text-noir-dim tracking-widest uppercase">
            Briefing clasificado
          </span>
          <div className="flex-1 h-px bg-noir-smoke" />
        </div>
        <h1 className="text-2xl font-mono text-noir-white tracking-wide mb-1">
          {mission.title}
        </h1>
        <p className="text-xs text-noir-muted tracking-wide">{mission.location}</p>
      </div>

      {/* ── Objetivo ── */}
      <section>
        <p className="text-xs text-noir-gold tracking-[0.4em] uppercase mb-3">
          Objetivo
        </p>
        <p className="text-noir-light text-sm leading-relaxed border-l-2 border-noir-gold pl-4">
          {mission.objective}
        </p>
      </section>

      {/* ── Selector de dificultad ── */}
      <section>
        <p className="text-xs text-noir-gold tracking-[0.4em] uppercase mb-1">
          Nivel de inteligencia
        </p>
        <p className="text-xs text-noir-dim mb-4">
          A mayor dificultad, más guardias, menos tiempo y menos información previa.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => handleDifficultyChange(diff)}
              className={cn(
                'p-3 border text-left transition-colors',
                selectedDifficulty === diff
                  ? `border-current bg-current/10 ${DIFFICULTY_COLORS[diff]}`
                  : 'border-noir-smoke text-noir-dim hover:border-noir-muted hover:text-noir-muted'
              )}
            >
              <p className="font-mono text-xs tracking-widest uppercase mb-0.5">
                {DIFFICULTY_LABELS[diff]}
              </p>
              <p className="text-xs opacity-70">
                {DIFFICULTY_DESCRIPTIONS[diff]}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* ── Modificadores de dificultad (si hay dificultad seleccionada) ── */}
      {selectedDifficulty && mission.difficulty_modifiers[selectedDifficulty] && (
        <section>
          <p className="text-xs text-noir-gold tracking-[0.4em] uppercase mb-3">
            Condiciones operativas — {DIFFICULTY_LABELS[selectedDifficulty]}
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {Object.entries(mission.difficulty_modifiers[selectedDifficulty]).map(([key, value]) => {
              const labels: Record<string, string> = {
                guards:         'Guardias',
                cameras:        'Cámaras',
                time_window:    'Ventana de tiempo',
                security_level: 'Nivel de seguridad',
              }
              return (
                <div key={key} className="border border-noir-smoke bg-noir-gray p-4">
                  <p className="text-xs text-noir-dim tracking-widest uppercase mb-1">
                    {labels[key] ?? key}
                  </p>
                  <p className="text-noir-light text-sm leading-snug">{value}</p>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* ── Intel disponible ── */}
      {selectedDifficulty && (
        <section>
          <p className="text-xs text-noir-gold tracking-[0.4em] uppercase mb-1">
            Inteligencia disponible
          </p>
          <p className="text-xs text-noir-dim mb-4">
            {revealedClues.length > 0
              ? `${revealedClues.length} de ${totalCluesCount} pistas reveladas. Los vacíos generarán complicaciones en la narrativa.`
              : `Sin inteligencia previa. Las ${hiddenCluesCount} pistas son vacíos totales.`}
          </p>
          <ClueDisplay
            revealedClues={revealedClues}
            hiddenCluesCount={hiddenCluesCount}
            totalCluesCount={totalCluesCount}
          />
        </section>
      )}

      {/* ── Selector de personaje + Comenzar ── */}
      {selectedDifficulty && (
        <section className="border-t border-noir-smoke pt-6">
          <p className="text-xs text-noir-gold tracking-[0.4em] uppercase mb-3">
            Operativo asignado
          </p>

          {characters.length === 0 ? (
            <div className="border border-dashed border-noir-smoke p-4 flex items-center justify-between gap-4">
              <p className="text-noir-dim text-xs">
                Necesitas crear un operativo antes de comenzar.
              </p>
              <a
                href="/characters/new"
                className="text-xs text-noir-gold border border-noir-gold px-4 py-2 hover:bg-noir-gold/10 transition-colors tracking-widest uppercase font-mono whitespace-nowrap"
              >
                + Crear operativo
              </a>
            </div>
          ) : (
            <>
              {/* Grid de selección de personaje */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-6">
                {characters.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCharacterId(c.id)}
                    className={cn(
                      'text-left p-4 border transition-colors',
                      selectedCharacterId === c.id
                        ? 'border-noir-gold bg-noir-gold/10'
                        : 'border-noir-smoke hover:border-noir-muted'
                    )}
                  >
                    <p className="font-mono text-sm text-noir-white">{c.name}</p>
                    {c.alias && (
                      <p className="text-xs text-noir-gold mt-0.5">"{c.alias}"</p>
                    )}
                  </button>
                ))}
              </div>

              {/* Botón de inicio */}
              <Button
                variant="primary"
                size="lg"
                onClick={handleStart}
                disabled={!selectedCharacterId}
              >
                Comenzar misión
              </Button>
            </>
          )}
        </section>
      )}

      {/* Prompt si no hay dificultad seleccionada */}
      {!selectedDifficulty && (
        <div className="border border-dashed border-noir-smoke p-8 text-center">
          <p className="text-noir-dim text-xs tracking-widest">
            Selecciona un nivel de inteligencia para ver el briefing completo.
          </p>
        </div>
      )}

    </div>
  )
}
