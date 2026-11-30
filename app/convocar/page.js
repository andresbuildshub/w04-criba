'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { registrar } from '../../lib/registrar'
import { invitacion } from '../../lib/piezas'

// Fix #1 de la semana 13: el DUEÑO abre la ventana. Un enlace, una candidata, 24 h para abrirlo, 60 min para entregar.
export default function Convocar() {
  const [despacho, setDespacho] = useState('')
  const [web, setWeb] = useState('')
  const [res, setRes] = useState(null)
  const [err, setErr] = useState(null)
  const [creando, setCreando] = useState(false) // semana 16: medí 27.5 s en una creación justo después de un deploy; sin aviso, el socio toca dos veces
  const [copiado, setCopiado] = useState(false)
  const [eleccion, setEleccion] = useState(null) // null | 'todas' | 'ninguna'  (semana 14: aviso con precio y "a ninguna" del mismo tamaño)
  function elegir(x) { setEleccion(x); registrar(x === 'todas' ? 'convocar_a_todas' : 'convocar_a_ninguna', 'convocar') }
  useEffect(() => { registrar('convocar_abierto', 'convocar') }, [])

  async function crear(e) {
    e.preventDefault(); if (creando) return; setErr(null); setCreando(true)
    try {
      const r = await fetch('/api/convocar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ despacho, web }) })
      const j = await r.json()
      if (!r.ok) { setErr(j.error || 'No se pudo crear el enlace.'); return }
      setRes(j); registrar('convocatoria_creada', 'convocar')
    } catch { setErr('No llegó respuesta. Puede ser la conexión o este sitio; desde aquí no se sabe. Vuelva a tocar el botón. Si al final le quedan dos enlaces, mande solo uno: el otro caduca solo en 24 horas, nunca empieza y no cuenta para nada ni se cobra.') }
    finally { setCreando(false) }
  }
  // Lo que el despacho le manda a la finalista. Vive en lib/piezas.js y pasa la misma prueba que las piezas (semana 15).
  const texto = res ? invitacion(res.enlace, res.expira) : ''
  async function copiar() { try { await navigator.clipboard.writeText(texto); setCopiado(true); setTimeout(() => setCopiado(false), 2000) } catch {} }

  return (
    <div className="max-w-2xl space-y-8">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-widest text-amber-300">Para dueños y encargados de despacho</p>
        <h1 className="text-3xl font-bold">Abra la muestra para su candidata</h1>
        <p className="text-neutral-300">Usted decide cuándo la hace. El enlace es de <b>un solo uso</b>: sirve 24 horas para empezar y, cuando ella toca <b>Empezar</b>, da <b>60 minutos</b>. Mandarlo por WhatsApp o abrirlo no gasta nada. Criba registra el intento (hora de inicio, hora de entrega, qué marcó) <b>sin nombre, sin teléfono, sin correo</b>, y la constancia que ella le mande dirá que se hizo con su enlace, en una sola sesión. Así ya no es "en su casa, dice que sola".</p>
      </header>

      <section className="space-y-3 rounded-2xl border border-amber-300/40 bg-amber-300/5 p-5" aria-labelledby="aviso-finalistas">
        <h2 id="aviso-finalistas" className="font-semibold text-amber-200">Antes: una ventana por cada finalista, o ninguna</h2>
        <p className="text-sm text-neutral-300"><b>Cada finalista necesita su propio enlace</b>: con tres finalistas, cree tres. Si solo la hace una, esa es la única con errores a la vista y las demás no muestran ninguno: le perjudica tenerla. Criba no las pone lado a lado ni las ordena: cada entrega se lee en su propia pantalla, y si una no entrega, eso no dice nada de ella.</p>
        <p className="text-sm text-neutral-300"><b>Precio:</b> la primera ventana <b>entregada</b> de esta vacante es <b>gratis</b>; una ventana sin entrega no cuenta para nada. De la segunda a la décima: <b>MX$490 por toda la vacante</b>, 30 días <b>No probar a ninguna cuesta MX$0.</b> <b>Todavía no puedo dar factura</b>: si su despacho solo paga con factura, sépalo antes de abrir la primera. <Link href="/pricing" className="underline">Ver precios</Link></p>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => elegir('todas')} aria-pressed={eleccion === 'todas'} className={`rounded-xl border px-3 py-3 text-sm font-semibold ${eleccion === 'todas' ? 'border-amber-300 bg-amber-300 text-neutral-950' : 'border-neutral-600'}`}>Probar a todas mis finalistas</button>
          <button type="button" onClick={() => elegir('ninguna')} aria-pressed={eleccion === 'ninguna'} className={`rounded-xl border px-3 py-3 text-sm font-semibold ${eleccion === 'ninguna' ? 'border-amber-300 bg-amber-300 text-neutral-950' : 'border-neutral-600'}`}>A ninguna</button>
        </div>
        <div className="rounded-xl border border-neutral-700 p-3 text-sm text-neutral-300">
          <p className="font-semibold text-neutral-100">Cómo se paga hoy (es un proyecto de estudiante, se lo digo una sola vez)</p>
          <ol className="mt-1 list-decimal space-y-1 pl-5">
            <li>Nada se cobra solo y esta página no le pide tarjeta, correo ni teléfono.</li>
            <li>Cuando su <b>segunda</b> finalista entregue, escríbame a <a href="mailto:andres.builder@gmail.com?subject=Criba%20-%20pago%20de%20vacante" className="underline">andres.builder@gmail.com</a> con el código de uno de sus enlaces.</li>
            <li>Le contesto con los datos para transferir <b>MX$490</b> y le mando un <b>recibo simple</b>. <b>Todavía no puedo darle factura</b>: no estoy dado de alta. Si sin factura no le sirve, dígamelo: es justo lo que necesito saber.</li>
            <li>Si una finalista no pudo y le abre otra ventana <b>a ella misma</b>, esa no cuenta como segunda: dígamelo en el correo y no se cobra. Sepa que ella ya vio las facturas.</li>
          </ol>
        </div>
        {eleccion === 'ninguna' && <p role="status" className="text-sm text-neutral-200">De acuerdo. No se abrió nada y no se cobra nada. Si cambia de opinión, aquí sigue.</p>}
        {eleccion === 'todas' && <p role="status" className="text-sm text-neutral-200">Cree un enlace por cada finalista (un enlace = una candidata). El primero es gratis; si usa un segundo, el pago es como dice arriba, después y por correo.</p>}
      </section>

      {eleccion === 'ninguna' ? null : !res ? (
        <form onSubmit={crear} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="despacho" className="font-semibold">Nombre de su despacho (aparece en la constancia)</label>
            <input id="despacho" value={despacho} onChange={e => setDespacho(e.target.value.slice(0, 40))} maxLength={40} required minLength={2} placeholder="Despacho Contable García" className="w-full rounded-xl border border-neutral-700 bg-neutral-900 p-3" />
            <p className="text-xs text-neutral-400">Solo el nombre del negocio. No ponga correo ni teléfono: no los pedimos ni los guardamos.</p>
          </div>
          <input type="text" name="web" value={web} onChange={e => setWeb(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" disabled={despacho.trim().length < 2 || creando} className="rounded-xl bg-amber-300 px-5 py-3 font-semibold text-neutral-950 disabled:opacity-40">{creando ? 'Creando el enlace… (a veces tarda hasta 30 segundos)' : 'Crear el enlace de un solo uso'}</button>
          {err && <p className="text-rose-300">{err}</p>}
        </form>
      ) : (
        <section className="space-y-4 rounded-2xl border border-emerald-400/40 bg-emerald-400/5 p-5">
          <h2 className="text-xl font-semibold text-emerald-200">Listo. Mándele esto a su candidata por WhatsApp:</h2>
          <pre className="whitespace-pre-wrap rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-200">{texto}</pre>
          <div className="flex flex-wrap gap-3">
            <button onClick={copiar} className="rounded-lg bg-amber-300 px-4 py-2 text-sm font-semibold text-neutral-950">{copiado ? 'Copiado ✓' : 'Copiar mensaje'}</button>
            <a href={`https://wa.me/?text=${encodeURIComponent(texto)}`} target="_blank" rel="noreferrer" className="rounded-lg border border-amber-300 px-4 py-2 text-sm text-amber-200">Abrir en WhatsApp</a>
          </div>
          <ul className="space-y-1 text-sm text-neutral-300">
            <li>Despacho: <b>{res.despacho}</b> · enlace <span className="font-mono">{res.id}</span> · caduca {new Date(res.expira).toLocaleString('es-MX', { timeZone: 'America/Mexico_City' })}.</li>
            <li>Cuando ella termine, le llega una constancia con un código. Ábralo en <Link href="/verificar" className="underline">verificar</Link>: ahí verá "Registrado por Criba", que entregó dentro de la ventana, qué error se le fue y lo que le escribió al cliente del ejercicio.</li>
            <li>Para saber después si ya lo abrió o ya entregó, guarde este enlace (es una página normal): <a href={`/estado?id=${res.id}`} className="underline">{(typeof window !== 'undefined' ? window.location.origin : '')}/estado?id={res.id}</a>. Si cierra esta pantalla sin guardarlo, no hay forma de recuperarlo: no tenemos cuenta ni su teléfono.</li>
          </ul>
        </section>
      )}

      <section className="space-y-2 text-sm text-neutral-400">
        <h2 className="font-semibold text-neutral-200">Lo que esto no hace</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>No pide ni guarda su teléfono, su correo ni el de la candidata. El enlace lo manda usted, desde su WhatsApp.</li>
          <li>No vigila: sin cámara, sin grabación de pantalla, sin captura de teclas. Registra hora de inicio, hora de entrega y qué marcó. A usted le enseña que entregó dentro de los 60 minutos, no cuántos minutos le tomó: el tiempo también mide su teléfono y sus interrupciones.</li>
          <li>Los 60 minutos empiezan cuando ella toca «Empezar», no cuando el enlace se manda o se abre: la vista previa de WhatsApp pide la página, pero no toca botones.</li>
          <li>No garantiza que lo hizo sola. Garantiza que fue en una sola sesión de 60 minutos, con su enlace. En la entrevista, pídale que explique una de las cuatro facturas en voz alta.</li>
        </ul>
      </section>
    </div>
  )
}
