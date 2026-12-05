// Semana 17 — ¿Criba le dice al socio "pasó / no pasó"? La prueba entrega una ventana sintética con UN solo acierto
// y lee lo que recibe quien decide: la constancia, el texto corto y /verificar. No debe haber veredicto sobre ella.
// Uso: node test/veredicto17.mjs [base]
const base = process.argv[2] || 'https://w04-criba.vercel.app'
let n = 0, fallas = 0; const ok = (c, m) => { n++; if (!c) { fallas++; console.log('  ✗', m) } else console.log('  ✓', m) }
const post = (ruta, data) => fetch(base + ruta, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
const texto = html => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
// Primera corrida (00:56Z): 6 de 7 con el veredicto a la vista. Mi expresión usaba \b después de «ó», que en JavaScript no cuenta como letra: nunca coincidía. Corregida.
const VEREDICTO = /pas[óo](?![a-zñ])|aprobad[oa]|reprob/i
const c = await (await post('/api/convocar', { despacho: 'PRUEBA SINTETICA W17 (no existe)' })).json()
await post('/api/convocar/empezar', { id: c.id })
const r = await (await post('/api/calificar', { seleccion: [2, 9], mensaje: 'PRUEBA SINTETICA W17: una sola factura encontrada y una marcada de más.', asistencia: 'ninguna', conv: c.id })).json()
ok(r.registrado && Boolean(r.codigo), `entrega registrada con 1 de 4 y una de más (${r.codigo})`)
ok(/Encontró 1 de 4/.test(r.constancia), 'la constancia dice qué encontró (1 de 4)')
ok(!VEREDICTO.test(r.constancia), 'la constancia no trae "pasó / no pasó" ni "aprobado"')
ok(!VEREDICTO.test(r.corto || ''), 'el texto corto tampoco')
const v = texto(await (await fetch(`${base}/verificar?c=${r.codigo}`)).text())
ok(/Encontró 1 de 4/.test(v) && /Se le fue/.test(v), '/verificar enseña qué encontró y qué se le fue')
ok(!VEREDICTO.test(v), '/verificar no trae "pasó / no pasó" ni "aprobado"')
ok(!('aprobado' in (r.seleccion || {})), 'la respuesta del servidor a su pantalla no trae el campo aprobado')
console.log(`\n${n - fallas} de ${n}${fallas ? ' — ' + fallas + ' fallan' : ''} · ${base} · ${new Date().toISOString()}`)
process.exit(fallas ? 1 : 0)
