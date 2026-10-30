import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ArrowLeft, FileText } from 'lucide-react';

const sections = [
  {
    title: 'Objeto del servicio',
    body: [
      'OF1 Solutions S.A.S. facilita la recepción, revisión y gestión de solicitudes de certificados de firma electrónica para personas naturales, miembros de empresas y representantes legales.',
      'OF1 Solutions S.A.S. también ofrece un firmador PDF que permite cargar certificados digitales, firmar documentos, conservar documentos firmados cuando el usuario lo solicita y generar enlaces o códigos QR de validación.',
      'Los certificados de firma electrónica son emitidos por las entidades de certificación Uanataca Ecuador S.A. o Lazzate, según el producto, la disponibilidad y el proceso aplicable. OF1 Solutions S.A.S. recibe y gestiona la solicitud; la entidad de certificación correspondiente realiza sus validaciones y decide sobre la emisión conforme a sus procedimientos.',
    ],
  },
  {
    title: 'Proceso de solicitud de firma electrónica',
    body: [
      'El solicitante debe completar el formulario, cargar los documentos requeridos, revisar el resumen de la solicitud, el producto, la vigencia y el precio final, aceptar los documentos legales y confirmar la solicitud.',
      'Al confirmar, se genera un número de solicitud para seguimiento, coordinación del pago y gestión interna. El registro de la solicitud no significa que el pago esté recibido ni que el certificado haya sido aprobado o emitido.',
    ],
  },
  {
    title: 'Validación de identidad',
    body: [
      'La solicitud puede requerir validación de identidad mediante cédula, código dactilar, selfie, RUC, nombramientos, autorizaciones u otros documentos según el tipo de solicitante y los requisitos de la entidad emisora.',
      'OF1 Solutions S.A.S. o la entidad emisora podrán pedir correcciones o información adicional, o rechazar la solicitud cuando la información no sea suficiente, legible, consistente o verificable. La decisión de emisión corresponde a la entidad emisora.',
    ],
  },
  {
    title: 'Responsabilidad del usuario',
    body: [
      'El usuario declara que la información ingresada es veraz, completa y actualizada, y que cuenta con autorización para actuar en nombre propio o de la empresa indicada.',
      'El usuario es responsable por errores, omisiones, documentos falsos o desactualizados, así como por el uso del certificado emitido o cargado, sin perjuicio de las responsabilidades que correspondan a OF1 Solutions S.A.S. o a la entidad emisora conforme a la ley.',
      'En el firmador PDF, el usuario es responsable de custodiar su certificado, mantener en secreto su contraseña, contar con base legal para cargar documentos y revisar la ubicación y visibilidad de la firma insertada.',
    ],
  },
  {
    title: 'Uso del firmador PDF',
    body: [
      'El firmador PDF es una herramienta tecnológica para aplicar firmas electrónicas sobre documentos proporcionados por el usuario. OF1 Solutions S.A.S. no revisa ni certifica el contenido jurídico, comercial, laboral o tributario del documento.',
      'Antes de usar o compartir el archivo, el usuario debe verificar que el documento, la página, la posición de la firma visible, el tipo de firma y los datos asociados correspondan a su intención. La representación gráfica de una firma no sustituye la validación criptográfica del certificado y del documento.',
      'Si el usuario elige una firma con QR o enlace de validación, el sistema podrá conservar el documento y mostrar la información indicada en la pantalla de confirmación durante el período allí informado. El usuario debe revisar qué datos y archivos serán accesibles desde ese enlace antes de confirmarlo.',
    ],
  },
  {
    title: 'Certificados digitales y contraseñas',
    body: [
      'El usuario puede cargar certificados digitales en formato .p12 o .pfx para firmar documentos. Si decide guardarlos en la plataforma, se aplicarán las medidas de protección descritas en la Política de Privacidad.',
      'La contraseña del certificado se solicita para validar o ejecutar la firma y no debe compartirse. El usuario debe confirmar que el certificado corresponde al titular y está vigente y no revocado antes de firmar.',
    ],
  },
  {
    title: 'Almacenamiento, límites y conservación',
    body: [
      'El servicio puede aplicar límites de tamaño por archivo, almacenamiento, cantidad de certificados, número de firmas y período de retención. Los límites aplicables se informarán en la plataforma o en el plan contratado antes de utilizar la función correspondiente.',
      'Los documentos que el usuario no guarde pueden descargarse al momento de la firma, pero podrían no estar disponibles posteriormente. El usuario debe conservar su propia copia cuando la necesite.',
      'Los documentos guardados podrán eliminarse o dejar de estar disponibles al cumplirse el período de retención informado, por solicitud del usuario o por razones de seguridad o cumplimiento. La eliminación de un archivo no necesariamente elimina registros mínimos que deban conservarse por obligación legal, seguridad o trazabilidad.',
    ],
  },
  {
    title: 'Validación por QR o enlace',
    body: [
      'Los códigos QR o enlaces permiten consultar únicamente la información y el archivo que se indiquen antes de generar el enlace, por ejemplo estado, tipo de firma, fecha, hash, nombre de archivo o disponibilidad del documento. El usuario debe tratar el enlace como información accesible por quien lo obtenga y evitar compartirlo si contiene datos que desea mantener privados.',
      'El acceso al enlace no implica que OF1 Solutions S.A.S. avale el contenido del documento ni sustituye la validación técnica o las revisiones legales o periciales que correspondan. Cuando la plataforma lo permita, el usuario podrá solicitar la desactivación del enlace; copias ya descargadas por terceros podrían permanecer fuera del control de OF1 Solutions S.A.S.',
    ],
  },
  {
    title: 'Tiempos estimados',
    body: [
      'Los tiempos de procesamiento dependen de la integridad de los datos, la validación documental, la confirmación efectiva del pago, la disponibilidad de la entidad emisora y los controles de identidad.',
      'Los tiempos informados son estimados y pueden variar si se requieren correcciones o verificaciones adicionales. La solicitud no garantiza aprobación ni una fecha de emisión determinada.',
    ],
  },
  {
    title: 'Pagos y devoluciones',
    body: [
      'Los precios y descuentos vigentes de firma electrónica se publican en la página principal de OF1 Solutions y en el formulario de solicitud de firma. El precio final aplicable a cada solicitud será el que aparezca en el resumen inmediatamente anterior a su confirmación; el usuario debe verificarlo antes de continuar. Las promociones están sujetas a su vigencia, disponibilidad y condiciones publicadas. Los planes de FacturaOF1, los certificados de firma electrónica y los paquetes que los incluyan pueden tener precios y condiciones distintos. Los impuestos aplicables se informarán antes del pago.',
      'El pago solo se considera recibido cuando la transacción ha sido confirmada por el proveedor de pagos o cuando el valor consta efectivamente acreditado en la cuenta bancaria designada por OF1 Solutions S.A.S. Una captura, comprobante, correo, mensaje, orden de transferencia o estado “procesado” presentado por el usuario sirve únicamente para facilitar la revisión y no demuestra por sí solo que los fondos fueron acreditados. OF1 Solutions S.A.S. verificará el abono en sus registros bancarios antes de continuar con el trámite o autorizar la emisión.',
      'El usuario debe transferir únicamente a las cuentas de titularidad y datos publicados en el flujo oficial de solicitud o comunicados por los canales oficiales de OF1 Solutions S.A.S. No debe atender cambios de cuenta enviados desde números, correos o enlaces no verificados. Si el pago no aparece acreditado, la solicitud permanecerá pendiente y el usuario deberá consultar con su banco; no se emitirá ni entregará el certificado con base únicamente en un comprobante.',
      'La presentación deliberada de comprobantes adulterados, falsos o correspondientes a operaciones no acreditadas podrá ocasionar la suspensión o cancelación de la solicitud, la restricción de la cuenta y la conservación de la evidencia pertinente, además de las acciones legales que correspondan. Esto no limita el derecho del usuario a reportar un error bancario genuino y solicitar su verificación.',
      'Las solicitudes de devolución se atenderán conforme a la ley y a las condiciones comunicadas al momento de la compra. El usuario podrá solicitar revisión por el canal oficial de soporte. La emisión del certificado o la ejecución de servicios por la entidad emisora puede limitar la reversibilidad de ciertos cargos, pero no elimina derechos que la ley reconozca al consumidor.',
    ],
  },
  {
    title: 'Limitación de responsabilidad',
    body: [
      'OF1 Solutions S.A.S. no controla las decisiones de emisión de las entidades certificadoras ni la disponibilidad de servicios de terceros. Cada parte responderá por las obligaciones que le correspondan conforme a la ley y a su relación con el usuario.',
      'En el firmador PDF, el usuario debe revisar los documentos y mantener su certificado vigente y protegido. OF1 Solutions S.A.S. no presta asesoría jurídica sobre el contenido o efectos del documento firmado. Estas condiciones no excluyen ni limitan derechos irrenunciables del usuario ni responsabilidades que no puedan limitarse conforme a la legislación aplicable.',
    ],
  },
  {
    title: 'Suspensión o restricción del servicio',
    body: [
      'OF1 Solutions S.A.S. podrá suspender, limitar o cancelar solicitudes, cuentas o accesos cuando detecte uso abusivo, fraude, comprobantes posiblemente adulterados, operaciones no acreditadas, actividad contraria a la ley o riesgos para la seguridad. Cuando sea posible y no comprometa una investigación o la seguridad, informará el motivo y el canal para solicitar revisión.',
    ],
  },
  {
    title: 'Protección de datos y terceros',
    body: [
      'El tratamiento de datos personales se rige por la Política de Privacidad vigente y la Ley Orgánica de Protección de Datos Personales de Ecuador. La Política identifica las finalidades, categorías de datos y canales para ejercer derechos.',
      'Para gestionar la solicitud, los datos estrictamente necesarios podrán comunicarse a Uanataca Ecuador S.A. o Lazzate, según corresponda, así como a proveedores tecnológicos, de almacenamiento, correo y pagos que intervengan en el servicio, y a autoridades cuando exista obligación legal. El alcance y fundamento de cada tratamiento se explican en la Política de Privacidad.',
    ],
  },
  {
    title: 'Legislación aplicable',
    body: [
      'Estos términos se rigen por la legislación de la República del Ecuador. Las partes procurarán resolver sus diferencias de buena fe, sin perjuicio del derecho del usuario a acudir a las autoridades administrativas o judiciales competentes.',
    ],
  },
];

export default function TerminosPage() {
  return (
    <LegalShell version="terminos-2026-10-10">
      <p className="text-sm leading-7 text-slate-600">
        Estos Términos y Condiciones regulan la solicitud y gestión de certificados de firma electrónica, el uso del
        firmador PDF y los servicios relacionados ofrecidos por OF1 Solutions S.A.S.
      </p>
      <div className="mt-8 space-y-7">
        {sections.map((section, index) => (
          <section key={section.title}>
            <h2 className="mb-3 flex items-center gap-2 text-base font-black text-slate-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-black text-white">
                {index + 1}
              </span>
              {section.title}
            </h2>
            <div className="space-y-2 text-sm leading-7 text-slate-600">
              {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>
        ))}
      </div>
    </LegalShell>
  );
}

function LegalShell({ version, children }: { version: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900">
            <ArrowLeft size={16} />
            Volver al inicio
          </Link>
          <div className="flex-1" />
          <span className="hidden text-xs font-semibold text-slate-400 sm:inline">Version: {version}</span>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
            <FileText size={16} />
            Documento legal vigente
          </div>
          <h1 className="text-3xl font-black text-slate-950">Términos y Condiciones</h1>
          <p className="mt-2 text-xs font-semibold text-slate-400">Version vigente: {version}</p>
        </div>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {children}
        </article>
        <footer className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>(c) {new Date().getFullYear()} OF1 Solutions S.A.S.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/politica-privacidad" className="font-semibold hover:text-blue-700">Politica de Privacidad</Link>
            <Link to="/solicitar-firma-electronica" className="font-semibold hover:text-blue-700">Solicitar firma electronica</Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
