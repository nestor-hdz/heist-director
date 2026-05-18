'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import type { Language } from '@/lib/types'

export type ProfileActionState = { error?: string } | null

// ─── Guardar idioma preferido ─────────────────────────────────────
//
// Se llama desde la pantalla de onboarding de idioma.
// Actualiza el perfil del usuario y redirige al dashboard.

export async function setLanguageAction(
  _prevState: ProfileActionState,
  formData: FormData
): Promise<ProfileActionState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { error: 'No autenticado.' }

  const language = formData.get('language') as Language
  const validLanguages: Language[] = ['es', 'en', 'fr', 'pt', 'de', 'it', 'ja']

  if (!validLanguages.includes(language)) {
    return { error: 'Idioma no válido.' }
  }

  const { error } = await supabase
    .from('profiles')
    .update({ preferred_language: language })
    .eq('id', user.id)

  if (error) return { error: 'No se pudo guardar el idioma.' }

  redirect('/dashboard')
}

// ─── Actualizar alias del perfil ──────────────────────────────────

export async function updateAliasAction(
  _prevState: ProfileActionState,
  formData: FormData
): Promise<ProfileActionState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { error: 'No autenticado.' }

  const alias = (formData.get('alias') as string)?.trim()

  if (!alias || alias.length < 2) {
    return { error: 'El alias debe tener al menos 2 caracteres.' }
  }
  if (alias.length > 30) {
    return { error: 'El alias no puede superar los 30 caracteres.' }
  }

  const { error } = await supabase
    .from('profiles')
    .update({ alias })
    .eq('id', user.id)

  if (error) return { error: 'No se pudo actualizar el alias.' }

  return null
}
