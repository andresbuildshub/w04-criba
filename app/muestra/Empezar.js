'use client'
import { useEffect, useState } from 'react'

// Semana 16 (F1): pantalla antes de los 60 minutos. Sin facturas: lo que se ve aquí no gasta nada.
export default function Empezar({ id, despacho, minutos, expira, expiraISO }) {
  const [estado, setEstado] = useState('')
  // Semana 16 (persona sintética, finalista r2, Mexicali): "hora del centro" no es su hora → la fecha límite en la hora de SU teléfono.
  const [limite, setLimite] = useState(`${expira} (hora del centro)`)
  useEffect(() => { try { setLimite(`${new Date(expiraISO).toLocaleString('es-MX', { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' })} (hora de su teléfono)`) } catch {} }, [expiraISO])
  async function empezar() {
    setEstado('abriendo')
    try {
      const r = await fetch('/api/convocar/empezar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
      if (!r.ok && r.status !== 410) throw new Error()
      window.location.reload()
    } catch { setEstado('error') }
  }
  return (
    <div className="max-w-2xl space-y-5">
      <p className="text-sm uppercase tracking-widest text-amber-300">Muestra de trabajo del despacho {despacho}</p>
      <h1 className="text-3xl font-bold">Sus {minutos} minutos todavía no empiezan</h1>
      <p className="text-neutral-300">Empiezan cuando toque <b>Empezar</b>. Abrir este enlace no cuenta, y que se lo hayan mandado por WhatsApp tampoco.</p>
      <ul className="list-disc space-y-2 pl-5 text-neutral-300">
        <li>Hágala en un solo aparato y con una hora libre de corrido. Si se le cierra la página, vuelva a abrir este mismo enlace desde el mismo lugar (si lo abrió desde WhatsApp, desde WhatsApp): lo que llevaba marcado sigue guardado en ese aparato y ese navegador.</li>
        <li>Puede usar leyes, apuntes o una IA. Al final se declara, sin castigo.</li>
        <li>No escriba su nombre en el mensaje al cliente del ejercicio: ese texto se guarda tal cual.</li>
        <li>Si ahora no puede, no toque nada. El enlace sirve para empezar hasta el {limite}.</li>
      </ul>
      <button type="button" onClick={empezar} disabled={estado === 'abriendo'} className="w-full rounded-xl bg-amber-300 px-4 py-4 text-lg font-semibold text-neutral-950 disabled:opacity-60">
        {estado === 'abriendo' ? 'Abriendo…' : `Empezar mis ${minutos} minutos`}
      </button>
      {estado === 'error' && <p role="alert" className="text-sm text-amber-200">No se pudo abrir. Revise su señal y vuelva a tocar el botón: el tiempo no ha empezado.</p>}
    </div>
  )
}
