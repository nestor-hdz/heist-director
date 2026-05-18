import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/*
  Helper estándar para combinar clases de Tailwind condicionalmente.

  Ejemplo de uso:
    cn('bg-noir-black text-noir-gold', isActive && 'border-noir-gold', className)

  `clsx` maneja las condiciones (strings, arrays, objetos).
  `twMerge` resuelve conflictos de utilidades (ej: 'p-4' + 'p-2' → 'p-2').
*/
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
