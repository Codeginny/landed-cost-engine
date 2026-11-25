import { Minus, Mas, Trash2 } from './Iconos'

// Selector de cantidad: con 1 unidad, el botón de restar pasa a ser "quitar".
export function Contador({ valor, onCambiar, quitable = false }: { valor: number; onCambiar: (n: number) => void; quitable?: boolean }) {
  const RestarIcono = quitable && valor === 1 ? Trash2 : Minus
  return (
    <div className="inline-flex items-center rounded-full bg-black/5 p-1 dark:bg-white/10">
      <button className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white dark:hover:bg-tinta" onClick={() => onCambiar(valor - 1)}
        aria-label={quitable && valor === 1 ? 'Quitar del carrito' : 'Restar uno'}><RestarIcono className="h-4 w-4" /></button>
      <span className="w-7 text-center text-sm font-bold tabular-nums">{valor}</span>
      <button className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white dark:hover:bg-tinta" onClick={() => onCambiar(valor + 1)} aria-label="Sumar uno"><Mas className="h-4 w-4" /></button>
    </div>
  )
}
