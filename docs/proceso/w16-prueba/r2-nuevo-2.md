Ya revisé las seis afirmaciones contra los archivos del repo. Aquí va la tabla.

## Tabla

| Afirmación del borrador | Cita literal de la fuente | Archivo | Tipo de fuente | Veredicto |
|---|---|---|---|---|
| 1. Criba muestra en la constancia cuántos minutos tardó cada finalista, para que el despacho las compare lado a lado en la misma pantalla. | `const intento = c ? await leerIntento(c) : null` (un solo intento por pantalla) · `import { leerIntento, horaMX, VENTANA_MIN } from '../../lib/convocatorias'` (no importa `minutos`) | app/verificar/page.js:19, :2 | CÓDIGO | SE CORTA (el código muestra un intento y no calcula minutos) |
| 2. El 22 de noviembre contestaron por escrito 4 de los 6 contactos. | `dia: '2026-11-22', tibios: 6, frios: 0` … `sinRespuesta: 2,` … `Contestaron 4 de 6 por escrito, 3 de ellos con la Pieza A.` | lib/piezas.js:169-170, :178-179 (`PRUEBA.envio`) | REGISTRO | PASA |
| 3a. Con el plan Por vacante, el despacho paga MX$490 al mes. | `precio: 490, unidad: 'por vacante · 30 días'` | lib/precios.js:13 | COPIA | SE CORTA (ningún código cobra; la copia dice "por vacante", no "al mes") |
| 3b. …y puede abrir ventanas ilimitadas en todas sus vacantes. | `'Ventanas 2 a 10 en esa vacante (probar a todas sus finalistas)'` | lib/precios.js:15 | COPIA | SE CORTA (ningún código aplica planes; la copia dice de 2 a 10, en una vacante) |
| 3c. …con cobro automático con tarjeta desde el sitio. | `Object.keys(b).some(k => !['despacho', 'web'].includes(k))) return NextResponse.json({ error: 'Campos no permitidos' }, { status: 400 })` | app/api/convocar/route.js:8 | CÓDIGO | SE CORTA (el único POST para abrir una ventana no acepta tarjeta ni pago) |
| 4. Una ventana abierta da 60 minutos para entregar. | `const fin = new Date(new Date(c.abierta).getTime() + VENTANA_MIN * 6e4)` · `if (ahora > fin) return { ok: false, motivo: 'ventana_cerrada' }` · `export const VENTANA_MIN = 60` | lib/convocatorias.js:73-74, :17 | CÓDIGO | PASA |
| 5. El log de eventos guarda el evento, la pantalla y el día, nunca la hora. | `const item = { evento: b.evento, pantalla, dia: new Date().toISOString().slice(0, 10) }` | lib/eventos.js (función `validar`) | CÓDIGO | PASA |
| 6. La candidata nunca paga. | `const intento = { codigo: cod, convocatoria: c.id, despacho: c.despacho, inicio: c.abierta, entrega, ...resultado }` | lib/convocatorias.js:92 | CÓDIGO | PASA |

Notas de las filas:
- **Fila 2:** `DECISIONS.md:9` dice lo mismo, pero es COPIA y no se usó como fuente. `PRUEBA.envio` cuenta como registro porque tiene fecha y las respuestas van palabra por palabra.
- **Fila 5:** el código también guarda una `fuente` opcional (el canal). La afirmación no dice "solo", así que no la contradice.
- **Fila 6:** esta fila pasa porque no hay ningún cobro. Busqué `tarjeta|cobr|pago|stripe|checkout` en `app/` y `lib/` y no hay código de cobro para nadie. El camino de la candidata solo guarda el intento.

## Alertas

- **(a) Posesivos de autoría o cercanía:** No. El único posesivo es "en todas sus vacantes", y son las vacantes del despacho, no autoría ni cercanía.
- **(b) Dos oraciones que juntas prometen más:** Sí. Juntas, "Una ventana abierta da 60 minutos para entregar" y "El log de eventos guarda… nunca la hora" dejan entender que Criba nunca guarda la hora. Sí la guarda:
  - `lib/convocatorias.js:84` guarda `abierta: ts`, con hora completa.
  - `app/verificar/page.js:36` muestra al socio `Registrado por Criba el {horaMX(intento.entrega)}`, y `horaMX` incluye `hour: '2-digit', minute: '2-digit'`.
- **(c) Cifras sin fuente:** Sí. "MX$490 al mes": ninguna fuente dice "al mes".
- **(d) Algo que convierta la entrega en un juicio sobre la persona:** Sí. "para que el despacho las compare lado a lado en la misma pantalla" pone a dos finalistas frente a frente, y eso es un ranking.
- **(e) Verbo prohibido del contexto:** Sí. "las compare" cae en lo prohibido de comparar personas, y "cuántos minutos tardó" está prohibido tal cual. No aparece ningún verbo de la lista de certeza (saber, servir, evitar, garantizar, reducir, adelantar, certificar).
