'use client'

import { useState, useActionState } from 'react'
import { createCharacterAction, type CharacterActionState } from '@/lib/actions/characters'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { PresetGrid } from '@/components/character/preset-grid'
import type { CreationLevel } from '@/lib/types'
import type { PresetCharacter } from '@/lib/data/presets'
import { cn } from '@/lib/utils/cn'

interface CharacterCreatorProps {
  initialTab: 'custom' | 'presets'
  preloadedPreset: PresetCharacter | null
  allPresets: PresetCharacter[]
}

type Tab = 'custom' | 'presets'

/*
  Wizard de creación de personajes.
  Gestiona dos modos en tabs: "Crear propio" y "Desde preset".

  Modo custom: selector de nivel (Rápido / Medio / Completo) + campos condicionales.
  Modo preset: grid de presets → al seleccionar, el form se pre-rellena.

  El form tiene un solo submit que llama a createCharacterAction.
  Los campos extra (motivation, strength, etc.) existen en el DOM pero
  solo se muestran según el nivel — el Server Action los lee todos
  y guarda los que tengan contenido.
*/
export function CharacterCreator({
  initialTab,
  preloadedPreset,
  allPresets,
}: CharacterCreatorProps) {
  const [tab, setTab] = useState<Tab>(initialTab)
  const [level, setLevel] = useState<CreationLevel>(preloadedPreset ? 'full' : 'quick')
  const [selectedPreset, setSelectedPreset] = useState<PresetCharacter | null>(preloadedPreset)

  const [state, formAction, isPending] = useActionState<CharacterActionState, FormData>(
    createCharacterAction,
    null
  )

  // Cuando el usuario elige un preset desde el grid
  function handlePresetSelect(preset: PresetCharacter) {
    setSelectedPreset(preset)
    setLevel('full')
    setTab('custom') // cambia al tab de form para que pueda revisar/editar
  }

  return (
    <div className="flex flex-col gap-6">

      {/* ── Tabs ── */}
      <div className="flex border-b border-noir-smoke">
        {(['custom', 'presets'] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              'px-5 py-3 text-xs font-mono tracking-widest uppercase',
              'border-b-2 -mb-px transition-colors',
              tab === t
                ? 'border-noir-gold text-noir-gold'
                : 'border-transparent text-noir-dim hover:text-noir-light'
            )}
          >
            {t === 'custom' ? 'Crear propio' : 'Desde preset'}
          </button>
        ))}
      </div>

      {/* ── Tab: Presets ── */}
      {tab === 'presets' && (
        <PresetGrid presets={allPresets} onSelect={handlePresetSelect} />
      )}

      {/* ── Tab: Form de creación ── */}
      {tab === 'custom' && (
        <form action={formAction} className="flex flex-col gap-6">

          {/* Campo oculto: nivel y preset_id */}
          <input type="hidden" name="creation_level" value={level} />
          <input type="hidden" name="preset_id" value={selectedPreset?.preset_id ?? ''} />

          {/* Banner si viene de preset */}
          {selectedPreset && (
            <div className="border border-noir-gold/40 bg-noir-gold/5 px-4 py-3 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-noir-gold tracking-widest uppercase mb-0.5">
                  Basado en preset
                </p>
                <p className="text-xs text-noir-muted">
                  {selectedPreset.archetype} — {selectedPreset.name}. Puedes editar todos los campos antes de crear.
                </p>
              </div>
              <button
                type="button"
                onClick={() => { setSelectedPreset(null); setLevel('quick') }}
                className="text-noir-dim text-xs hover:text-noir-light shrink-0"
              >
                ✕ Quitar
              </button>
            </div>
          )}

          {/* ── Selector de nivel (solo si no hay preset cargado) ── */}
          {!selectedPreset && (
            <div>
              <p className="text-xs text-noir-dim tracking-widest uppercase mb-3">
                Nivel de detalle
              </p>
              <div className="grid grid-cols-3 gap-2">
                {([
                  { value: 'quick',  label: 'Rápido',   desc: 'Solo un nombre' },
                  { value: 'medium', label: 'Medio',    desc: 'Nombre + apariencia + motivación' },
                  { value: 'full',   label: 'Completo', desc: 'Alter ego total' },
                ] as { value: CreationLevel; label: string; desc: string }[]).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setLevel(opt.value)}
                    className={cn(
                      'text-left p-4 border transition-colors',
                      level === opt.value
                        ? 'border-noir-gold bg-noir-gold/10 text-noir-gold'
                        : 'border-noir-smoke text-noir-muted hover:border-noir-dim hover:text-noir-light'
                    )}
                  >
                    <p className="font-mono text-xs tracking-widest uppercase mb-1">{opt.label}</p>
                    <p className="text-xs leading-snug opacity-70">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Campos del formulario ── */}
          <div className="flex flex-col gap-4">

            {/* NIVEL 1: Nombre — siempre visible */}
            <Input
              label="Nombre del operativo"
              name="name"
              required
              placeholder="Viktor Malen"
              defaultValue={selectedPreset?.name ?? ''}
            />

            {/* NIVEL 2 y 3: Apariencia y Motivación */}
            {(level === 'medium' || level === 'full') && (
              <>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-noir-muted mb-1.5">
                    Apariencia
                  </label>
                  <textarea
                    name="appearance"
                    rows={2}
                    placeholder="Cómo luce, cómo se mueve, qué proyecta..."
                    defaultValue={selectedPreset?.appearance ?? ''}
                    className="
                      w-full bg-noir-gray border border-noir-smoke text-noir-light
                      font-mono text-sm px-4 py-3 placeholder:text-noir-dim
                      focus:outline-none focus:border-noir-gold
                      hover:border-noir-dim transition-colors resize-none
                    "
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-noir-muted mb-1.5">
                    Motivación
                  </label>
                  <textarea
                    name="motivation"
                    rows={2}
                    placeholder="Por qué roba. Qué lo mueve. Qué persigue..."
                    defaultValue={selectedPreset?.motivation ?? ''}
                    className="
                      w-full bg-noir-gray border border-noir-smoke text-noir-light
                      font-mono text-sm px-4 py-3 placeholder:text-noir-dim
                      focus:outline-none focus:border-noir-gold
                      hover:border-noir-dim transition-colors resize-none
                    "
                  />
                </div>
              </>
            )}

            {/* NIVEL 3: Campos completos */}
            {level === 'full' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Alias"
                    name="alias"
                    placeholder='"La Sombra"'
                    defaultValue={selectedPreset?.alias ?? ''}
                  />
                  <Input
                    label="Estilo"
                    name="style"
                    placeholder="Silencioso. Calculado..."
                    defaultValue={selectedPreset?.style ?? ''}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-noir-muted mb-1.5">
                      Fortaleza
                    </label>
                    <textarea
                      name="strength"
                      rows={2}
                      placeholder="En qué es extraordinario..."
                      defaultValue={selectedPreset?.strength ?? ''}
                      className="
                        w-full bg-noir-gray border border-noir-smoke text-noir-light
                        font-mono text-sm px-4 py-3 placeholder:text-noir-dim
                        focus:outline-none focus:border-noir-gold
                        hover:border-noir-dim transition-colors resize-none
                      "
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-noir-muted mb-1.5">
                      Debilidad
                    </label>
                    <textarea
                      name="weakness"
                      rows={2}
                      placeholder="Qué lo traiciona..."
                      defaultValue={selectedPreset?.weakness ?? ''}
                      className="
                        w-full bg-noir-gray border border-noir-smoke text-noir-light
                        font-mono text-sm px-4 py-3 placeholder:text-noir-dim
                        focus:outline-none focus:border-noir-gold
                        hover:border-noir-dim transition-colors resize-none
                      "
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-noir-muted mb-1.5">
                    Historia
                  </label>
                  <textarea
                    name="backstory"
                    rows={3}
                    placeholder="De dónde viene. Qué lo trajo hasta aquí..."
                    defaultValue={selectedPreset?.backstory ?? ''}
                    className="
                      w-full bg-noir-gray border border-noir-smoke text-noir-light
                      font-mono text-sm px-4 py-3 placeholder:text-noir-dim
                      focus:outline-none focus:border-noir-gold
                      hover:border-noir-dim transition-colors resize-none
                    "
                  />
                </div>
              </>
            )}
          </div>

          {/* Error */}
          {state?.error && (
            <div className="border border-noir-red/50 bg-noir-red/10 px-4 py-3">
              <p className="text-xs text-noir-red">{state.error}</p>
            </div>
          )}

          {/* Submit */}
          <div className="flex items-center gap-4 pt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={isPending}
            >
              Crear operativo
            </Button>
            <a
              href="/characters"
              className="text-xs text-noir-dim hover:text-noir-light transition-colors tracking-widest uppercase"
            >
              Cancelar
            </a>
          </div>

        </form>
      )}
    </div>
  )
}
