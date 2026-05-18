import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import type { Mission, Character, Difficulty, Clue } from '@/lib/types'
import { filterCluesByDifficulty } from '@/lib/utils/clues'
import { MissionBriefing } from '@/components/mission/mission-briefing'

interface BriefingPageProps {
  params:       Promise<{ id: string }>
  searchParams: Promise<{ difficulty?: string }>
}

export async function generateMetadata({ params }: BriefingPageProps): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase
    .from('missions')
    .select('title')
    .eq('id', id)
    .single()
  return { title: data ? `${data.title} — Heist Director` : 'Briefing — Heist Director' }
}

/*
  Página de briefing — Server Component.

  Lee la dificultad del searchParam (?difficulty=hard).
  Fetcha la misión completa del servidor (con todas las pistas).
  Aplica el filtrado server-side: solo las revealed_clues van al cliente.
  Las hidden_clues se cuentan pero nunca se serializan hacia el cliente.

  Al cambiar la dificultad (desde el selector de la MissionBriefing),
  el componente cliente hace router.push a ?difficulty=X, lo que
  provoca una re-navegación server-side con los nuevos datos filtrados.
*/
export default async function BriefingPage({ params, searchParams }: BriefingPageProps) {
  const { id }        = await params
  const { difficulty: rawDifficulty } = await searchParams

  const validDifficulties: Difficulty[] = ['easy', 'medium', 'hard', 'legendary']
  const difficulty = validDifficulties.includes(rawDifficulty as Difficulty)
    ? (rawDifficulty as Difficulty)
    : null

  const supabase = await createClient()

  const [missionRes, charactersRes, userRes] = await Promise.all([
    supabase.from('missions').select('*').eq('id', id).eq('is_active', true).single(),
    supabase.from('characters').select('*').order('created_at', { ascending: false }),
    supabase.auth.getUser(),
  ])

  if (missionRes.error || !missionRes.data) notFound()

  const mission    = missionRes.data as Mission
  const characters = (charactersRes.data ?? []) as Character[]
  const userId     = userRes.data.user?.id ?? ''

  // Filtrar pistas en el servidor
  const allClues = (mission.clues ?? []) as Clue[]

  const { revealed: revealedClues, hidden: hiddenClues } = difficulty
    ? filterCluesByDifficulty(allClues, difficulty)
    : { revealed: [], hidden: allClues }

  // Extraer modificadores de dificultad
  const modifiers = (mission.difficulty_modifiers ?? {}) as Record<Difficulty, {
    guards: string; cameras: string; time_window: string; security_level: string
  }>

  return (
    <div className="max-w-3xl mx-auto">
      <MissionBriefing
        mission={{
          id:                  mission.id,
          type:                mission.type,
          title:               mission.title,
          location:            mission.location,
          objective:           mission.objective,
          difficulty_modifiers: modifiers,
        }}
        characters={characters}
        userId={userId}
        selectedDifficulty={difficulty}
        revealedClues={revealedClues}
        hiddenCluesCount={hiddenClues.length}
        totalCluesCount={allClues.length}
      />
    </div>
  )
}
