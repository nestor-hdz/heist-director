import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import type { Metadata } from 'next'
import { MissionCard } from '@/components/mission/mission-card'
import type { Mission, Character } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Dashboard — Heist Director',
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch en paralelo para reducir tiempo de respuesta
  const [profileRes, missionsRes, charactersRes] = await Promise.all([
    supabase
      .from('profiles')
      .select('username, alias, missions_completed, success_count, best_verdict')
      .eq('id', user!.id)
      .single(),
    supabase
      .from('missions')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: true }),
    supabase
      .from('characters')
      .select('id, name, alias, creation_level')
      .eq('user_id', user!.id)
      .order('created_at', { ascending: false })
      .limit(3), // Solo los 3 más recientes para el resumen
  ])

  const profile    = profileRes.data
  const missions   = (missionsRes.data ?? []) as Mission[]
  const characters = (charactersRes.data ?? []) as Pick<Character, 'id' | 'name' | 'alias' | 'creation_level'>[]

  return (
    <div className="flex flex-col gap-10">

      {/* ── Cabecera ── */}
      <div className="border-b border-noir-smoke pb-6">
        <p className="text-xs text-noir-gold tracking-[0.4em] uppercase mb-2">
          Archivo del operativo
        </p>
        <h1 className="text-2xl font-mono text-noir-white tracking-wide">
          {profile?.alias ?? profile?.username ?? 'Desconocido'}
        </h1>
        <p className="text-xs text-noir-dim mt-1 tracking-wide">
          /{profile?.username}
        </p>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Misiones',       value: profile?.missions_completed ?? 0 },
          { label: 'Éxitos',         value: profile?.success_count ?? 0 },
          { label: 'Mejor veredicto', value: verdictLabel(profile?.best_verdict ?? null) },
        ].map((stat) => (
          <div key={stat.label} className="border border-noir-smoke p-4">
            <p className="text-xs text-noir-dim tracking-widest uppercase mb-2">{stat.label}</p>
            <p className="text-lg font-mono text-noir-gold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* ── Operativos disponibles ── */}
      <section>
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-xs text-noir-gold tracking-[0.4em] uppercase">
            Mis operativos
          </h2>
          <Link
            href="/characters"
            className="text-xs text-noir-dim hover:text-noir-light tracking-widest uppercase transition-colors"
          >
            Ver todos →
          </Link>
        </div>

        {characters.length === 0 ? (
          <div className="border border-dashed border-noir-smoke p-6 flex items-center justify-between">
            <p className="text-noir-dim text-xs">
              Sin operativos en archivo.
            </p>
            <Link
              href="/characters/new"
              className="text-xs text-noir-gold border border-noir-gold px-4 py-2 hover:bg-noir-gold/10 transition-colors tracking-widest uppercase font-mono"
            >
              + Crear operativo
            </Link>
          </div>
        ) : (
          <div className="flex gap-3 flex-wrap">
            {characters.map((c) => (
              <div key={c.id} className="border border-noir-smoke px-4 py-3 flex flex-col gap-0.5">
                <p className="font-mono text-noir-white text-sm">{c.name}</p>
                {c.alias && <p className="text-noir-gold text-xs">"{c.alias}"</p>}
              </div>
            ))}
            <Link
              href="/characters/new"
              className="border border-dashed border-noir-smoke px-4 py-3 flex items-center justify-center text-noir-dim hover:border-noir-gold hover:text-noir-gold transition-colors text-xs tracking-widest"
            >
              + Nuevo
            </Link>
          </div>
        )}
      </section>

      {/* ── Pool de misiones ── */}
      <section>
        <div className="mb-4">
          <h2 className="text-xs text-noir-gold tracking-[0.4em] uppercase mb-1">
            Misiones disponibles
          </h2>
          <p className="text-xs text-noir-dim">
            Selecciona una misión para ver el briefing y elegir tu nivel de inteligencia.
          </p>
        </div>

        {missions.length === 0 ? (
          <div className="border border-dashed border-noir-smoke p-8 text-center">
            <p className="text-noir-dim text-xs tracking-widest">
              Sin misiones activas — vuelve pronto.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {missions.map((mission) => (
              <MissionCard
                key={mission.id}
                mission={mission}
                clueCount={(mission.clues as unknown[])?.length ?? 0}
              />
            ))}
          </div>
        )}
      </section>

    </div>
  )
}

function verdictLabel(verdict: string | null): string {
  const labels: Record<string, string> = {
    clean_success: 'Éxito limpio',
    dirty_success: 'Éxito sucio',
    failure:       'Fracaso',
    capture:       'Captura',
    flee:          'Huida',
  }
  return verdict ? (labels[verdict] ?? verdict) : '—'
}
