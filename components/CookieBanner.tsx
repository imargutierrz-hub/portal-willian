"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Script from "next/script"

const CLAVE = "cookie-consent"
const GA_ID = process.env.NEXT_PUBLIC_GA_ID

type Decision = "aceptado" | "rechazado" | null

// Banner de cookies + carga de Google Analytics SOLO si el visitante acepta.
export default function CookieBanner() {
  const [decision, setDecision] = useState<Decision>(null)
  const [listo, setListo] = useState(false)

  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE)
      if (guardado === "aceptado" || guardado === "rechazado") {
        setDecision(guardado)
      }
    } catch {}
    setListo(true)
  }, [])

  function elegir(valor: "aceptado" | "rechazado") {
    try {
      localStorage.setItem(CLAVE, valor)
    } catch {}
    setDecision(valor)
  }

  return (
    <>
      {decision === "aceptado" && GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {listo && decision === null && (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          className="fixed inset-x-0 bottom-0 z-[9998] p-4"
        >
          <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600 shadow-xl sm:flex-row sm:items-center sm:gap-5">
            <p className="flex-1">
              Usamos cookies para medir las visitas y mejorar el sitio. Puedes
              aceptarlas o rechazarlas. Más información en nuestra{" "}
              <Link
                href="/privacidad"
                className="font-semibold text-blue-600 underline"
              >
                política de privacidad
              </Link>
              .
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => elegir("rechazado")}
                className="h-9 rounded-full border border-slate-300 px-4 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Rechazar
              </button>
              <button
                onClick={() => elegir("aceptado")}
                className="h-9 rounded-full bg-blue-600 px-4 font-bold text-white transition hover:bg-blue-500"
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
