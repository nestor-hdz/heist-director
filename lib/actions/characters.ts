'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { CreationLevel } from '@/lib/types'

export type CharacterActionState = { error?: string } | null

// ─── Crear personaje ──────────────────────────────────────────────
//
// Maneja los tres niveles de creación y también la instanciación
// de presets (cuando viene el campo preset_id relleno).
//
// `revalidatePath('/characters')` invalida el caché de Next.js
// para que la lista de personajes se regenere en el próximo request.

export async function createCharacterAction(
  _prevState: CharacterActionState,
  formData: FormData
): Promise<CharacterActionState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'No autenticado.' }

  const level = formData.get('creation_level') as CreationLevel
  const name  = (formData.get('name') as string)?.trim()

  // Validaciones mínimas
  if (!name || name.length < 2) {
    return { error: 'El nombre debe tener al menos 2 caracteres.' }
  }
  if (name.length > 50) {
    return { error: 'El nombre no puede superar los 50 caracteres.' }
  }

  // Construimos el objeto según el nivel de creación
  const characterData: Record<string, string | null> = {
    user_id:        user.id,
    name,
    creation_level: level,
    preset_id:      (formData.get('preset_id') as string) || null,

    // Nivel medio
    appearance: get(formData, 'appearance'),
    motivation: get(formData, 'motivation'),

    // Nivel completo
    alias:     get(formData, 'alias'),
    style:     get(formData, 'style'),
    strength:  get(formData, 'strength'),
    weakness:  get(formData, 'weakness'),
    backstory: get(formData, 'backstory'),
  }

  const { error } = await supabase.from('characters').insert(characterData)

  if (error) {
    console.error('createCharacterAction error:', error)
    return { error: 'No se pudo crear el personaje. Intenta de nuevo.' }
  }

  revalidatePath('/characters')
  redirect('/characters')
}

// ─── Eliminar personaje ───────────────────────────────────────────
//
// Recibe el id como campo oculto del form.
// RLS garantiza que solo el dueño puede borrar su propio personaje.

export async function deleteCharacterAction(
  _prevState: CharacterActionState,
  formData: FormData
): Promise<CharacterActionState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'No autenticado.' }

  const characterId = formData.get('character_id') as string
  if (!characterId) return { error: 'ID de personaje no válido.' }

  const { error } = await supabase
    .from('characters')
    .delete()
    .eq('id', characterId)
    .eq('user_id', user.id) // doble check aunque RLS ya lo hace

  if (error) return { error: 'No se pudo eliminar el personaje.' }

  revalidatePath('/characters')
  return null
}

// ─── Helper: obtener campo de FormData como string o null ─────────
function get(formData: FormData, key: string): string | null {
  const val = (formData.get(key) as string)?.trim()
  return val && val.length > 0 ? val : null
}
