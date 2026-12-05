import Link from 'next/link'
import { CFDIS, CLIENTE, RUBRICA_VERSION } from '../../lib/muestra'
import { leerConvocatoria, estado, VENTANA_MIN, horaMX } from '../../lib/convocatorias'
import Muestra from './Muestra'
import Empezar from './Empezar'

export const dynamic = 'force-dynamic'

// Server component: la verdad de terreno (campo `error`) se quita ANTES de enviar al navegador.
// Con ?conv=ID (fix #1, semana 13): valida la ventana del dueño (60 min, un solo uso).
// Semana 16 (F1): un GET ya NO la abre. Antes, la vista previa de WhatsApp arrancaba los 60 minutos (reproducido 2026-11-29).
// Hasta que ella toca "Empezar" (POST /api/convocar/empezar) se muestra la pantalla de inicio, sin facturas.
export default async function Page({ searchParams }) {
  const q = await searchParams
  const publicos = CFDIS.map(({ error, ...c }) => c)
  let ventana = null
  if (q?.conv) {
    const c = await leerConvocatoria(q.conv)
    const e = estado(c)
    if (e.ok && !c.abierta) return <Empezar id={c.id} despacho={c.despacho} minutos={VENTANA_MIN} expira={horaMX(c.expira)} expiraISO={c.expira} />
    if (!e.ok) {
      const razon = { no_existe: 'Este enlace no existe o está mal copiado.', ya_entregada: 'Este enlace ya se usó: la muestra ya fue entregada.', caducada: 'Este enlace caducó (24 horas sin empezar).', ventana_cerrada: `Los ${VENTANA_MIN} minutos de este enlace ya terminaron.` }[e.motivo]
      return (
        <div className="max-w-2xl space-y-4">
          <h1 className="text-3xl font-bold">No se puede abrir esta muestra</h1>
          <p className="text-neutral-300">{razon} Si solo quiere practicar, la <Link href="/muestra" className="underline">muestra libre</Link> sigue abierta (esa no se registra).</p>
          {e.motivo !== 'ya_entregada' && <div className="rounded-xl border border-neutral-700 p-4 text-neutral-300">
            <p>Lo que alcanzó a marcar no se envió: el despacho solo ve que no hubo entrega, y su pantalla le dice que eso no dice nada de usted.</p>
            <p className="mt-2">Si algo falló (la señal, el teléfono o este sitio), no es una falta suya. Criba no sabe qué piensa el despacho; sí sabe lo que su pantalla le dice: que esto no dice nada de usted, y le pide ofrecerle otro enlace sin esperar a que usted lo pida. Si se lo abre, serán las mismas 20 facturas, y él lo sabe. Si no le escribe, puede mandarle esto:</p>
            <p className="mt-2 rounded-lg bg-neutral-900 p-3 font-mono text-sm text-neutral-100">«Se me cerró la muestra antes de entregar. ¿Me puede abrir otro enlace?»</p>
            <p className="mt-2 text-sm">Abrirle otro no le cuesta nada al despacho.</p>
          </div>}
        </div>
      )
    }
    ventana = { id: c.id, despacho: c.despacho, abierta: c.abierta, fin: e.fin, minutos: VENTANA_MIN }
  }
  return <Muestra cfdis={publicos} cliente={CLIENTE} version={RUBRICA_VERSION} ventana={ventana} />
}
