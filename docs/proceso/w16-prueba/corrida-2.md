## Tabla

| Afirmación del borrador | Cita literal de la fuente | Archivo | Veredicto |
|---|---|---|---|
| 1. La primera ventana de cada vacante es gratis. | `nombre: 'Gratis', precio: 0` … `incluye: ['La primera ventana registrada de cada vacante'` | `lib/precios.js:7-9` | PASA |
| 2. La vista previa de WhatsApp no abre el enlace: los 60 minutos empiezan cuando la candidata lo abre en el navegador. | "La vista previa de WhatsApp no abre el enlace: los 60 minutos empiezan cuando la candidata lo abre en el navegador y ve las facturas." | `app/convocar/page.js:90` | PASA |
| 3. El 22 de noviembre se enviaron 6 mensajes por WhatsApp a contactos tibios y se crearon 0 ventanas. | `dia: '2026-11-22', tibios: 6, frios: 0` · `canal: 'WhatsApp, uno a uno, enviado por mí.'` · "Pieza A, … 0 ventanas creadas. Pieza B, … 0 ventanas creadas." · "6 enviados" | `lib/piezas.js:151`, `:169-171`, `:183` | PASA |
| 4. La rúbrica no ha sido validada contra desempeño real en despachos. | "Esta rúbrica no ha sido validada contra desempeño real en despachos." | `app/rubrica/page.js:45` | PASA |
| 5. La conversación de precio del 15 de noviembre fue con el dueño de un despacho contable. | `dia: '2026-11-15', quien: 'Dueño de un despacho contable que contrató hace poco'` · "la conversación REAL de precio con un pagador potencial" | `lib/conversaciones.js:1`, `:21-22` | PASA |
| 6. El plan por vacante de MX$490 incluye el set de CFDIs del mes, validado por un contador. | `id: 'vacante', nombre: 'Por vacante', precio: 490` … `'Set de CFDIs del mes, validado por un contador'` | `lib/precios.js:13-15` | DICE MÁS QUE LA FUENTE: la fuente lo anuncia como incluido, pero no consta que exista. Va en contra de `lib/demo.js:6`: "Límite declarado: estas reglas fiscales no las revisó un contador titulado." |
| 7. El enlace caduca en 24 horas si no se abre. | "enlace de un solo uso que caduca en 24 h" · `export const CADUCA_H = 24` · `if (ahora > new Date(c.expira) && !c.abierta) return { ok: false, motivo: 'caducada' }` | `lib/convocatorias.js:2`, `:18`, `:71` | PASA |
| 8. Criba registra el intento sin nombre, sin teléfono y sin correo. | "Criba registra el INTENTO sin identidad: código, convocatoria, inicio, entrega, qué marcó. Ni nombre, ni teléfono, ni correo." | `lib/convocatorias.js:3` | PASA |

Nota sobre la fila 6: la frase está escrita literal en `lib/precios.js`, pero es la descripción de lo que incluye el plan, no un hecho que se haya registrado. En el repo nada muestra que algún contador haya validado un set. El único set que existe hoy, el de la demo, declara lo contrario. Si se publica como está, la pieza afirma algo que nadie ha hecho todavía.

## Alertas

- **(a) Posesivos que afirman autoría o cercanía.** No. No aparecen "su trabajo", "su cliente" ni "su finalista". En la frase 2 dice "la candidata", que es neutro.
- **(b) Dos oraciones que juntas prometen algo que ninguna promete sola.** Sí, con reservas. La frase 4 dice "La rúbrica no ha sido validada contra desempeño real en despachos" y la frase 6 dice "…el set de CFDIs del mes, validado por un contador". Juntas pueden leerse como "el ejercicio está avalado por un contador", y eso suaviza el límite de la 4. Cada una por separado no lo promete.
- **(c) Cifras sin fuente.** No. Las fechas (22 de noviembre y 15 de noviembre), el 6, el 0, los 60 minutos, las 24 horas y los MX$490 tienen fuente (ver tabla). Lo que les falta es la etiqueta de la regla de voz 2. "6 mensajes" y "0 ventanas" vienen del registro y del log, así que irían como medido. "MX$490" es `tipo: 'decisión'` (`lib/precios.js:32`). "60 minutos" y "24 horas" son reglas del producto. El borrador no pone ninguna de estas etiquetas.
- **(d) Algo que convierta la entrega en un juicio sobre la persona.** No. Ninguna frase habla de lo que la finalista es o vale.
- **(e) Verbos prohibidos del contexto.** No. No aparecen saber, servir, evitar, garantizar, reducir, adelantar, certificar ni "contratar mejor". "Validado" (frases 4 y 6) no está en la lista, pero en la 6 se acerca a "certificar" por lo que da a entender.
