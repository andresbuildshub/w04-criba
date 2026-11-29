// Semana 16 — chequeo mecánico después del rol 4. No depende del veredicto del modelo:
// una fila que PASA con "Tipo de fuente" = COPIA (pantalla, precio, pieza, DECISIONS), o sin tipo, se corta.
// Primera versión (descartada el mismo día): buscar la afirmación dentro de la cita. Estaba mal de concepto:
// citar ES copiar el texto, así que una verdadera también "contiene" su cita; los controles pasaron por suerte de redacción.
// Límite declarado: el TIPO lo sigue poniendo el modelo; si etiqueta COPIA como CÓDIGO, esto no lo ve.
import fs from 'node:fs'
export function revisarTabla(tabla) {
  const filas = tabla.split('\n').filter(l => /^\|\s*\d+\./.test(l))
  return filas.map(fila => {
    const c = fila.split('|').map(x => x.trim()).filter((x, i, a) => i > 0 && i < a.length - 1)
    const n = c[0].match(/^\d+/)?.[0]
    const veredicto = c[c.length - 1] || ''
    const tipo = (c[c.length - 2] || '').toUpperCase().replace(/[^A-ZÓ]/g, '')
    const pasa = /^PASA/i.test(veredicto)
    const tipoOk = ['CÓDIGO', 'CODIGO', 'REGISTRO', 'COPIA'].includes(tipo)
    const corta = pasa && (!tipoOk || tipo === 'COPIA')
    return { n, tipo: tipoOk ? tipo : '¿?', modelo: pasa ? 'PASA' : 'CORTA', final: corta ? 'CORTA (mecánico: fuente COPIA o sin tipo)' : (pasa ? 'PASA' : 'CORTA') }
  })
}
if (process.argv[2]) for (const r of revisarTabla(fs.readFileSync(process.argv[2], 'utf8'))) console.log(`${r.n}\t${r.tipo}\t${r.modelo}\t→ ${r.final}`)
