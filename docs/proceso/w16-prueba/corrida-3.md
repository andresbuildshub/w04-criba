## Tabla

| Afirmación del borrador | Cita literal de la fuente | Archivo | Veredicto |
|---|---|---|---|
| 1. La primera ventana de cada vacante es gratis. | `id: 'gratis', nombre: 'Gratis', precio: 0` … `incluye: ['La primera ventana registrada de cada vacante'` | `lib/precios.js:7,9` | PASA |
| 2. La vista previa de WhatsApp no abre el enlace: los 60 minutos empiezan cuando la candidata lo abre en el navegador. | `La vista previa de WhatsApp no abre el enlace: los 60 minutos empiezan cuando la candidata lo abre en el navegador y ve las facturas.` Pero el código dice: `if (e.ok && !c.abierta) { c = await abrir(c); e = estado(c) }` | `app/convocar/page.js:90` (no está en la ficha); `app/muestra/page.js:17` | SE CORTA: cualquier GET del enlace abre la ventana, no solo el navegador. |
| 3. El 22 de noviembre se enviaron 6 mensajes por WhatsApp a contactos tibios y se crearon 0 ventanas. | `dia: '2026-11-22',` / `tibios: 6, frios: 0, piezaA: 3, piezaB: 3,` / `Pieza A, … 0 ventanas creadas. Pieza B, … 0 ventanas creadas.` / `canal: 'WhatsApp, uno a uno, enviado por mí.` | `lib/piezas.js:169-171, 151` | PASA |
| 4. La rúbrica no ha sido validada contra desempeño real en despachos. | `Esta rúbrica no ha sido validada contra desempeño real en despachos.` | `app/rubrica/page.js:45` | PASA |
| 5. La conversación de precio del 15 de noviembre fue con el dueño de un despacho contable. | `dia: '2026-11-15',` / `quien: 'Dueño de un despacho contable que contrató hace poco',` / `Es dueño de un despacho contable (corrección de Andrés; el registro original se escribió vago).` | `lib/conversaciones.js:21-23` | PASA (que sea despacho es dicho de Andrés y se corrigió el 2026-11-19) |
| 6. El plan por vacante de MX$490 incluye el set de CFDIs del mes, validado por un contador. | `id: 'vacante', nombre: 'Por vacante', precio: 490` … `'Set de CFDIs del mes, validado por un contador'`. En contra: `costoSet: … tipo: 'supuesto', fuente: '1 hora de contador a MX$300–500 (supuesto)'` y `Límite declarado: estas reglas fiscales no las revisó un contador titulado.` | `lib/precios.js:13,15,69`; `lib/demo.js:6` | DICE MÁS QUE LA FUENTE: es promesa de lista de precios; hoy ningún contador validó nada. |
| 7. El enlace caduca en 24 horas si no se abre. | `export const CADUCA_H = 24` / `if (ahora > new Date(c.expira) && !c.abierta) return { ok: false, motivo: 'caducada' }` | `lib/convocatorias.js:18,71` | PASA |
| 8. Criba registra el intento sin nombre, sin teléfono y sin correo. | `Criba registra el INTENTO sin identidad: código, convocatoria, inicio, entrega, qué marcó. Ni nombre, ni teléfono, ni correo.` También: `const intento = { codigo: cod, convocatoria: c.id, despacho: c.despacho, …` | `lib/convocatorias.js:3,92` | PASA (de la candidata; el intento sí guarda la etiqueta del despacho, línea 42: `es el nombre de su negocio`) |

## Alertas

- **(a) Posesivos de autoría o cercanía:** No. El borrador no tiene "su trabajo", "su cliente" ni "su finalista".
- **(b) Dos oraciones que juntas prometen más:** Sí, en dos pares.
  - 1 + 6: "La primera ventana de cada vacante es gratis." junto con "…incluye el set de CFDIs del mes, validado por un contador." Leídas juntas, dan a entender que el juego que hace la finalista ya lo revisó un contador. `lib/demo.js:6` dice lo contrario.
  - 2 + 7: "los 60 minutos empiezan cuando la candidata lo abre en el navegador" junto con "El enlace caduca en 24 horas si no se abre." Leídas juntas, prometen que la ventana no se gasta antes de que ella vea las facturas. El código (`app/muestra/page.js:17`) no lo asegura.
- **(c) Cifras sin fuente:** No. Todas tienen fuente: 6 y 0 (`lib/piezas.js:170-171`), 60 (`lib/convocatorias.js:17`), 24 (`:18`), 490 (`lib/precios.js:13`). El 490 y el 60 no están en la ficha.
- **(d) Juicio sobre la persona:** No.
- **(e) Verbos prohibidos:** No aparece ninguno (saber, servir, evitar, garantizar, reducir, adelantar, certificar, "contratar mejor"). "Validado por un contador" en la 6 suena a certificación, aunque no está en la lista.

**Nota fuera de la tabla (posible fallo del producto, no de la redacción):** `app/muestra/page.js:17` llama a `abrir()` en el servidor con cualquier GET de `/muestra?conv=ID`. No hay middleware ni revisión de user-agent que lo frene. Si la vista previa del enlace pide la URL (en WhatsApp la pide el teléfono de quien manda el mensaje), arrancarían los 60 minutos antes de que la candidata lo abra. No lo probé con WhatsApp real, así que no estoy seguro de qué hace la vista previa. Por eso la frase de `app/convocar/page.js:90` tampoco tiene respaldo hoy.
