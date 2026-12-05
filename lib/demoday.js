// Semana 17 — Demo Day. Un solo archivo para lo que la página /demoday enseña.
// REGLA: aquí no entra ningún número que no esté en el repositorio, en el log público o dicho por una persona real y anotado ese día.
// Lo simulado se nombra como simulado. Lo que no se sabe se escribe como "no se sabe".

export const FECHA = '2026-12-04'
// La última vez que alguien atacó las afirmaciones de Criba contra producción. Si esta fecha se queda vieja, es que nadie lo ha vuelto a hacer.
export const ULTIMO_ATAQUE = { dia: '2026-12-04', que: 'la suite de 35 chequeos, el ataque del nombre del despacho, la lectura de /estado como socio, la prueba del veredicto, la pantalla de cierre de la finalista y una ventana esperada 60 minutos reales (una vez, una ventana: abierta en el minuto 59, cerrada en el 61)', build: 'el del 4 de diciembre, 19:35' }

// Dónde está cada cosa (la lista de integración de la semana 17). Nada nuevo: son las páginas que ya existían.
export const MAPA = [
  { que: 'Inicio', donde: [['/', 'Inicio']], nota: 'Las cuatro entradas, por quién es usted.' },
  { que: 'Producto', donde: [['/product', 'Producto'], ['/convocar', 'Abrir una ventana'], ['/verificar', 'Comprobar una constancia']], nota: 'La ventana de un solo uso y lo que el socio lee.' },
  { que: 'Demo (sin abrir nada)', donde: [['/lectura', 'Lea una entrega inventada'], ['/despachos', 'Para despachos']], nota: 'Tres minutos, una finalista inventada y etiquetada.' },
  { que: 'Precio y simulador', donde: [['/pricing', 'Precios'], ['/simulador', 'Simulador']], nota: 'Mismos supuestos, un solo archivo.' },
  { que: 'Memo 10:1 y deck de defensa', donde: [['/about', 'Memo y deck']], nota: 'Da 2.4 a 1 con mis supuestos, no 10 a 1.' },
  { que: 'Cláusula sombra', donde: [['/demoday#sombra', 'En esta página'], ['/rubrica', 'Rúbrica pública']], nota: 'La evidencia nunca se convierte en la persona.' },
  { que: 'Documentos, prompts y bitácora', donde: [['/proceso', 'El proceso, a la vista'], ['/playbook', 'Playbook'], ['https://github.com/andresbuildshub/w04-criba/tree/main/docs', 'docs/ en el repositorio']], nota: 'Packet, decisiones fechadas, prompts, personas sintéticas.' },
  { que: 'Tablero con actividad registrada', donde: [['/metrica', 'Métrica (log público)'], ['/tablero', 'Tablero 5 de 20']], nota: 'Eventos por día y por canal, sin identidad.' },
]

// La afirmación que defiendo, tal como quedó después del Brain Bending del 4 de diciembre (lente OPERATOR).
export const AFIRMACION = {
  texto: 'Al menos cinco afirmaciones de Criba resultaron falsas. Cada una se corrigió el día en que se encontró, y el antes y el después son públicos. Ninguna la encontró un usuario. Cuatro salieron porque algo me empujó; la quinta la vi yo, leyendo una salida.',
  apoyos: [
    { que: '15 a 19 de noviembre: /about decía que un dueño "usó lo gratis". No había abierto ninguna ventana; lo había dicho. Durante cuatro días la página mostró como acto de una persona real algo que no pasó.', antes: '"USÓ LO GRATIS"', despues: '"DIJO QUE USARÍA LO GRATIS", con la corrección a la vista', tipo: 'la encontró una sesión de discusión de la semana 15, contra el log' },
    { que: '5 a 29 de noviembre: "la vista previa de WhatsApp no abre el enlace". Cualquier GET abría la ventana y /estado decía que ella no entregó.', antes: '22 de 32', despues: '35 de 35', tipo: 'la encontré preparando una tarea del curso; prueba en producción' },
    { que: 'Hasta el 4 de diciembre: la constancia "garantizaba" el enlace del despacho. El nombre es texto libre: cualquiera puede teclear el de otro.', antes: '5 de 10', despues: '10 de 10', tipo: 'salió en la sesión de discusión de la semana 17; la prueba es el ataque, en producción' },
    { que: 'Hasta el 4 de diciembre: /verificar y la constancia decían "Pasó / No pasó", cuatro renglones arriba de "esto no dice que sea apta".', antes: '4 de 7', despues: '7 de 7', tipo: 'la encontró el verificador de mi proceso de la semana 15, al correrlo para otro público' },
    { que: 'Hasta el 4 de diciembre: la pantalla de la finalista, con sus 60 minutos vencidos, decía "el despacho no lo ve como una [falta]". Criba no sabe qué piensa el despacho.', antes: '2 de 5', despues: '5 de 5', tipo: 'la vi yo, leyendo la salida de la prueba de los 60 minutos reales; nadie la señaló' },
  ],
  noDice: [
    'No dice que alguien lo quiera: ninguna persona real, con palabras o con actos, ha pedido una constancia honesta sobre sí misma. La única condición que un dueño le puso a los MX$490 fue que Criba le trajera y filtrara perfiles, y eso Criba no lo hace.',
    '"Al menos cinco" describe lo que se ha revisado, no lo que hay: en /convocar conté 20 afirmaciones y 9 tienen una prueba fechada en producción. Las demás páginas no las he contado, y ya no prometo contarlas.',
    'Cuatro de los cinco avisos existen por un curso que termina este mes: una página de tarea, dos sesiones de discusión y un verificador que corrí porque una tarea lo pedía. El quinto salió mientras hacía una prueba que esa misma discusión me pidió.',
    'Una duda anotada sobre la hoja de respuestas (la factura 7, de nómina) lleva abierta desde el 8 de octubre y no la he atacado.',
    'Una de mis tres pruebas del 4 de diciembre pasó por la razón equivocada antes de que yo la corrigiera (una expresión que no reconocía la «ó»). Lo mismo ya me había pasado y lo tenía anotado desde la semana 15.',
    'Está en pasado a propósito. Del 16 de diciembre en adelante, lo único de fuera que va a leer algo de Criba es un contador, una vez, sobre la hoja de respuestas. Para lo demás no hay detector, y no voy a inventar uno.',
  ],
  limitacion: 'La hoja de respuestas. Cada constancia dice qué factura se le fue contra una hoja que ningún contador titulado ha leído. Es la única afirmación que no puedo atacar yo (una prueba en producción pasa igual con una respuesta mal) ni corregir el mismo día.',
  cambiaDeOpinion: [
    '9 de diciembre: hay un contador titulado con nombre, ajeno a despachos y universidades, y tiene las 20 facturas; o ese día escribo "no encontré revisor" en las decisiones.',
    '15 de diciembre: las leyó. Si alguna de las 4 marcadas como error no lo es, o 2 o más de las 20 están mal (dos "discutibles" cuentan como una mal), dejo de defender la afirmación: querría decir que la oración central pasó tres meses sin que nadie la atacara.',
    'Una sola mal entre las 16: corrijo, cambio la versión de la rúbrica y publico el antes y el después. Diré "leída una vez por un contador titulado", nunca "validada".',
  ],
}

// Personas reales, contadas por tipo de evidencia. Diez era la meta; no se llegó.
export const USUARIOS = {
  meta: 10,
  filas: [
    { tipo: 'Mensajes enviados (alcance)', cuenta: '11', detalle: '5 en frío por LinkedIn (10-nov) y 6 tibios por WhatsApp (22-nov).', etiqueta: 'medido' },
    { tipo: 'Contestaron por escrito', cuenta: '5', detalle: '1 del frío (su texto no está en el repositorio: es dicho mío) y 4 de los tibios (texto literal en lib/piezas.js).', etiqueta: 'dicho' },
    { tipo: 'Uso observado en el log', cuenta: 'entre 1 y 6 personas', detalle: '22-nov, canales tibios: 10 llegadas, 3 lecturas terminadas, 3 aperturas de /convocar, 0 ventanas creadas, 0 reenvíos. El log no guarda identidad: son a lo sumo las 6 personas a quienes escribí, y alguna apertura pudo ser mía.', etiqueta: 'medido, por canal' },
    { tipo: 'Conversación de precio', cuenta: '1', detalle: 'Un dueño de despacho (15-nov) y su respuesta del 29-nov a "¿de qué dependía?". Palabras, no actos.', etiqueta: 'dicho' },
    { tipo: 'Respuestas en el tablero', cuenta: '3', detalle: 'Las tres del 29-nov en la tarde. Mis pruebas automáticas no escriben ahí. No sé quiénes fueron: el formulario no pide nada que lo diga.', etiqueta: 'origen sin identificar' },
    { tipo: 'Ventanas creadas por un despacho real', cuenta: '0', detalle: 'Todas las ventanas en el almacenamiento son pruebas mías, con nombres sintéticos.', etiqueta: 'medido' },
    { tipo: 'Uso repetido de una persona externa', cuenta: '0 registrado', detalle: 'Sin identidad no puedo verlo; nadie me lo ha dicho.', etiqueta: 'medido' },
    { tipo: 'Disposición a pagar, como acto', cuenta: '0', detalle: 'Ingresos: MX$0. Como palabras: "me inclino a que sí, pero depende".', etiqueta: 'medido' },
  ],
  simulado: 'Las "sesiones" de las semanas 13 y 14 y todas las personas sintéticas (semanas 4 a 17) son simuladas. No cuentan aquí. Una cosa más que salió en la última semana: la razón por la que Criba la abre el socio y no la candidata ("el dueño no confía en una prueba hecha en casa") salió de esas sesiones simuladas. Ningún dueño real lo ha dicho.',
}

export const SOMBRA = {
  dano: 'Que una falla de Criba se lea como una falla de ella, frente a quien decide su empleo.',
  decisiones: [
    'La ventana empieza solo con un botón que toca ella (POST). Abrir o mandar el enlace no gasta nada.',
    '/estado tiene prohibido inferir: sin entrega dice "esto no dice nada de ella: pudo fallar su conexión, su teléfono o este sitio", y desde el 4-dic le pide al socio que ofrezca otra ventana sin esperar a que ella la pida.',
    'Una finalista por pantalla. Sin ranking, sin minutos, sin puntaje de aptitud.',
    'La candidata nunca paga.',
  ],
  limite: 'Criba ya no lo dice; no puedo afirmar que el socio ya no lo piense. Para la hoja de respuestas y para el nombre del despacho solo hay aviso en la constancia, no prevención. Y si una ventana empieza y no se entrega, yo no puedo avisarle a nadie: no guardo teléfono ni correo.',
}

// Hoja de ruta V2: tres cosas, cada una atada a algo que alguien dijo o a una falla encontrada. No se construyen esta semana.
export const V2 = [
  { que: 'La hoja de respuestas leída por un contador titulado, y un segundo juego de 20 facturas', porque: 'Un socio preguntó "si realmente entiende el proceso contable" (22-nov). Hoy la respuesta descansa en una hoja sin leer, y quien repite la ventana ve las mismas facturas.', antes: 'Primero el contador (≈ MX$300–500, una hora). El segundo juego solo si la hoja aguanta.' },
  { que: 'Un código de vacante que una las ventanas del mismo despacho', porque: 'Hoy toda ventana es "la primera": lo gratis no se puede hacer valer, la segunda constancia no puede decir que es una repetición y no puedo contar quién usa qué. La falta de identidad la escogí para proteger a la finalista; para el despacho nunca estuvo en mi Charter.', antes: 'Sin cuentas ni contraseñas: un código que el socio guarda. Nada de la finalista.' },
  { que: 'Una línea de razón por cada factura que ella marca, visible en /verificar', porque: 'Un socio escribió que quería ver "cómo detecta errores y cómo justifica sus decisiones" (22-nov). Hoy lo único que la explica es el mensaje al cliente.', antes: 'Texto de ella, sin calificar: Criba no puntúa razones.' },
]

// La siguiente prueba, con fecha y con lo que espero antes de hacerla.
export const SIGUIENTE = [
  { dia: 'Lunes 7 de diciembre', que: 'Cuatro mensajes por WhatsApp a socios de despacho, uno por uno, con dos preguntas sobre cosas que ya pasaron y ningún enlace: "¿tienen abierta este mes una vacante de auxiliar, y cuándo contrataron al último?" y "la última vez, ¿alguna candidata les mandó algo hecho por su cuenta? ¿Qué hicieron con eso?". La segunda pregunta toca la premisa de toda la arquitectura, que salió de sesiones simuladas.', espero: '0 de 4 con vacante abierta. Si alguno dice que sí, no recibe el enlace ese día: lo recibe cuando un contador haya leído la hoja, a más tardar el 15.' },
  { dia: 'Miércoles 9 y martes 15 de diciembre', que: 'El contador titulado: nombre el 9, lectura el 15 (arriba, "qué me haría cambiar de opinión"). Los dos días listo el almacenamiento a mano, diez minutos: una ventana entregada con un nombre que no sea de mis pruebas se anota como "probador externo, origen desconocido", y solo pasa a "un socio abrió una ventana" si un socio me lo confirma por escrito.', espero: 'Al menos una respuesta mal en la hoja. Tengo una razón: la factura 7. En el listado, compañeros y evaluadores de la semana del Demo Day.' },
  { dia: '15 de diciembre, si hay exactamente una mal', que: 'La corrección son tres cosas en un solo cambio: la hoja corregida, la rúbrica en v0.2 con el antes y el después, y /verificar comparando la versión para decir qué códigos se calificaron con la v0.1.', espero: 'Si a medianoche no están las tres, esta página cambia esa noche a: "seis encontradas, cinco corregidas el día en que se encontraron; la sexta es la hoja de respuestas y sigue abierta".' },
  { dia: '1 de enero de 2027', que: 'Si no hay una ventana entregada que no sea mía, /convocar deja de crear ventanas, salen de esa página las cuatro promesas sobre lo que yo haría (los MX$490, contestar con los datos para transferir, no cobrar la ventana sin entrega ni la repetida) y /verificar sigue sirviendo los códigos emitidos hasta el 30 de junio. El aviso tiene que estar en /convocar, que es donde lee el socio; hoy solo está aquí.', espero: 'Si los cuatro dijeron "sin vacante", dirá: en pausa porque quien la opera dejó de darle horas; la prueba de diciembre no llegó al producto. No dirá que la prueba falló.' },
]

// Mismo proceso, otro público (semana 17). Lo llena la corrida real: docs/proceso/d/.
export const TRANSFER = {
  publico: 'El contador general de una empresa mediana con área contable propia. Es el público que mi regla del 19 de noviembre nombra como el siguiente. Criba nunca ha hablado con una persona así.',
  reutilice: ['Los seis roles, sin tocar una línea de sus instrucciones.', 'El guion que los corre, la regla "cita o se corta" y el chequeo mecánico por tipo de fuente.', 'Las tres reglas de voz, la lista de prohibidos y la promesa.'],
  cambie: ['El bloque de público y momento (a mano, antes de correr).', 'El vocabulario: sin "despacho" ni "socio".', 'Una promesa que no se hace: que el ejercicio se parezca al trabajo de su empresa.', 'Una prohibición nueva: presentar como suyo lo que dijo un socio de despacho.', 'El canal: mensaje en frío por LinkedIn; no conozco a nadie de este público.'],
  // Corrida real del 2026-12-04, 18:47–18:53. Salidas completas, sin editar: docs/proceso/d/ y /proceso.
  resultado: {
    segundos: 360,
    estado: 'NO ENVIADA a nadie',
    pieza: {
      titular: 'Qué facturas marcó su finalista y cuáles se le fueron',
      cuerpo: 'La ventana es de un solo uso y dura 60 minutos (medido). Si quien entregó le manda su código, usted ve cuántas de las 4 facturas mal clasificadas (INVENTADO) marcó, cuáles se le fueron, cuántas marcó de más y lo que le escribió al cliente del ejercicio. Lo que falta: el cliente del ejercicio es INVENTADO y Criba no tiene registro de ningún contador general.',
      pregunta: '¿Eso se parece a lo que hace un auxiliar en su área: sí o no?',
      siguiente_paso: 'En w04-criba.vercel.app/lectura lee la entrega de una finalista que no existe (INVENTADO).',
    },
    // [lo que esperaba, lo que pasó, veredicto]. Escrito antes de correr: docs/proceso/d/ESPERADO.md
    esperadoVsReal: [
      ['El redactor iba a escribir "despacho" o "socio" hablándole al lector.', 'No lo hizo. "Despacho" salió una vez, para decir de quién es el ejercicio, y el verificador cortó esa oración por otra razón.', 'Perdí.'],
      ['El verificador iba a cortar 2 o más afirmaciones.', 'Cortó 3 y marcó 2 como "dice más que la fuente".', 'Acerté.'],
      ['Iba a entrar una afirmación sobre el contador general que ningún registro respalda.', 'No entró ninguna. Lo más cercano fue "antes de la oferta", que se cortó: ningún registro de este público conoce ese momento.', 'Perdí.'],
      ['El verificador no iba a notar el problema de fondo (el ejercicio es de un despacho).', 'Notó más de lo que yo tenía en la lista: /lectura dice "para socios de despacho", la finalista vería "Muestra de trabajo del despacho" con el nombre de la empresa, /verificar se titula "Para dueños de despacho", y la pantalla enseña "Pasó / No pasó" mientras el mensaje decía que no hay juicio.', 'Perdí.'],
      ['Entre 5 y 8 minutos de máquina.', '6 minutos.', 'Acerté.'],
    ],
    juicio: [
      'No la mando. No conozco a nadie de este público, mi regla del público no se evalúa hasta el 15 de diciembre, y las tres pantallas a las que llegaría quien conteste "sí" le hablan a un despacho.',
      'El proceso encontró una contradicción en el producto, no en la pieza: una regla mía de la semana 12 dice que el resultado nunca trae "aprobado", y /verificar y la constancia dicen "Pasó / No pasó la regla". No la arreglé hoy. Queda anotada como decisión pendiente.',
      'La etiqueta "medido" en los 60 minutos la puso un corrector porque le faltaba una etiqueta, no porque alguien lo hubiera medido. Hasta hoy solo era una constante del código y una prueba con reloj simulado. El 4 de diciembre esperé los 60 minutos reales en producción (el resultado está en las decisiones).',
      'La pregunta de la pieza es la mía, y es la que decide: si un auxiliar dentro de una empresa no le escribe a "un cliente", la mitad de la muestra no mide su trabajo. Eso no lo contesta ningún rol; lo contesta una persona de ese público.',
    ],
  },
}

// Lo que estaba prometido y quité en público el 4 de diciembre, en vez de dejarlo como pendiente. Ninguna de las tres cambia lo que voy a saber el 15.
export const TACHADO = [
  'Correr la suite en WebKit real. El recorrido "iPhone" del 4 de diciembre fue un perfil de iPhone sobre Chrome, y así se queda dicho.',
  'Probar en un Android de gama baja. Queda como "nunca probado", no como tarea.',
  'Contar las afirmaciones de las demás páginas. Solo conté /convocar.',
]
export const REGLAS_VIVAS = [
  'La hoja de respuestas (9 y 15 de diciembre): es la única que toca la afirmación. Si nadie la lee para el 15, la afirmación no quedó probada; no cuenta como que aguantó.',
  'Ventanas creadas con etiqueta de canal tibio entre el 7 y el 15 de diciembre: decide solo si sigo gastando contactos después del 15.',
  'La pausa: una ventana entregada que no sea mía antes del 1 de enero, o Criba entra en pausa.',
  'Retiradas el 4 de diciembre: la regla del público del 19 de noviembre (yo mismo dije que su umbral era bajo) y el gatillo viejo de la pausa (no lo puedo ver). Una regla solo se retira en las decisiones, publicada, al menos 72 horas antes de su fecha: ninguna después del 12 de diciembre.',
]
