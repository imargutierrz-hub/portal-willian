import type { Metadata } from "next"
import LegalPage from "@/components/legal/LegalPage"
import { ACTUALIZADO, CORREO_LEGAL, MARCA, RESPONSABLE, SITIO } from "@/lib/legal"

export const metadata: Metadata = {
  title: `Términos y condiciones | ${MARCA}`,
}

export default function Page() {
  return (
    <LegalPage
      titulo="Términos y condiciones"
      actualizado={ACTUALIZADO}
      secciones={[
        {
          titulo: "1. Aceptación",
          texto: `Este sitio (${SITIO}) pertenece a ${RESPONSABLE}, que se presenta como “${MARCA}”. Al usarlo aceptas estos términos. Si no estás de acuerdo, te pido no utilizarlo.`,
        },
        {
          titulo: "2. Qué es este sitio",
          texto:
            "Es un portafolio personal donde presento mis servicios de desarrollo y los proyectos que he creado. Incluye HablaPic (aplicación y foro comunitario) y puede incluir enlaces a páginas públicas de mis clientes.",
        },
        {
          titulo: "3. Uso permitido",
          lista: [
            "Puedes navegar y consultar el contenido para fines personales.",
            "No puedes intentar vulnerar la seguridad del sitio ni enviar spam por el formulario.",
            "No puedes copiar ni redistribuir los textos, diseños, imágenes o código sin autorización.",
          ],
        },
        {
          titulo: "4. Servicios que ofrezco",
          lista: [
            "Páginas de presentación, portafolios y marcas personales.",
            "Blogs y sitios con contenido administrable.",
            "Tiendas en línea.",
            "Sistemas de reservas y agendamiento.",
            "Formularios, automatizaciones e integraciones (por ejemplo WhatsApp).",
            "Rediseño de páginas existentes.",
            "Optimización de velocidad y SEO básico.",
            "Aplicaciones móviles.",
            "Mantenimiento mensual (opcional, con costo aparte).",
          ],
        },
        {
          titulo: "5. Cotización y alcance",
          texto:
            "Cada proyecto se define en una cotización que el cliente acepta por escrito (un correo o mensaje basta). La cotización indica lo que incluye, el precio y el plazo estimado. Lo que no esté en ella se considera un servicio adicional y se cotiza aparte.",
        },
        {
          titulo: "6. Pagos",
          lista: [
            "Se pide un anticipo del 50 % al aceptar la cotización y el 50 % restante al terminar, antes de publicar o entregar el acceso final.",
            "Los pagos se hacen por transferencia u otro medio acordado.",
            "Se entrega un comprobante o cuenta de cobro por cada pago.",
            "Las condiciones de cancelación y reembolso están en la página de Política de cancelación y reembolso.",
          ],
        },
        {
          titulo: "7. Plazos de entrega",
          lista: [
            "Una página sencilla suele tomar entre 2 y 4 semanas; el plazo exacto es el de la cotización.",
            "El plazo empieza cuando recibo el anticipo y el cliente me entrega el contenido necesario (textos, logo, fotos).",
            "Si el cliente tarda en responder o en entregar material, el plazo se extiende por el mismo tiempo.",
            "Si el retraso es mío, hay una tolerancia de 10 días hábiles. Pasada esa tolerancia, el cliente puede seguir esperando o cancelar con reembolso de lo correspondiente al trabajo no entregado.",
            "Si el cliente no responde durante más de 15 días, el proyecto se pausa y, para reactivarlo, las fechas pueden ajustarse.",
            "No se aplican multas por retraso.",
          ],
        },
        {
          titulo: "8. Rondas de cambios",
          texto:
            "Cada proyecto incluye 2 rondas de cambios sin costo adicional. Una ronda es un conjunto de ajustes que el cliente envía de una sola vez. Los cambios adicionales o los que modifiquen el alcance acordado se cotizan aparte.",
        },
        {
          titulo: "9. Contenido del cliente",
          texto:
            "El cliente es responsable de que los textos, imágenes, logos y otros materiales que entregue sean suyos o tenga permiso para usarlos, y de que no infrinjan derechos de terceros.",
        },
        {
          titulo: "10. Propiedad del trabajo",
          lista: [
            "Cuando el cliente pague el 100 %, es dueño del diseño y del contenido entregado.",
            "Conservo el derecho de mostrar el proyecto en mi portafolio, incluido el enlace a la página pública, salvo que el cliente pida por escrito no hacerlo.",
            "Las herramientas, librerías y componentes de terceros conservan sus propias licencias.",
          ],
        },
        {
          titulo: "11. Dominio y hosting",
          texto:
            "Lo recomendable es que el dominio y el hosting queden a nombre del cliente y que él los pague, para que no dependa de mí. Si por acuerdo yo los gestiono, se indica en la cotización.",
        },
        {
          titulo: "12. Proyectos de clientes en el portafolio",
          texto:
            "Solo muestro enlaces a páginas públicas y, cuando corresponde, con permiso del cliente. Los sitios de los clientes son de su responsabilidad: no controlo su contenido, su disponibilidad ni su tratamiento de datos.",
        },
        {
          titulo: "13. HablaPic y el aporte voluntario",
          texto:
            "HablaPic puede recibir aportes voluntarios. Un aporte es una contribución libre para apoyar el proyecto: no es la compra de un producto o servicio ni da derecho a funciones adicionales. Si hiciste un aporte por error, escríbeme y lo revisamos.",
        },
        {
          titulo: "14. Foro de HablaPic",
          texto:
            "El foro se rige además por sus propios términos de uso, que puedes consultar dentro del foro.",
        },
        {
          titulo: "15. Mantenimiento",
          texto:
            "El mantenimiento mensual y la revisión legal de documentos por un abogado son servicios opcionales, con costo aparte, y no están incluidos salvo que la cotización lo indique.",
        },
        {
          titulo: "16. Limitación de responsabilidad",
          texto:
            "El contenido del sitio es informativo y no constituye consejo médico, legal ni profesional. Hago lo posible por mantener el sitio disponible, pero no garantizo que funcione sin interrupciones ni errores. Las páginas legales de los proyectos que entrego son plantillas base y no reemplazan asesoría legal.",
        },
        {
          titulo: "17. Ley aplicable",
          texto:
            "Estos términos se rigen por las leyes de Colombia. Si surge un desacuerdo, intentaremos resolverlo primero de forma directa y amistosa.",
        },
        {
          titulo: "18. Cambios y contacto",
          texto: `Puedo modificar estos términos en cualquier momento. La fecha de la última actualización aparece al inicio. Para cualquier consulta: ${CORREO_LEGAL}.`,
        },
      ]}
    />
  )
}
