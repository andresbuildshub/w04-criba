import Link from 'next/link'
import { resultadoDeTarea } from '../../lib/resultado'
import { CFDIS, ERRORES_IDS } from '../../lib/muestra'

export const metadata = { title: 'Producto — Criba' }

export default function Product() {
  const correctas = CFDIS.filter(c => !c.error)
  const marcas = [...ERRORES_IDS.slice(0, 3), correctas[0].id]
  const r = resultadoDeTarea({ marcas }), nada = resultadoDeTarea(null)
  const pasos = [
    ['1 · Entra', `La finalista marca las facturas que cree mal clasificadas y le escribe al cliente. Ejemplo inventado: marcó ${marcas.length} de ${CFDIS.length}.`],
    ['2 · Decide una regla fija', `Se compara con una hoja de respuestas que ella no ve antes. Las reglas para calificar son públicas (${r.rubrica}). Ningún modelo decide. La revisión del mensaje es simulada: son reglas.`],
    ['3 · Sale', `${r.texto} Nada más: sin puntaje de persona, sin minutos, sin ranking.`],
    ['4 · Se guarda', 'Solo si el despacho abrió una ventana. Si ella practica por su cuenta, su resultado no se guarda.'],
  ]
  return (
    <article className="max-w-3xl space-y-7">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-widest text-amber-300">Producto · una sola función</p>
        <h1 className="text-3xl font-bold">Veinte facturas, cuatro mal. El despacho ve qué encontró su finalista.</h1>
      </header>
      <ol className="grid gap-3 sm:grid-cols-2">
        {pasos.map(([t, d]) => (
          <li key={t} className="rounded-2xl border border-neutral-700 bg-neutral-900 p-5">
            <h2 className="font-semibold text-amber-200">{t}</h2>
            <p className="mt-2 text-neutral-300">{d}</p>
          </li>
        ))}
      </ol>
      <section className="rounded-2xl border border-amber-300/40 bg-amber-300/5 p-5">
        <h2 className="font-semibold">¿Qué es una ventana?</h2>
        <p className="mt-1 text-neutral-300">Un enlace de un solo uso que usted crea y le manda a su finalista por WhatsApp. Ella tiene 24 horas para empezar y 60 minutos para entregar. La primera ventana entregada de cada vacante es gratis; las demás cuestan MX$490 por vacante. Ella nunca paga.</p>
      </section>
      <section className="rounded-2xl border border-emerald-400/40 bg-emerald-400/5 p-5">
        <h2 className="font-semibold">Si no hay entrega</h2>
        <p className="mt-1 text-neutral-300">{nada.texto} Pudo fallar su conexión, su teléfono o este sitio.</p>
      </section>
      <section>
        <h2 className="font-semibold">Lo que no hace</h2>
        <p className="mt-1 text-neutral-300">No trae ni filtra candidatas. No prueba que trabajó sola. Ningún contador titulado ha revisado la hoja de respuestas todavía; la escribió Andrés, estudiante.</p>
      </section>
      <p className="flex flex-wrap gap-4"><Link className="underline" href="/muestra">Hacer la muestra</Link><Link className="underline" href="/convocar">Abrirle la muestra a una finalista</Link><Link className="underline" href="/about">Quién paga y el memo 10:1</Link></p>
    </article>
  )
}
