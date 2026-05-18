/*
  Tipos TypeScript compartidos en todo el proyecto.
  Estos tipos reflejan exactamente el schema de la base de datos.
  Si cambias la DB, cambia también estos tipos.
*/

// ─── Auth & Perfil ────────────────────────────────────────────

export type Language = 'es' | 'en' | 'fr' | 'pt' | 'de' | 'it' | 'ja'

export interface Profile {
  id: string
  username: string                  // slug de URL: /profile/el-fantasma
  alias: string | null              // nombre visible en el juego
  avatar_url: string | null
  preferred_language: Language | null  // null = no ha elegido idioma aún
  missions_completed: number
  success_count: number
  best_verdict: Verdict | null
  created_at: string
}

// ─── Juego ────────────────────────────────────────────────────

export type Difficulty = 'easy' | 'medium' | 'hard' | 'legendary'

export type Verdict =
  | 'clean_success'   // ÉXITO LIMPIO
  | 'dirty_success'   // ÉXITO SUCIO
  | 'failure'         // FRACASO
  | 'capture'         // CAPTURA
  | 'flee'            // HUIDA

export type CreationLevel = 'quick' | 'medium' | 'full'

// ─── Personajes ───────────────────────────────────────────────

export interface Character {
  id: string
  user_id: string
  name: string
  creation_level: CreationLevel
  // Nivel medio
  appearance: string | null
  motivation: string | null
  // Nivel completo
  alias: string | null
  style: string | null
  strength: string | null
  weakness: string | null
  backstory: string | null
  // Si viene de un preset
  preset_id: string | null
  created_at: string
}

// Subconjunto que se pasa al prompt de la IA
export type CharacterPromptData = Pick<
  Character,
  'name' | 'alias' | 'style' | 'motivation' | 'strength' | 'weakness' | 'appearance' | 'backstory'
>

// ─── Misiones ─────────────────────────────────────────────────

export interface Clue {
  id: string
  text: string
  category: 'security' | 'personnel' | 'layout' | 'timing' | 'escape'
}

export interface DifficultyModifiers {
  guards:         string
  cameras:        string
  time_window:    string
  security_level: string
}

export interface Mission {
  id: string
  type: 'bank' | 'museum' | 'casino' | 'vault' | 'train' | 'penthouse'
  title: string
  location: string
  objective: string
  clues: Clue[]         // pool completo (solo visible en el servidor)
  difficulty_modifiers: Record<Difficulty, DifficultyModifiers>
  is_active: boolean
  created_at: string
}

// Lo que recibe el cliente según la dificultad elegida
export interface MissionBriefing {
  id: string
  type: Mission['type']
  title: string
  location: string
  objective: string
  difficulty: Difficulty
  revealed_clues: Clue[]        // pistas que el jugador ve
  hidden_clues_count: number    // cuántos vacíos hay (no su contenido)
  // Modificadores físicos según dificultad
  difficulty_modifiers: DifficultyModifiers
}

export interface DifficultyModifiers {
  guards: string         // ej: "2 guardias en rotación de 30 min"
  cameras: string        // ej: "sistema analógico básico"
  time_window: string    // ej: "45 minutos"
  security_level: string // ej: "seguridad bancaria estándar"
}

// ─── Films ────────────────────────────────────────────────────

export interface Film {
  id: string
  user_id: string
  character_snapshot: CharacterPromptData  // snapshot histórico
  mission_id: string
  difficulty: Difficulty
  plan_text: string
  revealed_clues: Clue[]
  hidden_clues: Clue[]
  narrative: string
  verdict: Verdict
  is_public: boolean
  created_at: string
}

// Vista pública de un film (sin datos sensibles)
export type FilmPublic = Pick<
  Film,
  'id' | 'character_snapshot' | 'difficulty' | 'narrative' | 'verdict' | 'is_public' | 'created_at'
> & {
  mission: Pick<Mission, 'title' | 'type' | 'location'>
  author: Pick<Profile, 'username' | 'alias'>
}

// ─── Estado del juego (Zustand) ───────────────────────────────

export type GamePhase =
  | 'idle'
  | 'character_selected'
  | 'mission_selected'
  | 'difficulty_selected'
  | 'plan_written'
  | 'streaming'
  | 'complete'

export interface GameSession {
  phase: GamePhase
  character: Character | null
  mission: MissionBriefing | null
  planText: string
  narrative: string
  verdict: Verdict | null
  filmId: string | null
}

// ─── API responses ────────────────────────────────────────────

export interface ApiError {
  error: string
  code?: string
}
