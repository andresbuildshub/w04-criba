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

test('/estado: si empezó y no hay entrega, el socio actúa primero y la página dice lo que cuesta', () => {
  // Brain Bending, ronda 19: la instrucción de pedir otro enlace vivía solo en la pantalla de la finalista (la persona con menos poder).
  const s = leer('app/estado/page.js')
  assert.ok(!/Si ella se lo pide/.test(s), 'ya no espera a que ella lo pida')
  assert.match(s, /No espere a que ella se lo pida/)
  assert.match(s, /mismas 20 facturas/)
  assert.match(s, /segunda constancia no lo va a decir/)
})

test('Demo Day: la página junta todo, cuenta a las personas por tipo de evidencia y no infla nada', async () => {
  const { MAPA, USUARIOS, V2, TRANSFER, AFIRMACION } = await import('../lib/demoday.js')
  for (const m of MAPA) for (const [h] of m.donde) if (h.startsWith('/')) assert.ok(fs.existsSync(new URL('../app' + h.split('#')[0].replace(/\/$/, '') + '/page.js', import.meta.url)) || h === '/', h + ' existe')
  assert.equal(V2.length, 3, 'la hoja de ruta tiene tres cosas')
  assert.ok(V2.every(v => v.porque && v.antes), 'cada cosa de la hoja de ruta dice por qué y qué va antes')
  const fila = t => USUARIOS.filas.find(f => f.tipo.startsWith(t))
  assert.equal(fila('Ventanas creadas por un despacho real').cuenta, '0')
  assert.equal(fila('Disposición a pagar').cuenta, '0')
  assert.match(USUARIOS.simulado, /simulad/)
  assert.match(TRANSFER.resultado.estado, /NO ENVIADA/)
  assert.equal(TRANSFER.resultado.esperadoVsReal.filter(x => x[2] === 'Perdí.').length, 3, 'las predicciones perdidas se publican')
  assert.ok(!/siempre|cada vez/i.test(AFIRMACION.texto), 'la afirmación no dice "cada vez"')
  assert.match(AFIRMACION.texto, /^Al menos cinco/)
  assert.equal(AFIRMACION.apoyos.length, 5)
})

test('la Pieza D (otro público) no entra a las piezas que se envían y su rastro existe', async () => {
  const { PIEZAS } = await import('../lib/piezas.js')
  assert.ok(!('d' in PIEZAS), 'la pieza D no está en lib/piezas.js: no se envía')
  for (const f of ['ESPERADO.md', '1-ficha.md', '4-afirmaciones.md', '6-final.md', 'tiempos.tsv']) assert.ok(fs.existsSync(new URL('../docs/proceso/d/' + f, import.meta.url)), f)
  const rastro = JSON.parse(leer('lib/rastro.json'))
  assert.equal(rastro.d.pasos.length, 6)
})

test('sombra: ninguna pantalla que lee quien decide trae un veredicto sobre ella (pasó / no pasó / aprobado)', () => {
  // Lo encontró el verificador (rol 4) al correr el proceso para otro público: /verificar decía "Pasó / No pasó" cuatro renglones arriba de "esto NO dice que sea apta".
  for (const p of ['app/api/calificar/route.js', 'app/verificar/page.js', 'app/muestra/Muestra.js']) {
    const s = leer(p).replace(/\/\/.*$/gm, '')
    assert.ok(!/PASÓ|No pasó|'Pasó'|No aprobado|Aprobado en esta muestra/.test(s), p + ' no muestra veredicto')
  }
  assert.ok(!/aprobado: sel\.aprobado/.test(leer('app/api/calificar/route.js')), 'el intento registrado ya no guarda "aprobado"')
})

test('/verificar dice de cuántas facturas es el "N de 4" y con qué coincide el código (persona sintética, semana 17)', () => {
  const s = leer('app/verificar/page.js')
  assert.match(s, /20 facturas inventadas ya clasificadas; 4 están mal clasificadas/)
  assert.ok(!/\. Coincide\.</.test(s), 'ya no dice "Coincide." a secas')
})

test('la pantalla de cierre de la finalista no afirma lo que el despacho piensa', () => {
  const s = leer('app/muestra/page.js')
  assert.ok(!/no lo ve como una/.test(s))
  assert.match(s, /Criba no sabe qué piensa el despacho/)
})
