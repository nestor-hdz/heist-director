import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthForm } from '@/components/auth/auth-form'

export const metadata: Metadata = {
  title: 'Entrar — Heist Director',
}

interface LoginPageProps {
  searchParams: Promise<{ redirectTo?: string; error?: string }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams
  const redirectTo = params.redirectTo
  const oauthError = params.error

  return (
    <div className="w-full max-w-sm">
      {/* Cabecera */}
      <div className="mb-8 text-center">
        <Link href="/" className="text-noir-gold text-xs tracking-widest uppercase hover:text-noir-gold/70 transition-colors">
          ← Heist Director
        </Link>
        <h1 className="mt-6 text-2xl font-mono tracking-wider text-noir-white">
          Identificación
        </h1>
        <p className="mt-2 text-xs text-noir-muted tracking-wide">
          Los archivos del operativo están esperando.
        </p>
      </div>

      {/* Error de OAuth (viene del callback route) */}
      {oauthError && (
        <div className="mb-6 border border-noir-red/50 bg-noir-red/10 px-4 py-3">
          <p className="text-xs text-noir-red">
            {oauthError === 'auth_callback_failed'
              ? 'Error al autenticar con Google. Intenta de nuevo.'
              : decodeURIComponent(oauthError)}
          </p>
        </div>
      )}

      <AuthForm mode="login" redirectTo={redirectTo} />

      <p className="mt-6 text-center text-xs text-noir-dim">
        ¿Primera misión?{' '}
        <Link href="/signup" className="text-noir-gold hover:underline">
          Crear cuenta
        </Link>
      </p>
    </div>
  )
}
