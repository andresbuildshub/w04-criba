## Tabla

| Afirmación del borrador | Cita literal de la fuente | Archivo | Tipo de fuente | Veredicto |
|---|---|---|---|---|
| titular: «Antes de la oferta» | Sin cita. Ningún código ni registro conoce una oferta, y ninguna ventana fue abierta por este público. | — | — | SE CORTA (sin cita) |
| titular: «qué facturas marcó su finalista y cuáles se le fueron» | `<li>Encontró <b>{intento.aciertos.length} de 4</b>: {intento.aciertos.map(i => TIPO[i]).join('; ') \|\| 'ninguno'}.</li>` · `Se le fue: <b>{intento.omitidos.length ? intento.omitidos.map(i => TIPO[i]).join('; ') : 'ninguno'}</b>` | `app/verificar/page.js` | CÓDIGO | PASA |
| cuerpo: «Su finalista abre un enlace de un solo uso, con 60 minutos» | `if (c.entregada) return { ok: false, motivo: 'ya_entregada' }` · `const fin = new Date(new Date(c.abierta).getTime() + VENTANA_MIN * 6e4)` · `export const VENTANA_MIN = 60` | `lib/convocatorias.js` | CÓDIGO | PASA |
| cuerpo: «Después usted ve…» (que quien abrió la ventana ve la entrega) | `const intento = c ? await leerIntento(c) : null` · `if (!/^[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(k)) return null` · en `/estado`: `La candidata tiene la constancia y el código; cuando se lo mande, ábralo en` | `app/verificar/page.js`, `lib/convocatorias.js`, `app/estado/page.js` | CÓDIGO | DICE MÁS QUE LA FUENTE: solo ve si la finalista le manda el código. |
| cuerpo: «cuántas de las 4 facturas mal clasificadas encontró» | `export const ERRORES_IDS = CFDIS.filter(c => c.error).map(c => c.id)   // [2, 4, 6, 14]` · `Encontró <b>{intento.aciertos.length} de 4</b>` | `lib/muestra.js`, `app/verificar/page.js` | CÓDIGO | PASA |
| cuerpo: «cuáles se le fueron» | `intento.omitidos.map(i => TIPO[i]).join('; ')` | `app/verificar/page.js` | CÓDIGO | PASA |
| cuerpo: «cuántas marcó de más» | `Marcó de más (estaba bien): <b>{intento.falsos.length}</b>` | `app/verificar/page.js` | CÓDIGO | PASA |
| cuerpo: «lo que le escribió al cliente del ejercicio» | `<p className="mt-2 whitespace-pre-wrap text-neutral-200">«{intento.mensaje}»</p>` · `mensaje: mensajeLimpio.slice(0, 2000)` | `app/verificar/page.js`, `app/api/calificar/route.js` | CÓDIGO | PASA |
| cuerpo: «La pantalla no dice que sea apta» | Única cita a favor: `Lo que esto NO dice: que esté certificada, que sea apta, que lo escribió sola, ni cómo va a trabajar.` En contra, misma pantalla: `{intento.aprobado ? 'Pasó' : 'No pasó'} la regla (3 o más, a lo sumo una de más).` | `app/verificar/page.js` | COPIA | SE CORTA: la fuente es la pantalla que hace la afirmación, y el código muestra «Pasó / No pasó». |
| cuerpo: «el ejercicio es de un despacho» | El borrador cita `despacho: 'Despacho de demostración'`, que es la demostración y no el ejercicio. En el ejercicio, «despacho» es la etiqueta que escribe quien abre: `const c = { id, despacho, creada: creada.toISOString(), …}` · `Muestra de trabajo del despacho {despacho}` | `lib/demo.js`, `lib/convocatorias.js`, `app/muestra/Empezar.js` | CÓDIGO | DICE MÁS QUE LA FUENTE: cita la demostración; en el ejercicio «despacho» es etiqueta. |
| cuerpo: «con un cliente inventado» | `export const CLIENTE = { nombre: 'Ferretería El Tornillo, S.A. de C.V.', rfc: 'FET010203AB1', periodo: 'agosto 2026' }` · `// Cliente ficticio: "Ferretería El Tornillo, S.A. de C.V." (RFC inventado FET010203AB1).` | `lib/muestra.js` | CÓDIGO | PASA (con esta cita, no con la de `lib/demo.js` del borrador) |
| cuerpo: «Criba no tiene registro de ningún contador general» | Única conversación (2026-11-15, seguimiento 2026-11-29): `quien: 'Dueño de un despacho contable que contrató hace poco'` · envío 2026-11-22: `tibios: 6, frios: 0, piezaA: 3, piezaB: 3` · las cuatro respuestas: `rol: 'Contacto de despacho (tibio)'` | `lib/conversaciones.js`, `lib/piezas.js` (`PRUEBA.envio`) | REGISTRO | PASA |
| pregunta: «¿Eso se parece a lo que hace un auxiliar en su área: sí o no?» | No afirma nada. | — | — | No aplica (pregunta) |
| siguiente_paso: «En `/lectura` lee una entrega inventada» | `return <Lectura t={PIEZAS.a.textos} noDice={PIEZAS.a.noDice}><Entrega e={DEMO_ENTREGA} cliente={DEMO_CLIENTE} /></Lectura>` · `quien: 'Finalista de demostración (no existe)'` | `app/lectura/page.js`, `lib/demo.js` | CÓDIGO | PASA |
| siguiente_paso: «sin abrir nada» | Sin cita que lo sostenga. La página registra la visita: `useEffect(() => { registrar('lectura_vista', 'lectura'); if (fuenteActual()) registrar('llegada', 'lectura') }, [])` | `app/lectura/Lectura.js` | CÓDIGO | SE CORTA (sin cita) |
| siguiente_paso: duración (el encargo pide «en 3 minutos»; el borrador la dejó PENDIENTE) | Ningún archivo dice 3. Lo único que hay: `title: 'Criba — lea una entrega (2 minutos)'` | `app/lectura/page.js` | COPIA | SE CORTA (sin cita) si se escribe «3 minutos»; «2 minutos» solo tiene fuente COPIA. |

## Alertas

**(a) Posesivos que afirman autoría o cercanía: sí.** «Su finalista abre un enlace de un solo uso». El código no registra quién abre el enlace: `// Criba registra el INTENTO sin identidad: código, convocatoria, inicio, entrega, qué marcó. Ni nombre, ni teléfono, ni correo.` (`lib/convocatorias.js`). «Su finalista» viene de la promesa fija del contexto, pero unido a «abre» afirma quién lo hizo. «Su área», en la pregunta, no afirma autoría.

**(b) Dos oraciones que juntas prometen algo que ninguna promete sola: sí.** «Su finalista abre un enlace de un solo uso, con 60 minutos. Después usted ve cuántas…». Juntas dicen que la entrega le llega sola. El código pide el código de 8 caracteres, que tiene ella: «La candidata tiene la constancia y el código; cuando se lo mande, ábralo en verificar» (`app/estado/page.js`).

**(c) Cifras sin fuente: no.** «60 minutos» y «las 4» tienen fuente en código. Falta otra cosa: ninguna lleva etiqueta (medido, supuesto o inventado), que la regla de voz 2 exige. La duración del `siguiente_paso` sigue sin cifra con fuente válida.

**(d) Algo que convierta la entrega en un juicio sobre la persona: sí.** «La pantalla no dice que sea apta». La pantalla que él abriría muestra un veredicto: `{intento.aprobado ? 'Pasó' : 'No pasó'} la regla (3 o más, a lo sumo una de más)`. El mensaje le dice que no hay juicio y la pantalla le enseña uno.

**(e) Verbos prohibidos del contexto: no.** No aparece saber, servir, evitar, garantizar, reducir, adelantar ni certificar. Aparte: «encontró» no está en la lista de verbos de la regla de voz 1 (marcó, se le fue, escribió, entregó), aunque es el verbo que usa el código de la pantalla.

**Fuera de las cinco, visto al abrir los archivos:**
- `/lectura` le habla a otro público: `Serie 1 · Lea una entrega · para socios de despacho` (`app/lectura/Lectura.js`). El contexto prohíbe «socio» y «su despacho» para este lector.
- La pantalla que vería su finalista diría `Muestra de trabajo del despacho {despacho}` con el nombre de su empresa (`app/muestra/Empezar.js`).
- `/verificar` se titula `Para dueños de despacho · 30 segundos`.
