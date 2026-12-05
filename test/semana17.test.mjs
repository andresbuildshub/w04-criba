// Semana 17 — Demo Day. Lo que la última semana encontró y no puede volver a pasar.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const leer = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8')

test('el nombre del despacho es texto libre: ninguna pantalla lo presenta como comprobado', () => {
  // Brain Bending, ronda 8 (2026-12-04): la constancia "garantizaba" el enlace del despacho y /verificar servía en negritas un nombre que cualquiera puede teclear.
  for (const p of ['app/api/calificar/route.js', 'app/verificar/page.js', 'app/estado/page.js', 'app/muestra/Muestra.js']) {
    const s = leer(p)
    assert.match(s, /Criba no lo comprobó/, p + ' dice que Criba no comprobó el nombre')
    assert.ok(!/garantiza[^.\n]{0,80}enlace del despacho/i.test(s), p + ' ya no garantiza el enlace del despacho')
  }
  assert.ok(!/Abierta con el enlace de \$\{/.test(leer('app/api/calificar/route.js')), 'la constancia no dice "con el enlace de <despacho>" a secas')
})
