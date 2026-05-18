'use client'

import { cn } from '@/lib/utils/cn'
import { type InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs tracking-widest uppercase text-noir-muted"
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full bg-noir-gray border text-noir-light font-mono text-sm',
            'px-4 py-3 placeholder:text-noir-dim',
            'transition-colors duration-150',
            'focus:outline-none focus:border-noir-gold',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            // Estado de error
            error
              ? 'border-noir-red focus:border-noir-red'
              : 'border-noir-smoke hover:border-noir-dim',
            className
          )}
          {...props}
        />

        {/* Mensaje de error o hint debajo del campo */}
        {error && (
          <p className="text-xs text-noir-red tracking-wide">{error}</p>
        )}
        {hint && !error && (
          <p className="text-xs text-noir-muted tracking-wide">{hint}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export { Input }
