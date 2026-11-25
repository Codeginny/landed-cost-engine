import { useState } from 'react'
import { registrar } from '../lib/almacen'

// Encuesta de satisfacción de un toque (CSAT), al ver el total final.
export function Csat() {
  const [nota, setNota] = useState<number | null>(null)
  if (nota) return <p className="text-center text-sm font-semibold text-emerald-700 dark:text-emerald-400">¡Gracias por tu respuesta!</p>
  return (
    <div className="flex items-center justify-between gap-2 rounded-2xl bg-black/[0.03] px-3 py-2 dark:bg-white/5">
      <span className="text-xs font-semibold">¿Te sirvió el cálculo?</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} onClick={() => { setNota(n); registrar({ tipo: 'csat', datos: { nota: n } }) }} aria-label={`${n} de 5`}
            className="h-8 w-8 rounded-full text-sm font-bold transition hover:bg-amarillo hover:text-tinta">{n}</button>
        ))}
      </div>
    </div>
  )
}
