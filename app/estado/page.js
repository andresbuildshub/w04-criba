import { leerConvocatoria, estado, horaMX } from '../../lib/convocatorias'
import Link from 'next/link'
export const dynamic = 'force-dynamic'
// Semana 16 (persona sintética, socio r1): /estado mostraba la hora de inicio y la de entrega → los minutos se podían restar, contra la sombra de la semana 15. Ya no muestra ninguna de las dos.
// Página normal para el dueño: ¿ya se abrió? ¿ya entregó? Sin cuenta: quien tiene el enlace, ve el estado. No muestra el intento ni el código.
export default async function Estado({ searchParams }) {
  const q = await searchParams
  const c = await leerConvocatoria(q.id)
  const e = estado(c)
  return (
    <div className="max-w-2xl space-y-4">
      <p className="text-sm uppercase tracking-widest text-amber-300">Estado de su enlace</p>
      <h1 className="text-3xl font-bold">{!c ? 'Este enlace no existe' : c.entregada ? 'Ya entregó' : c.abierta ? (e.ok ? 'Empezó; está en sus 60 minutos' : 'Empezó y no hay entrega registrada') : (e.motivo === 'caducada' ? 'Caducó sin que empezara' : 'Todavía no empieza')}</h1>
      {c && <ul className="space-y-1 text-neutral-300">
        <li>Nombre que se escribió al abrir la ventana: <b>«{c.despacho}»</b> (lo escribió quien abrió la ventana; Criba no lo comprobó) · creado {horaMX(c.creada)} {!c.abierta && <> · caduca {horaMX(c.expira)} si no empieza. Que el enlace se haya mandado o abierto no cuenta: los 60 minutos empiezan cuando ella toca «Empezar».</>}</li>
        {c.abierta && <li>Empezó{c.entregada ? '' : ' (la hora no se muestra: con la de entrega serían sus minutos)'}.</li>}
        {c.entregada && <li>Entregó dentro de su ventana de 60 minutos. La candidata tiene la constancia y el código; cuando se lo mande, ábralo en <Link href="/verificar" className="underline">verificar</Link>.</li>}
      </ul>}
      {c && !c.entregada && (!e.ok) && <p className="rounded-xl border border-neutral-700 p-3 text-sm text-neutral-300">No hay entrega registrada. <b>Esto no dice nada de ella</b>: pudo fallar su conexión, su teléfono o este sitio, o no tener una hora libre de corrido. <b>No espere a que ella se lo pida</b>: ofrézcale usted otra ventana, a ella misma, sin preguntarle por qué (no se cobra). Sepa lo que cuesta: son las mismas 20 facturas y ella ya las vio. Criba no liga una ventana con otra, así que la segunda constancia no lo va a decir: anótelo usted.</p>}
      <p className="text-xs text-neutral-400">Esta página no guarda nada ni sabe quién la abrió.</p>
    </div>
  )
}
