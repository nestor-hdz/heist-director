import type { Clue, Difficulty } from '@/lib/types'

/*
  Filtrado de pistas por dificultad.

  Las pistas en la DB están ordenadas de más útil a menos útil.
  Tomamos las primeras N según la dificultad.
  Las que quedan son los "vacíos de inteligencia" que la IA convierte
  en complicaciones narrativas.

  Este módulo corre SOLO en el servidor — las hidden_clues nunca
  deben enviarse al cliente.
*/

export const CLUE_COUNTS: Record<Difficulty, number> = {
  easy:      5,
  medium:    3,
  hard:      1,
  legendary: 0,
}

export interface FilteredClues {
  revealed: Clue[]
  hidden:   Clue[]
}

export function filterCluesByDifficulty(
  clues: Clue[],
  difficulty: Difficulty
): FilteredClues {
  const count = CLUE_COUNTS[difficulty]
  return {
    revealed: clues.slice(0, count),
    hidden:   clues.slice(count),
  }
}

// Labels de dificultad para mostrar en UI
export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy:      'Fácil',
  medium:    'Medio',
  hard:      'Difícil',
  legendary: 'Legendario',
}

// Descripción breve de cada dificultad para el selector
export const DIFFICULTY_DESCRIPTIONS: Record<Difficulty, string> = {
  easy:      '5 pistas de inteligencia',
  medium:    '3 pistas de inteligencia',
  hard:      '1 pista de inteligencia',
  legendary: 'Sin inteligencia previa',
}

// Color de acento por dificultad
export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy:      'text-green-400 border-green-400/40',
  medium:    'text-noir-gold border-noir-gold/40',
  hard:      'text-orange-400 border-orange-400/40',
  legendary: 'text-noir-red border-noir-red/40',
}

// Etiquetas de categoría de pista
export const CLUE_CATEGORY_LABELS: Record<Clue['category'], string> = {
  security:  'Seguridad',
  personnel: 'Personal',
  layout:    'Distribución',
  timing:    'Timing',
  escape:    'Escape',
}
