import Link from "next/link"

export type Seccion = { titulo: string; texto?: string; lista?: string[] }

export default function LegalPage({
  titulo,
  actualizado,
  secciones,
}: {
  titulo: string
  actualizado: string
  secciones: Seccion[]
}) {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <Link href="/" className="text-xs font-semibold text-blue-600">
          ← Volver al inicio
        </Link>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">{titulo}</h1>
        <p className="mt-1 text-xs text-slate-400">
          Última actualización: {actualizado}
        </p>

        {secciones.map((s) => (
          <section key={s.titulo} className="mt-7">
            <h2 className="text-sm font-bold text-slate-900">{s.titulo}</h2>
            {s.texto && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {s.texto}
              </p>
            )}
            {s.lista && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-600">
                {s.lista.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </main>
  )
}
