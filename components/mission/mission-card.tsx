import Link from 'next/link'
import type { Mission } from '@/lib/types'

const TYPE_LABELS: Record<string, string> = {
  bank:      'Banco',
  museum:    'Museo',
  casino:    'Casino',
  vault:     'Cámara acorazada',
  train:     'Tren',
  penthouse: 'Ático privado',
}

// Icono ASCII noir por tipo de misión
const TYPE_GLYPHS: Record<string, string> = {
  bank:      '₿',
  museum:    '◈',
  casino:    '◆',
  vault:     '⊡',
  train:     '▶',
  penthouse: '△',
}

interface MissionCardProps {
  mission: Mission
  clueCount: number // total de pistas de la misión
}

export function MissionCard({ mission, clueCount }: MissionCardProps) {
  return (
    <Link
      href={`/missions/${mission.id}`}
      className="
        block border border-noir-smoke bg-noir-gray
        hover:border-noir-gold transition-colors duration-150 group
      "
    >
      <div className="p-5">
        {/* Tipo + glifo */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs text-noir-dim tracking-widest uppercase">
            {TYPE_LABELS[mission.type] ?? mission.type}
          </span>
          <span className="text-noir-gold/30 text-xl group-hover:text-noir-gold/60 transition-colors" aria-hidden>
            {TYPE_GLYPHS[mission.type] ?? '◇'}
          </span>
        </div>

        {/* Título */}
        <h3 className="font-mono text-noir-white text-base tracking-wide group-hover:text-noir-gold transition-colors leading-snug mb-1">
          {mission.title}
        </h3>

        {/* Localización */}
        <p className="text-noir-dim text-xs tracking-wide mb-3">
          {mission.location}
        </p>

        {/* Objetivo (truncado) */}
        <p className="text-noir-muted text-xs leading-relaxed line-clamp-2">
          {mission.objective}
        </p>
      </div>

      {/* Footer con stats */}
      <div className="border-t border-noir-smoke px-5 py-3 flex items-center justify-between">
        <span className="text-xs text-noir-dim tracking-widest">
          {clueCount} pistas disponibles
        </span>
        <span className="text-xs text-noir-gold/60 group-hover:text-noir-gold tracking-widest uppercase transition-colors">
          Briefing →
        </span>
      </div>
    </Link>
  )
}
