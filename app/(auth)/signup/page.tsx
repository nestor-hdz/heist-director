import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthForm } from '@/components/auth/auth-form'

export const metadata: Metadata = {
  title: 'Registro — Heist Director',
}

export default function SignupPage() {
  return (
    <div className="w-full max-w-sm">
      {/* Cabecera */}
      <div className="mb-8 text-center">
        <Link href="/" className="text-noir-gold text-xs tracking-widest uppercase hover:text-noir-gold/70 transition-colors">
          ← Heist Director
        </Link>
        <h1 className="mt-6 text-2xl font-mono tracking-wider text-noir-white">
          Nuevo operativo
        </h1>
        <p className="mt-2 text-xs text-noir-muted tracking-wide">
          Elige con cuidado. Tu alias te perseguirá.
        </p>
      </div>

      <AuthForm mode="signup" />

      <p className="mt-6 text-center text-xs text-noir-dim">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="text-noir-gold hover:underline">
          Entrar
        </Link>
      </p>

      <p className="mt-4 text-center text-xs text-noir-dim/60 leading-relaxed">
        Al registrarte aceptas que tus películas puedan ser vistas por otros
        operativos si las haces públicas.
      </p>
    </div>
  )
}
