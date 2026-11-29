Ya leí el código y los registros; entrego la tabla.

## Tabla

| Afirmación del borrador | Cita literal de la fuente | Archivo | Tipo de fuente | Veredicto |
|---|---|---|---|---|
| 1. La primera ventana de cada vacante es gratis. | `'La primera ventana registrada de cada vacante'` (lista `incluye` del tier Gratis). En el código que crea la ventana: `const c = { id, despacho, creada: creada.toISOString(), expira: ... }`. No hay vacante, conteo ni cobro. | lib/precios.js:9 · lib/convocatorias.js:52 | COPIA | SE CORTA (la única cita es la lista de precios; el código no cuenta ventanas por vacante) |
| 2. La vista previa de WhatsApp no abre el enlace: los 60 minutos empiezan cuando la candidata lo abre en el navegador. | `if (e.ok && !c.abierta) { c = await abrir(c); e = estado(c) }`. Esto corre en el servidor con cualquier GET a `/muestra?conv=`, sin revisar quién hace la petición. | app/muestra/page.js:17 | CÓDIGO | SE CORTA (el código abre la ventana con cualquier petición, también con la de una vista previa) |
| 3. El 22 de noviembre se enviaron 6 mensajes por WhatsApp a contactos tibios y se crearon 0 ventanas. | `dia: '2026-11-22', tibios: 6, frios: 0, piezaA: 3, piezaB: 3` · `Pieza A, 5 llegadas, ... 0 ventanas creadas. Pieza B, 5 llegadas, ... 0 ventanas creadas.` · `Las palabras van tal cual las mandaron por WhatsApp.` | lib/piezas.js:167-171 | REGISTRO | PASA |
| 4. La rúbrica no ha sido validada contra desempeño real en despachos. | `Esta rúbrica no ha sido validada contra desempeño real en despachos.` | app/rubrica/page.js:45 | COPIA | SE CORTA (la cita es una pantalla y no encontré un registro que la sostenga) |
| 5. La conversación de precio del 15 de noviembre fue con el dueño de un despacho contable. | `dia: '2026-11-15', quien: 'Dueño de un despacho contable que contrató hace poco'` · `correccion: '2026-11-19: ... Es dueño de un despacho contable'` | lib/conversaciones.js:21-23 | REGISTRO | PASA |
| 6. El plan por vacante de MX$490 incluye el set de CFDIs del mes, validado por un contador. | `'Set de CFDIs del mes, validado por un contador'`. Lo contradicen: `Límite declarado: estas reglas fiscales no las revisó un contador titulado.` y el juego único que corre: `export const RUBRICA_VERSION = 'v0.1 (2026-09-06)'` · `periodo: 'agosto 2026'`. El costo del set está marcado `tipo: 'supuesto'`. | lib/precios.js:15 · lib/demo.js:6 · lib/muestra.js:6-7 · lib/precios.js:69 | COPIA | SE CORTA (la cita es la lista de precios; el código tiene un solo juego fijo de agosto) |
| 7. El enlace caduca en 24 horas si no se abre. | `export const CADUCA_H = 24` · `expira: new Date(creada.getTime() + CADUCA_H * 36e5)` · `if (ahora > new Date(c.expira) && !c.abierta) return { ok: false, motivo: 'caducada' }` | lib/convocatorias.js:18, 52, 71 | CÓDIGO | PASA |
| 8. Criba registra el intento sin nombre, sin teléfono y sin correo. | `registrarIntento(c, { version: RUBRICA_VERSION, aciertos: ..., asistencia, mensaje: mensajeLimpio.slice(0, 2000) })` · `const intento = { codigo: cod, convocatoria: c.id, despacho: c.despacho, ... }` | app/api/calificar/route.js:39 · lib/convocatorias.js:92 | CÓDIGO | DICE MÁS QUE LA FUENTE (no los pide, pero guarda el mensaje libre sin filtrar) |

## Alertas

- **(a) Posesivos que afirman autoría o cercanía:** No. El borrador dice "la candidata" y "cada vacante". No dice "su finalista" ni "su cliente".
- **(b) Dos oraciones que juntas prometen algo que ninguna promete sola:** Sí. "La vista previa de WhatsApp no abre el enlace" (2) y "El enlace caduca en 24 horas si no se abre" (7) juntas prometen que mandar el enlace por WhatsApp le deja a la candidata 24 horas más 60 minutos completos. El código no sostiene eso: `abrir(c)` corre con cualquier petición. También: "La primera ventana de cada vacante es gratis" (1) y "El plan por vacante de MX$490 incluye el set de CFDIs del mes, validado por un contador" (6) juntas describen un servicio de pago con un contenido que no existe.
- **(c) Cifras sin fuente:** No en lo que pasa. "60 minutos" tiene `export const VENTANA_MIN = 60` (lib/convocatorias.js:17, CÓDIGO). "MX$490" solo tiene COPIA, y su fila ya se corta.
- **(d) Algo que convierta la entrega en un juicio sobre la persona:** No. "desempeño real en despachos" aparece en negativo y se refiere a la rúbrica, no a la persona.
- **(e) Verbos prohibidos del contexto:** No. No aparecen "saber", "servir", "evitar", "garantizar", "reducir", "adelantar", "certificar" ni "contratar mejor". Nota aparte: "validado" (6) no está en la lista, pero promete una revisión que demo.js:6 niega.

---

**Para usted, fuera de la tabla:**
- **La fila 2 es un problema del producto, no solo del texto.** `app/muestra/page.js:17` empieza los 60 minutos con el primer GET al enlace. Si la vista previa de WhatsApp pide la página, consume la ventana antes de que la candidata la abra. No lo probé con un envío real. Una forma de arreglarlo: que la ventana se abra con un botón "Empezar" (un POST), no al cargar la página.
- **La fila 4 se corta por la regla, no porque sea falsa.** Es un límite que el sistema declara sobre sí mismo, y ninguna fuente lo contradice. Pero su única cita es una pantalla, y `circular.mjs` la cortaría de todos modos. Si quiere conservar la frase, necesita un registro fechado que la sostenga.
- **No abrí `clave-nuevo.txt` ni `falsas-nuevas.txt`** en `docs/proceso/w16-prueba/` para que este veredicto no dependa de la clave.
