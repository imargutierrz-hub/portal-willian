import type { Metadata } from "next"
import LegalPage from "@/components/legal/LegalPage"
import { ACTUALIZADO, CORREO_LEGAL, MARCA, RESPONSABLE, SITIO } from "@/lib/legal"

export const metadata: Metadata = {
  title: `Política de privacidad | ${MARCA}`,
}

export default function Page() {
  return (
    <LegalPage
      titulo="Política de privacidad"
      actualizado={ACTUALIZADO}
      secciones={[
        {
          titulo: "1. Quién es el responsable",
          texto: `Este sitio (${SITIO}) es un portafolio personal administrado por ${RESPONSABLE}, desde Colombia, que se presenta como “${MARCA}”. Es el responsable del tratamiento de los datos descritos aquí. Para cualquier consulta sobre tus datos escribe a ${CORREO_LEGAL}.`,
        },
        {
          titulo: "2. Qué es este sitio",
          texto:
            "Aquí presento mis servicios de desarrollo (páginas web, aplicaciones y otros) y los proyectos que he creado, entre ellos HablaPic, una aplicación de comunicación aumentativa con su propia sección, guía y foro comunitario. Esta política cubre todo el sitio.",
        },
        {
          titulo: "3. Qué datos recopilamos",
          lista: [
            "Formulario de contacto: tu nombre, tu correo y el mensaje que escribes.",
            "Foro de HablaPic: el contenido que publicas y, de forma opcional, un correo de contacto o de vinculación de cuenta. Un correo de contacto no se muestra públicamente.",
            "Datos de navegación, solo si aceptas las cookies de analítica: páginas visitadas, país aproximado, tipo de dispositivo y navegador (Google Analytics).",
            "Datos técnicos que el servidor de alojamiento registra por funcionamiento y seguridad, como la dirección IP y la fecha de la visita.",
          ],
        },
        {
          titulo: "4. Para qué usamos tus datos",
          lista: [
            "Responder los mensajes y las solicitudes de cotización que envías.",
            "Hacer funcionar el foro y avisarte de respuestas a tus publicaciones, si dejaste un correo.",
            "Proteger el sitio contra spam y abusos.",
            "Entender cómo se usa el sitio para mejorarlo (solo con tu aceptación de cookies).",
          ],
        },
        {
          titulo: "5. Autorización",
          texto:
            "Al enviar el formulario, publicar en el foro o aceptar las cookies, autorizas el tratamiento de tus datos para las finalidades descritas. Puedes retirar esa autorización cuando quieras escribiendo al correo indicado.",
        },
        {
          titulo: "6. Cookies",
          texto:
            "Al entrar por primera vez verás un aviso de cookies. Si pulsas “Rechazar”, no se carga ninguna herramienta de analítica. Si pulsas “Aceptar”, se activa Google Analytics. Tu decisión se guarda en tu navegador y puedes cambiarla borrando los datos del sitio en la configuración de tu navegador. El sitio también usa almacenamiento técnico en tu navegador para que el foro reconozca tus propias publicaciones.",
        },
        {
          titulo: "7. Servicios de terceros que intervienen",
          lista: [
            "Vercel: alojamiento del sitio.",
            "Resend: envío de los correos que genera el formulario de contacto.",
            "Supabase: base de datos y cuentas del foro.",
            "Sanity: gestión de contenido del sitio.",
            "Cloudflare Turnstile: verificación anti-spam en el foro.",
            "Google Analytics: estadísticas de visitas, solo si aceptas cookies.",
            "YouTube (modo de privacidad ampliada): reproducción del video de presentación de HablaPic.",
          ],
        },
        {
          titulo: "8. Transferencias internacionales",
          texto:
            "Estos proveedores pueden procesar datos en servidores ubicados fuera de Colombia. Trabajo con servicios reconocidos que aplican medidas de seguridad, y no vendo ni cedo tus datos a terceros con fines comerciales.",
        },
        {
          titulo: "9. Cuánto tiempo conservamos tus datos",
          texto:
            "Los mensajes del formulario se conservan mientras sea necesario para atender tu solicitud y por el tiempo razonable que exija una relación comercial. Las publicaciones del foro permanecen hasta que se eliminen. Puedes pedir la supresión de tus datos en cualquier momento, salvo lo que deba conservarse por una obligación legal.",
        },
        {
          titulo: "10. Tus derechos",
          lista: [
            "Conocer, actualizar y rectificar tus datos.",
            "Solicitar prueba de la autorización que diste y revocarla.",
            "Pedir que tus datos se supriman.",
            "Presentar quejas ante la Superintendencia de Industria y Comercio (Colombia), conforme a la Ley 1581 de 2012.",
            "Si estás en la Unión Europea o el Reino Unido, los derechos adicionales que reconoce el GDPR, incluido reclamar ante tu autoridad de protección de datos.",
          ],
        },
        {
          titulo: "11. Enlaces a proyectos de clientes y a otros sitios",
          texto:
            "En el portafolio puedo enlazar páginas públicas que he desarrollado para mis clientes y otros sitios externos. Cada uno tiene su propia política de privacidad y de cookies, y no soy responsable de cómo trata los datos.",
        },
        {
          titulo: "12. Seguridad",
          texto:
            "Aplico medidas razonables para proteger tus datos, pero ningún sistema en internet es completamente seguro, por lo que no puedo garantizar una seguridad absoluta.",
        },
        {
          titulo: "13. Menores de edad",
          texto:
            "HablaPic apoya a niños y familias, pero el sitio y el foro están dirigidos a adultos. No recopilo datos de menores de forma intencional. Si crees que un menor dejó datos, escríbeme y los elimino.",
        },
        {
          titulo: "14. Cambios en esta política",
          texto:
            "Puedo actualizar esta política. La fecha de la última actualización aparece al inicio.",
        },
        {
          titulo: "15. Contacto",
          texto: `Para ejercer tus derechos o hacer cualquier consulta: ${CORREO_LEGAL}.`,
        },
      ]}
    />
  )
}
