import { createBrowserClient } from '@supabase/ssr'

/*
  Cliente de Supabase para el BROWSER (componentes cliente, hooks).

  `createBrowserClient` mantiene una sola instancia en memoria —
  no crea conexiones duplicadas aunque se llame múltiples veces.
  Usa la anon key (pública): las RLS policies en la DB son la
  barrera de seguridad real.
*/
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
