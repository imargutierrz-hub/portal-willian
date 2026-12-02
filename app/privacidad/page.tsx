import type { Metadata } from "next"
import LegalPage from "@/components/legal/LegalPage"

export const metadata: Metadata = { title: "Política de privacidad | Andrés Gutiérrez" }

export default function Page() {
  return (
    <LegalPage
      titulo="Política de privacidad"
      actualizado="[FECHA]"
      secciones={[
        {
          titulo: "1. Quién es el responsable",
          texto:
            "Este sitio es administrado por Andrés Gutiérrez. Para cualquier consulta sobre tus datos escribe a contacto@andresgutierrez-dev.com.",
        },
        {
          titulo: "2. Qué datos recopilamos",
          lista: [
            "Formulario de contacto: nombre, correo y mensaje que tú escribes.",
            "Foro de HablaPic: el contenido que publiques y, opcionalmente, un correo de contacto.",
            "Datos de navegación (solo si aceptas cookies): páginas visitadas, país aproximado, dispositivo y navegador, mediante Google Analytics.",
          ],
        },
        {
          titulo: "3. Para qué los usamos",
          lista: [
            "Responder los mensajes que nos envías.",
            "Hacer funcionar el foro y avisarte de respuestas a tus publicaciones.",
            "Entender cómo se usa el sitio para mejorarlo.",
          ],
        },
        {
          titulo: "4. Cookies y servicios de terceros",
          texto:
            "Las cookies de analítica solo se activan si pulsas “Aceptar” en el aviso de cookies. Si rechazas, no se cargan. El sitio puede usar Google Analytics, Google AdSense (publicidad), Cloudflare Turnstile (anti-spam), Supabase (foro), Resend (envío de correos) y Sanity (contenido). Cada uno tiene su propia política de privacidad.",
        },
        {
          titulo: "5. Con quién compartimos los datos",
          texto:
            "No vendemos tus datos. Solo los procesan los proveedores técnicos mencionados arriba, para que el sitio funcione.",
        },
        {
          titulo: "6. Tus derechos",
          texto:
            "Puedes pedir acceso, corrección o eliminación de tus datos escribiendo al correo indicado. Si estás en la Unión Europea o el Reino Unido, también tienes los derechos que reconoce el GDPR, incluida la posibilidad de reclamar ante tu autoridad de protección de datos.",
        },
        {
          titulo: "7. Menores de edad",
          texto:
            "HablaPic está pensada para apoyar a niños y familias, pero no recopilamos datos de menores de forma directa. El foro está dirigido a adultos.",
        },
        {
          titulo: "8. Cambios",
          texto:
            "Podemos actualizar esta política. La fecha de la última actualización aparece arriba.",
        },
      ]}
    />
  )
}
