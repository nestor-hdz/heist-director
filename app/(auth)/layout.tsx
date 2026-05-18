/*
  Layout mínimo para las páginas de auth (login, signup).
  Centra el contenido verticalmente, sin navegación — no queremos
  distracciones cuando el usuario está intentando entrar.
*/
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-dvh flex items-center justify-center px-4 py-12">
      {children}
    </main>
  )
}
