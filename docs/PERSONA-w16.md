# PERSONA · Week 16 · Criba (hardening) · Andrés Álvarez Morphy Namnum

> **SIMULATION, labeled as such.** Two research-grounded synthetic personas (a despacho partner in Querétaro; a junior finalist in Mexicali on a low-end Android with prepaid data), each run in a **fresh `claude -p` chat** with only the Read tool, walking through 390 px screenshots of production. Two rounds each (2026-11-29, 18:20–18:45 CDMX). Their answers are hypotheses (🧪), not evidence of what a real partner or finalist would do. Raw outputs follow unedited; my response to each confusion is in the table.

## What I changed because of them (and what I did not)
| Round | Confusion (their words) | Reproduced in the app? | My response |
|---|---|---|---|
| Partner r1 | "La página guarda la hora solo para cerrar los 60 minutos; a mí no me la muestra" vs /estado showing "Empezó: 06:20 p.m." | **Yes**: /estado showed start and delivery times; subtracted = her minutes, against the Week-15 shadow rule | **Fixed**: /estado shows neither time; test added |
| Partner r1 | free window "entregada" here, "registrada" in Precios | Yes | **Fixed**: one word, "entregada" (r2 found a third, "primera candidata", in the /pricing title → fixed) |
| Partner r1 | times equal / "a day later still in its 60 minutes" | **No**: artifact of MY prompt ("an hour later", "the next day") over screenshots taken minutes apart | Not counted as a bug; r2 prompt corrected |
| Partner r1+r2 | "Sin factura no pago" / notice only at the bottom | Text position: yes. Invoice: no fix possible this week | **Moved** the "no invoice yet" line above the buttons. Invoice itself = F2 hypothesis, now stronger (🧪), not evidence |
| Partner r2 | "caduca … si no empieza" still shown after she started | Yes | **Fixed** (hidden once started) |
| Partner r2 | can't see when her hour ends | Yes, by design (shadow: no times) | **Not adopted**: knowing her end time = knowing her minutes |
| Finalist r1 | "60 minutos desde que abriste este enlace" contradicts "abrirlo no cuenta" (her worst) | Yes (old banner; screenshot predates my 18:22 fix) | **Fixed**; r2 confirms it's gone, and she'd "open it without tapping Empezar to check it works" |
| Finalist r1 | "24 horas" vs a clock time that doesn't add up | Yes: 24 h counted from creation, not from receipt | **Fixed**: invitation gives the exact deadline |
| Finalist r1 | "en uno solo": does WhatsApp → Chrome count as another device? | Yes: the draft lives in that browser | **Fixed**: "the same browser; if you opened it from WhatsApp, from WhatsApp" |
| Finalist r2 | "hora del centro" from Mexicali (her worst) | Yes | **Fixed**: start screen shows the deadline in her phone's time |
| Finalist r2 | closed screen doesn't say what happened to her marks | Yes | **Fixed**: "what you marked wasn't sent; the firm only sees there was no delivery" |
| Finalist r2 | would she ask for another link? "With the ready-made phrase, yes, embarrassed; without it I think I'd stay quiet." | — | Keeps "she decides" **with** the phrase (🧪); goes to the T5 pre-mortem as the question for Monica |
| Both | "Proyecto de curso", menu Precios/Simulador, tú vs usted, "agente SIMULADO" | Yes (pre-existing) | **Not changed this week** (no new features; honesty labels stay); noted for week 17 |


---

## RAW · PERSONA_r1_socio

Soy Arturo Medina. Leí las cinco pantallas en orden.

---

Mandé la invitación a mi primera finalista. Una hora después abrí el enlace de estado y decía **"Todavía no empieza"**. Lo entendí y me tranquilizó: *"Que el enlace se haya mandado o abierto no cuenta: los 60 minutos empiezan cuando ella toca «Empezar»."* La invitación dice lo mismo: *"tiene 24 horas para empezar"* y *"los 60 minutos empiezan cuando toca «Empezar»"*. Hasta ahí, claro.

Al rato volví a revisar: **"Empezó; está en sus 60 minutos"**, con *"Empezó: 29 nov, 06:20 p.m."*. Aquí algo no me cuadra. El enlace se creó a las *"06:20 p.m."*, y una hora después la página me decía que todavía no empezaba. Ahora me dice que empezó a la misma hora en que lo creé. O la hora está mal, o la pantalla de antes estaba mal. Una de las dos me mintió.

La pantalla 08 es de otra vacante y la vi al día siguiente. Me dicen que la finalista no entregó, pero la pantalla no dice eso. Dice **"Empezó; está en sus 60 minutos"**, con *"Empezó: 29 nov, 05:39 p.m."*. Ya pasó un día, así que no puede seguir en sus 60 minutos. No sé si entregó, si se le cayó la página o si el sistema se trabó. Con lo que veo no puedo concluir nada de ella, y desconfío más de Criba que de la muchacha. Si la descartara por esta pantalla, sería injusto.

¿Le abriría otra ventana? En la invitación dice *"Si en esas 24 horas no puede, o algo falla, dígame y le abro otro, sin costo para nadie"*, y arriba *"una ventana sin entrega no cuenta para nada"*. Eso me anima. Pero en Precios lo gratis es *"La primera ventana **registrada** de cada vacante"*, y arriba decía *"la primera ventana **entregada**"*. ¿Ya gasté mi gratis o no? No lo sé.

¿Pagaría los MX$490 sin factura? No. Me lo dicen honesto: *"Todavía no puedo darle factura"* y *"recibo simple, sin IVA, por transferencia"*. Lo agradezco, pero en mi despacho todo va con factura; sin CFDI no me lo deduzco. Además el pago es por un correo de Gmail a *"un proyecto de estudiante"*, y en Precios veo *"Set de CFDIs del mes, validado por un contador — todavía no existe"*. Con eso no pago.

## Lo que entendí (cuándo empieza, qué me dice /estado, cuánto cuesta)
- Los 60 minutos empiezan cuando ella toca «Empezar». Mandar o abrir el enlace no cuenta. Tiene 24 horas para empezar.
- /estado me dice si todavía no empieza o si ya empezó, con la hora. *"Esta página no guarda nada ni sabe quién la abrió."*
- La primera ventana de cada vacante es gratis. Probar a las demás finalistas cuesta MX$490 por vacante y dura 30 días. Hoy se cobra sin factura, por transferencia.

## Confusiones
1. Una hora después decía *"Todavía no empieza"* y luego *"Empezó: 29 nov, 06:20 p.m."*, la misma hora de *"creado 29 nov, 06:20 p.m."*. **BLOQUEA**: ya no le creo a las horas.
2. En 08, un día después sigue *"está en sus 60 minutos"*. No existe un estado de "no entregó" ni de "se venció". **BLOQUEA**: no sé qué pasó con la candidata.
3. Arriba lo gratis es la *"ventana **entregada**"* y en Precios es la *"ventana **registrada**"*. **BLOQUEA** la decisión de abrir otra.
4. *"Si cierra esta pantalla sin guardarlo, no hay forma de recuperarlo"*. **MOLESTA**: yo vivo en WhatsApp y esto se me pierde.
5. *"Todavía no puedo darle factura"* y *"proyecto de estudiante"*, con el pago por un correo de Gmail. **BLOQUEA** el pago para mí.
6. *"La página guarda la hora solo para cerrar los 60 minutos; a mí no me la muestra"*, pero /estado sí me muestra *"Empezó"*. **MOLESTA**: no sé qué voy a ver y qué no.

## Lo que haría: SOLO LA GRATIS
Usaría la ventana gratis con mi primera finalista. Antes de juzgar a nadie le preguntaría directo si entregó y que me mande su constancia. No crearía la segunda ventana. Primero, no me dan factura. Segundo, si /estado no me sabe decir si alguien entregó, no voy a pagar MX$490 por comparar a dos personas con un tablero que se queda en "está en sus 60 minutos" un día entero.

## La peor confusión, y qué cambiaría
La 08: un día después dice *"Empezó; está en sus 60 minutos"*. Es la peor porque me empuja a pensar mal de la finalista sin pruebas, o a pensar mal de Criba. Haría que, pasados los 60 minutos, /estado diga una de tres cosas con su hora: **"Entregó a las __"**, **"Empezó y no entregó; la ventana cerró a las __"** o **"No empezó; caducó"**. En la de "no entregó" pondría: *"Esto no dice por qué. Puede ser falla de conexión. Ábrale otra sin costo"*, y que deje claro si esa ventana gastó o no la gratis.

---

*Nota fuera del personaje:* las confusiones 1 y 2 tienen pinta de defecto reproducible en la página de estado, no solo de redacción. En 06, "Empezó" sale con la misma hora de creación, y en 08 nunca pasa a un estado terminal. Conviene revisar de dónde saca /estado la hora de inicio y si existe un estado de "venció sin entrega" antes de tomar esto como resultado de usabilidad. Y esto es una persona simulada: son hipótesis 🧪, no evidencia de un socio real.

---

## RAW · PERSONA_r2_socio

Soy el C.P. Arturo Medina. Esto es lo que entiendo de las cinco pantallas, en el orden en que me las pasaron.

**¿Cuándo empiezan los 60 minutos?** Me queda claro. En 02 dice: *"Los 60 minutos empiezan cuando ella toca «Empezar», no cuando el enlace se manda o se abre: la vista previa de WhatsApp pide la página, pero no toca botones."* Y en 04 lo repite: *"Que el enlace se haya mandado o abierto no cuenta"*. Ella tiene *"hasta el 30 de noviembre a las 6:39 p.m. (hora del centro) para empezar"*. Es mi hora, porque estoy en Querétaro. Lo que no sé es a qué hora le terminan. En 06 sale *"Empezó (la hora no se muestra: con la de entrega serían sus minutos)"*. Si me llama a las 8 para decirme que se le fue el internet, no sé si todavía está dentro de su hora.

**La finalista de 08.** La pantalla dice *"Empezó y no hay entrega registrada"* y luego *"Esto no dice nada de ella: pudo fallar su conexión, su teléfono o este sitio, o no tener una hora libre de corrido."* Está bien que lo diga, porque si no, yo pensaría que se rajó. Pero tampoco me dice qué pasó. Yo le hablaría o le escribiría por WhatsApp para preguntarle. La pantalla dice *"Si ella se lo pide, ábrale otra"*, pero ella no sabe que puede pedirla. Así que se la ofrecería yo, siempre que me confirme que falló algo y que no fue falta de ganas. En 02 dice *"esa no cuenta como segunda: dígamelo en el correo y no se cobra"*, y en 08 *"no se cobra"*. Pero si tengo que avisar por correo para que no me cobren, entiendo que el sistema por sí solo no distingue si se la reabrí a ella o si es otra candidata.

**¿Pagaría MX$490 sin factura?** No. En Precios dice *"Todavía no puedo darle factura: no estoy dado de alta"* y *"recibo simple, sin IVA, por transferencia"*, y el cobro es escribiendo a un Gmail. En mi despacho todo se paga con factura, y no voy a deducir un recibo simple. Además, en el plan de MX$490 uno de los renglones trae la etiqueta *"todavía no existe"*.

El problema es que el mismo sitio me dice *"Antes: una ventana por cada finalista, o ninguna"* y *"si solo la hace una, esa es la única con errores a la vista… la perjudica tenerla"*. Si no puedo pagar la segunda, el sitio me pide que no use la primera.

## Lo que entendí (cuándo empieza, qué me dice /estado, cuánto cuesta)
- **Cuándo empieza:** el enlace sirve 24 horas para empezar. Los 60 minutos corren desde que ella toca «Empezar», no desde que se lo mando ni desde que lo abre.
- **Qué me dice /estado:** si todavía no empieza, si ya empezó o si empezó y no hubo entrega. No muestra la hora de inicio. Lo de "sin entrega" lo aclara: *"Esto no dice nada de ella"*.
- **Cuánto cuesta:** la primera ventana entregada de cada vacante es gratis. De la segunda a la décima son MX$490 por toda la vacante, durante 30 días. Se paga hasta que entrega la segunda, por transferencia y con recibo simple, sin factura. Reabrirle la ventana a la misma persona no se cobra.

## Confusiones
1. *"Empezó (la hora no se muestra: con la de entrega serían sus minutos)"*: no sé a qué hora termina su hora, ni si una llamada a las 8 cae dentro del tiempo. **MOLESTA**
2. *"Si ella se lo pide, ábrale otra"* junto con *"dígamelo en el correo y no se cobra"*: ella no sabe que puede pedirla, y yo no sé si, en caso de no avisar, la reapertura cuenta como segunda y me la cobran. **MOLESTA**, y tiene que ver con dinero.
3. *"Si cierra esta pantalla sin guardarlo, no hay forma de recuperarlo"*: si cierro WhatsApp o el navegador sin guardar el enlace, pierdo el estado de mi candidata. **MOLESTA**, y en mi caso es fácil que pase.
4. En 08 dice *"caduca 30 nov, 05:39 p.m. si no empieza"* cuando ya empezó y ya pasó su tiempo. Ese dato ya no sirve y confunde. **MOLESTA**
5. *"Todavía no puedo darle factura"* y *"Set de CFDIs del mes, validado por un contador — todavía no existe"*: me piden pagar sin factura por un plan que incluye algo que no existe. **BLOQUEA** el pago.
6. *"La primera candidata de cada vacante es gratis"* (Precios) frente a *"la primera ventana entregada… es gratis; una ventana sin entrega no cuenta para nada"* (02): no sé si lo gratis se cuenta por candidata o por entrega. **MOLESTA**

## Lo que haría: NADA, por ahora
Lo gratis solo me sirve si pago la segunda, y la segunda no la puedo pagar sin factura. Si la hace solo la primera finalista, el propio sitio dice que *"la perjudica tenerla"*. Antes de crear cualquier enlace le escribiría a Andrés para preguntarle si me puede facturar o cuándo podrá hacerlo. Si me dice que sí, creo las dos ventanas. Si me dice que no, sigo contratando como siempre, a ojo y con el periodo de prueba.

## La peor confusión (una sola), y qué cambiarías
La peor es la 5, porque choca con la regla que el mismo sitio me pone: *"una ventana por cada finalista, o ninguna"*. Para un despacho que todo lo paga con factura, esas dos frases juntas me llevan a no usar Criba. Yo pondría un aviso al principio de "Abrir muestra", antes de los botones, en lugar de dejarlo hasta abajo en Precios: *"¿Su despacho solo paga con factura? Hoy no puedo darla. Si eso le impide pagar la segunda, no abra la primera."* Así lo sé antes de crear el enlace y mandárselo a ella. Si Andrés quiere conservar a clientes como yo, lo que necesita es poder facturar, y eso no se resuelve cambiando la página.

---

## RAW · PERSONA_r1_finalista

Me llega a las 7 de la noche. Primero siento alivio, porque si me piden algo es que sigo en la pelea. Luego se me aprieta el estómago, porque es una prueba y la otra finalista seguro también la recibió.

**Lo que me tranquiliza del mensaje:**
- «abrirlo no cuenta, los 60 minutos empiezan cuando toca «Empezar»». Puedo ver de qué se trata sin quemar mi tiempo.
- «Si en esas 24 horas no puede, o algo falla, dígame y le abro otro, sin costo para nadie». Si se me cae el internet del prepago, no pierdo la oportunidad.
- «Puede consultar leyes, apuntes o una IA… sin castigo». Sí usaría mis apuntes y a lo mejor ChatGPT para redactar el mensaje al cliente, y lo declararía, porque igual me lo preguntan. Pero «sin castigo» no me lo creo del todo. El socio sí va a ver lo que declaré, y no sé si piensa igual que la página.

**La primera pantalla:** «Sus 60 minutos todavía no empiezan». Eso me calma. Después leo «Despacho Ficticio Reyes». ¿Ficticio? Yo me entrevisté con un despacho real. Hasta abajo dice «Proyecto de curso de Andrés Álvarez Morphy». ¿Esto es una tarea de alguien de la universidad? ¿Es de verdad para el trabajo? Arriba hay un menú con «Precios», «Simulador», «Tablero», «Playbook». Parece una página para vender algo, no la prueba del despacho. También me preocupa el plazo: el mensaje dice «24 horas», pero la página dice «hasta el 30 nov, 06:20 p.m.». Si me llegó a las 7, eso es menos de 24 horas. ¿Cuál vale?

**Después de tocar Empezar:** «Tienes 60 minutos **desde que abriste este enlace** (hasta las 07:20 p.m.)». ¡Pero me dijeron que abrirlo no contaba! Si toqué Empezar a las 7:05 y veo «07:20», voy a creer que solo me quedan 15 minutos y entro en pánico. Además, el mensaje me trata de usted y esta pantalla de tú. También dice «Revisa lo que clasificó el agente». ¿Qué agente? A mí me dijeron «facturas ya clasificadas», no me hablaron de ningún agente.

**Mi aparato:** mi celular es lento y la pantalla es chica para revisar 20 facturas. La compu de la casa la usa también mi hermano. «hágala en uno solo» me asusta: si empiezo en la compu y alguien la cierra, o si la abro desde WhatsApp y luego en Chrome, ¿cuenta como el mismo aparato?

## Lo que entendí (tiempo, ayuda permitida, qué ve el socio)
- **Tiempo:** 60 minutos de corrido desde que toco «Empezar». Tengo hasta mañana para empezar, pero no sé si hasta las 6:20 o hasta las 7.
- **Ayuda permitida:** leyes, apuntes o una IA. Al final declaro qué usé.
- **Qué ve el socio:** cuántas de las 4 encontré, qué marqué, qué escribí, qué ayuda declaré y si entregué dentro de la hora. No ve la hora exacta ni mi nombre.
- **Al terminar:** le mando por WhatsApp el mensaje corto que me da la página.

## Confusiones o miedos
1. «Tienes 60 minutos **desde que abriste este enlace** (hasta las 07:20 p.m.)». Contradice «abrirlo no cuenta». **BLOQUEA**: puedo entrar en pánico a mitad de la prueba o pensar que ya perdí tiempo.
2. «Despacho Ficticio Reyes» y «Proyecto de curso de Andrés Álvarez Morphy». Me hace dudar de que la prueba sea real o de que la vea mi despacho. **BLOQUEA**: antes de empezar le escribiría al socio para preguntar.
3. «tiene 24 horas para empezar» frente a «hasta el 30 nov, 06:20 p.m.». Las horas no cuadran. **MOLESTA**.
4. «hágala en uno solo» y «se guarda en este aparato». No sé si cambiar de WhatsApp a Chrome cuenta como cambiar de aparato, y la compu es compartida. **MOLESTA**, y casi bloquea.
5. Menú con «Precios», «Simulador», «Tablero». Me distrae y me da miedo tocar algo equivocado o que me cobren, aunque el mensaje dice «No tiene costo». **MOLESTA**.
6. «Revisa lo que clasificó el agente» y «agente SIMULADO». No sé qué es el agente ni si lo estoy evaluando a él o me están evaluando a mí. **MOLESTA**.
7. «sin castigo». No me lo creo del todo, porque el socio lo ve. **MOLESTA**.

## Lo que haría: MAÑANA
Hoy a las 7 estoy con mi familia, la compu está ocupada y la cabeza también. Hoy en la noche le contestaría al socio «Sí, la hago mañana temprano». Le preguntaría si «Despacho Ficticio» es normal y si el límite es a las 6:20 o a las 7. Mañana temprano la haría en la compu, con la casa en silencio, para tener las 20 facturas en pantalla grande y mis apuntes a un lado. No pediría otro día, porque necesito el trabajo y no quiero verme lenta frente a la otra finalista.

## La peor confusión (una sola), y qué cambiaría del mensaje
**«Tienes 60 minutos desde que abriste este enlace (hasta las 07:20 p.m.)».** Es justo lo contrario de lo que me prometieron en el mensaje y en la pantalla anterior, y aparece cuando ya empecé y no hay vuelta atrás. Lo cambiaría por: «Tus 60 minutos empezaron cuando tocaste Empezar, a las [hora]. Tienes hasta las [hora + 60]». Y que la pantalla me hable de usted, igual que el mensaje.

---

*Nota fuera del personaje:* Daniela es sintética. Esto es una hipótesis 🧪 de usabilidad, no evidencia de lo que haría una finalista real. Lo que sí se puede comprobar en las capturas son las contradicciones de texto. Primero, «desde que abriste este enlace» frente a «abrirlo no cuenta». Segundo, «24 horas» frente a «06:20 p.m.». Tercero, el cambio de usted a tú entre el mensaje y la segunda pantalla. Que la etiqueta «Despacho Ficticio» y el pie de página de curso hagan que una candidata desconfíe es solo inferencia ❓.

---

## RAW · PERSONA_r2_finalista

Me llega a las 7 de la noche y lo primero que siento es un hueco en el estómago, pero también alivio, porque sigo en la pelea. Luego leo «Antes de decidir le pido una muestra de trabajo» y entiendo que la otra finalista recibió lo mismo y que esto es el desempate.

**El mensaje.** Lo que más me tranquiliza es «abrirlo no cuenta, los 60 minutos empiezan cuando toca "Empezar"». Así puedo abrirlo para ver de qué se trata sin quemarme. También me ayuda «Exactamente 4 están mal» (en la página), porque sé cuándo parar de buscar. Y «sin costo para nadie» y «sin castigo» me bajan un poco los nervios.

Lo que me asusta:

- **La hora.** Dice «hasta el 30 de noviembre a las 6:39 p.m. (hora del centro)». Yo estoy en Mexicali. ¿Eso son las 4:39 de la tarde aquí? Creo que sí, pero no estoy segura, y en la pantalla dice nada más «30 nov, 06:39 p.m.», sin «del centro». Si me confío de la pantalla, puedo llegar tarde.
- **«se queda guardado en ese mismo aparato y en el mismo navegador».** Mi celular es de los baratos. No sé bien qué es «el navegador» cuando abro algo desde WhatsApp. Entiendo que no tengo que cambiarme a la compu de la casa, pero me da miedo hacer algo mal sin darme cuenta.
- **Las letras de hasta abajo.** Al abrirlo veo un menú con «Precios, Simulador, Memo 10:1, Tablero, Rúbrica, Playbook…» y abajo «Proyecto de curso de Andrés Álvarez Morphy (Crystal Ball Studio, 2026)». ¿Proyecto de curso? ¿Esto es del despacho o de una escuela? Por un momento pienso que es un fraude o que el despacho me está usando para una tarea de alguien.
- **Qué ve el socio.** El mensaje dice «La página guarda la hora solo para cerrar los 60 minutos; a mí no me la muestra». Pero adentro dice «se registra solo este intento (hora de inicio, de entrega y qué marcaste)». ¿Ve la hora o no? Y él mismo dice que va a ver «que entregó dentro de la hora».

**Cuándo lo abriría.** Hoy en la noche, cuando la casa esté tranquila y pueda tener una hora sin que me interrumpan. No me atrevo a dejarlo para mañana con lo de la hora del centro. No le diría que no puedo, porque necesito el trabajo.

**La ayuda.** Tendría a la mano mis apuntes de IVA y deducibles y probablemente usaría una IA para redactar el mensaje al cliente. ¿Lo declararía? Los apuntes sí. La IA la pondría en chiquito, «para revisar redacción», porque no le creo del todo al «sin castigo». ¿Y si la otra finalista no usó nada?

**Si me pasa lo de la captura r2-03.** Veo «No se puede abrir esta muestra / Los 60 minutos de este enlace ya terminaron» y me quiero morir. Pienso que perdí todo, y la pantalla no me dice si lo que marqué se guardó, se mandó o se perdió. Lo que me salva es «no es una falta suya y el despacho no lo ve como una», y que ya me dan la frase: «Se me cerró la muestra antes de entregar. ¿Me puede abrir otro enlace?». Sí se la mandaría, pero tardaría un rato, con vergüenza, y le agregaría «se me fue la señal, disculpe». Sin esa frase lista creo que me quedaría callada. Lo de «la muestra libre sigue abierta (esa no se registra)» no me sirve; no quiero practicar, quiero que el socio me vea.

---

## Lo que entendí (tiempo, ayuda permitida, qué ve el socio)
- Son 60 minutos de corrido desde que toco «Empezar». Abrir el enlace no cuenta. Tengo hasta el 30 nov a las 6:39 p.m. hora del centro para empezar.
- Puedo usar leyes, apuntes o IA, y al final declaro qué usé «sin castigo».
- El socio ve cuántas de las 4 encontré, qué marqué, qué escribí, qué ayuda declaré y si entregué dentro de la hora. Al final le mando el mensaje corto que me dé la página.

## Confusiones o miedos
1. «(hora del centro)» contra «30 nov, 06:39 p.m.» sin zona en la pantalla. Desde Mexicali no sé si son las 4:39 o las 6:39. **BLOQUEA** (puedo perder el plazo).
2. «se queda guardado en ese mismo aparato y en el mismo navegador»: no sé qué navegador estoy usando dentro de WhatsApp. **MOLESTA**.
3. «a mí no me la muestra» contra «se registra solo este intento (hora de inicio, de entrega…)»: no sé qué ve de verdad el socio. **MOLESTA**.
4. «Proyecto de curso de Andrés Álvarez Morphy» y el menú «Precios / Simulador / Playbook»: dudo si es del despacho o es un fraude. **MOLESTA**, y casi bloquea.
5. En r2-03, «Los 60 minutos de este enlace ya terminaron» sin decir qué pasó con lo que ya marqué. ¿El socio ve que empecé y no entregué? **MOLESTA**. Me deja con angustia aunque la frase lista me ayuda.
6. «sin castigo» por usar IA: no lo creo del todo, así que declararía a medias. **MOLESTA**.
7. El mensaje me habla de «usted» y la muestra de «tú» («marcaste»); además dice «agente SIMULADO» y no sé si es una persona o una máquina. **MOLESTA** poco.

## Lo que haría: ABRIRLO HOY
Lo abro hoy en la noche, cuando tenga una hora tranquila. Me da miedo que lo de «hora del centro» me haga perder el plazo de mañana, y necesito el trabajo. Antes lo abriría sin tocar «Empezar» para ver que funcione, porque dice que abrirlo no cuenta.

## La peor confusión, y qué cambiaría
La hora límite. El mensaje dice «hora del centro», la pantalla no dice zona, y yo estoy en Mexicali. Pondría la hora en la zona de quien lo recibe, o las dos juntas: «hasta mañana 30 nov, 6:39 p.m. hora del centro (4:39 p.m. en Tijuana/Mexicali)». Y en la pantalla, la misma hora con la misma zona.
