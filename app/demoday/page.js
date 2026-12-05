import Link from 'next/link'
import { FECHA, ULTIMO_ATAQUE, MAPA, AFIRMACION, USUARIOS, SOMBRA, V2, SIGUIENTE, TRANSFER, TACHADO, REGLAS_VIVAS } from '../../lib/demoday'

export const metadata = { title: 'Demo Day — Criba' }

const H2 = ({ id, children }) => <h2 id={id} className="text-2xl font-bold">{children}</h2>
const Caja = ({ children, tono = '' }) => <div className={`rounded-2xl border p-5 ${tono || 'border-neutral-800 bg-neutral-900'}`}>{children}</div>
const Enlace = ({ h, t }) => h.startsWith('http') ? <a href={h} className="underline">{t}</a> : <Link href={h} className="underline">{t}</Link>

export default function DemoDay() {
  const r = TRANSFER.resultado
  return (
    <article className="max-w-3xl space-y-10">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-widest text-amber-300">Demo Day · semana 17 · {FECHA}</p>
        <h1 className="text-3xl font-bold">Lo que Criba puede defender hoy, lo que no, y dónde está cada cosa</h1>
        <p className="text-neutral-300">Una página para quien evalúa. No hay funciones nuevas: junta lo que ya existía, cuenta a las personas reales por tipo de evidencia y dice qué prueba sigue. Todo lo simulado se nombra como simulado.</p>
      </header>

      <section className="space-y-3">
        <H2 id="mapa">1 · Dónde está cada cosa</H2>
        <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm">
          <tbody>{MAPA.map(m => <tr key={m.que} className="border-t border-neutral-800 align-top">
            <td className="p-2 font-semibold">{m.que}</td>
            <td className="p-2">{m.donde.map(([h, t], i) => <span key={h}>{i > 0 && ' · '}<Enlace h={h} t={t} /></span>)}</td>
            <td className="p-2 text-neutral-400">{m.nota}</td>
          </tr>)}</tbody>
        </table></div>
      </section>

      <section className="space-y-3">
        <H2 id="afirmacion">2 · La afirmación que defiendo</H2>
        <Caja tono="border-amber-300/40 bg-amber-300/5">
          <p className="text-lg font-semibold">{AFIRMACION.texto}</p>
          <ul className="mt-3 space-y-2 text-sm text-neutral-300">{AFIRMACION.apoyos.map(a => <li key={a.que}>• {a.que} <b>Antes: {a.antes}. Después: {a.despues}.</b> <span className="text-neutral-400">({a.tipo})</span></li>)}</ul>
        </Caja>
        <p className="text-sm text-neutral-300"><b>Última vez que se atacaron las afirmaciones de Criba contra producción: {ULTIMO_ATAQUE.dia}</b> ({ULTIMO_ATAQUE.que}; build {ULTIMO_ATAQUE.build}). Si esta fecha se ve vieja, es que nadie lo ha vuelto a hacer.</p>
        <Caja>
          <h3 className="font-semibold">Lo que esa afirmación no dice</h3>
          <ul className="mt-2 space-y-2 text-sm text-neutral-300">{AFIRMACION.noDice.map(x => <li key={x}>• {x}</li>)}</ul>
        </Caja>
        <Caja>
          <h3 className="font-semibold">Su limitación</h3>
          <p className="mt-2 text-sm text-neutral-300">{AFIRMACION.limitacion}</p>
          <h3 className="mt-4 font-semibold">Qué me haría cambiar de opinión</h3>
          <ul className="mt-2 space-y-2 text-sm text-neutral-300">{AFIRMACION.cambiaDeOpinion.map(x => <li key={x}>• {x}</li>)}</ul>
        </Caja>
      </section>

      <section className="space-y-3">
        <H2 id="usuarios">3 · Personas reales, contadas</H2>
        <p className="text-neutral-300">La meta eran {USUARIOS.meta} personas externas distintas usando Criba. <b>No se llegó.</b> Separo lo que mandé, lo que alguien hizo, lo que alguien dijo y lo que nadie ha hecho.</p>
        <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-xs uppercase text-neutral-400"><tr><th className="p-2">Qué</th><th className="p-2">Cuántas</th><th className="p-2">De dónde sale</th></tr></thead>
          <tbody>{USUARIOS.filas.map(f => <tr key={f.tipo} className="border-t border-neutral-800 align-top">
            <td className="p-2 font-semibold">{f.tipo}</td>
            <td className="p-2 whitespace-nowrap">{f.cuenta}</td>
            <td className="p-2 text-neutral-300">{f.detalle} <span className="text-neutral-400">({f.etiqueta})</span></td>
          </tr>)}</tbody>
        </table></div>
        <p className="text-sm text-neutral-400">{USUARIOS.simulado}</p>
      </section>

      <section className="space-y-3">
        <H2 id="sombra">4 · La cláusula sombra</H2>
        <Caja>
          <p className="font-semibold">{SOMBRA.dano}</p>
          <ul className="mt-2 space-y-2 text-sm text-neutral-300">{SOMBRA.decisiones.map(x => <li key={x}>• {x}</li>)}</ul>
          <p className="mt-3 text-sm text-neutral-400">{SOMBRA.limite}</p>
        </Caja>
      </section>

      <section className="space-y-3">
        <H2 id="otro-publico">5 · El mismo proceso, para otro público</H2>
        <p className="text-neutral-300">{TRANSFER.publico}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Caja><h3 className="font-semibold">Lo que reutilicé</h3><ul className="mt-2 space-y-1 text-sm text-neutral-300">{TRANSFER.reutilice.map(x => <li key={x}>• {x}</li>)}</ul></Caja>
          <Caja><h3 className="font-semibold">Lo que cambié</h3><ul className="mt-2 space-y-1 text-sm text-neutral-300">{TRANSFER.cambie.map(x => <li key={x}>• {x}</li>)}</ul></Caja>
        </div>
        {r && <>
          <Caja>
            <h3 className="font-semibold">Lo que esperaba y lo que pasó</h3>
            <ul className="mt-2 space-y-2 text-sm text-neutral-300">{r.esperadoVsReal.map(([e, real, ok]) => <li key={e}>• <span className="text-neutral-400">Esperaba:</span> {e} <span className="text-neutral-400">Pasó:</span> {real} <b>{ok}</b></li>)}</ul>
            <p className="mt-3 text-sm text-neutral-400">Tiempo de máquina: {r.segundos} segundos en seis chats nuevos. El rastro completo de cada rol está en <Link href="/proceso#pieza-d" className="underline">/proceso</Link>.</p>
          </Caja>
          <Caja>
            <h3 className="font-semibold">La pieza que salió <span className="text-sm font-normal text-neutral-400">· {r.estado}</span></h3>
            <p className="mt-2 font-semibold">{r.pieza.titular}</p>
            <p className="mt-2 text-sm text-neutral-300">{r.pieza.cuerpo}</p>
            <p className="mt-2 text-sm text-neutral-300">{r.pieza.pregunta}</p>
            <p className="mt-2 text-sm text-neutral-300">{r.pieza.siguiente_paso}</p>
          </Caja>
          <Caja tono="border-amber-300/40 bg-amber-300/5">
            <h3 className="font-semibold">Lo que el proceso no pudo decidir y decidí yo</h3>
            <ul className="mt-2 space-y-2 text-sm text-neutral-300">{r.juicio.map(x => <li key={x}>• {x}</li>)}</ul>
          </Caja>
        </>}
      </section>

      <section className="space-y-3">
        <H2 id="v2">6 · Hoja de ruta V2: tres cosas, ninguna construida</H2>
        {V2.map((v, i) => <Caja key={v.que}><h3 className="font-semibold">{i + 1}. {v.que}</h3><p className="mt-1 text-sm text-neutral-300"><span className="text-neutral-400">Por qué:</span> {v.porque}</p><p className="mt-1 text-sm text-neutral-300"><span className="text-neutral-400">Antes de construir:</span> {v.antes}</p></Caja>)}
      </section>

      <section className="space-y-3">
        <H2 id="siguiente">7 · La siguiente prueba, con lo que espero antes de hacerla</H2>
        {SIGUIENTE.map(s => <Caja key={s.dia}><h3 className="font-semibold">{s.dia}</h3><p className="mt-1 text-sm text-neutral-300">{s.que}</p><p className="mt-1 text-sm text-neutral-300"><span className="text-neutral-400">Espero:</span> {s.espero}</p></Caja>)}
      </section>

      <section className="space-y-3">
        <H2 id="reglas">8 · Las reglas que siguen en pie, y lo que ya no prometo</H2>
        <Caja><h3 className="font-semibold">Reglas con fecha</h3><ul className="mt-2 space-y-2 text-sm text-neutral-300">{REGLAS_VIVAS.map(x => <li key={x}>• {x}</li>)}</ul></Caja>
        <Caja><h3 className="font-semibold">Tachado en público</h3><ul className="mt-2 space-y-2 text-sm text-neutral-300">{TACHADO.map(x => <li key={x} className="line-through decoration-neutral-500">{x}</li>)}</ul><p className="mt-2 text-sm text-neutral-400">Me quedo con dos tareas antes del 15 de diciembre: los cuatro mensajes del lunes 7 y el contador titulado.</p></Caja>
      </section>

      <p className="text-sm text-neutral-400">Repositorio: <a className="underline" href="https://github.com/andresbuildshub/w04-criba">github.com/andresbuildshub/w04-criba</a> · Decisiones fechadas: <a className="underline" href="https://github.com/andresbuildshub/w04-criba/blob/main/docs/DECISIONS.md">docs/DECISIONS.md</a> · Andrés Álvarez Morphy, estudiante (Crystal Ball Studio).</p>
    </article>
  )
}
