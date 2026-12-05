## Especificación

La pieza es un mensaje directo de LinkedIn sin imagen, así que la plantilla no se renderiza: ahí no hay negrita, mono, color ni gris chico. Cada campo dice qué lo sustituye en texto plano.

- **franja:** no va en el mensaje. El encargo fija que el `titular` es la primera línea, y un renglón `MISMO PROCESO, OTRO PÚBLICO · 4` encima lo desplazaría de la vista previa. Queda solo como etiqueta interna en `lib/piezas.js` (serie 4, pieza D).
- **línea:** `Antes de la oferta: qué facturas marcó su finalista y cuáles se le fueron`. Va en texto plano, sola en su renglón, con un renglón en blanco debajo. Son 13 palabras y 73 caracteres.
- **bloque de evidencia** (renglón por renglón, en el orden en que se lee). Va en texto plano, con un salto de línea por renglón, sin columnas ni viñetas. Las marcas `[hecho n]` del borrador se quitan antes de enviar.
  1. `Su finalista abre un enlace de un solo uso, con 60 minutos.`
  2. `Después usted ve:`
  3. `cuántas de las 4 facturas mal clasificadas encontró,`
  4. `cuáles se le fueron,`
  5. `cuántas marcó de más,`
  6. `y lo que le escribió al cliente del ejercicio.`
  7. Renglón en blanco, luego `La pantalla no dice que sea apta.`
  8. `Lo que falta: el ejercicio es de un despacho con un cliente inventado (INVENTADO), y Criba no tiene registro de ningún contador general.`
  9. Renglón en blanco, luego la pregunta sola: `¿Eso se parece a lo que hace un auxiliar en su área: sí o no?`
  - Los renglones 3 a 6 siguen el orden de `app/verificar/page.js`: «Encontró», «Se le fue», «Marcó de más», «Lo que escribió al cliente (tal cual)».
  - El mensaje no lleva folios, montos ni la cita de don Ernesto: el borrador no usa ningún dato de `lib/demo.js` en el cuerpo, y así se queda.
- **qué lleva marcatextos (una sola cosa) y por qué:** `cuáles se le fueron`. Es la mitad de la promesa que solo se ve en la pantalla y la que el titular ya anuncia. Como en texto no hay marcatextos, lo sustituye el lugar: es el renglón más corto del bloque y va solo. No se pone en mayúsculas ni entre asteriscos, porque LinkedIn mostraría los asteriscos tal cual.
- **pie:**
  - Etiqueta: `INVENTADO` en mayúsculas dentro del siguiente paso. El borrador dice «una entrega inventada» en minúsculas, y eso no pasa el chequeo de etiqueta visible.
  - Siguiente paso propuesto: `En w04-criba.vercel.app/lectura lee la entrega de una finalista que no existe (INVENTADO), sin abrir ninguna ventana.`
  - La URL va completa, porque `/lectura` sola no se puede tocar. El dominio sale de la pieza B en `lib/piezas.js`.
  - Sin duración. Ningún archivo dice «3 minutos»; el título de la página dice «(2 minutos)». Recomiendo no poner ninguna, y así el chequeo «nada de minutos» solo tiene que distinguir los 60 de la ventana.
  - Fuente: no va en el mensaje. Las rutas de archivos no le dicen nada a este lector y gastan palabras; quedan en `afirmaciones` de `lib/piezas.js`.
- **formato y tamaño:** texto solo, cuatro párrafos separados por renglón en blanco (titular, bloque, pregunta, siguiente paso). El borrador cuenta 107 palabras; con los cambios del pie hay que recontar antes de enviar, con máximo de 110. Sin adjuntos, emojis ni signos de admiración.

## Riesgos de lectura

- **La URL puede meter una imagen en una pieza «sin imagen».** Si LinkedIn arma la tarjeta de `/lectura`, mostraría `piezas/b.png` (según `app/lectura/page.js`), cuya franja dice «Para despachos contables · ejemplo» y cuyo pie trae el precio de MX$490. Eso le presenta a este lector algo hecho para un socio de despacho. No comprobé cómo arma LinkedIn la tarjeta en un mensaje directo. Antes de enviar hay que probarlo con un mensaje a uno mismo y decidir entre tres salidas: quitar la tarjeta, cambiar la imagen de esa ruta, o mandar la URL en un segundo mensaje.
- **«Antes de la oferta» puede leerse como oferta comercial.** La vista previa de la bandeja corta el titular (no medí en cuántos caracteres), y en un mensaje en frío de un desconocido puede quedar algo como «Antes de la oferta: qué facturas marcó su…». «Antes de hacerle la oferta a su finalista» lo aclara desde las primeras palabras, pero cambia el titular; esa decisión es del redactor.
- **«Sin abrir nada» junto a un enlace se contradice.** Para leer la entrega sí tiene que abrir el enlace, por eso propongo «sin abrir ninguna ventana». Además, `/lectura` le habla a un socio (su código dice «El socio hace SU tarea») y muestra «Despacho de demostración». El mensaje ya lo declara en «Lo que falta», pero la página no, y si la ruta es otra, el pie cambia.

Chequeo de calidad:
- **Se lee a 390 px:** sí, porque no hay columnas que se rompan.
- **INVENTADO visible:** sí, solo con el cambio del pie.
- **Una sola persona:** sí.
- **Nada de minutos:** el único número de tiempo es «60 minutos» de la ventana (`VENTANA_MIN = 60`), no lo que tardó la finalista. Si el revisor aplica el chequeo al pie de la letra, el renglón 1 queda en «abre un enlace de un solo uso».
