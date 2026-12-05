import type { ObservationGrade } from "../../generated/series.generated.ts"

/**
 * Tokens exclusivement liés aux variables CSS --chart-*.
 * Zéro code hexadécimal en dur : garantit la cohérence multi-dossiers,
 * la surcharge par le thème global et la lisibilité sous @media print.
 */
export const CHART_TOKENS = {
  bg: "var(--chart-bg)",
  surface: "var(--chart-surface)",
  ink: "var(--chart-ink)",
  muted: "var(--chart-muted)",
  grid: "var(--chart-grid)",
  axis: "var(--chart-axis)",
  series1: "var(--chart-series-1)",
  series2: "var(--chart-series-2)",
  series3: "var(--chart-series-3)",
  series4: "var(--chart-series-4)",
  zoneAlert: "var(--chart-zone-alert)",
  zoneNeutral: "var(--chart-zone-neutral)"
} as const

export const OBSERVATION_GRADE_LABELS: Readonly<Record<ObservationGrade, string>> = {
  primaire_lu: "Primaire lu",
  mixte: "Série mixte",
  localise: "Cote localisée",
  secondaire_a_verifier: "Secondaire à vérifier"
}

export const gradeStrokeDash = (grade: ObservationGrade): string | undefined => {
  switch (grade) {
    case "primaire_lu":
      return undefined
    case "mixte":
      return "6 3"
    case "localise":
      return "4 3"
    case "secondaire_a_verifier":
      return "2 3"
  }
}

export const gradeIsHollow = (grade: ObservationGrade): boolean =>
  grade !== "primaire_lu"
