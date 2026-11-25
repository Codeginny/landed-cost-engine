// Catálogo de EJEMPLO para probar la experiencia. Precios y productos inventados.
// Más adelante se reemplaza por los productos que traigan los links de afiliado o que pegue la usuaria.

export type Tienda = 'Temu' | 'Shein'

export type Producto = {
  id: string
  nombre: string
  tienda: Tienda
  categoria: string
  precioUsd: number
  envioUsd: number
  descripcion: string
  medida: string // tamaño real, para que no haya sorpresas
  fondo: string
  link?: string // tu link de afiliado del producto; sin link se abre la tienda
}

export const catalogo: Producto[] = [
  { id: 'org-acr', nombre: 'Organizador acrílico de 4 cajones', tienda: 'Temu', categoria: 'Hogar', precioUsd: 12.9, envioUsd: 0, descripcion: 'Para maquillaje, cables o especias. Transparente y apilable.', medida: '24 × 15 × 18 cm', fondo: '#E8F1FF' },
  { id: 'frascos', nombre: 'Set de 6 frascos herméticos', tienda: 'Temu', categoria: 'Hogar', precioUsd: 9.5, envioUsd: 0, descripcion: 'Vidrio con tapa de bambú, para despensa.', medida: '500 ml cada uno', fondo: '#FFF4E0' },
  { id: 'lampara', nombre: 'Lámpara LED de mesa recargable', tienda: 'Temu', categoria: 'Hogar', precioUsd: 14.2, envioUsd: 0, descripcion: 'Luz cálida con 3 intensidades, carga USB-C.', medida: '30 cm de alto', fondo: '#FFFBE0' },
  { id: 'vestido', nombre: 'Vestido midi floreado', tienda: 'Shein', categoria: 'Ropa', precioUsd: 16.8, envioUsd: 2.5, descripcion: 'Tela liviana, talles S a XL. Mirá la tabla de talles: suelen ser más chicos.', medida: 'Largo 110 cm (talle M)', fondo: '#FFE8F0' },
  { id: 'zapas', nombre: 'Zapatillas urbanas blancas', tienda: 'Shein', categoria: 'Ropa', precioUsd: 21.0, envioUsd: 2.5, descripcion: 'Suela de goma, plantilla acolchada.', medida: 'Talles 35 a 40 (EU)', fondo: '#EEF0F3' },
  { id: 'mochila', nombre: 'Mochila escolar impermeable', tienda: 'Shein', categoria: 'Chicos', precioUsd: 18.4, envioUsd: 2.5, descripcion: 'Con bolsillo térmico para la vianda.', medida: '40 × 28 × 14 cm', fondo: '#E6F7EE' },
  { id: 'globos', nombre: 'Kit de 100 globos pastel', tienda: 'Temu', categoria: 'Cotillón', precioUsd: 7.9, envioUsd: 0, descripcion: 'Con cinta, bomba de aire y arco para armar.', medida: 'Globos de 25 cm', fondo: '#F3E8FF' },
  { id: 'toppers', nombre: 'Toppers para torta (24 u.)', tienda: 'Temu', categoria: 'Cotillón', precioUsd: 4.6, envioUsd: 0, descripcion: 'Cartulina con palito de madera, temática unicornio.', medida: '6 cm cada uno', fondo: '#FFEFF6' },
  { id: 'aros', nombre: 'Set de 12 pares de aros', tienda: 'Shein', categoria: 'Accesorios', precioUsd: 8.3, envioUsd: 2.5, descripcion: 'Baño dorado, hipoalergénicos.', medida: 'De 1 a 4 cm', fondo: '#FFF6DB' },
  { id: 'auris', nombre: 'Auriculares inalámbricos', tienda: 'Temu', categoria: 'Tecnología', precioUsd: 19.9, envioUsd: 0, descripcion: 'Bluetooth 5.3 con estuche de carga. Revisá homologación antes de comprar.', medida: 'Estuche de 6 cm', fondo: '#E9EEF5' },
  { id: 'body', nombre: 'Pack de 5 bodies de bebé', tienda: 'Shein', categoria: 'Chicos', precioUsd: 13.5, envioUsd: 2.5, descripcion: 'Algodón, 0 a 12 meses.', medida: 'Talle 6 meses: 62 cm', fondo: '#E8F8FF' },
  { id: 'brochas', nombre: 'Set de 12 brochas de maquillaje', tienda: 'Shein', categoria: 'Belleza', precioUsd: 7.2, envioUsd: 2.5, descripcion: 'Cerdas sintéticas con estuche.', medida: 'De 10 a 17 cm', fondo: '#FCEBF2' },
  { id: 'guirnalda', nombre: 'Guirnalda de luces LED 10 m', tienda: 'Temu', categoria: 'Cotillón', precioUsd: 6.4, envioUsd: 0, descripcion: 'Luz cálida a pilas o USB, ideal para salones y jardines.', medida: '10 m, 100 luces', fondo: '#FFF8D6' },
  { id: 'centro-mesa', nombre: 'Centros de mesa dorados (6 u.)', tienda: 'Temu', categoria: 'Cotillón', precioUsd: 11.8, envioUsd: 0, descripcion: 'Para casamientos y 15 años. Se combinan con flores o velas.', medida: '25 cm de alto', fondo: '#FFF2DF' },
  { id: 'props', nombre: 'Kit de props para fotos (30 u.)', tienda: 'Temu', categoria: 'Cotillón', precioUsd: 5.3, envioUsd: 0, descripcion: 'Carteles y accesorios para cabina de fotos y despedidas.', medida: 'De 15 a 30 cm', fondo: '#F3E8FF' },
  { id: 'almohadones', nombre: 'Fundas de almohadón (4 u.)', tienda: 'Shein', categoria: 'Hogar', precioUsd: 10.9, envioUsd: 2.5, descripcion: 'Lino símil, tonos neutros. Para renovar el living sin gastar de más.', medida: '45 × 45 cm', fondo: '#F1ECE4' },
  { id: 'espejo', nombre: 'Espejo redondo de pared', tienda: 'Temu', categoria: 'Hogar', precioUsd: 17.5, envioUsd: 0, descripcion: 'Marco metálico fino. Agranda visualmente los ambientes chicos.', medida: '50 cm de diámetro', fondo: '#EAF0F5' },
  { id: 'cortinas', nombre: 'Cortinas blackout (2 paños)', tienda: 'Shein', categoria: 'Hogar', precioUsd: 19.6, envioUsd: 2.5, descripcion: 'Bloquean la luz y ayudan a mantener la temperatura.', medida: '140 × 220 cm cada paño', fondo: '#E9E6F2' },
  { id: 'vinilo', nombre: 'Vinilo adhesivo para plotter (10 hojas)', tienda: 'Temu', categoria: 'Librería', precioUsd: 8.9, envioUsd: 0, descripcion: 'Colores surtidos, para stickers, tazas y personalizados.', medida: '30 × 30 cm cada hoja', fondo: '#EAF4FF' },
  { id: 'foil', nombre: 'Papel foil dorado y plateado (20 u.)', tienda: 'Temu', categoria: 'Librería', precioUsd: 6.2, envioUsd: 0, descripcion: 'Para invitaciones, etiquetas y tarjetas con brillo.', medida: 'A4', fondo: '#FFF6DB' },
  { id: 'sellos', nombre: 'Set de sellos de madera (30 u.)', tienda: 'Shein', categoria: 'Librería', precioUsd: 9.7, envioUsd: 2.5, descripcion: 'Letras y números para personalizar packaging.', medida: '2 × 2 cm cada sello', fondo: '#F1ECE4' },
  { id: 'cintas', nombre: 'Cintas de raso surtidas (25 rollos)', tienda: 'Temu', categoria: 'Librería', precioUsd: 7.4, envioUsd: 0, descripcion: 'Para moños, souvenirs y packaging de regalos.', medida: '1 cm × 5 m cada rollo', fondo: '#FFE8F0' },
]

// Si un producto todavía no tiene link, se abre la tienda para buscarlo.
export const tiendaInicio: Record<Tienda, string> = { Temu: 'https://www.temu.com', Shein: 'https://www.shein.com' }

export const categorias = ['Todo', ...Array.from(new Set(catalogo.map((p) => p.categoria)))]
