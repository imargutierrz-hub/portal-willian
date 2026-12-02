import type { Metadata } from "next"
import LegalPage from "@/components/legal/LegalPage"
import { ACTUALIZADO, CORREO_LEGAL, MARCA } from "@/lib/legal"

export const metadata: Metadata = {
  title: `Política de cancelación y reembolso | ${MARCA}`,
}

export default function Page() {
  return (
    <LegalPage
      titulo="Política de cancelación y reembolso"
      actualizado={ACTUALIZADO}
      secciones={[
        {
          titulo: "1. A qué se aplica",
          texto:
            "Esta política aplica a los servicios de desarrollo contratados a través de este sitio. Los aportes voluntarios a HablaPic se tratan en la sección 8.",
        },
        {
          titulo: "2. Anticipo y saldo",
          texto:
            "Se paga un anticipo del 50 % al aceptar la cotización. El 50 % restante se paga al terminar, antes de publicar o entregar el acceso final. El anticipo cubre el trabajo de planeación y diseño que se inicia con él.",
        },
        {
          titulo: "3. Cuándo se considera iniciado el trabajo",
          texto:
            "El trabajo se considera iniciado cuando recibí el anticipo y comencé la planeación, el diseño o el desarrollo. Te aviso por escrito cuando eso ocurre.",
        },
        {
          titulo: "4. Si cancelas tú",
          lista: [
            "Antes de que el trabajo se haya iniciado: se devuelve el anticipo.",
            "Con el trabajo ya iniciado: el anticipo no se devuelve, porque cubre lo ya hecho.",
            "Si cancelas a mitad del proyecto: se cobra lo trabajado hasta ese momento. Si ya pagaste más de eso, se devuelve la diferencia.",
          ],
        },
        {
          titulo: "5. Si cancelo yo",
          texto:
            "Si por causas propias no puedo completar el proyecto, te reembolso lo pagado que corresponda al trabajo no entregado.",
        },
        {
          titulo: "6. Retrasos",
          lista: [
            "El plazo empieza cuando recibo el anticipo y el material necesario. Si tú te demoras en responder o entregar contenido, el plazo se extiende por el mismo tiempo.",
            "Si el retraso es mío, hay una tolerancia de 10 días hábiles sobre el plazo estimado.",
            "Pasada esa tolerancia, puedes seguir esperando o cancelar, y se te reembolsa lo correspondiente al trabajo no entregado.",
            "No se aplican multas por retraso.",
          ],
        },
        {
          titulo: "7. Proyecto en pausa",
          texto:
            "Si no recibo respuesta tuya durante más de 15 días, el proyecto se pausa. Para reactivarlo, las fechas pueden ajustarse. Una pausa no da derecho a reembolso del trabajo ya realizado.",
        },
        {
          titulo: "8. Aportes voluntarios a HablaPic",
          texto: `Un aporte es voluntario y no es la compra de un servicio. Si lo hiciste por error o con un monto equivocado, escribe a ${CORREO_LEGAL} y lo revisamos caso por caso.`,
        },
        {
          titulo: "9. Cómo se paga un reembolso",
          lista: [
            "Los reembolsos que procedan se pagan en un plazo de 10 días hábiles.",
            "Se hacen por el mismo medio con el que se pagó, o por otro que acordemos.",
            "Para solicitarlo, escribe indicando tu nombre, el proyecto y el motivo.",
          ],
        },
        {
          titulo: "10. Servicios opcionales",
          texto:
            "El mantenimiento mensual es opcional y con costo aparte. Puedes cancelarlo avisando por escrito antes del siguiente periodo; el periodo ya pagado no se devuelve.",
        },
        {
          titulo: "11. Contacto",
          texto: `Para cancelar un servicio o pedir un reembolso: ${CORREO_LEGAL}.`,
        },
      ]}
    />
  )
}
