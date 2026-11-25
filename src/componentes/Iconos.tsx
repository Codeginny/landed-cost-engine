// Un único set de íconos para toda la app: Lucide (trazo 2, esquinas redondeadas).
import { Baby, Gem, Headphones, House, Package, PartyPopper, PenTool, Shirt, Sparkles, type LucideIcon } from 'lucide-react'

export {
  ArrowRight, Calculator, ChevronDown, CircleAlert as Aviso, Minus, Moon as Luna, Plus as Mas, Ruler as Regla,
  Search as Lupa, ShoppingBag as Bolsa, Sun as Sol, Trash2, X as Cerrar,
} from 'lucide-react'

const porCategoria: Record<string, LucideIcon> = {
  Hogar: House, Ropa: Shirt, Chicos: Baby, Cotillón: PartyPopper, Accesorios: Gem, Tecnología: Headphones, Belleza: Sparkles, Librería: PenTool,
}

// Miniatura del producto mientras no haya fotos reales.
export function Miniatura({ categoria, fondo, className = 'h-8 w-8' }: { categoria: string; fondo: string; className?: string }) {
  const Icono = porCategoria[categoria] ?? Package
  return (
    <div className="flex h-full w-full items-center justify-center text-tinta/70" style={{ background: fondo }}>
      <Icono className={className} strokeWidth={1.5} />
    </div>
  )
}
