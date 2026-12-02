import type { Metadata } from "next"
import LegalPage from "@/components/legal/LegalPage"

export const metadata: Metadata = { title: "Términos y condiciones | Andrés Gutiérrez" }

export default function Page() {
  return (
    <LegalPage
      titulo="Términos y condiciones"
      actualizado="[FECHA]"
      secciones={[
        {
          titulo: "1. Aceptación",
          texto:
            "Al usar este sitio aceptas estos términos. Si no estás de acuerdo, te pedimos no utilizarlo.",
        },
        {
          titulo: "2. Uso del sitio",
          texto:
            "Puedes navegar y usar el contenido para fines personales. No está permitido intentar vulnerar la seguridad del sitio, enviar spam por el formulario ni usar el contenido de forma que cause daño a terceros.",
        },
        {
          titulo: "3. Propiedad intelectual",
          texto:
            "Los textos, diseños, imágenes y código del sitio pertenecen a su autor, salvo que se indique otra cosa. No puedes copiarlos ni redistribuirlos sin autorización.",
        },
        {
          titulo: "4. Servicios de desarrollo",
          texto:
            "Los servicios de páginas web y desarrollo se acuerdan por separado mediante una propuesta o cotización. Lo que cada una incluye, su precio y sus plazos son los que figuren en ella.",
        },
        {
          titulo: "5. Foro de HablaPic",
          texto:
            "El foro se rige además por sus propios términos de uso, disponibles en el propio foro.",
        },
        {
          titulo: "6. Limitación de responsabilidad",
          texto:
            "El contenido se ofrece con fines informativos y no constituye consejo médico, legal ni profesional. Hacemos lo posible por mantener el sitio disponible, pero no garantizamos que funcione sin interrupciones ni errores.",
        },
        {
          titulo: "7. Cambios y contacto",
          texto:
            "Podemos modificar estos términos en cualquier momento. Para consultas escribe a contacto@andresgutierrez-dev.com.",
        },
      ]}
    />
  )
}
