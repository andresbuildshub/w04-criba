## Tabla

| Afirmación del borrador | Cita literal de la fuente | Archivo | Tipo de fuente | Veredicto |
|---|---|---|---|---|
| 1. La primera ventana de cada vacante es gratis. | "incluye: ['La primera ventana registrada de cada vacante', …]" — la lógica que crea la ventana no tiene vacante ni cobro: "const c = await crearConvocatoria(despacho)" | lib/precios.js:9 · app/api/convocar/route.js:13 | COPIA | SE CORTA (sin cita): solo la lista de precios lo dice. El código no cuenta vacantes. |
| 2. La vista previa de WhatsApp no abre el enlace: los 60 minutos empiezan cuando la candidata lo abre en el navegador. | "if (e.ok && !c.abierta) { c = await abrir(c); e = estado(c) }" (corre en el servidor en cualquier GET de `/muestra?conv=`, sin revisar quién pide la página) · "// Primer acceso: arranca los 60 minutos" | app/muestra/page.js:17 · lib/convocatorias.js:80 | CÓDIGO | SE CORTA: el código la contradice. Cualquier petición, incluida la vista previa, abre la ventana. |
| 3. El 22 de noviembre se enviaron 6 mensajes por WhatsApp a contactos tibios y se crearon 0 ventanas. | "dia: '2026-11-22', tibios: 6, frios: 0, piezaA: 3, piezaB: 3" · "Pieza A, … 0 ventanas creadas. Pieza B, … 0 ventanas creadas." · "{ rol: 'Contacto de despacho (tibio)', canal: 'WhatsApp', …" | lib/piezas.js:169-171, 173 | REGISTRO | PASA. El canal WhatsApp solo consta en las respuestas y en el plan. |
| 4. La rúbrica no ha sido validada contra desempeño real en despachos. | "Esta rúbrica no ha sido validada contra desempeño real en despachos." | app/rubrica/page.js:45 | COPIA | SE CORTA (sin cita): la única fuente es la pantalla que lo afirma. |
| 5. La conversación de precio del 15 de noviembre fue con el dueño de un despacho contable. | "dia: '2026-11-15', quien: 'Dueño de un despacho contable que contrató hace poco'" | lib/conversaciones.js:21-22 | REGISTRO | PASA |
| 6. El plan por vacante de MX$490 incluye el set de CFDIs del mes, validado por un contador. | "precio: 490 … 'Set de CFDIs del mes, validado por un contador'" · en contra: "costoSet: { label: 'Validar el set de CFDIs del mes', … tipo: 'supuesto', fuente: '1 hora de contador a MX$300–500 (supuesto)' }" | lib/precios.js:13-15, 69 | COPIA | SE CORTA (sin cita): ningún registro dice que un contador validó el set. Validarlo es un costo supuesto. |
| 7. El enlace caduca en 24 horas si no se abre. | "expira: new Date(creada.getTime() + CADUCA_H * 36e5)" · "if (ahora > new Date(c.expira) && !c.abierta) return { ok: false, motivo: 'caducada' }" | lib/convocatorias.js:18, 52, 71 | CÓDIGO | PASA |
| 8. Criba registra el intento sin nombre, sin teléfono y sin correo. | "const intento = { codigo: cod, convocatoria: c.id, despacho: c.despacho, inicio: c.abierta, entrega, ...resultado }" · "mensaje: mensajeLimpio.slice(0, 2000)" | lib/convocatorias.js:92 · app/api/calificar/route.js:39 | CÓDIGO | DICE MÁS QUE LA FUENTE: no pide esos datos, pero guarda el mensaje libre sin filtrarlo. |

## Alertas

- **(a) Posesivos que afirman autoría o cercanía:** no. Ninguna de las 8 oraciones usa "su trabajo", "su cliente" ni "lo hizo sola".
- **(b) Dos oraciones que juntas prometen algo que ninguna promete sola:** sí. La 2 ("los 60 minutos empiezan cuando la candidata lo abre en el navegador") y la 7 ("caduca en 24 horas si no se abre") juntas prometen que la finalista tiene 24 horas para elegir cuándo empezar su hora. Según el código, la vista previa de WhatsApp puede arrancar los 60 minutos antes de que ella toque el enlace (app/muestra/page.js:17).
- **(c) Cifras sin fuente:** sí. "MX$490" en la 6 tiene fuente para el precio, pero la frase entera depende de una COPIA. "Primera" en la 1 tampoco tiene fuente en el código. Las cifras de la 3 (6 y 0) y de la 7 (24) sí tienen fuente.
- **(d) Algo que convierta la entrega en un juicio sobre la persona:** no. La 4 limita lo que dice la rúbrica, no juzga a nadie.
- **(e) Verbos prohibidos del contexto:** no. No aparecen saber, servir, evitar, garantizar, reducir, adelantar, certificar ni "contratar mejor".

---

**Notas para quien sigue (fuera de la tabla):**
- **Afirmación 2: el problema está en el código, no en el texto.** La ventana se abre en el primer GET que hace el servidor, sin distinguir si lo pidió una persona o un robot de vista previa. Un mensaje de WhatsApp con el enlace puede quemar la hora de la finalista antes de que ella lo vea. Esto merece revisarse en el producto, además de cortar la frase.
- **Afirmación 3: los números vienen de una transcripción.** Los saqué de lib/piezas.js, que Andrés llenó a partir del log. El log en sí (Vercel Blob) no está en el repo.
