'use client'

import { cn } from '@/lib/utils/cn'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

/*
  Variantes del botón noir:
  - primary:  dorado sobre negro — acción principal
  - danger:   rojo sobre negro — acciones destructivas
  - ghost:    borde dorado, fondo transparente — acciones secundarias
  - muted:    borde gris, fondo transparente — acciones terciarias / deshabilitadas visualmente

  Tamaños:
  - sm: compact, para labels y badges
  - md: estándar
  - lg: CTAs principales (landing, etc.)
*/

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'ghost' | 'muted'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const base = [
      'inline-flex items-center justify-center',
      'font-mono tracking-widest uppercase',
      'border transition-colors duration-150',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-noir-gold focus-visible:ring-offset-2 focus-visible:ring-offset-noir-black',
      'disabled:opacity-40 disabled:cursor-not-allowed',
      'cursor-pointer',
    ]

    const variants = {
      primary: 'bg-noir-gold text-noir-black border-noir-gold hover:bg-noir-gold/80',
      danger:  'bg-noir-red text-noir-white border-noir-red hover:bg-noir-red/80',
      ghost:   'bg-transparent text-noir-gold border-noir-gold hover:bg-noir-gold/10',
      muted:   'bg-transparent text-noir-muted border-noir-dim hover:border-noir-light hover:text-noir-light',
    }

    const sizes = {
      sm: 'px-3 py-1 text-xs gap-1.5',
      md: 'px-5 py-2.5 text-xs gap-2',
      lg: 'px-8 py-3.5 text-sm gap-2.5',
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {/* Spinner cuando loading=true */}
        {loading && (
          <span
            className="w-3.5 h-3.5 border border-current border-t-transparent rounded-full animate-spin"
            aria-hidden="true"
          />
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
