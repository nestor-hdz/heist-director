import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import './globals.css'

/*
  JetBrains Mono como fuente única del proyecto.
  `variable` expone el valor como CSS variable "--font-jetbrains"
  para que globals.css la pueda referenciar en @theme.
  `display: swap` evita FOIT (flash of invisible text).
*/
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Heist Director',
  description: 'Planea el robo. La IA dirige la película.',
  // Open Graph para compartir films en redes sociales (v2)
  openGraph: {
    title: 'Heist Director',
    description: 'Planea el robo. La IA dirige la película.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${jetbrains.variable} h-full`}>
      <body className="bg-noir-black text-noir-light font-mono min-h-full antialiased">
        {children}
      </body>
    </html>
  )
}
