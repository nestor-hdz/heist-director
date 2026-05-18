'use client'

import { useActionState } from 'react'
import { setLanguageAction, type ProfileActionState } from '@/lib/actions/profile'
import type { Language } from '@/lib/types'

/*
  Pantalla de selección de idioma — se muestra una sola vez,
  justo después del primer login (cuando preferred_language === null).

  Diseño: pantalla completa, dramática. El idioma determina en qué
  lengua se narrarán todas las películas del usuario. No es un detalle
  menor — lo tratamos como un momento importante del onboarding.

  Cada idioma es un botón que envía su propio form al Server Action.
  No necesitamos estado de carga explícito porque `useActionState`
  lo gestiona con `isPending`.
*/

const LANGUAGES: { code: Language; label: string; sublabel: string }[] = [
  { code: 'es', label: 'Español',    sublabel: 'La tradición noir en castellano' },
  { code: 'en', label: 'English',    sublabel: 'The original noir voice' },
  { code: 'fr', label: 'Français',   sublabel: 'La langue du polar classique' },
  { code: 'pt', label: 'Português',  sublabel: 'O idioma do suspense' },
  { code: 'de', label: 'Deutsch',    sublabel: 'Die Sprache des Krimis' },
  { code: 'it', label: 'Italiano',   sublabel: 'La lingua del cinema noir' },
  { code: 'ja', label: '日本語',      sublabel: 'ノワールの言語' },
]

export default function LanguageSelectionPage() {
  const [state, formAction, isPending] = useActionState<ProfileActionState, FormData>(
    setLanguageAction,
    null
  )

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">

      {/* Decoración de fondo */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-12 border border-noir-smoke/20" />
      </div>

      {/* Cabecera */}
      <div className="text-center mb-12 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-8 bg-noir-gold" />
          <span className="text-noir-gold text-xs tracking-[0.4em] uppercase">
            Primer paso
          </span>
          <div className="h-px w-8 bg-noir-gold" />
        </div>
        <h1 className="text-3xl font-mono text-noir-white tracking-wide mb-3">
          Elige tu idioma
        </h1>
        <p className="text-noir-muted text-sm max-w-sm mx-auto leading-relaxed">
          La IA narrará todas tus películas en este idioma.
          <br />
          Puedes cambiarlo más adelante desde tu perfil.
        </p>
      </div>

      {/* Grid de idiomas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full max-w-2xl relative z-10">
        {LANGUAGES.map((lang) => (
          <form key={lang.code} action={formAction}>
            <input type="hidden" name="language" value={lang.code} />
            <button
              type="submit"
              disabled={isPending}
              className="
                w-full text-left p-5
                border border-noir-smoke bg-noir-gray
                hover:border-noir-gold hover:bg-noir-smoke
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-noir-gold
                transition-colors duration-150
                disabled:opacity-40 disabled:cursor-not-allowed
                group cursor-pointer
              "
            >
              <p className="font-mono text-noir-white text-base tracking-wide group-hover:text-noir-gold transition-colors">
                {lang.label}
              </p>
              <p className="text-noir-dim text-xs mt-1 tracking-wide">
                {lang.sublabel}
              </p>
            </button>
          </form>
        ))}
      </div>

      {/* Error */}
      {state?.error && (
        <p className="mt-6 text-xs text-noir-red relative z-10">{state.error}</p>
      )}

    </main>
  )
}
