import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resultadoDeTarea } from '../lib/resultado.js'
import { ERRORES_IDS, calificarSeleccion } from '../lib/muestra.js'

test('sin entrega no dice nada de ella y no trae números', () => {
  for (const e of [null, undefined, {}, { marcas: 'x' }]) {
    const r = resultadoDeTarea(e)
    assert.equal(r.estado, 'sin_entrega'); assert.match(r.texto, /no dice nada/); assert.equal(r.encontro, undefined)
  }
})
test('usa la regla de producción', () => {
  const m = [ERRORES_IDS[0], ERRORES_IDS[1], 1]
  const r = resultadoDeTarea({ marcas: m }), c = calificarSeleccion(m)
  assert.deepEqual([r.encontro, r.se_le_fueron, r.marco_de_mas], [c.aciertos, c.omitidos, c.falsos])
})
test('el resultado nunca trae aprobado, puntaje, minutos ni ranking', () => {
  assert.ok(!Object.keys(resultadoDeTarea({ marcas: ERRORES_IDS })).some(k => /aprob|punt|minut|rank|apt/i.test(k)))
})
