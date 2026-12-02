// Semana 12: el paso 4 del Método como función. Una regla fija decide y existe el estado "no sé".
// Usa la MISMA función que califica la muestra real. El resultado habla de la tarea, nunca de la persona.
import { calificarSeleccion } from './muestra.js'

export function resultadoDeTarea(entrega) {
  if (!entrega || !Array.isArray(entrega.marcas)) return { estado: 'sin_entrega', texto: 'Sin entrega: no dice nada de ella.' }
  const r = calificarSeleccion(entrega.marcas)
  return {
    estado: 'con_entrega',
    encontro: r.aciertos, se_le_fueron: r.omitidos, marco_de_mas: r.falsos, rubrica: r.version,
    texto: `En esta tarea encontró ${r.aciertos.length} de ${r.aciertos.length + r.omitidos.length} y marcó ${r.falsos.length} de más.`,
  }
}
