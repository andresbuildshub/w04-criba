// Semana 16 — hardening. Lo que esta semana no puede volver a pasar.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { TIERS } from '../lib/precios.js'
import { revisarTabla } from '../scripts/proceso/circular.mjs'
import { invitacion } from '../lib/piezas.js'
import { revisarTexto } from '../lib/revisar.js'

const leer = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8')

test('F1: el GET de /muestra?conv= ya no abre la ventana (la vista previa de WhatsApp la gastaba)', () => {
  const s = leer('app/muestra/page.js')
  assert.ok(!/abrir\(/.test(s), 'app/muestra/page.js no llama abrir()')
  assert.match(leer('app/api/convocar/empezar/route.js'), /export async function POST/)
  assert.ok(!/export async function GET/.test(leer('app/api/convocar/empezar/route.js')), 'empezar no acepta GET')
})

test('ninguna página afirma que la vista previa de WhatsApp no abre el enlace (afirmación falsa cortada por el rol 4)', () => {
  for (const p of ['app/convocar/page.js', 'app/despachos/page.js', 'lib/piezas.js']) assert.ok(!/vista previa de WhatsApp no abre el enlace/.test(leer(p)), p)
})

test('/estado no dice "lo abrió" de alguien de quien el servidor no lo sabe', () => {
  const s = leer('app/estado/page.js')
  assert.ok(!/Lo abrió/.test(s)); assert.match(s, /Todavía no empieza/); assert.match(s, /no dice nada de ella/)
})

test('lo que un precio "incluye": todo tiene estado; "existe" trae la ruta a su evidencia y esa ruta existe', () => {
  for (const t of TIERS) for (const i of t.incluye) {
    assert.ok(['política', 'existe', 'todavía no'].includes(i.estado), `${t.id}: "${i.t}" sin estado`)
    if (i.estado === 'existe') { assert.ok(i.evidencia, `"${i.t}" dice existe sin evidencia`); assert.ok(fs.existsSync(new URL('../' + i.evidencia, import.meta.url)), `evidencia no existe: ${i.evidencia}`) }
  }
  const set = TIERS.flatMap(t => t.incluye).find(i => /validado por un contador/.test(i.t))
  assert.equal(set.estado, 'todavía no', 'el set validado por contador no existe todavía')
})

test('la constancia declara que la clave no la ha revisado un contador titulado (dos rutas)', () => {
  const s = leer('app/api/calificar/route.js')
  assert.equal((s.match(/todavía no las revisa un contador titulado/g) || []).length, 2)
})

test('F6: la entrega registrada emite intento_registrado', () => {
  assert.match(leer('app/muestra/Muestra.js'), /if \(j\.registrado\) registrar\('intento_registrado'/)
})

test('chequeo mecánico del rol 4: PASA con fuente COPIA o sin tipo se corta; CÓDIGO y REGISTRO pasan', () => {
  const tabla = [
    '| 1. A | cita | lib/precios.js | COPIA | PASA |',
    '| 2. B | cita | lib/convocatorias.js | CÓDIGO | PASA |',
    '| 3. C | cita | lib/piezas.js | REGISTRO | PASA |',
    '| 4. D | cita | x |  | PASA |',
    '| 5. E | cita | x | CÓDIGO | SE CORTA (sin cita) |',
  ].join('\n')
  const r = revisarTabla(tabla).map(x => x.final.split(' ')[0])
  assert.deepEqual(r, ['CORTA', 'PASA', 'PASA', 'CORTA', 'CORTA'])
})

test('la invitación nueva sigue pasando el revisor de voz y dice cuándo empiezan los 60 minutos', () => {
  const t = invitacion('https://w04-criba.vercel.app/muestra?conv=ABCDEFGHJK')
  assert.deepEqual(revisarTexto(t), [])
  assert.match(t, /empiezan cuando toca «Empezar»/)
})

test('sombra: /estado no muestra la hora de inicio ni la de entrega (juntas son sus minutos)', () => {
  const s = leer('app/estado/page.js')
  assert.ok(!/horaMX\(c\.abierta\)/.test(s) && !/horaMX\(c\.entregada\)/.test(s))
})

test('una sola palabra para lo gratis: la primera ventana ENTREGADA', () => {
  for (const p of ['lib/precios.js', 'app/convocar/page.js', 'app/pricing/page.js']) assert.ok(!/primera ventana registrada/.test(leer(p)), p)
})
