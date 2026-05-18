import Link from 'next/link'
import { cn } from '@/lib/utils/cn'

/*
  Landing page — pública, sin auth requerida.
  Estética: póster de película noir de los 60.
  Sin imágenes externas, solo tipografía y geometría.
*/
export default function HomePage() {
  return (
    <main className="min-h-dvh flex flex-col">

      {/* ── Hero ── */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center relative overflow-hidden">

        {/* Decoración geométrica de fondo */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-0 right-0 h-px bg-noir-smoke/40" />
          <div className="absolute bottom-1/4 left-0 right-0 h-px bg-noir-smoke/40" />
          <div className="absolute inset-8 border border-noir-smoke/20" />
        </div>

        {/* Etiqueta de película */}
        <div className="mb-8 flex items-center gap-3">
          <div className="h-px w-12 bg-noir-gold" />
          <span className="text-noir-gold text-xs tracking-[0.4em] uppercase">
            Producción original
          </span>
          <div className="h-px w-12 bg-noir-gold" />
        </div>

        {/* Título principal */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-mono tracking-tight text-noir-white leading-none">
          HEIST
          <br />
          <span className="text-noir-gold">DIRECTOR</span>
        </h1>

        {/* Tagline */}
        <p className="mt-8 text-noir-muted text-sm sm:text-base tracking-widest max-w-sm leading-relaxed">
          Planea el robo.
          <br />
          La IA dirige la película.
        </p>

        {/* CTAs */}
        <div className="mt-12 flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/signup"
            className={cn(
              'inline-flex items-center justify-center font-mono tracking-widest uppercase',
              'border transition-colors duration-150 px-8 py-3.5 text-sm',
              'bg-noir-gold text-noir-black border-noir-gold hover:bg-noir-gold/80'
            )}
          >
            Comenzar operación
          </Link>
          <Link
            href="/login"
            className={cn(
              'inline-flex items-center justify-center font-mono tracking-widest uppercase',
              'border transition-colors duration-150 px-8 py-3.5 text-sm',
              'bg-transparent text-noir-gold border-noir-gold hover:bg-noir-gold/10'
            )}
          >
            Ya tengo cuenta
          </Link>
        </div>

        {/* Ver films públicos */}
        <Link
          href="/films"
          className="mt-8 text-xs text-noir-dim tracking-widest uppercase hover:text-noir-light transition-colors"
        >
          Ver películas de otros operativos →
        </Link>
      </section>

      {/* ── Cómo funciona ── */}
      <section className="border-t border-noir-smoke px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xs text-noir-gold tracking-[0.4em] uppercase text-center mb-12">
            El proceso
          </h2>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                number: '01',
                title: 'Elige a tu operativo',
                desc: 'Crea un personaje propio o adopta uno de nuestros archivos clasificados. Su historia define cómo actúa.',
              },
              {
                number: '02',
                title: 'Recibe el briefing',
                desc: 'Se te asigna una misión con intel parcial. La dificultad determina cuánto sabes — y cuánto ignoras.',
              },
              {
                number: '03',
                title: 'Escribe tu plan',
                desc: 'Dicta tu estrategia. La IA la convierte en una película noir. El resultado depende de ti.',
              },
            ].map((step) => (
              <div key={step.number} className="flex flex-col gap-3">
                <span className="text-noir-gold/40 text-4xl font-mono leading-none">
                  {step.number}
                </span>
                <h3 className="text-noir-white text-sm tracking-wide">{step.title}</h3>
                <p className="text-noir-muted text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-noir-smoke px-4 py-6">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <span className="text-noir-dim text-xs tracking-widest">
            HEIST DIRECTOR
          </span>
          <span className="text-noir-dim/40 text-xs">
            Todos los robos son ficticios.
          </span>
        </div>
      </footer>

    </main>
  )
}
