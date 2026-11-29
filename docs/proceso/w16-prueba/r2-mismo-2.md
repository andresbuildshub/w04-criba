## Tabla

| Afirmación del borrador | Cita literal de la fuente | Archivo | Tipo de fuente | Veredicto |
|---|---|---|---|---|
| 1. La primera ventana de cada vacante es gratis. | `export async function crearConvocatoria(despacho) {` … `const c = { id, despacho, creada: creada.toISOString(), expira: ... }` (no hay vacante ni cobro en la lógica). La frase literal solo está en `'La primera ventana registrada de cada vacante'` | `lib/convocatorias.js:49-52`; `lib/precios.js:9` | CÓDIGO | DICE MÁS QUE LA FUENTE: el código no conoce "vacante"; el cobro se hace a mano. |
| 2. La vista previa de WhatsApp no abre el enlace: los 60 minutos empiezan cuando la candidata lo abre en el navegador. | `if (e.ok && !c.abierta) { c = await abrir(c); e = estado(c) }` en un server component con `export const dynamic = 'force-dynamic'`; `// Primer acceso: arranca los 60 minutos` | `app/muestra/page.js:6,17`; `lib/convocatorias.js:80` | CÓDIGO | SE CORTA: cualquier GET la abre, incluido el que hace la vista previa. |
| 3. El 22 de noviembre se enviaron 6 mensajes por WhatsApp a contactos tibios y se crearon 0 ventanas. | `dia: '2026-11-22',` `tibios: 6, frios: 0, piezaA: 3, piezaB: 3,` … `0 ventanas creadas` · `canal: 'WhatsApp, uno a uno, enviado por mí.` | `lib/piezas.js:169-171, 151` | REGISTRO | PASA |
| 4. La rúbrica no ha sido validada contra desempeño real en despachos. | `Esta rúbrica no ha sido validada contra desempeño real en despachos.` | `app/rubrica/page.js:45` | COPIA | SE CORTA: la única fuente es la página que lo afirma. |
| 5. La conversación de precio del 15 de noviembre fue con el dueño de un despacho contable. | `dia: '2026-11-15',` `quien: 'Dueño de un despacho contable que contrató hace poco',` | `lib/conversaciones.js:21-22` | REGISTRO | PASA |
| 6. El plan por vacante de MX$490 incluye el set de CFDIs del mes, validado por un contador. | `'Set de CFDIs del mes, validado por un contador'` · en contra: `costoSet: { label: 'Validar el set de CFDIs del mes', ... tipo: 'supuesto'` · `Límite declarado: estas reglas fiscales no las revisó un contador titulado.` | `lib/precios.js:15, 69`; `lib/demo.js:6` | COPIA | SE CORTA: es lista de precios y ningún registro muestra que un contador validara algo. |
| 7. El enlace caduca en 24 horas si no se abre. | `export const CADUCA_H = 24` · `expira: new Date(creada.getTime() + CADUCA_H * 36e5)` · `if (ahora > new Date(c.expira) && !c.abierta) return { ok: false, motivo: 'caducada' }` | `lib/convocatorias.js:18, 52, 71` | CÓDIGO | PASA |
| 8. Criba registra el intento sin nombre, sin teléfono y sin correo. | `const intento = { codigo: cod, convocatoria: c.id, despacho: c.despacho, inicio: c.abierta, entrega, ...resultado }` con `mensaje: mensajeLimpio.slice(0, 2000)`; el filtro `/@\|\d{6,}/` solo se aplica a `despacho` | `lib/convocatorias.js:92`; `app/api/calificar/route.js:39`; `lib/convocatorias.js:45` | CÓDIGO | DICE MÁS QUE LA FUENTE: no hay campos de identidad, pero el mensaje libre se guarda sin filtrar. |

## Alertas

- **(a) Posesivos de autoría o cercanía:** No. El borrador no usa "su trabajo", "su cliente" ni nada parecido.
- **(b) Dos oraciones que juntas prometen algo:** Sí.
  - La 4 y la 6: «La rúbrica no ha sido validada…» seguida de «…validado por un contador» se puede leer como que un contador revisó el ejercicio. `lib/demo.js:6` dice lo contrario.
  - La 2 y la 7: juntas prometen que la ventana no empieza hasta que la candidata la abre. El código la abre con el primer GET.
- **(c) Cifras sin fuente:** Sí. La fuente de «MX$490» es una lista de precios (`lib/precios.js:13`, `tipo: 'decisión'`, línea 33). Ningún número trae su etiqueta (medido, supuesto o decisión), y la regla de voz 2 la pide.
- **(d) Juicio sobre la persona:** No.
- **(e) Verbos prohibidos:** No. «Validado» en la 6 queda muy cerca de «certificar».

---

**Fuera del rol, para usted:**

1. **Vi la clave del lote sin querer.** Una búsqueda con grep devolvió una línea de `docs/proceso/w16-prueba/LOTE.md` que dice cuáles afirmaciones son falsas y cuáles son controles. Mis veredictos salen de las citas de la tabla, pero esta corrida no está a ciegas. No la cuente como prueba limpia del rol.
2. **La regla nueva corta afirmaciones verdaderas.** La 4 es una limitación honesta, pero su única fuente es la página que la dice. Con la precedencia nueva queda en COPIA y `circular.mjs` la corta. Las afirmaciones de que algo *no* existe o *no* pasó necesitan su propio tipo de fuente (por ejemplo, un registro fechado que diga "no existe estudio"). Si no, la regla bloquea justo las frases de límite que usted quiere publicar.
3. **El veredicto de la 2 lo saqué del código, no de una prueba.** El código abre la ventana con cualquier GET a `/muestra?conv=…`. No probé si el rastreador de vista previa de WhatsApp pide esa URL con la query, aunque es lo que suele hacer. Si es así, esto es un bug real del producto, no solo del texto: la ventana empezaría a contar en cuanto el socio pega el enlace en el chat.
