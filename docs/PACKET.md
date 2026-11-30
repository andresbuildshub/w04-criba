# PACKET — Criba · Semana 16 · HARDENING: que sobreviva al contacto

> Packet antes del código (2026-11-29). Viene del Brain Bending de hoy (`w16-fight/`, lente MONEY, T5). Los packets anteriores están en `PACKET-w04.md`, `PACKET-w13.md`, `PACKET-w14.md` y `PACKET-w15.md`; aquí solo va lo que este sprint cambia. **Sin funciones nuevas**: tres chequeos, la falla más grave que pueda reproducir arreglada y vuelta a probar, y la prueba del proceso de la semana 15 con una afirmación sin sustento.

## El problema, en mis palabras
Criba funciona en mis pruebas y nunca la ha usado una finalista real en un teléfono real. Ingresos: MX$0. Ventanas creadas por un despacho: 0. Preparando esta semana encontré que **la ventana de un solo uso se abre con cualquier visita al enlace**, incluida la que hace WhatsApp para generar la vista previa cuando el socio pega la invitación. Lo reproduje en producción con una ventana sintética: un solo GET sin JavaScript con el User-Agent de WhatsApp arrancó los 60 minutos. Si la finalista abre el enlace en la noche, la página le dice que ya se usó, y `/estado` le dice al socio **"Lo abrió y se le acabó el tiempo sin entregar"**. Criba le miente al socio sobre ella, y se quema la ventana gratis, que es la única puerta a los MX$490. Y mi propia página `/convocar` afirmaba lo contrario: "La vista previa de WhatsApp no abre el enlace".

## Usuario exacto
- Sin cambio de público: **pagador** = socio de un despacho contable de 1–20 personas, sin RH; **quien entrega y nunca paga** = la finalista.
- **La usuaria que este sprint protege primero es la finalista**: recibe el enlace por WhatsApp, a la hora que el socio lo manda, y lo abre cuando puede.

## Los fallos que comparé (lente MONEY) y el orden
| # | Fallo | A quién le cuesta, cuánto | Evidencia |
|---|---|---|---|
| **F1** | **La ventana se gasta sola** (cualquier GET la abre: vista previa de WhatsApp, escáner de correo) | Finalista: leída como "no entregó". Socio: pierde la ventana gratis. Criba: conversión cero por mecanismo | **Reproducido** con curl en producción (2026-11-29 17:39); Meta documenta que WhatsApp rastrea la URL para la vista previa |
| F2 | Sin factura (el pagador es contador) | Al socio la deducción (art. 27 fr. III LISR); a mí, ingreso informal | Nadie ha llegado a pagar. Hipótesis viva: "credibilidad de proveedor" arriba del embudo |
| F3 | La llave se filtra (un solo juego desde septiembre) | Socio paga por una señal que mide quién tiene la captura | TestGorilla rota bancos de cientos de preguntas |
| F3b | **La llave está mal** (nunca la revisó un contador titulado) | Toda candidata calificada contra ella, hacia atrás | Sospecha, ningún ítem malo demostrado; 1 h de contador ≈ MX$300–500 |
| F5 | La rutina se detiene en enero | Enlaces vivos sin nadie detrás | Mis prioridades: lo que **mata** a Criba, no lo que **lastima** hoy |
| F6 | `intento_registrado` nunca se emite | Mi tablero muestra 0 entregas para siempre | grep del repo |

**Prioridad: F1**, porque es reproducible, la toca todo usuario antes de que se mueva un peso y rompe la sombra. **La cambiaría:** que después del fix tres ventanas sintéticas mandadas por WhatsApp real sigan en "Todavía no empieza" (F1 baja a "sin probar en gama baja" y sube F2), o que el contador encuentre ≥1 ítem mal (sube F3b).

## Definición de éxito (esta semana)
1. **Check 1 — tarea principal en teléfono / navegador nuevo:** el socio crea una ventana y la finalista la hace completa en un contexto nuevo con emulación de iPhone (WebKit) y de Android (Chromium), contra producción: empezar, marcar, cerrar la página a la mitad y volver, entregar, verificar.
2. **Check 2 — falla segura con datos sintéticos:** (a) la vista previa (GET sin JS, User-Agent de WhatsApp) **no** arranca la ventana — antes falló, después debe pasar; (b) enlace usado, enlace inventado, campos extra y textos de más se rechazan sin romper nada.
3. **Check 3 — restricción realista:** red lenta (3G emulada) + CPU lenta, y una revisión automática de accesibilidad (axe) de las pantallas de la ventana.
4. **Prueba del proceso:** el rol 4 recibe afirmaciones sin sustento en un lote ciego; se registra esperado vs. real, se corrige el proceso y se corre el mismo lote otra vez. La afirmación falsa no se publica.
5. **Fix de F1 desplegado y la misma prueba vuelta a correr**, con commit anotado.
6. **Deck de defensa (5 diapositivas) en `/about`:** necesidad → producto → usuarios → precio → siguiente paso.
7. Lo que la prueba del proceso encontró en mis propias páginas, corregido (texto, no funciones).

## Lo que NO construyo (scope cut)
- **Un segundo juego de CFDIs / rotación:** con cero clientes, MX$400 al mes de validación es gasto antes de demanda. Lo **digo**: si el socio le abre otra ventana a la misma finalista, ella ya vio las facturas.
- **Factura / alta en RESICO:** nadie ha llegado a pagar. Queda como evidencia que cambiaría la prioridad.
- **Detección de bots o de escáneres** (lo que hace Stytch): no tengo identidad ni IP que comparar; copio solo el botón.
- **El modo de cierre de enero:** se escribe hoy, fechado, en DECISIONS; se construye el 15-dic solo si la condición falla.
- **Reapertura automática por defecto:** disenso preservado (silencio de ella vs. ventaja frente a la honesta).

## Arquitectura y stack (lo que cambia)
| Pieza | Cambio | Por qué |
|---|---|---|
| `app/muestra/page.js` + `app/api/convocar/route.js` | El GET ya no abre la ventana. Pantalla "Empezar mis 60 minutos" sin facturas; el botón hace un POST que abre la ventana y carga la muestra | Un generador de vista previa o un escáner hace GET, no toca botones (benchmark: Supabase/Stytch/Descope, links mágicos) |
| `app/estado/page.js` | "Todavía no empieza" hasta el POST; sin entrega: "esto no dice nada de ella: pudo fallar su conexión, su teléfono o este sitio" | Decir solo lo que el servidor sabe |
| `app/convocar/page.js` | Fuera la frase falsa; la gratis es la primera **entregada**; "si le abre otra, ella ya vio las facturas" | Afirmaciones que la prueba del proceso cortó |
| `lib/precios.js` | Cada "incluye" con estado `existe` (con ruta a su evidencia) o `todavía no` | Lo que se ofrece por dinero no puede afirmar algo que no existe |
| `app/api/calificar/route.js` | La constancia dice que la llave no la ha revisado un contador titulado | Condición 2: límites declarados |
| `app/muestra/Muestra.js` | Emite `intento_registrado` cuando la entrega quedó registrada | F6 |
| `scripts/proceso/` | Rol 4 corregido + `circular.mjs` (chequeo mecánico por tipo de fuente) | Prueba del proceso |
| Stack | Igual: Next.js 15 + Tailwind 4, Vercel (gratis), Vercel Blob, `node --test`, Playwright (Chromium + WebKit) + axe-core | — |

**Piso de seguridad (sin cambio, revisado):** sin secretos en el repo (`CONSTANCIA_SECRET` y el token de Blob viven en Vercel); no hay datos personales que requieran auth: el sitio no pide nombre, teléfono ni correo; las entradas se validan con tipo y largo antes de Blob; el demo usa datos inventados y etiquetados. **Corrección de la letra:** el log no guarda la hora, pero el almacenamiento pone hora de subida a cada archivo y la ventana guarda hora de apertura y entrega para cerrar los 60 minutos: Criba no las muestra ni las calcula y solo yo tengo acceso. Y el mensaje libre al cliente del ejercicio se guarda tal cual: la pantalla le pide no poner su nombre.

## Mockup (generado)
![antes/después de abrir el enlace](mockup-w16.png)
*Render generado a partir de una descripción de pantalla (HTML → PNG), a 390 px: a la izquierda lo que veía la finalista si la vista previa había gastado su enlace; a la derecha la pantalla nueva, "Empezar mis 60 minutos", sin facturas a la vista.*

## Flujo (con actores)
```mermaid
sequenceDiagram
  actor Socio
  participant WA as WhatsApp vista previa
  actor Finalista
  participant Criba as Criba servidor
  Socio->>Criba: crea la ventana en /convocar, sin nombre
  Criba-->>Socio: enlace de un solo uso e invitación
  Socio->>WA: pega la invitación
  WA->>Criba: GET del enlace para la vista previa
  Note over Criba: ANTES el GET abría la ventana y corrían los 60 min. AHORA solo muestra Empezar
  Finalista->>Criba: abre el enlace cuando puede, GET
  Criba-->>Finalista: Sus 60 minutos todavía no empiezan
  Finalista->>Criba: toca Empezar, POST
  Criba-->>Finalista: las 20 facturas, borrador solo en su teléfono
  Finalista->>Criba: entrega
  Criba-->>Finalista: constancia y código
  Socio->>Criba: /estado dice Ya entregó, Todavía no empieza o No dice nada de ella
  Finalista->>Socio: le manda el código
  Socio->>Criba: /verificar dice Registrado por Criba
```

## Plan de pruebas
1. **Unit (`node --test`):** el GET ya no abre; el POST abre una sola vez; todo "incluye" de un tier tiene estado y todo `existe` trae ruta a un archivo que existe; ninguna página afirma que la vista previa no abre el enlace; semanas 13–15 sin regresión.
2. **E2E contra producción:** la misma prueba que falló (curl, User-Agent de WhatsApp, ventana sintética nueva) → `abierta` debe seguir en null; luego el recorrido completo en emulación iPhone (WebKit) y Android (Chromium) con red lenta; axe en `/muestra?conv=`, `/estado`, `/convocar`.
3. **Prueba del proceso (rol 4):** lote ciego de 8 con 2 falsas mías + lote nuevo con 2 falsas escritas por otro chat; 3 corridas cada uno, antes y después de corregir; esperado vs. real en `docs/proceso/w16-prueba/`.
4. **Persona (simulada, chat nuevo):** una finalista sintética recibe la invitación por WhatsApp y recorre las pantallas nuevas a 390 px; un socio sintético lee `/estado` y `/convocar`. Se etiqueta como simulación.
5. **Lo que no puedo probar yo desde aquí:** un teléfono real dentro de WhatsApp (lo hace Andrés con su teléfono; criterio de "roto" en el Brain Bending, ronda 17).

## Benchmark y adaptación local
- **Supabase / Stytch / Descope** (links mágicos que consumen los escáneres de correo): página intermedia con un botón que toca una persona. **Cruza:** el botón. **No cruza:** detectar al escáner por IP o cuenta (Criba no tiene identidad, Condición 5) y el correo como canal (aquí es WhatsApp).
- **TestGorilla:** bancos de cientos de preguntas, rotados y retirados. **No cruza:** años y dinero; mis ítems dependen de la regla del SAT vigente y piden contador; el "un intento por correo" choca con la Condición 5.
- **Periodo de prueba (LFT art. 39-A):** la muestra de trabajo que ya se paga; la vara contra la que se mide si MX$490 vale.

## Vista larga (3 oraciones)
En tres años Criba es la manera en que un despacho chico ve el trabajo de una finalista antes de la oferta, con un juego de facturas validado por contador cada temporada fiscal. Lo que la hace confiable no es la prueba sino lo que se niega a afirmar: solo dice lo que el servidor sabe. Si una ventana falla, el error es de Criba hasta que se pruebe lo contrario, nunca de ella.

## Lo que el build cambió de este packet (2026-11-29, después de escribirlo)
- **Mi prueba de la semana 13 tenía el bug escrito como esperado** ("primer acceso abre la ventana"). Corregida junto con e2e15, que también abría la ventana con el GET.
- **Checks de la semana contra producción: ANTES 22/32, DESPUÉS 35/35.** De los 10 que fallaban: 6 eran F1, 3 contraste (axe: 82 nodos de gris de 12 px a 3.8–4.2:1 → corregido) y 1 era mi expectativa mal (un despacho de 300 letras se recorta a 40: límite válido; reescrita y declarada, no es un fix). Las 3 pruebas extra solo existen cuando hay botón "Empezar".
- **Un hallazgo que no estaba en el plan:** crear una ventana tardó 27.5 s y dos veces más de 30 s justo después de un deploy; luego 15 seguidas en 0.37–2.5 s. /convocar no avisaba ni atrapaba el error → "Creando… (a veces tarda hasta 30 segundos)" y un error que no culpa a nadie. Vuelve visible la espera; no arregla el arranque en frío.
- **Prueba del proceso:** esperado regex 0/2 y rol 4 2/2; real regex 0/2 y rol 4 4 de 6 (las fallas: citó la página que afirma). Corregido → 12 de 12 falsas cortadas, con cortes a verdades de política (paranoia, declarada). Detalle en `docs/proceso/w16-prueba/` y DECISIONS.
- **Personas sintéticas (2 rondas cada una, `docs/PERSONA-w16.md`):** socio r1: /estado mostraba la hora de inicio y la de entrega (restadas = sus minutos) → ya no; tres palabras para lo gratis → una ("entregada"); dos confusiones eran artefactos de mi prueba y no se cuentan. Finalista r1: "60 minutos desde que abriste" (corregido), "24 horas" desde la creación → fecha exacta, WhatsApp→Chrome pierde el borrador → "el mismo navegador". r2: "hora del centro" desde Mexicali → la hora de su teléfono; la pantalla de cierre dice qué pasó con lo marcado; el socio encontró la falta de factura abajo → arriba de los botones (la factura misma sigue sin resolverse: F2). Con la frase lista, la finalista sintética pediría otro enlace; sin ella, "creo que me quedaría callada" (🧪).
- **Corrida final en producción (último deploy):** semana 16 35/35, semana 13 14/14 + 13/13, semana 14 26/26, semana 15 30/30; 40 unit.
- **Relectura del 22-nov:** el almacenamiento confirma 0 ventanas reales; dos personas llegaron al formulario y no crearon nada; un timeout de Criba no está descartado.
- **Teléfono real (2026-11-29, dicho de Andrés):** su iPhone, WhatsApp real, 3 ventanas sintéticas: la vista previa no empieza la ventana, las marcas sobreviven al bloqueo y a cerrar WhatsApp, la entrega queda registrada — 3 de 3. Por la regla escrita antes, F1 queda arreglado y verificado en un iPhone (sin probar en Android de gama baja) y **F2 sube a primero**.
- **Respuesta real al '¿de qué dependía?' (2026-11-29):** no nombró la factura (F2 no sube); dependía de que Criba le trajera y filtrara perfiles. Nuevo fallo, F7: el pagador cree que Criba hace la selección, que es justo lo que Criba se niega a hacer. n=1, dicho.
