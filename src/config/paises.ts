import { reglas } from './reglas'

// Reglas de compras internacionales por país. Cada país define su moneda, su umbral libre de
// impuestos (de minimis) y qué se paga por encima. Todo valor viene con fuente y queda marcado
// para verificar contra la norma oficial antes de publicar.

export type CodigoPais = 'AR' | 'CL' | 'CO'

export type Pais = {
  codigo: CodigoPais
  nombre: string
  moneda: string // código ISO 4217
  locale: string
  cambio: number // unidades de moneda local por USD (carga manual)
  umbralUsd: number // por debajo no se pagan derechos/arancel
  ivaPct: number
  ivaSoloSobreUmbral: boolean // true: el IVA sólo aplica si se pasa el umbral
  arancelPct: number
  arancelSobre: 'excedente' | 'total'
  percepcionTarjetaPct: number // recargo al pagar con tarjeta en moneda local (0 si no existe)
  unidadesMax?: number
  maxEnvioUsd?: number
  enviosPorAnio?: number
  envioGratis?: { Temu: number; Shein: number } // en moneda local
  fuentes: string[]
}

export const paises: Record<CodigoPais, Pais> = {
  AR: {
    codigo: 'AR', nombre: 'Argentina', moneda: 'ARS', locale: 'es-AR', cambio: reglas.dolarOficial.valor,
    umbralUsd: reglas.franquiciaUsd.valor, ivaPct: reglas.iva.valor, ivaSoloSobreUmbral: false,
    arancelPct: reglas.derechosExcedente.valor, arancelSobre: 'excedente', percepcionTarjetaPct: reglas.percepcionTarjeta.valor,
    unidadesMax: reglas.unidadesMismaEspecie.valor, maxEnvioUsd: reglas.maxEnvioUsd.valor, enviosPorAnio: reglas.enviosPorAnio.valor,
    envioGratis: { Temu: reglas.envioGratisTemuArs.valor, Shein: reglas.envioGratisSheinArs.valor },
    fuentes: ['ARCA, régimen courier (Decreto 604/2026, vía prensa)', 'RG ARCA 5617 (percepción)'],
  },
  CL: {
    codigo: 'CL', nombre: 'Chile', moneda: 'CLP', locale: 'es-CL', cambio: 950,
    umbralUsd: 500, ivaPct: 19, ivaSoloSobreUmbral: false, arancelPct: 6, arancelSobre: 'total', percepcionTarjetaPct: 0,
    fuentes: ['Ley de Cumplimiento Tributario: IVA a compras internacionales desde oct. 2025 (vía ivachile.cl)', 'Arancel general 6% sobre USD 500 (verificar con Aduanas y SII)'],
  },
  CO: {
    codigo: 'CO', nombre: 'Colombia', moneda: 'COP', locale: 'es-CO', cambio: 4000,
    umbralUsd: 200, ivaPct: 19, ivaSoloSobreUmbral: true, arancelPct: 10, arancelSobre: 'total', percepcionTarjetaPct: 0,
    fuentes: ['Tráfico postal y envíos urgentes: USD 200 FOB (Estatuto Tributario art. 428 j)', 'Sentencia C-079 de 2026 (vía Infobae)'],
  },
}

let activo: Pais = paises.AR

export const paisActivo = () => activo
export const elegirPais = (c: CodigoPais) => { activo = paises[c] }
