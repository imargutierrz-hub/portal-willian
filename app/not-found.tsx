import Link from "next/link"

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
      <p className="text-6xl font-extrabold text-blue-600">404</p>
      <h1 className="mt-4 text-xl font-bold text-slate-900">
        Esta página no existe
      </h1>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        Puede que el enlace esté mal escrito o que la página ya no esté
        disponible.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-11 items-center rounded-full bg-blue-600 px-6 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500"
      >
        Volver al inicio
      </Link>
    </main>
  )
}
