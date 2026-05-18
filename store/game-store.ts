import { create } from 'zustand'
import type { Character, Clue, Difficulty, Verdict } from '@/lib/types'

/*
  Store de Zustand para el estado de la sesión de juego.

  Persiste en memoria del cliente mientras el usuario navega entre:
    /missions/[id] → /play/[id] → /films/[id]

  Se resetea al guardar la película o al salir del juego.

  POR QUÉ ZUSTAND y no URL params o Server State:
  - El plan del jugador (planText) es largo → no cabe en la URL
  - Las revealed_clues del briefing deben llegar al play sin re-fetch
  - La narrativa generada en streaming necesita guardarse temporalmente
  - No queremos persistencia entre sesiones (cada run es nueva)

  LIMITACIÓN: si el usuario recarga la página en /play/[id], el store
  se vacía. Manejamos esto redirigiendo a /missions/[id] si el store
  está vacío al cargar la play page (Módulo 4).
*/

// Estructura de una misión tal como la guarda el store
// (subconjunto de lo que viene de la DB)
export interface StoredMission {
  id:         string
  title:      string
  type:       string
  location:   string
  objective:  string
  difficulty_modifiers: Record<Difficulty, {
    guards:         string
    cameras:        string
    time_window:    string
    security_level: string
  }>
}

export type GamePhase =
  | 'idle'              // Sin sesión activa
  | 'briefing'          // Personaje + misión + dificultad seleccionados
  | 'planning'          // Jugador escribiendo el plan (en /play)
  | 'streaming'         // IA generando la narrativa
  | 'complete'          // Narrativa completa, veredicto dado

interface GameState {
  phase:          GamePhase
  character:      Character | null
  mission:        StoredMission | null
  difficulty:     Difficulty | null
  revealedClues:  Clue[]
  planText:       string
  narrative:      string
  verdict:        Verdict | null
  filmId:         string | null
}

interface GameActions {
  // Confirmar briefing y arrancar sesión de juego
  startGame: (params: {
    character:     Character
    mission:       StoredMission
    difficulty:    Difficulty
    revealedClues: Clue[]
  }) => void

  // Módulo 4: durante el play
  setPlanText:  (text: string) => void
  appendNarrative: (chunk: string) => void  // para streaming palabra a palabra
  setVerdict:   (verdict: Verdict) => void
  setFilmId:    (id: string) => void
  setPhase:     (phase: GamePhase) => void

  // Limpiar todo para la próxima run
  reset: () => void
}

const INITIAL_STATE: GameState = {
  phase:         'idle',
  character:     null,
  mission:       null,
  difficulty:    null,
  revealedClues: [],
  planText:      '',
  narrative:     '',
  verdict:       null,
  filmId:        null,
}

export const useGameStore = create<GameState & GameActions>((set) => ({
  ...INITIAL_STATE,

  startGame: ({ character, mission, difficulty, revealedClues }) =>
    set({ phase: 'planning', character, mission, difficulty, revealedClues }),

  setPlanText: (planText) =>
    set({ planText }),

  appendNarrative: (chunk) =>
    set((state) => ({
      phase:     'streaming',
      narrative: state.narrative + chunk,
    })),

  setVerdict: (verdict) =>
    set({ verdict }),

  setFilmId: (filmId) =>
    set({ filmId, phase: 'complete' }),

  setPhase: (phase) =>
    set({ phase }),

  reset: () =>
    set(INITIAL_STATE),
}))
