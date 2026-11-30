import { NextResponse } from 'next/server'
import { leerConvocatoria, estado, abrir } from '../../../../lib/convocatorias'

export const dynamic = 'force-dynamic'

// Semana 16 (F1): la ventana ya NO se abre con un GET. Una vista previa de WhatsApp o un escáner de correo
// piden la página (GET) y no tocan botones. Los 60 minutos empiezan aquí, con el POST del botón "Empezar".
// Idempotente: si ya había empezado, contesta lo mismo y no reinicia el reloj.
export async function POST(req) {
  let b; try { b = await req.json() } catch { return NextResponse.json({ error: 'JSON inválido' }, { status: 400 }) }
  if (typeof b !== 'object' || b === null || Object.keys(b).some(k => k !== 'id') || typeof b.id !== 'string') return NextResponse.json({ error: 'Campos no permitidos' }, { status: 400 })
  let c = await leerConvocatoria(b.id)
  let e = estado(c)
  if (!e.ok) return NextResponse.json({ error: e.motivo }, { status: e.motivo === 'no_existe' ? 404 : 410 })
  if (!c.abierta) { c = await abrir(c); e = estado(c) }
  return NextResponse.json({ ok: true, abierta: c.abierta, fin: e.fin })
}
