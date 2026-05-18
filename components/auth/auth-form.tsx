'use client'

import { useActionState } from 'react'
import { signInAction, signUpAction, signInWithGoogleAction, type AuthActionState } from '@/lib/actions/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

/*
  Formulario unificado para login y signup.

  `useActionState` (React 19) conecta el formulario con una Server Action:
  - El primer argumento es la acción
  - El segundo es el estado inicial
  - Devuelve [state, action, isPending]

  `isPending` es true mientras la Server Action está corriendo en el servidor.
  No necesitamos useState manual para el loading — React lo maneja.
*/

interface AuthFormProps {
  mode: 'login' | 'signup'
  redirectTo?: string
}

export function AuthForm({ mode, redirectTo }: AuthFormProps) {
  const action = mode === 'login' ? signInAction : signUpAction

  const [state, formAction, isPending] = useActionState<AuthActionState, FormData>(
    action,
    null
  )

  const [googleState, googleAction, isGooglePending] = useActionState<AuthActionState, FormData>(
    signInWithGoogleAction,
    null
  )

  const isLoading = isPending || isGooglePending

  return (
    <div className="flex flex-col gap-6">

      {/* Botón de Google */}
      <form action={googleAction}>
        <Button
          type="submit"
          variant="ghost"
          size="md"
          loading={isGooglePending}
          disabled={isLoading}
          className="w-full"
        >
          {/* Ícono G */}
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continuar con Google
        </Button>

        {/* Estado de error del OAuth */}
        {googleState?.error && (
          <p className="mt-2 text-xs text-noir-red text-center">{googleState.error}</p>
        )}
      </form>

      {/* Separador */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-noir-smoke" />
        <span className="text-xs text-noir-dim tracking-widest">o</span>
        <div className="flex-1 h-px bg-noir-smoke" />
      </div>

      {/* Formulario de email/contraseña */}
      <form action={formAction} className="flex flex-col gap-4">
        {/* Campo oculto para redirect post-login */}
        {redirectTo && <input type="hidden" name="redirectTo" value={redirectTo} />}

        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete={mode === 'login' ? 'email' : 'email'}
          required
          disabled={isLoading}
          placeholder="operativo@correo.com"
        />

        <Input
          label="Contraseña"
          name="password"
          type="password"
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          required
          disabled={isLoading}
          placeholder="••••••••"
          hint={mode === 'signup' ? 'Mínimo 6 caracteres.' : undefined}
        />

        {/* Error general del formulario */}
        {state?.error && (
          <div className="border border-noir-red/50 bg-noir-red/10 px-4 py-3">
            <p className="text-xs text-noir-red">{state.error}</p>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={isPending}
          disabled={isLoading}
          className="w-full mt-2"
        >
          {mode === 'login' ? 'Entrar' : 'Crear cuenta'}
        </Button>
      </form>
    </div>
  )
}
