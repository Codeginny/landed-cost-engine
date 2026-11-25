// Panel de variables globales: todo número que la normativa puede cambiar vive acá, con su fuente y fecha.
// `verificar: true` = dato de prensa o de fuentes no oficiales, a confirmar en ARCA / Boletín Oficial antes de lanzar.

export type Regla = { valor: number; unidad: string; fuente: string; actualizado: string; verificar?: boolean }

export const reglas = {
  franquiciaUsd: { valor: 400, unidad: 'USD FOB por envío', fuente: 'Decreto 604/2026 y RG ARCA 5884/2026 (vía prensa)', actualizado: '2026-11-25', verificar: true },
  maxEnvioUsd: { valor: 3000, unidad: 'USD por envío', fuente: 'Régimen courier ARCA', actualizado: '2026-11-25', verificar: true },
  maxPesoKg: { valor: 50, unidad: 'kg por envío courier', fuente: 'Régimen courier ARCA', actualizado: '2026-11-25', verificar: true },
  enviosPorAnio: { valor: 5, unidad: 'envíos con franquicia por persona y año', fuente: 'Precisiones ARCA, octubre 2026 (vía prensa)', actualizado: '2026-11-25', verificar: true },
  unidadesMismaEspecie: { valor: 3, unidad: 'unidades iguales por envío', fuente: 'Régimen courier: uso personal, sin fin comercial', actualizado: '2026-11-25', verificar: true },
  iva: { valor: 21, unidad: '% sobre el valor del envío', fuente: 'La franquicia no exime de IVA', actualizado: '2026-11-25', verificar: true },
  derechosExcedente: { valor: 50, unidad: '% sobre el excedente de la franquicia', fuente: 'Estimado: el tributo sobre el excedente varía por régimen', actualizado: '2026-11-25', verificar: true },
  percepcionTarjeta: { valor: 30, unidad: '% al pagar con tarjeta en pesos', fuente: 'RG ARCA 5617 (a cuenta de Ganancias/Bienes Personales)', actualizado: '2026-11-25', verificar: true },
  envioGratisTemuArs: { valor: 37000, unidad: 'ARS de compra mínima para envío gratis en Temu (desde la 2.ª compra)', fuente: 'El Cronista (vía prensa); cambia seguido', actualizado: '2026-11-25', verificar: true },
  envioGratisSheinArs: { valor: 56051, unidad: 'ARS de compra mínima para envío gratis en Shein', fuente: 'iProUP (vía prensa); la ayuda de Shein muestra otra escala', actualizado: '2026-11-25', verificar: true },
  dolarOficial: { valor: 1450, unidad: 'ARS por USD', fuente: 'Carga manual: actualizar cada día', actualizado: '2026-11-25', verificar: true },
} satisfies Record<string, Regla>
