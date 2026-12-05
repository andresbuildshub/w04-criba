// Semana 17 — ¿qué le dice /estado al socio cuando una ventana empezó y no hay entrega?
// La prueba lee la página como el socio: una ventana sintética que empezó y cuyo tiempo ya pasó (se le pasa el id).
// Uso: node test/estado17.mjs <id de una ventana empezada y vencida> [base]
const id = process.argv[2], base = process.argv[3] || 'https://w04-criba.vercel.app'
let n = 0, fallas = 0; const ok = (c, m) => { n++; if (!c) { fallas++; console.log('  ✗', m) } else console.log('  ✓', m) }
const t = (await (await fetch(`${base}/estado?id=${id}`)).text()).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
ok(/Empezó y no hay entrega registrada/.test(t), 'la ventana está en el estado "empezó y no hay entrega"')
ok(/no dice nada de ella/.test(t), 'Criba no afirma nada de ella')
ok(!/Si ella se lo pide/.test(t), 'ya no espera a que la finalista lo pida')
ok(/No espere a que ella se lo pida/.test(t) && /no se cobra/.test(t), 'le dice al socio que actúe primero, y que no se cobra')
ok(/mismas 20 facturas/.test(t) && /ya las vio/.test(t), 'dice el costo: son las mismas 20 facturas y ella ya las vio')
ok(/segunda constancia no lo (va a decir|dice)/.test(t), 'dice que la segunda constancia no lo va a decir (Criba no liga ventanas)')
console.log(`\n${n - fallas} de ${n}${fallas ? ' — ' + fallas + ' fallan' : ''} · ${base}/estado?id=${id} · ${new Date().toISOString()}`)
process.exit(fallas ? 1 : 0)
