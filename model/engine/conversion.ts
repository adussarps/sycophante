import type { DatalogResult } from "./datalog.ts"

interface Input {
  readonly pieceId: string
  readonly locator: string
  readonly status: "a_localiser" | "localise" | "lu" | "confronte"
}

interface Bound {
  readonly bps: number
  readonly metal: number
  readonly rounded: number
  readonly gapBps: number
}

interface Period {
  readonly label: string
  readonly lowBps: number
  readonly highBps: number
  readonly bounds: readonly [Bound, Bound]
}

export interface MetalConversion {
  readonly kind: "simulation"
  readonly rowId: number
  readonly date: string
  readonly department: string
  readonly rateDepartment: string
  readonly reference: "nominal"
  readonly nominalLivres: number
  readonly inputs: Readonly<Record<string, Input>> & { readonly acte: Input; readonly bareme: Input }
  readonly mainPeriod: string
  readonly periods: Readonly<Record<string, Period>>
  readonly limit: string
}

export const conversionReports = (calculations: Readonly<Record<string, MetalConversion>>, facts: DatalogResult) =>
  Object.fromEntries(Object.entries(calculations).map(([id, calc]) => {
    const gaps = (facts.get("conversion_gap") ?? [])
      .filter(([key]) => key === id)
      .map(([, question, missing]) => ({ question: question!, missing: missing! }))
    const proxy = facts.get("conversion_proxy")?.some(([key]) => key === id) ?? false
    return [id, { ...calc, gaps, proxy }] as const
  }))

interface Inputs {
  readonly calculation: MetalConversion
  readonly rows: readonly Readonly<Record<string, string>>[]
  readonly analysis: string
}

// Le CSV publie les valeurs arrondies. Le modèle doit aussi retrouver chaque taux
// dans la colonne métal du tableau, pas dans une autre colonne ou un autre mois.
export const checkConversion = ({ calculation: calc, rows, analysis }: Inputs) => {
  const ref = `biens nationaux, cas ${calc.rowId}`
  const matches = rows.filter((row) => row.id === String(calc.rowId))
  const [row] = matches
  if (matches.length !== 1 || !row || row.date !== calc.date || row.dept !== calc.department ||
      row.type_reference !== calc.reference || row.statut !== calc.inputs.acte.status ||
      row.montant_reference?.replaceAll(" ", "") !== `${calc.nominalLivres}l.`) {
    throw new Error(`${ref} : référence, date, département ou statut à reconfronter`)
  }
  const main = calc.periods[calc.mainPeriod]
  if (!main) throw new Error(`${ref} : mois de référence absent`)
  const [low, high] = main.bounds
  const pct = (bps: number) => (bps / 100).toFixed(2)
  if (row.ratio_metal_pct !== `${pct(low.bps)}-${pct(high.bps)}` ||
      row.ecart_reference_pct !== `${pct(high.gapBps)}-${pct(low.gapBps)}` ||
      row.equivalent_metal_estime?.replaceAll(" ", "") !== `~${low.rounded}a${high.rounded}l.`) {
    throw new Error(`${ref} : résultat CUE incompatible avec les bornes publiées`)
  }
  const lines = analysis.split("\n")
  const months = ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."]
  for (const [period, { label, bounds }] of Object.entries(calc.periods)) {
    const [year, month] = period.split("-")
    if (calc.rateDepartment !== "75" || label !== `${months[Number(month) - 1]} ${year}`) {
      throw new Error(`${ref} : date ou territoire du barème incompatible avec le tableau de la Seine`)
    }
    const linesForMonth = lines.filter((line) => line.startsWith(`| **${label}** |`))
    const field = linesForMonth[0]?.split("|")[4] ?? ""
    const rates = [...field.matchAll(/`(\d+),(\d{2})`/g)].map((m) => Number(`${m[1]}${m[2]}`))
    rates.sort((a, b) => a - b)
    if (linesForMonth.length !== 1 || rates.length !== 2 || bounds.some((bound, i) => bound.bps !== rates[i])) {
      throw new Error(`${ref} : barème de la Seine à reconfronter pour ${label}`)
    }
  }
}
