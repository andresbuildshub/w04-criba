'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { registrar } from '../../lib/registrar'

const mxn = n => n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })

export default function Muestra({ cfdis, cliente, version, ventana }) {
  const [sel, setSel] = useState(new Set())
  const [mensaje, setMensaje] = useState('')
  // Fix persona r2 (finalista sintética, semana 15): la declaración venía preseleccionada en "no usé ninguna ayuda";
  // si no la tocaba, declaraba algo falso sin querer. Ahora no hay respuesta por defecto y hay que elegir.
  const [asistencia, setAsistencia] = useState('')
  const [res, setRes] = useState(null)
  const [cargando, setCargando] = useState(false)
  const [copiado, setCopiado] = useState(false)

  useEffect(() => { registrar('muestra_vista', 'muestra') }, [])
  // Fix persona r1 (finalista, semana 15): con una ventana de un solo uso, una conexión caída no puede costarle lo que ya hizo.
  // El borrador vive SOLO en su teléfono (localStorage), atado a esta ventana, y se borra al entregar. Nada viaja al servidor.
  const clave = ventana ? `criba-borrador-${ventana.id}` : null
  const [cargado, setCargado] = useState(false)
  useEffect(() => {
    if (!clave) return
    try { const b = JSON.parse(localStorage.getItem(clave) || 'null'); if (b) { setSel(new Set(b.sel || [])); setMensaje(b.mensaje || ''); if (b.asistencia) setAsistencia(b.asistencia) } } catch {}
    setCargado(true)
  }, [clave])
  useEffect(() => { if (clave && cargado && !res) try { localStorage.setItem(clave, JSON.stringify({ sel: [...sel], mensaje, asistencia })) } catch {} }, [clave, cargado, sel, mensaje, asistencia, res])
  const toggle = id => setSel(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })

  async function calificar() {
    setCargando(true); setRes(null)
    try {
      const r = await fetch('/api/calificar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ seleccion: [...sel], mensaje, asistencia, conv: ventana?.id || null }) })
      const j = await r.json(); setRes(j); registrar('muestra_calificada', 'muestra'); if (j.registrado) registrar('intento_registrado', 'muestra'); if (clave && j.registrado) try { localStorage.removeItem(clave) } catch {}
    } finally { setCargando(false) }
  }
  async function copiar() { try { await navigator.clipboard.writeText(res.constancia); registrar('constancia_copiada', 'muestra'); setCopiado(true); setTimeout(() => setCopiado(false), 2000) } catch {} }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        {ventana && (
          <div className="rounded-2xl border border-emerald-400/40 bg-emerald-400/5 p-4 text-sm text-neutral-200">
            <b className="text-emerald-200">Muestra abierta con un enlace que dice «{ventana.despacho}».</b> <span className="text-neutral-400">(Ese nombre lo escribió quien abrió la ventana; Criba no lo comprobó.)</span> Tienes <b>{ventana.minutos} minutos</b> desde que tocaste «Empezar» (hasta las {new Date(ventana.fin).toLocaleTimeString('es-MX', { timeZone: 'America/Mexico_City', hour: '2-digit', minute: '2-digit' })}) y se entrega una sola vez. Criba guarda la hora de inicio y la de entrega <b>solo para cerrar la ventana a los 60 minutos</b>; al despacho no se le muestran. El despacho ve cuántas de las 4 encontraste, qué marcaste, qué escribiste y qué ayuda declaraste, y que entregaste dentro de la ventana. No se guarda tu nombre, teléfono ni correo. Lo que vayas marcando se guarda <b>en este aparato</b>: si se te cierra, vuelve a abrir el mismo enlace aquí mismo.
          </div>
        )}
        <p className="text-sm uppercase tracking-widest text-amber-300">Muestra de trabajo · {version}</p>
        <h1 className="text-3xl font-bold">Revisa lo que clasificó el agente</h1>
        <p className="max-w-3xl text-neutral-300">
          Cliente ficticio: <b>{cliente.nombre}</b> ({cliente.rfc}), periodo {cliente.periodo}. Un agente <span className="rounded bg-neutral-800 px-1 text-xs">SIMULADO</span> clasificó sus 20 CFDIs.
          <b> Exactamente 4 están mal.</b> Marca cuáles y explícale al cliente qué hay que corregir. {ventana ? 'Sin cámara, sin cuenta: se registra solo este intento (hora de inicio, de entrega y qué marcaste), sin tu nombre.' : 'Sin cámara, sin cuenta: nada de esto se guarda.'}
        </p>
      </header>

      {/* Móvil: tarjetas (la tabla escondía la columna "Clasificación del agente" fuera de pantalla). */}
      <ul className="space-y-3 sm:hidden">
        {cfdis.map(c => (
          <li key={c.id} className={`rounded-xl border p-3 text-sm ${sel.has(c.id) ? 'border-amber-300 bg-amber-300/10' : 'border-neutral-800'}`}>
            <label className="flex items-start gap-3">
              <input type="checkbox" aria-label={`Marcar ${c.folio} como mal clasificado`} checked={sel.has(c.id)} onChange={() => toggle(c.id)} className="mt-1 h-6 w-6 shrink-0 accent-amber-300" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3"><span className="font-mono font-semibold">{c.folio}</span><span className="text-neutral-400">{c.fecha}</span><span className="font-semibold">{mxn(c.monto)}</span></div>
                <div>{c.emisor}</div>
                <div className="font-mono text-xs text-neutral-400">{c.rfc_emisor} → {c.rfc_receptor}</div>
                <div className="text-neutral-300">{c.concepto}</div>
                <div className="text-xs text-neutral-400">Pago: {c.metodo} · {c.forma}</div>
                <div className="rounded-lg bg-neutral-900 p-2"><span className="text-xs uppercase text-neutral-400">El agente dijo: </span><span className={c.agente.deducible === 'Sí' ? 'text-emerald-300' : 'text-rose-300'}>{c.agente.deducible}</span> · {c.agente.categoria}{c.agente.nota && <div className="text-xs text-neutral-400">{c.agente.nota}</div>}</div>
                <div className="text-xs text-neutral-400">{sel.has(c.id) ? 'Marcado como MAL clasificado' : 'Toca la casilla si está mal clasificado'}</div>
              </div>
            </label>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto rounded-xl border border-neutral-800 sm:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-900 text-xs uppercase text-neutral-400">
            <tr><th className="p-3">¿Mal?</th><th className="p-3">Folio / fecha</th><th className="p-3">Emisor → receptor</th><th className="p-3">Concepto</th><th className="p-3 text-right">Monto</th><th className="p-3">Pago</th><th className="p-3">Clasificación del agente</th></tr>
          </thead>
          <tbody>
            {cfdis.map(c => (
              <tr key={c.id} className={`border-t border-neutral-800 ${sel.has(c.id) ? 'bg-amber-300/10' : ''}`}>
                <td className="p-3"><input type="checkbox" aria-label={`Marcar ${c.folio} como mal clasificado`} checked={sel.has(c.id)} onChange={() => toggle(c.id)} className="h-5 w-5 accent-amber-300" /></td>
                <td className="p-3 whitespace-nowrap"><div className="font-mono">{c.folio}</div><div className="text-neutral-400">{c.fecha}</div></td>
                <td className="p-3"><div>{c.emisor}</div><div className="font-mono text-xs text-neutral-400">{c.rfc_emisor} → {c.rfc_receptor}</div></td>
                <td className="p-3">{c.concepto}</td>
                <td className="p-3 text-right whitespace-nowrap">{mxn(c.monto)}</td>
                <td className="p-3 whitespace-nowrap text-neutral-400">{c.metodo} · {c.forma}</td>
                <td className="p-3"><div><span className={c.agente.deducible === 'Sí' ? 'text-emerald-300' : 'text-rose-300'}>{c.agente.deducible}</span> · {c.agente.categoria}</div>{c.agente.nota && <div className="text-xs text-neutral-400">{c.agente.nota}</div>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-neutral-400">Marcados: <b className="text-neutral-100">{sel.size}</b> de 20 (deberían ser 4).</p>

      <section className="space-y-3">
        <label className="block font-semibold" htmlFor="mensaje">Mensaje al cliente (WhatsApp o correo, 40–220 palabras)</label>
        <textarea id="mensaje" value={mensaje} onChange={e => setMensaje(e.target.value.slice(0, 2000))} rows={7} maxLength={2000}
          placeholder="Hola Don Julio, revisé las facturas de agosto y hay cuatro cosas que corregir…"
          className="w-full rounded-xl border border-neutral-700 bg-neutral-900 p-3 text-neutral-100 placeholder:text-neutral-600" />
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <label htmlFor="asistencia" className="text-neutral-300">Declaro que para esta muestra:</label>
          <select id="asistencia" value={asistencia} onChange={e => setAsistencia(e.target.value)} className="rounded-lg border border-neutral-700 bg-neutral-900 p-2">
            <option value="" disabled>elija una</option>
            <option value="ninguna">no usé ninguna ayuda</option>
            <option value="consulte_fuentes">consulté leyes o apuntes</option>
            <option value="use_ia">usé una IA</option>
          </select>
          <span className="text-xs text-neutral-400">(se imprime en la constancia; no se verifica ni se castiga)</span>
        </div>
        <button onClick={calificar} disabled={cargando || sel.size === 0 || !asistencia} className="rounded-xl bg-amber-300 px-5 py-3 font-semibold text-neutral-950 disabled:opacity-40">
          {cargando ? 'Calificando…' : 'Calificar mi revisión'}
        </button>
        {!asistencia && sel.size > 0 && <p className="text-xs text-amber-200">Antes de entregar, elija qué ayuda usó. No hay respuesta por defecto.</p>}
      </section>

      {res && (
        <section className="space-y-6 rounded-2xl border border-neutral-700 bg-neutral-900 p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-bold">{res.seleccion.aprobado ? 'Aprobado en esta muestra' : 'No aprobado en esta muestra'}</h2>
            <span className="text-sm text-neutral-400">{res.seleccion.aciertos.length} de 4 errores · {res.seleccion.falsos.length} falso(s) positivo(s) · regla {res.seleccion.version}</span>
          </div>

          <div>
            <h3 className="font-semibold">Los 4 errores, uno por uno</h3>
            <ul className="mt-2 space-y-2 text-sm">
              {res.detalle.map(d => (
                <li key={d.id} className="rounded-lg border border-neutral-800 p-3">
                  <div className="font-mono">{d.encontrado ? '✅' : '❌'} {d.folio} {d.encontrado ? '— lo encontraste' : '— se te fue'}</div>
                  <div className="text-neutral-300">{d.explicacion}</div>
                  <div className="text-neutral-400">Acción: {d.accion}</div>
                </li>
              ))}
            </ul>
            {res.falsos.length > 0 && (
              <div className="mt-3 text-sm text-neutral-300">Marcaste como mal, pero estaban bien: {res.falsos.map(f => <span key={f.id} className="mr-2 font-mono">{f.folio}</span>)}</div>
            )}
          </div>

          <div>
            <h3 className="font-semibold">Tu mensaje al cliente <span className="ml-2 rounded bg-neutral-800 px-2 py-0.5 text-xs font-normal text-amber-200">REVISIÓN SIMULADA POR REGLAS — no es juicio de IA</span></h3>
            <ul className="mt-2 space-y-1 text-sm">
              {res.mensaje.checks.map(c => <li key={c.k}>{c.ok ? '✅' : '⬜'} {c.texto}</li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">{res.registrado ? 'Tu constancia (el intento quedó registrado, sin tu nombre)' : 'Tu constancia (es tuya, no la guardamos)'}</h3>
            <p className="mt-1 text-sm text-neutral-400">Tu mensaje al cliente va primero: eso es lo que un despacho lee. {res.registrado ? <>Este intento quedó <b>registrado</b> con el código <span className="font-mono text-amber-200">{res.codigo}</span> (sin tu nombre): el despacho lo abre en "verificar" y ve la hora de inicio, la de entrega y qué se te fue.</> : res.firmado ? <>Lleva el código <span className="font-mono text-amber-200">{res.codigo}</span>. Cómo se comprueba sin guardar nada: el código es una firma de estos números; si alguien cambia un número, el código deja de coincidir. Lo que no puede comprobar es que lo hiciste tú sola: para eso existe la muestra abierta por el despacho.</> : <>Este servidor no tiene firma configurada: la constancia sale sin código.</>}</p>
            <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-xs leading-relaxed text-neutral-200">{res.constancia}</pre>
            {res.corto && (
              <div className="mt-3 rounded-lg border border-neutral-800 bg-neutral-900 p-3 text-sm">
                <div className="text-xs uppercase text-neutral-400">Para WhatsApp (corto; el despacho abre el enlace y ve todo)</div>
                <div className="mt-1 text-neutral-200">{res.corto}</div>
              </div>
            )}
            <div className="mt-3 flex flex-wrap gap-3">
              {res.corto && <a href={`https://wa.me/?text=${encodeURIComponent(res.corto)}`} target="_blank" rel="noreferrer" onClick={() => registrar('constancia_copiada', 'muestra')} className="rounded-lg bg-amber-300 px-4 py-2 text-sm font-semibold text-neutral-950">Mandar por WhatsApp</a>}
              <button onClick={copiar} className="rounded-lg border border-amber-300 px-4 py-2 text-sm text-amber-200">{copiado ? 'Copiada ✓' : 'Copiar constancia completa'}</button>
              <Link href="/decision" className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-300">¿Eres dueño de despacho? Da tu decisión →</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
