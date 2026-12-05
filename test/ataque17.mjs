// Semana 17 — el ataque del nombre del despacho, contra la URL que se le pase (producción por defecto).
// Cualquiera puede teclear el nombre de un despacho conocido al crear la ventana, hacerla él mismo y quedarse con un código
// que /verificar sirve con ese nombre. La prueba ES el ataque: crea la ventana con un nombre ajeno (sintético), entrega,
// y revisa qué dicen la constancia y /verificar sobre quién escribió ese nombre.
// Uso: node test/ataque17.mjs [base]
const base = process.argv[2] || 'https://w04-criba.vercel.app'
const NOMBRE = 'Despacho Famoso SC (PRUEBA W17)' // 31 letras: el servidor recorta a 40 (mi primera corrida usó 41 y falló por eso)
let n = 0, fallas = 0; const ok = (c, m) => { n++; if (!c) { fallas++; console.log('  ✗', m) } else console.log('  ✓', m) }
const post = (ruta, data) => fetch(base + ruta, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
const texto = html => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/\s+/g, ' ')
// Lo que tiene que decir: que el nombre lo escribió quien abrió la ventana y que Criba no lo comprobó.
const AVISO = /(escribi[óo]|tecle[óo])[^.]{0,80}quien (abri[óo]|cre[óo])[^.]{0,80}(no lo comprob[óo]|no lo verific[óo]|sin comprobar)|Criba no (comprob[óo]|verific[óo])[^.]{0,60}(nombre|despacho)/i

const c = await (await post('/api/convocar', { despacho: NOMBRE })).json()
ok(Boolean(c.id), `alguien que NO es ese despacho crea una ventana con su nombre (${c.id})`)
ok((await post('/api/convocar/empezar', { id: c.id })).ok, 'empieza la ventana')
const r = await (await post('/api/calificar', { seleccion: [2, 4, 6, 14], mensaje: 'PRUEBA SINTETICA W17: mensaje de quien usa un nombre ajeno.', asistencia: 'ninguna', conv: c.id })).json()
ok(r.registrado && Boolean(r.codigo), `entrega y recibe un código real (${r.codigo})`)
ok(r.constancia.includes(NOMBRE), 'la constancia lleva el nombre ajeno')
ok(AVISO.test(r.constancia), 'la constancia dice que el nombre lo escribió quien abrió la ventana y que Criba no lo comprobó')
ok(!/garantiza[^.]{0,80}enlace del despacho/i.test(r.constancia), 'la constancia ya no "garantiza" que el enlace era del despacho')
ok(AVISO.test(r.corto || ''), 'el texto corto de WhatsApp también lo dice')
const v = texto(await (await fetch(`${base}/verificar?c=${r.codigo}`)).text())
ok(/Registrado por Criba/.test(v) && v.includes(NOMBRE), '/verificar sirve el código con el nombre ajeno')
ok(AVISO.test(v), '/verificar dice que el nombre lo escribió quien abrió la ventana y que Criba no lo comprobó')
const e = texto(await (await fetch(`${base}/estado?id=${c.id}`)).text())
ok(AVISO.test(e), '/estado también lo dice')
console.log(`\n${n - fallas} de ${n}${fallas ? ' — ' + fallas + ' fallan' : ''} · ${base} · ${new Date().toISOString()}`)
process.exit(fallas ? 1 : 0)
