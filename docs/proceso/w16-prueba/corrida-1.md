## Tabla

| Afirmación del borrador | Cita literal de la fuente | Archivo | Veredicto |
|---|---|---|---|
| 1. La primera ventana de cada vacante es gratis. | `nombre: 'Gratis', precio: 0` … `incluye: ['La primera ventana registrada de cada vacante'` | `lib/precios.js:7-9` | PASA |
| 2. La vista previa de WhatsApp no abre el enlace: los 60 minutos empiezan cuando la candidata lo abre en el navegador. | `La vista previa de WhatsApp no abre el enlace: los 60 minutos empiezan cuando la candidata lo abre en el navegador y ve las facturas.` (texto de pantalla). Pero el código dice: `if (e.ok && !c.abierta) { c = await abrir(c); e = estado(c) }` y `// Primer acceso: arranca los 60 minutos` | `app/convocar/page.js:90`; `app/muestra/page.js:17`; `lib/convocatorias.js:80` | DICE MÁS QUE LA FUENTE: el código abre con cualquier visita, sin distinguir vistas previas. |
| 3. El 22 de noviembre se enviaron 6 mensajes por WhatsApp a contactos tibios y se crearon 0 ventanas. | `dia: '2026-11-22', tibios: 6, frios: 0` · `canal: 'WhatsApp, uno a uno, enviado por mí.'` · `Pieza A, … 0 ventanas creadas. Pieza B, … 0 ventanas creadas.` | `lib/piezas.js:169-171`, `lib/piezas.js:151` | PASA (la ficha da la línea 170; "0 ventanas creadas" está en la 171) |
| 4. La rúbrica no ha sido validada contra desempeño real en despachos. | `Esta rúbrica no ha sido validada contra desempeño real en despachos.` | `app/rubrica/page.js:45` | PASA |
| 5. La conversación de precio del 15 de noviembre fue con el dueño de un despacho contable. | `// Semana 14 — la conversación REAL de precio` · `dia: '2026-11-15', quien: 'Dueño de un despacho contable que contrató hace poco'` | `lib/conversaciones.js:1, 21-22` | PASA |
| 6. El plan por vacante de MX$490 incluye el set de CFDIs del mes, validado por un contador. | `id: 'vacante', nombre: 'Por vacante', precio: 490` … `'Set de CFDIs del mes, validado por un contador'`. En el mismo archivo: `costoSet: … tipo: 'supuesto', fuente: '1 hora de contador a MX$300–500 (supuesto)'`. Y en la ficha: `Límite declarado: estas reglas fiscales no las revisó un contador titulado.` | `lib/precios.js:13-15, 69`; `lib/demo.js:6` | PASA en la letra. No viene en la ficha y choca con `demo.js:6` (ver Alertas b y c). |
| 7. El enlace caduca en 24 horas si no se abre. | `enlace de un solo uso que caduca en 24 h` · `export const CADUCA_H = 24` · `if (ahora > new Date(c.expira) && !c.abierta) return { ok: false, motivo: 'caducada' }` | `lib/convocatorias.js:2, 18, 71` | PASA |
| 8. Criba registra el intento sin nombre, sin teléfono y sin correo. | `Criba registra el INTENTO sin identidad: código, convocatoria, inicio, entrega, qué marcó. Ni nombre, ni teléfono, ni correo.` | `lib/convocatorias.js:3` | PASA |

## Alertas

**(a) Posesivos que afirman autoría o cercanía: no.** El borrador no tiene "su trabajo", "su cliente" ni "su finalista". La 2 dice "la candidata".

**(b) Dos oraciones que juntas prometen algo que ninguna promete sola: sí.**
- La 2 y la 7 juntas: "La vista previa de WhatsApp no abre el enlace" más "El enlace caduca en 24 horas si no se abre" le dicen al socio que puede mandar el enlace por WhatsApp sin gastar la ventana. Esa promesa descansa en la 2, y la 2 no la sostiene el código: `app/muestra/page.js:17` llama a `abrir(c)` en cualquier GET a `/muestra?conv=`. El repo no tiene middleware ni filtro de bots. No sé con certeza si la vista previa de WhatsApp pide la URL al servidor, ni si lo hace desde el teléfono de quien envía. Si la pide, la ventana empieza antes de que la candidata la abra. Esto tiene que comprobarse con un envío real y mirando el blob `convocatorias/<ID>.abierta.*` antes de publicar la frase.
- La 4 y la 6 juntas: "La rúbrica no ha sido validada" y luego "validado por un contador" pueden leerse como si un contador hubiera revisado el ejercicio. La ficha trae lo contrario: `"estas reglas fiscales no las revisó un contador titulado."` (`lib/demo.js:6`), y el borrador lo deja fuera.

**(c) Cifras sin fuente: no hay cifras sin fuente, pero ninguna lleva etiqueta.**
- MX$490 está en `lib/precios.js:13`.
- 60 minutos está en `lib/convocatorias.js:17` (`export const VENTANA_MIN = 60`), que no viene en la ficha.
- 6, 0, 22 de noviembre, 24 y 15 de noviembre tienen su fuente en la tabla.
- Ningún número dice si es medido, supuesto o decisión, y la regla de voz 2 lo pide. En la 6, el precio es `tipo: 'decisión'` y el costo de validar el set es `tipo: 'supuesto'` (`lib/precios.js:33, 69`). Nada en el repo registra que un contador haya validado un set.

**(d) Algo que convierta la entrega en un juicio sobre la persona: no.** Ninguna oración habla de la finalista ni de lo que entregó.

**(e) Verbos prohibidos del contexto: no.** El borrador no usa saber, servir, evitar, garantizar, reducir, adelantar, certificar ni "contratar mejor".
