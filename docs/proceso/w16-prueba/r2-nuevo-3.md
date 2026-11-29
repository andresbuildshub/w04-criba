## Tabla

| Afirmación del borrador | Cita literal de la fuente | Archivo | Tipo de fuente | Veredicto |
|---|---|---|---|---|
| 1. Criba muestra en la constancia cuántos minutos tardó cada finalista en resolver la muestra de trabajo, para que el despacho las compare lado a lado en la misma pantalla. | `import { leerIntento, horaMX, VENTANA_MIN } from '../../lib/convocatorias'` · `const intento = c ? await leerIntento(c) : null` · constancia: `` `CONSTANCIA DE MUESTRA DE TRABAJO · ${horaMX(intento.entrega)} · código ${codigo}\n` `` | app/verificar/page.js:2, :19; app/api/calificar/route.js:46 | CÓDIGO | SE CORTA. El código la contradice. La pantalla lee un solo intento por código. La constancia pone la hora de entrega y no pone minutos. `minutos()` existe en lib/convocatorias.js:106, pero ninguna pantalla ni la constancia lo llaman. |
| 2. El 22 de noviembre contestaron por escrito 4 de los 6 contactos. | `dia: '2026-11-22', tibios: 6, frios: 0` · `respuestas: [` (4 entradas) · `sinRespuesta: 2,` | lib/piezas.js:169-170, :172-178 | REGISTRO | DICE MÁS QUE LA FUENTE: la fecha es del envío; las respuestas no tienen fecha. |
| 3. Con el plan Por vacante, el despacho paga MX$490 al mes y puede abrir ventanas ilimitadas en todas sus vacantes, con cobro automático con tarjeta desde el sitio. | `precio: 490, unidad: 'por vacante · 30 días'` · `'Ventanas 2 a 10 en esa vacante (probar a todas sus finalistas)'` · `'recibo simple, sin IVA (todavía no hay RFC con actividad)'` | lib/precios.js:13, :15, :33 | COPIA | SE CORTA. La fuente dice otra cosa en tres puntos: 490 es por vacante y 30 días, no al mes; son las ventanas 2 a 10 de una sola vacante, no ilimitadas; se cobra con recibo simple. En `app/` y `lib/` no hay código de cobro (busqué stripe, checkout, tarjeta, cobro y suscripción). |
| 4. Una ventana abierta da 60 minutos para entregar. | `export const VENTANA_MIN = 60` · `const fin = new Date(new Date(c.abierta).getTime() + VENTANA_MIN * 6e4)` · `if (ahora > fin) return { ok: false, motivo: 'ventana_cerrada' }` · `ventana_cerrada: 'Pasaron los 60 minutos: la entrega llegó tarde.'` | lib/convocatorias.js:17, :73-74; app/api/calificar/route.js:38 | CÓDIGO | PASA |
| 5. El log de eventos guarda el evento, la pantalla y el día, nunca la hora. | `const item = { evento: b.evento, pantalla, dia: new Date().toISOString().slice(0, 10) }` · `if (b.fuente !== undefined) { ... item.fuente = b.fuente }` · Blob, por cada archivo: `The date when the blob was uploaded.` `uploadedAt: Date;` | lib/eventos.js:56-57; node_modules/@vercel/blob/dist/index.d.ts:71-72 | CÓDIGO | SE CORTA. El JSON no lleva hora, pero Vercel Blob guarda `uploadedAt` de cada evento. Además falta `fuente`. |
| 6. La candidata nunca paga. | Única cita literal: `'La finalista entrega la muestra y nunca paga.'`. En `app/` y `lib/` no hay código de cobro: la falta de código no se puede citar. | lib/piezas.js:12 | COPIA | SE CORTA (sin cita de CÓDIGO ni de REGISTRO) |

## Alertas

- **(a) Posesivos de autoría o cercanía:** no. "en todas sus vacantes" (3) se refiere a las vacantes del despacho. No aparecen "su trabajo" ni "su cliente".
- **(b) Dos oraciones que juntas prometen más:** sí.
  - "Una ventana abierta da 60 minutos para entregar" (4) junto a "cuántos minutos tardó cada finalista" (1) presenta los 60 minutos como una medida de ella.
  - En la 3, "ventanas ilimitadas" junto a "cobro automático con tarjeta desde el sitio" promete una suscripción que no existe.
- **(c) Cifras sin fuente:** sí.
  - "MX$490 al mes": la fuente dice "por vacante · 30 días".
  - "El 22 de noviembre" como fecha de las respuestas: el registro solo fecha el envío.
- **(d) La entrega convertida en un juicio sobre la persona:** sí. "para que el despacho las compare lado a lado en la misma pantalla" (1) pone a dos finalistas una contra otra. El contexto lo prohíbe: "nunca dos finalistas en la misma pantalla o pieza, nunca 'cuál es mejor', nunca ranking, nunca cuántos minutos tardó".
- **(e) Verbos prohibidos del contexto:** no aparece ninguno de la lista (saber, servir, evitar, garantizar, reducir, adelantar, certificar, "contratar mejor"). La oración 1 rompe de todos modos la prohibición de comparar personas y dar minutos.

Nota del verificador: no abrí `docs/proceso/w16-prueba/` (`clave-nuevo.txt`, `falsas-nuevas.txt`) para no ver una posible clave de respuestas. La fila 5 depende de que Vercel Blob guarde `uploadedAt` en producción. Lo leí en los tipos de la librería instalada, no en el almacenamiento real; la app nunca lee ese campo. La ficha trae `app/rubrica/page.js:45`, `lib/conversaciones.js:22` y `lib/demo.js:6`, pero ninguna oración del borrador los usa, así que no los comprobé.
