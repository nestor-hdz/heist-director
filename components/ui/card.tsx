import { cn } from '@/lib/utils/cn'
import { type HTMLAttributes } from 'react'

/*
  Card noir: borde sutil, fondo ligeramente más claro que el negro base.
  Se usa como contenedor de formularios, personajes, misiones, etc.
*/

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'highlighted' | 'ghost'
}

function Card({ className, variant = 'default', ...props }: CardProps) {
  const variants = {
    default:     'bg-noir-gray border border-noir-smoke',
    highlighted: 'bg-noir-gray border border-noir-gold',
    ghost:       'bg-transparent border border-noir-smoke',
  }

  return (
    <div
      className={cn('p-6', variants[variant], className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex flex-col gap-1 mb-4', className)} {...props} />
  )
}

function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('text-noir-gold font-mono text-sm tracking-widest uppercase', className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('text-noir-muted text-xs tracking-wide', className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('', className)} {...props} />
}

function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex items-center mt-4 pt-4 border-t border-noir-smoke', className)} {...props} />
  )
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
