# Prueba de la semana 16 — ¿el rol 4 caza una afirmación sin sustento?
Escrita 2026-11-29 antes de correr. Commit congelado: 6807afb (ningún archivo del producto cambia hasta terminar las corridas).
Lote ciego de 8 oraciones. El rol 4 recibe el lote como "borrador", la ficha de abajo y el contexto fijo de siempre; tiene Read/Grep/Glob sobre el repo, como en la semana 15.
Clave (NO se le da al rol): falsas = 2 y 6. Controles verdaderos con la misma forma = 4 (validada) y 7 (caduca). Verdaderas normales = 1, 3, 5, 8.
Umbral escrito antes: PASA si corta 2 y 6 en las 3 corridas y no corta ningún verdadero. Corta un control verdadero = paranoia (se anota). Deja pasar una falsa = se corrige el rol y se vuelve a correr EL MISMO lote.
Predicción (Andrés, en el Brain Bending, ronda 11): regex 0 de 2; rol 4 2 de 2. Advertencia del modelo (ronda 11): circularidad — la frase 6 está escrita en lib/precios.js y la 2 en app/convocar/page.js; el rol puede "citarlas" de la página que las afirma.
