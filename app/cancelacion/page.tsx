import type { Metadata } from "next"
import LegalPage from "@/components/legal/LegalPage"

export const metadata: Metadata = { title: "Política de cancelación y reembolso | Andrés Gutiérrez" }

export default function Page() {
  return (
    <LegalPage
      titulo="Política de cancelación y reembolso"
      actualizado="[FECHA]"
      secciones={[
        {
          titulo: "1. Alcance",
          texto:
            "Esta política aplica a los servicios de desarrollo web contratados a través de este sitio.",
        },
        {
          titulo: "2. Anticipo",
          texto:
            "[COMPLETAR: porcentaje del anticipo, por ejemplo 50 %, y cuándo se paga.] El anticipo cubre el trabajo de planeación y diseño ya iniciado.",
        },
        {
          titulo: "3. Cancelación por parte del cliente",
          lista: [
            "[COMPLETAR: antes de iniciar el trabajo, se devuelve el anticipo (total o con descuento).]",
            "[COMPLETAR: una vez iniciado el trabajo, el anticipo no es reembolsable.]",
            "[COMPLETAR: si se canceló a mitad del proyecto, se cobra lo ya trabajado.]",
          ],
        },
        {
          titulo: "4. Reembolsos",
          texto:
            "[COMPLETAR: cuándo procede un reembolso, en cuántos días se solicita y en cuánto tiempo se paga.]",
        },
        {
          titulo: "5. Cancelación por parte del proveedor",
          texto:
            "Si por causas propias no puedo completar el proyecto, se reembolsa lo pagado correspondiente al trabajo no entregado.",
        },
        {
          titulo: "6. Contacto",
          texto:
            "Para solicitar una cancelación o reembolso escribe a contacto@andresgutierrez-dev.com.",
        },
      ]}
    />
  )
}
