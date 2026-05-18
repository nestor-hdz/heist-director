import type { Clue } from '@/lib/types'
import { CLUE_CATEGORY_LABELS } from '@/lib/utils/clues'
import { cn } from '@/lib/utils/cn'

interface ClueDisplayProps {
  revealedClues:   Clue[]
  hiddenCluesCount: number
  totalCluesCount:  number
}

/*
  Muestra las pistas conocidas y los slots [VACÍO] para las ocultas.
  Componente puramente presentacional — sin estado, sin efectos.
  Las pistas ocultas nunca llegan aquí como datos, solo el conteo.
*/
export function ClueDisplay({
  revealedClues,
  hiddenCluesCount,
  totalCluesCount,
}: ClueDisplayProps) {
  if (totalCluesCount === 0) return null

  return (
    <div className="flex flex-col gap-3">

      {/* Pistas reveladas */}
      {revealedClues.map((clue, i) => (
        <div key={clue.id} className="border border-noir-smoke bg-noir-gray p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-noir-dim tracking-widest">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className={cn(
              'text-xs border px-2 py-0.5 tracking-widest uppercase font-mono',
              categoryColor(clue.category)
            )}>
              {CLUE_CATEGORY_LABELS[clue.category]}
            </span>
          </div>
          <p className="text-noir-light text-sm leading-relaxed">{clue.text}</p>
        </div>
      ))}

      {/* Slots ocultos — VACÍO DE INTELIGENCIA */}
      {Array.from({ length: hiddenCluesCount }).map((_, i) => (
        <div
          key={`hidden-${i}`}
          className="border border-noir-smoke/40 bg-noir-gray/50 p-4 opacity-50"
          aria-label="Pista oculta"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-noir-dim tracking-widest">
              {String(revealedClues.length + i + 1).padStart(2, '0')}
            </span>
            <span className="text-xs border border-noir-dim/40 text-noir-dim px-2 py-0.5 tracking-widest uppercase font-mono">
              Clasificado
            </span>
          </div>
          <p className="text-noir-dim text-sm font-mono tracking-widest">
            ████████████████████████████████████████
          </p>
          <p className="text-xs text-noir-dim/60 mt-1 tracking-widest uppercase">
            Vacío de inteligencia — generará complicaciones
          </p>
        </div>
      ))}
    </div>
  )
}

function categoryColor(category: Clue['category']): string {
  const colors: Record<Clue['category'], string> = {
    security:  'text-noir-red/80 border-noir-red/30',
    personnel: 'text-blue-400/80 border-blue-400/30',
    layout:    'text-green-400/80 border-green-400/30',
    timing:    'text-noir-gold/80 border-noir-gold/30',
    escape:    'text-purple-400/80 border-purple-400/30',
  }
  return colors[category] ?? 'text-noir-muted border-noir-smoke'
}
