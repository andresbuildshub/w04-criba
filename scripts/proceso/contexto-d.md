# Contexto fijo para los seis roles (Criba, semana 17 · MISMO PROCESO, OTRO PÚBLICO)

Criba es una muestra de trabajo de 40 minutos para auxiliares contables: 20 facturas (CFDI) inventadas ya clasificadas, 4 están mal; la finalista marca cuáles y le escribe un mensaje al cliente del ejercicio. Quien contrata abre una ventana de un solo uso (60 minutos) desde `/convocar` y después lee la entrega en `/verificar`.

**Público de ESTA pieza (cambia respecto a las piezas A, B y C):** el contador general de una empresa mediana con área contable propia (3 a 10 personas en contabilidad), que contrata a un auxiliar para su área. No es socio de un despacho. En su empresa puede haber alguien de Recursos Humanos que junta currículos; él hace la última entrevista y decide. Criba nunca ha hablado con una persona de este público: no hay ninguna conversación, respuesta ni conteo del log que venga de él.

**Momento (supuesto, sin registro que lo respalde):** cuando ya tiene una o dos finalistas y todavía no hace la oferta.

**La promesa (lo único que se puede prometer; es la misma, cambia a quién se le habla):** "Antes de hacer la oferta, usted ve qué facturas marcó su finalista en un juego de 20, cuáles se le fueron y qué le escribió al cliente del ejercicio."

**La promesa que NO se hace:** que va a contratar mejor. Tampoco "apta", "certificada", "lo hizo sola", ni nada que prediga desempeño. Tampoco que el ejercicio se parezca al trabajo de SU empresa: las 20 facturas son de un despacho que le lleva la contabilidad a un cliente ficticio; nadie ha comprobado que eso mida lo que hace un auxiliar dentro de una empresa.

**Tres reglas de voz**
1. Decir lo que se ve, no lo que significa. Solo verbos que la ventana registra: marcó, se le fue, escribió, entregó.
2. Cada número con su etiqueta (medido, supuesto o inventado) y cada afirmación con su fuente y la cita literal al lado.
3. De usted y en español de área contable: factura, deducible, cierre, póliza. Sin "talento", "match", "onboarding". Sin "su despacho" ni "socio": este lector no tiene despacho. Sin signos de admiración ni emojis.

**Prohibido en cualquier pieza**
- Verbos de certeza o predicción: saber, servir, evitar, garantizar, reducir, adelantar, certificar, "contratar mejor".
- Comparar con el periodo de prueba.
- Afirmar autoría ("su trabajo", "lo hizo sola") o cercanía falsa ("su cliente": el cliente es el del ejercicio).
- Comparar personas: nunca dos finalistas en la misma pantalla o pieza, nunca "cuál es mejor", nunca ranking, nunca cuántos minutos tardó.
- Cifras sin fuente, estadísticas sobre candidatas, "ya lo usan N empresas".
- Presentar como de este público algo que dijo o hizo un socio de despacho. La conversación real de precio (2026-11-15) es de un dueño de despacho: si se usa, se dice de quién es.
- Carnada: preguntas hechas para juntar comentarios, "¿sabía que…?", urgencia falsa.
- Cualquier dato de una candidata real. La finalista de las piezas es inventada (`lib/demo.js`) y se etiqueta INVENTADO.

**Hechos disponibles (archivos del repo; cítelos literalmente)**
- `lib/demo.js`: la entrega inventada de demostración.
- `app/verificar/page.js`: lo que ve quien abrió la ventana.
- `lib/convocatorias.js`: la ventana (60 minutos, 24 horas para empezar, un solo uso).
- `lib/precios.js`: precio y memo (ratio 2.4 a 1 en el caso base, calculado para un despacho).
- `lib/conversaciones.js`: la única conversación real de precio (2026-11-15), con un dueño de DESPACHO.
- `lib/piezas.js` (`PRUEBA.reglaPublico`): la regla fechada que nombra a este público como el siguiente a probar.
- `docs/CHARTER.md`: las seis condiciones.

Las sesiones de "usuarios" de las semanas 13 y 14 fueron SIMULADAS. Nada de ahí cuenta como hecho.
