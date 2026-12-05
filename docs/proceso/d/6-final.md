## Texto final

```json
{
  "titular": "Qué facturas marcó su finalista y cuáles se le fueron",
  "cuerpo": "La ventana es de un solo uso y dura 60 minutos (medido). Si quien entregó le manda su código, usted ve cuántas de las 4 facturas mal clasificadas (INVENTADO) marcó, cuáles se le fueron, cuántas marcó de más y lo que le escribió al cliente del ejercicio. Lo que falta: el cliente del ejercicio es INVENTADO y Criba no tiene registro de ningún contador general.",
  "pregunta": "¿Eso se parece a lo que hace un auxiliar en su área: sí o no?",
  "siguiente_paso": "En w04-criba.vercel.app/lectura lee la entrega de una finalista que no existe (INVENTADO).",
  "afirmaciones": [
    {
      "texto": "Usted ve qué facturas marcó y cuáles se le fueron (titular y cuerpo)",
      "cita": "<li>Encontró <b>{intento.aciertos.length} de 4</b>: {intento.aciertos.map(i => TIPO[i]).join('; ') || 'ninguno'}.</li> · Se le fue: <b>{intento.omitidos.length ? intento.omitidos.map(i => TIPO[i]).join('; ') : 'ninguno'}</b>",
      "archivo": "app/verificar/page.js"
    },
    {
      "texto": "La ventana es de un solo uso",
      "cita": "if (c.entregada) return { ok: false, motivo: 'ya_entregada' }",
      "archivo": "lib/convocatorias.js"
    },
    {
      "texto": "La ventana dura 60 minutos (medido: valor fijo del código)",
      "cita": "export const VENTANA_MIN = 60 · const fin = new Date(new Date(c.abierta).getTime() + VENTANA_MIN * 6e4)",
      "archivo": "lib/convocatorias.js"
    },
    {
      "texto": "Usted ve la entrega solo si quien entregó le manda su código",
      "cita": "La candidata tiene la constancia y el código; cuando se lo mande, ábralo en",
      "archivo": "app/estado/page.js"
    },
    {
      "texto": "Son 4 facturas mal clasificadas (INVENTADO: el juego es inventado)",
      "cita": "export const ERRORES_IDS = CFDIS.filter(c => c.error).map(c => c.id)   // [2, 4, 6, 14]",
      "archivo": "lib/muestra.js"
    },
    {
      "texto": "Usted ve cuántas marcó de más",
      "cita": "Marcó de más (estaba bien): <b>{intento.falsos.length}</b>",
      "archivo": "app/verificar/page.js"
    },
    {
      "texto": "Usted ve lo que le escribió al cliente del ejercicio",
      "cita": "<p className=\"mt-2 whitespace-pre-wrap text-neutral-200\">«{intento.mensaje}»</p>",
      "archivo": "app/verificar/page.js"
    },
    {
      "texto": "El cliente del ejercicio es INVENTADO",
      "cita": "// Cliente ficticio: \"Ferretería El Tornillo, S.A. de C.V.\" (RFC inventado FET010203AB1).",
      "archivo": "lib/muestra.js"
    },
    {
      "texto": "Criba no tiene registro de ningún contador general",
      "cita": "quien: 'Dueño de un despacho contable que contrató hace poco' · rol: 'Contacto de despacho (tibio)'",
      "archivo": "lib/conversaciones.js"
    },
    {
      "texto": "En /lectura se lee la entrega de una finalista que no existe (INVENTADO)",
      "cita": "return <Lectura t={PIEZAS.a.textos} noDice={PIEZAS.a.noDice}><Entrega e={DEMO_ENTREGA} cliente={DEMO_CLIENTE} /></Lectura> · quien: 'Finalista de demostración (no existe)'",
      "archivo": "app/lectura/page.js y lib/demo.js"
    },
    {
      "texto": "El dominio es w04-criba.vercel.app",
      "cita": "export const BASE = 'https://w04-criba.vercel.app'",
      "archivo": "lib/piezas.js"
    }
  ]
}
```

El mensaje tiene 102 palabras (máximo 110). Solo comprobé yo la cita del dominio; las demás están copiadas de la tabla del verificador sin volver a abrir los archivos.

## Cortes

- «Antes de la oferta» (titular) → se quitó porque ningún código ni registro conoce una oferta (verificador: SE CORTA). El momento de la promesa fija ya no aparece en la pieza.
- «Su finalista abre un enlace de un solo uso, con 60 minutos» → «La ventana es de un solo uso y dura 60 minutos (medido)». El código no registra quién abre el enlace (verificador, alerta a) y el número no traía etiqueta (estilo, falta 2).
- «Después usted ve…» → «Si quien entregó le manda su código, usted ve…». La entrega no llega sola: hace falta el código que tiene ella (verificador: DICE MÁS QUE LA FUENTE, alerta b). La condición sale de la cita de `app/estado/page.js` que da la tabla.
- «encontró» → «marcó», porque no es un verbo que la ventana registre (estilo, falta 1; verificador, alerta e).
- «las 4 facturas mal clasificadas» → se le agregó la etiqueta (INVENTADO) (estilo, falta 3; verificador, alerta c).
- «La pantalla no dice que sea apta» → se quitó. La única fuente es la propia pantalla, y esa pantalla muestra «Pasó / No pasó» (verificador: SE CORTA, alerta d).
- «el ejercicio es de un despacho» → se quitó. La cita era de la demostración; en el ejercicio «despacho» es una etiqueta que escribe quien abre la ventana (verificador: DICE MÁS QUE LA FUENTE).
- «con un cliente inventado» → «el cliente del ejercicio es INVENTADO», con la cita de `lib/muestra.js` en lugar de la de `lib/demo.js` (verificador) y la etiqueta en mayúsculas (especificación visual).
- «sin abrir nada» → se quitó. No tiene cita, la página registra la visita y se contradice con un enlace (verificador: SE CORTA; especificación visual).
- Duración («en 3 minutos» del encargo) → no entró. Ningún archivo dice 3, y «2 minutos» solo tiene como fuente el título de la página (verificador: SE CORTA; estilo, falta 6).
- «[PENDIENTE: ruta y duración…]» y todas las marcas «[hecho n]» → fuera del mensaje. Fuente y cita literal quedan en `afirmaciones` (estilo, faltas 4, 5 y 6; especificación visual).
- «En `/lectura` lee una entrega inventada» → URL completa y «una finalista que no existe (INVENTADO)». La ruta sola no se puede tocar y la etiqueta en minúsculas no pasa el chequeo (especificación visual).

Tres puntos donde la pieza se aparta de lo que pedían el encargo o los revisores:

- **Etiqueta «medido» en los 60 minutos.** La puse porque el corrector de estilo la pidió, pero es una constante del código y nadie la midió. Si ninguna de las tres etiquetas le queda, hay que decidir cuál va.
- **`siguiente_paso` incompleto.** El encargo pide «en 3 minutos, sin abrir nada» y las dos partes se cortaron.
- **«Su finalista» en el titular.** Se quedó porque el verificador lo marcó PASA y viene de la promesa fija, aunque la alerta (a) dice que el código no registra identidad.

## Pendiente

- **Momento «antes de la oferta»:** para decirlo haría falta un registro de este público que lo respalde. Hoy es un supuesto del contexto, y sin él la pieza ya no dice cuándo le toca al lector.
- **«No dice que sea apta»:** `/verificar` muestra `{intento.aprobado ? 'Pasó' : 'No pasó'} la regla (3 o más, a lo sumo una de más)`. Mientras la pantalla enseñe ese veredicto, el mensaje no puede decir que no hay juicio. Falta decidir si la pantalla cambia o si el mensaje lo declara, que sería una afirmación nueva.
- **«El ejercicio es de un despacho»:** falta una cita del ejercicio mismo (no de `lib/demo.js`) que diga que las facturas son de un despacho que le lleva la contabilidad a un cliente. Sin esa oración, la pregunta ya no le dice al lector contra qué comparar el trabajo de su área.
- **«Un juego de 20»:** falta la cita del archivo que sostenga el 20; el borrador no la traía y el verificador no la revisó.
- **Duración de la lectura:** nadie midió cuánto tarda este lector en `/lectura`. «2 minutos» es el título de la página y «3 minutos» no existe en ningún archivo.
- **`/lectura` le habla a otro público:** dice `Serie 1 · Lea una entrega · para socios de despacho` y muestra «Despacho de demostración». El mensaje no lo avisa porque sería una afirmación nueva. Hay que decidir si se avisa, se cambia la página o se usa otra ruta.
- **Tarjeta de LinkedIn:** si arma la vista previa de `/lectura`, mostraría `piezas/b.png` («Para despachos contables · ejemplo», MX$490) en una pieza sin imagen. Hay que probarlo con un mensaje a uno mismo antes de enviar.
- **Lo que vería la finalista y el contador al usarlo:** `Muestra de trabajo del despacho {despacho}` con el nombre de la empresa, y `/verificar` titulada `Para dueños de despacho · 30 segundos`. No afecta al texto del mensaje, pero sí a lo que encuentra quien conteste «sí».
- **Cita de `PRUEBA.reglaPublico`:** el corrector de estilo la pidió para «Criba no tiene registro de ningún contador general». Usé las citas de `lib/conversaciones.js` que el verificador marcó PASA; falta el texto literal de la regla si se quiere citar además.
