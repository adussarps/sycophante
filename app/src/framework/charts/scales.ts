/**
 * Primitives d'échelles (temps continu, linéaire à origine 0 stricte, bandes)
 * et formatage typographique français.
 */

export const fmt = (n: number): string => n.toFixed(1)

export const formatFr = (n: number, decimals = 1): string => {
  const fixed = n.toFixed(decimals)
  const [intPart, decPart] = fixed.split(".")
  const withSpaces = intPart!.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f")
  return decPart !== undefined ? `${withSpaces},${decPart}` : withSpaces
}

export const formatIntFr = (n: number): string => formatFr(Math.round(n), 0)

/**
 * Convertit une date ISO ("YYYY", "YYYY-MM" ou "YYYY-MM-DD") en année décimale continue.
 */
export const dateToDecimalYear = (iso: string): number => {
  const parts = iso.split("-").map(Number)
  const y = parts[0] ?? 0
  if (parts.length === 1) return y
  const m = (parts[1] ?? 1) - 1
  if (parts.length === 2) return y + (m + 0.5) / 12
  const d = (parts[2] ?? 1) - 1
  return y + (m + d / 30.4375) / 12
}

/**
 * Échelle temporelle linéaire continue.
 */
export const makeTimeScale = (
  startYear: number,
  endYear: number,
  x0: number,
  width: number
): ((yearOrIso: number | string) => number) => {
  const span = Math.max(1e-6, endYear - startYear)
  return (yearOrIso) => {
    const val =
      typeof yearOrIso === "string" ? dateToDecimalYear(yearOrIso) : yearOrIso
    return x0 + ((val - startYear) / span) * width
  }
}

/**
 * Échelle linéaire verticale avec origine zéro obligatoire par défaut.
 * Pour les séries signées (écarts, résultats positifs/négatifs), `min < 0` et `max > 0`
 * encadrent automatiquement zéro.
 */
export const makeLinearYScale = (
  min: number,
  max: number,
  yTop: number,
  height: number
): ((value: number) => number) => {
  const safeMin = min > 0 ? 0 : min
  const safeMax = max < 0 ? 0 : max
  const span = Math.max(1e-6, safeMax - safeMin)
  return (value) => yTop + height - ((value - safeMin) / span) * height
}

/**
 * Échelle horizontale de barres (origine 0 stricte).
 */
export const makeLinearXScale = (
  max: number,
  x0: number,
  width: number
): ((value: number) => number) => {
  const safeMax = Math.max(1e-6, max)
  return (value) => x0 + (Math.max(0, value) / safeMax) * width
}

/**
 * Placement régulier en bandes pour séries catégorielles ou annuelles contiguës.
 */
export const makeBandScale = (
  count: number,
  x0: number,
  width: number,
  innerPadRatio = 0.22
): {
  readonly slot: number
  readonly barWidth: number
  readonly xAt: (index: number) => number
  readonly centerAt: (index: number) => number
} => {
  const safeCount = Math.max(1, count)
  const slot = width / safeCount
  const barWidth = slot * (1 - innerPadRatio)
  const offset = (slot - barWidth) / 2
  return {
    slot,
    barWidth,
    xAt: (index) => x0 + index * slot + offset,
    centerAt: (index) => x0 + index * slot + slot / 2
  }
}
