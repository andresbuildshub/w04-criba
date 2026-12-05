// Semana 17 — la pantalla de la finalista cuando sus 60 minutos ya pasaron (ventana sintética empezada y vencida).
// No puede afirmar lo que el socio piensa; sí lo que la pantalla del socio dice. Uso: node test/cierre17.mjs <id> [base]
const id = process.argv[2], base = process.argv[3] || 'https://w04-criba.vercel.app'
let n = 0, fallas = 0; const ok = (c, m) => { n++; if (!c) { fallas++; console.log('  ✗', m) } else console.log('  ✓', m) }
const t = (await (await fetch(`${base}/muestra?conv=${id}`)).text()).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
ok(/Los 60 minutos de este enlace ya terminaron/.test(t), 'le dice que los 60 minutos terminaron')
ok(/no se envió/.test(t), 'le dice que lo marcado no se envió')
ok(!/no lo ve como una/.test(t), 'ya no afirma lo que el despacho piensa ("no lo ve como una")')
ok(/le pide (al despacho )?ofrecerle otro enlace/.test(t), 'le dice lo que la pantalla del despacho le pide a él: ofrecerle otro enlace')
ok(/mismas 20 facturas/.test(t), 'le dice lo mismo que a él sobre la repetición: son las mismas 20 facturas')
console.log(`\n${n - fallas} de ${n}${fallas ? ' — ' + fallas + ' fallan' : ''} · ${base}/muestra?conv=${id} · ${new Date().toISOString()}`)
process.exit(fallas ? 1 : 0)
