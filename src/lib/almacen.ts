// Única puerta de salida de datos. Hoy escribe en el archivo local; mañana se reemplaza por Supabase.
export type TipoEvento = 'visita' | 'calculo' | 'carrito' | 'tienda' | 'whatsapp' | 'ir-tienda' | 'pais' | 'encuesta' | 'instalar' | 'csat'
export type Evento = { tipo: TipoEvento; datos?: Record<string, unknown> }
export type EventoGuardado = Evento & { visitante: string; recibido: string }

// Identificador anónimo por navegador: permite medir retención sin pedir datos personales.
function visitante(): string {
  try {
    let id = localStorage.getItem('lupa-visitante')
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem('lupa-visitante', id)
    }
    return id
  } catch {
    return 'sin-almacenamiento'
  }
}

export async function registrar(evento: Evento) {
  try {
    await fetch('/api/respuestas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...evento, visitante: visitante() }) })
  } catch {
    // Sin servidor (por ejemplo en una vista previa estática) no se rompe nada.
  }
}

export async function leerEventos(): Promise<EventoGuardado[]> {
  try {
    const r = await fetch('/api/respuestas')
    return r.ok ? await r.json() : []
  } catch {
    return []
  }
}
