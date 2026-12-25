import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { ART_MODERNE_SOURCES } from "../app/src/data/artModerneData.ts"
import { SOURCES } from "../app/src/data/banqueDeFrance.ts"
import { D0_BIENS_NOTICES, DOSSIER00_SOURCES } from "../app/src/data/dossier00Content.ts"
import { MOULIN_SOURCES } from "../app/src/data/moulinData.ts"
import { SYNARCHIE_SOURCES } from "../app/src/data/synarchieData.ts"
import { TRANSATLANTIQUE_SOURCES } from "../app/src/data/transatlantiqueData.ts"

const ROOT = resolve(import.meta.dir, "..")
const SERIES_DIR = join(ROOT, "archives", "series")
const ENQUETES_DIR = join(ROOT, "enquetes")
const GENERATED_DIR = join(ROOT, "app", "src", "generated")
const OUT_FILE = join(GENERATED_DIR, "series.generated.ts")

const VALID_GRADES = new Set([
  "primaire_lu",
  "mixte",
  "localise",
  "secondaire_a_verifier"
])

const ISO_DATE_RE = /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/

const parseCsv = (raw: string): Array<Array<string>> => {
  const input = raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw
  const rows: Array<Array<string>> = []
  let row: Array<string> = []
  let cell = ""
  let inQuotes = false

  for (let i = 0; i < input.length; i++) {
    const ch = input[i]!
    if (inQuotes) {
      if (ch === '"') {
        if (input[i + 1] === '"') {
          cell += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        cell += ch
      }
    } else if (ch === '"') {
      inQuotes = true
    } else if (ch === ",") {
      row.push(cell)
      cell = ""
    } else if (ch === "\r") {
      if (input[i + 1] === "\n") i++
      row.push(cell)
      if (row.some((c) => c.length > 0)) rows.push(row)
      row = []
      cell = ""
    } else if (ch === "\n") {
      row.push(cell)
      if (row.some((c) => c.length > 0)) rows.push(row)
      row = []
      cell = ""
    } else {
      cell += ch
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell)
    if (row.some((c) => c.length > 0)) rows.push(row)
  }
  return rows
}

const parseObjects = (file: string): {
  readonly headers: ReadonlyArray<string>
  readonly records: ReadonlyArray<Record<string, string>>
} => {
  const raw = readFileSync(join(SERIES_DIR, file), "utf8")
  const matrix = parseCsv(raw)
  if (matrix.length < 2) {
    throw new Error(`[build-series] ${file}: fichier CSV vide ou sans données`)
  }
  const headers = matrix[0]!.map((h) => h.trim())
  const records: Array<Record<string, string>> = []
  for (let r = 1; r < matrix.length; r++) {
    const cols = matrix[r]!
    if (cols.length !== headers.length) {
      throw new Error(
        `[build-series] ${file} ligne ${r + 1}: ${cols.length} colonnes attendues ${headers.length}`
      )
    }
    const rec: Record<string, string> = {}
    for (let c = 0; c < headers.length; c++) {
      rec[headers[c]!] = (cols[c] ?? "").trim()
    }
    records.push(rec)
  }
  return { headers, records }
}

// Les MOD-* viennent du bordereau 02 : leur vue enrichie dépend de l’export CUE, postérieur aux séries.
const loadKnownSourceIds = (): Set<string> => {
  const ids = new Set<string>([
    ...SOURCES.map((s) => s.id),
    ...DOSSIER00_SOURCES.map((s) => s.id),
    ...SYNARCHIE_SOURCES.map((s) => s.id),
    ...MOULIN_SOURCES.map((s) => s.id),
    ...ART_MODERNE_SOURCES.map((s) => s.id),
    ...TRANSATLANTIQUE_SOURCES.map((s) => s.id)
  ])
  if (existsSync(ENQUETES_DIR)) {
    for (const dir of readdirSync(ENQUETES_DIR)) {
      for (const fname of ["bordereau.csv", "bordereau-sources.csv"]) {
        const bordereauPath = join(ENQUETES_DIR, dir, fname)
        if (!existsSync(bordereauPath)) continue
        const matrix = parseCsv(readFileSync(bordereauPath, "utf8"))
        if (matrix.length < 2) continue
        const hdr = matrix[0]!.map((h) => h.trim())
        const idIdx = hdr.indexOf("id")
        if (idIdx < 0) continue
        for (let i = 1; i < matrix.length; i++) {
          const id = (matrix[i]![idIdx] ?? "").trim()
          if (id.length > 0) ids.add(id)
        }
      }
    }
  }
  return ids
}

const KNOWN_SOURCE_IDS = loadKnownSourceIds()

interface ValidationError {
  readonly file: string
  readonly check: string
  readonly detail: string
}

const errors: Array<ValidationError> = []
const addErr = (file: string, check: string, detail: string) => {
  errors.push({ file, check, detail })
}

const numOrNull = (val: string | undefined): number | null => {
  if (val === undefined || val === "") return null
  const cleaned = val.replace(/\s+/g, "")
  const n = Number(cleaned)
  if (Number.isNaN(n)) {
    throw new Error(`Valeur numérique invalide: "${val}"`)
  }
  return n
}

const numReq = (file: string, rowIdx: number, col: string, val: string | undefined): number => {
  const n = numOrNull(val)
  if (n === null) {
    throw new Error(`[build-series] ${file} ligne ${rowIdx + 2}: colonne "${col}" requise`)
  }
  return n
}

const splitIds = (val: string | undefined): Array<string> =>
  (val ?? "")
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0)

const dateBounds = (iso: string): readonly [number, number] => {
  const parts = iso.split("-").map(Number)
  const y = parts[0] ?? 0
  if (parts.length === 1) return [y * 10000 + 101, y * 10000 + 1231]
  const m = parts[1] ?? 1
  if (parts.length === 2) return [y * 10000 + m * 100 + 1, y * 10000 + m * 100 + 31]
  const d = parts[2] ?? 1
  const exact = y * 10000 + m * 100 + d
  return [exact, exact]
}

// Exécuter les 5 contrôles qualité sur TOUS les CSV de archives/series/
const csvFiles = readdirSync(SERIES_DIR)
  .filter((f) => f.endsWith(".csv"))
  .sort()

const parsedFiles = new Map<
  string,
  {
    readonly headers: ReadonlyArray<string>
    readonly records: ReadonlyArray<Record<string, string>>
  }
>()

for (const file of csvFiles) {
  const parsed = parseObjects(file)
  parsedFiles.set(file, parsed)
  const { headers, records } = parsed

  // Contrôle 1 : existence des source_id / source_ids dans le registre unifié
  for (const col of ["source_id", "source_ids"]) {
    if (!headers.includes(col)) continue
    records.forEach((rec, idx) => {
      for (const id of splitIds(rec[col])) {
        if (!KNOWN_SOURCE_IDS.has(id)) {
          addErr(file, "valid-source-id", `Ligne ${idx + 2}: sourceId inconnu "${id}"`)
        }
      }
    })
  }

  // Contrôle 2 : monotonicité croissante des colonnes cumulatives cum_*
  for (const col of headers.filter((h) => h.startsWith("cum_"))) {
    let prev: number | null = null
    records.forEach((rec, idx) => {
      const cur = numOrNull(rec[col])
      if (cur === null) return
      if (prev !== null && cur < prev) {
        addErr(
          file,
          "cumulative-monotonic",
          `Ligne ${idx + 2}: "${col}" décroît (${prev} -> ${cur})`
        )
      }
      prev = cur
    })
  }

  // Contrôle 3 : format ISO et ordre chronologique des colonnes date / year
  const timeCol = headers.includes("date")
    ? "date"
    : headers.includes("year")
      ? "year"
      : undefined
  if (timeCol !== undefined) {
    let prevStart: number | null = null
    let prevRaw = ""
    records.forEach((rec, idx) => {
      const raw = rec[timeCol] ?? ""
      if (!ISO_DATE_RE.test(raw)) {
        addErr(
          file,
          "iso-date-format",
          `Ligne ${idx + 2}: "${timeCol}" invalide ("${raw}", attendu YYYY / YYYY-MM / YYYY-MM-DD)`
        )
        return
      }
      const [curStart, curEnd] = dateBounds(raw)
      if (prevStart !== null && curEnd < prevStart) {
        addErr(
          file,
          "chronological-order",
          `Ligne ${idx + 2}: "${timeCol}" non trié (${prevRaw} -> ${raw})`
        )
      }
      prevStart = prevStart === null ? curStart : Math.max(prevStart, curStart)
      prevRaw = raw
    })
  }

  // Contrôle 4 : ensemble fermé des grades / statuts d'observation
  for (const col of ["grade", "status", "statut"]) {
    if (!headers.includes(col)) continue
    records.forEach((rec, idx) => {
      const val = rec[col] ?? ""
      if (!VALID_GRADES.has(val)) {
        addErr(
          file,
          "closed-grade-set",
          `Ligne ${idx + 2}: "${col}"="${val}" hors ensemble fermé`
        )
      }
    })
  }

  // Contrôle 5 : sommes de parts à 100 % (±0,5 % avec rounding_note obligatoire si ≠ 100)
  if (headers.includes("pct")) {
    const sum = records.reduce((acc, rec) => acc + (numOrNull(rec["pct"]) ?? 0), 0)
    if (Math.abs(sum - 100) > 0.5) {
      addErr(
        file,
        "share-sum-100",
        `Somme des pourcentages hors tolérance : ${sum.toFixed(2)} % (attendu 100 ± 0,5 %)`
      )
    } else if (Math.abs(sum - 100) > 1e-6) {
      const missingNote = records.some((rec) => !(rec["rounding_note"] ?? "").trim())
      if (missingNote) {
        addErr(
          file,
          "share-rounding-note",
          `Somme = ${sum.toFixed(1)} % (≠ 100 %) mais "rounding_note" manquant`
        )
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`[build-series] ${errors.length} erreur(s) de contrôle qualité :`)
  for (const e of errors) {
    console.error(`  - [${e.check}] ${e.file}: ${e.detail}`)
  }
  process.exit(1)
}

const getRecs = (file: string): ReadonlyArray<Record<string, string>> => {
  const found = parsedFiles.get(file)
  if (!found) {
    throw new Error(`[build-series] Fichier attendu manquant: ${file}`)
  }
  return found.records
}

const asGrade = (v: string | undefined): "primaire_lu" | "mixte" | "localise" | "secondaire_a_verifier" =>
  (v as "primaire_lu" | "mixte" | "localise" | "secondaire_a_verifier") ?? "secondaire_a_verifier"

// Construction des séries fortement typées
const biensFile = "biens-nationaux-1791-1798.csv"
const notices = new Map(D0_BIENS_NOTICES.map((n) => [String(n.id), n] as const))
const biensNationaux = getRecs(biensFile).map((row, index) => {
  const where = `[build-series] ${biensFile} ligne ${index + 2}`
  const id = row["id"]!
  const notice = notices.get(id)
  if (!notice) throw new Error(`${where} : identifiant inconnu ou répété ${id}`)
  notices.delete(id)
  const base = row["type_reference"]
  if (base !== "nominal" && base !== "estimation") throw new Error(`${where} : référence inconnue`)
  const amount = row["montant_reference"]
  const metal = row["equivalent_metal_estime"]
  if (!amount || !metal || !row["statut"] || !row["note"]) throw new Error(`${where} : notice incomplète`)
  const reference = amount.match(/^([1-9]\d{0,2}(?: \d{3})*) (l\.|F)(?: \(estim\.\))?$/)
  if (!reference || (amount.endsWith("(estim.)") && base !== "estimation")) {
    throw new Error(`${where} : référence positive en livres ou en francs requise`)
  }
  const value = metal.match(/^~?(\d{1,3}(?: \d{3})*(?:\.\d+)?)(?: a (\d{1,3}(?: \d{3})*(?:\.\d+)?))? (l\.|F)$/)
  if (!value || (base === "nominal" && value[3] !== reference[2])) {
    throw new Error(`${where} : équivalent ou unité incompatible avec le nominal`)
  }

  const interval = (column: string) => {
    const raw = row[column]
    if (!raw || !/^\d+(\.\d+)?(-\d+(\.\d+)?)?$/.test(raw)) throw new Error(`${where} : ${column} invalide`)
    const [low, high = low] = raw.split("-").map(Number)
    if (low === undefined || high === undefined || low > high || high > 100) {
      throw new Error(`${where} : ${column} hors limites`)
    }
    return { low, high, label: `${raw.replaceAll(".", ",").replace("-", "–")} %` }
  }
  const ratio = interval("ratio_metal_pct")
  const gap = interval("ecart_reference_pct")
  const metalLow = Number(value[1]!.replaceAll(" ", ""))
  const metalHigh = Number((value[2] ?? value[1]!).replaceAll(" ", ""))
  if (metalLow > metalHigh || (metalHigh > metalLow) !== (ratio.high > ratio.low)) {
    throw new Error(`${where} : bornes de l’équivalent incompatibles avec le rapport`)
  }
  // Une valeur rapportée peut être à l’origine du taux arrondi, et non l’inverse.
  const denominator = Number(reference[1]!.replaceAll(" ", ""))
  const halfUnit = (raw: string) => 0.5 * 10 ** -(raw.split(".")[1]?.length ?? 0)
  for (const [i, rate] of row["ratio_metal_pct"]!.split("-").entries()) {
    const amount = i === 0 ? metalLow : metalHigh
    const tolerance = halfUnit(value[i + 1]!) + denominator * halfUnit(rate) / 100
    if (Math.abs(denominator * Number(rate) / 100 - amount) > tolerance) {
      throw new Error(`${where} : équivalent incompatible avec le rapport publié, même après arrondi`)
    }
  }
  // Le complément inverse les bornes : [3,50 ; 3,75] donne [96,25 ; 96,50].
  if (Math.abs(ratio.low + gap.high - 100) > 1e-6 || Math.abs(ratio.high + gap.low - 100) > 1e-6) {
    throw new Error(`${where} : écart incompatible avec le rapport à la référence`)
  }
  return {
    ...notice,
    reference: base === "nominal" ? "Nominal" : "Estimation",
    montant: amount.replace(" (estim.)", ""),
    equivalent: metal.replace(" a ", " à ").replace(/(\d)\.(\d)/, "$1,$2"),
    ratio,
    ecart: gap.label,
    note: row["note"],
    status: asGrade(row["statut"])
  }
})
if (notices.size) throw new Error(`[build-series] ${biensFile} : identifiants absents ${[...notices.keys()]}`)

const law1716 = getRecs("1716-1720-law.csv").map((r, i) => ({
  date: r["date"]!,
  notesNetM: numReq("1716-1720-law.csv", i, "notes_net_m", r["notes_net_m"]),
  sharePriceL: numOrNull(r["share_price_l"]),
  fxLondonD: numOrNull(r["fx_london_d"]),
  phase: r["phase"]!,
  event: r["event"]!,
  grade: asGrade(r["status"])
}))

const caisse1776 = getRecs("1776-1793-caisse-escompte.csv").map((r) => ({
  date: r["date"]!,
  discountsM: numOrNull(r["discounts_m"]),
  notesM: numOrNull(r["notes_m"]),
  specieM: numOrNull(r["specie_m"]),
  cumTreasuryClaimsM: numOrNull(r["cum_treasury_claims_m"]),
  phase: r["phase"]!,
  event: r["event"]!,
  grade: asGrade(r["grade"]),
  sourceIds: splitIds(r["source_ids"])
}))

const assignats1789 = getRecs("1789-1799-assignats-et-rente.csv").map((r, i) => ({
  date: r["date"]!,
  cumIssuedBn: numReq("1789-1799-assignats-et-rente.csv", i, "cum_issued_bn", r["cum_issued_bn"]),
  netCircBn: numOrNull(r["net_circ_bn"]),
  seineValue100l: numReq(
    "1789-1799-assignats-et-rente.csv",
    i,
    "seine_value_100l",
    r["seine_value_100l"]
  ),
  depreciationPct: numReq(
    "1789-1799-assignats-et-rente.csv",
    i,
    "depreciation_pct",
    r["depreciation_pct"]
  ),
  rente5PctF: numOrNull(r["rente_5pct_f"]),
  phase: r["phase"]!,
  event: r["event"]!,
  grade: asGrade(r["status"])
}))

const boe1793 = getRecs("1793-1821-boe.csv").map((r, i) => ({
  year: numReq("1793-1821-boe.csv", i, "year", r["year"]),
  notesM: numReq("1793-1821-boe.csv", i, "notes_m", r["notes_m"]),
  bullionM: numReq("1793-1821-boe.csv", i, "bullion_m", r["bullion_m"]),
  coverPct: numReq("1793-1821-boe.csv", i, "cover_pct", r["cover_pct"]),
  debtM: numReq("1793-1821-boe.csv", i, "debt_m", r["debt_m"]),
  consolsPct: numReq("1793-1821-boe.csv", i, "consols_pct", r["consols_pct"]),
  grade: asGrade(r["grade"]),
  sourceIds: splitIds(r["source_ids"])
}))

const capital1800 = getRecs("1800-1808-capital-bdf.csv").map((r, i) => ({
  year: numReq("1800-1808-capital-bdf.csv", i, "year", r["year"]),
  exercise: r["exercise"]!,
  capShares: numReq("1800-1808-capital-bdf.csv", i, "cap_shares", r["cap_shares"]),
  paidSharesS1: numReq("1800-1808-capital-bdf.csv", i, "paid_shares_s1", r["paid_shares_s1"]),
  paidSharesS2: numReq("1800-1808-capital-bdf.csv", i, "paid_shares_s2", r["paid_shares_s2"]),
  publicShares: numReq("1800-1808-capital-bdf.csv", i, "public_shares", r["public_shares"]),
  grade: asGrade(r["grade"]),
  note: r["note"]!,
  sourceIds: splitIds(r["source_ids"])
}))

const bdf1800 = getRecs("1800-1815-bdf.csv").map((r, i) => ({
  exercise: r["exercise"]!,
  year: numReq("1800-1815-bdf.csv", i, "year", r["year"]),
  capitalNominalM: numReq("1800-1815-bdf.csv", i, "capital_nominal_m", r["capital_nominal_m"]),
  commercialDiscountsM: numReq(
    "1800-1815-bdf.csv",
    i,
    "commercial_discounts_m",
    r["commercial_discounts_m"]
  ),
  treasuryAdvancesM: numReq(
    "1800-1815-bdf.csv",
    i,
    "treasury_advances_m",
    r["treasury_advances_m"]
  ),
  ratioPct: numReq("1800-1815-bdf.csv", i, "ratio_pct", r["ratio_pct"]),
  specieMinM: numReq("1800-1815-bdf.csv", i, "specie_min_m", r["specie_min_m"]),
  specieMaxM: numReq("1800-1815-bdf.csv", i, "specie_max_m", r["specie_max_m"]),
  notesMaxM: numReq("1800-1815-bdf.csv", i, "notes_max_m", r["notes_max_m"]),
  dividendF: numReq("1800-1815-bdf.csv", i, "dividend_f", r["dividend_f"]),
  dividendAnnualizedPct: numReq(
    "1800-1815-bdf.csv",
    i,
    "dividend_annualized_pct",
    r["dividend_annualized_pct"]
  ),
  grade: asGrade(r["grade"]),
  regime: r["regime"]!,
  sourceIds: splitIds(r["source_ids"])
}))

const bdf1815 = getRecs("1815-1913-bdf.csv").map((r, i) => ({
  year: numReq("1815-1913-bdf.csv", i, "year", r["year"]),
  sharePriceF: numReq("1815-1913-bdf.csv", i, "share_price_f", r["share_price_f"]),
  dividendNetF: numReq("1815-1913-bdf.csv", i, "dividend_net_f", r["dividend_net_f"]),
  holders: numOrNull(r["holders"]),
  goldBn: numOrNull(r["gold_bn"]),
  event: r["event"]!,
  sourceIds: splitIds(r["source_ids"])
}))

const dividendesDfih1815 = getRecs("1815-1913-dividendes-dfih.csv").map((r, i) => ({
  year: numReq("1815-1913-dividendes-dfih.csv", i, "year", r["year"]),
  dividendGrossF: numReq(
    "1815-1913-dividendes-dfih.csv",
    i,
    "dividend_gross_f",
    r["dividend_gross_f"]
  ),
  sharesCount: numReq("1815-1913-dividendes-dfih.csv", i, "shares_count", r["shares_count"]),
  grade: asGrade(r["grade"]),
  sourceIds: splitIds(r["source_ids"])
}))

const distributionFile = "1800-1945-distributions-dfih.csv"
const distributions = getRecs(distributionFile).map((r, i) => ({
  year: numReq(distributionFile, i, "year", r["year"]),
  amount: numReq(distributionFile, i, "amount_f", r["amount_f"]),
  item: r["item"],
  yearbook: r["yearbook"]
}))

const redemptionFile = "1946-1965-indice-insee.csv"
const redemptionPrices = getRecs(redemptionFile).map((r, i) => {
  const index = numReq(redemptionFile, i, "index_value", r["index_value"])
  if (r["base"] !== "2025" || index <= 0) throw new Error(`${redemptionFile} : indice incompatible ligne ${i + 2}`)
  return { year: numReq(redemptionFile, i, "year", r["year"]), index }
})

const redevance1897 = getRecs("1897-1913-redevance-bdf.csv").map((r, i) => ({
  year: numReq("1897-1913-redevance-bdf.csv", i, "year", r["year"]),
  redevanceOnlyM: numOrNull(r["redevance_only_m"]),
  totalFiscalM: numOrNull(r["total_fiscal_m"]),
  netDividendsTotalM: numOrNull(r["net_dividends_total_m"]),
  grade: asGrade(r["grade"]),
  note: r["note"]!,
  sourceIds: splitIds(r["source_ids"])
}))

const priceFile = "1913-1936-prix-de-gros-sgf.csv"
const prices = getRecs(priceFile).map((r, i) => {
  const year = numReq(priceFile, i, "year", r.year)
  const index = numReq(priceFile, i, "wholesale_idx_sgf_jul1914_100", r.wholesale_idx_sgf_jul1914_100)
  if (!Number.isFinite(index) || index <= 0 || year !== 1913 + i) {
    throw new Error(`${priceFile} : année ou indice invalide à la ligne ${i + 2}`)
  }
  return { year, index, sourceIds: splitIds(r.source_ids) }
})
if (prices.at(-1)?.year !== 1936) throw new Error(`${priceFile} : série incomplète`)

const wwi1913 = getRecs("1913-1924-wwi.csv").map((r, i) => ({
  year: numReq("1913-1924-wwi.csv", i, "year", r["year"]),
  notesBn: numReq("1913-1924-wwi.csv", i, "notes_bn", r["notes_bn"]),
  capBn: numReq("1913-1924-wwi.csv", i, "cap_bn", r["cap_bn"]),
  advancesBn: numReq("1913-1924-wwi.csv", i, "advances_bn", r["advances_bn"]),
  russianBondsBn: numReq("1913-1924-wwi.csv", i, "russian_bonds_bn", r["russian_bonds_bn"]),
  wholesaleIdx1914: numReq(
    "1913-1924-wwi.csv",
    i,
    "wholesale_idx_1914_100",
    r["wholesale_idx_1914_100"]
  ),
  fxGbp: numReq("1913-1924-wwi.csv", i, "fx_gbp", r["fx_gbp"])
}))

const bdf1924 = getRecs("1924-1936-bdf.csv").map((r, i) => ({
  year: numReq("1924-1936-bdf.csv", i, "year", r["year"]),
  fxGbpAvg: numReq("1924-1936-bdf.csv", i, "fx_gbp_avg", r["fx_gbp_avg"]),
  fxGbpPeak: numOrNull(r["fx_gbp_peak"]),
  discountRateMax: numReq("1924-1936-bdf.csv", i, "discount_rate_max", r["discount_rate_max"]),
  discountRateEnd: numReq("1924-1936-bdf.csv", i, "discount_rate_end", r["discount_rate_end"]),
  notesBn: numReq("1924-1936-bdf.csv", i, "notes_bn", r["notes_bn"]),
  goldBn: numReq("1924-1936-bdf.csv", i, "gold_bn", r["gold_bn"]),
  stateAdvancesBn: numReq("1924-1936-bdf.csv", i, "state_advances_bn", r["state_advances_bn"]),
  regime: r["regime"]!,
  sourceIds: splitIds(r["source_ids"])
}))

const tauxEscompte1934 = getRecs("1934-1936-taux-escompte-bdf.csv").map((r, i) => ({
  date: r["date"]!,
  ratePct: numReq("1934-1936-taux-escompte-bdf.csv", i, "rate_pct", r["rate_pct"]),
  event: r["event"]!,
  grade: asGrade(r["grade"]),
  sourceIds: splitIds(r["source_ids"])
}))

const devaluations1945 = getRecs("1945-1983-devaluations-franc.csv").map((r, i) => ({
  date: r["date"]!,
  label: r["label"]!,
  devaluationPct: numReq(
    "1945-1983-devaluations-franc.csv",
    i,
    "devaluation_pct",
    r["devaluation_pct"]
  ),
  phase: r["phase"] as "circuit" | "sme",
  event: r["event"]!,
  grade: asGrade(r["grade"]),
  sourceIds: splitIds(r["source_ids"])
}))

const orFranceUs1965 = getRecs("1965-1969-or-france-us.csv").map((r, i) => ({
  year: numReq("1965-1969-or-france-us.csv", i, "year", r["year"]),
  goldFlowMUsd: numReq("1965-1969-or-france-us.csv", i, "gold_flow_m_usd", r["gold_flow_m_usd"]),
  note: r["note"]!,
  grade: asGrade(r["grade"]),
  sourceIds: splitIds(r["source_ids"])
}))

const dette1950 = getRecs("1950-2026-dette-france.csv").map((r, i) => ({
  year: numReq("1950-2026-dette-france.csv", i, "year", r["year"]),
  debtPctGdp: numReq("1950-2026-dette-france.csv", i, "debt_pct_gdp", r["debt_pct_gdp"]),
  debtBnEur: numOrNull(r["debt_bn_eur"]),
  interestPctGdp: numOrNull(r["interest_pct_gdp"]),
  grade: asGrade(r["grade"]),
  regime: r["regime"] as "circuit" | "marche" | "eurosysteme",
  event: r["event"]!,
  sourceIds: splitIds(r["source_ids"])
}))

const resultatsBdf2021 = getRecs("2019-2025-resultats-bdf.csv").map((r, i) => ({
  year: numReq("2019-2025-resultats-bdf.csv", i, "year", r["year"]),
  balanceSheetBn: numReq("2019-2025-resultats-bdf.csv", i, "balance_sheet_bn", r["balance_sheet_bn"]),
  monetaryIncomeBn: numOrNull(r["monetary_income_bn"]),
  ordinaryResultBn: numReq(
    "2019-2025-resultats-bdf.csv",
    i,
    "ordinary_result_bn",
    r["ordinary_result_bn"]
  ),
  netResultBn: numReq("2019-2025-resultats-bdf.csv", i, "net_result_bn", r["net_result_bn"]),
  stateTransferBn: numOrNull(r["state_transfer_bn"]),
  note: r["note"]!
}))

const detenteurs2025 = getRecs("2025-detenteurs-dette.csv").map((r, i) => ({
  id: r["id"]!,
  label: r["label"]!,
  pct: numReq("2025-detenteurs-dette.csv", i, "pct", r["pct"]),
  grade: asGrade(r["grade"]),
  roundingNote: r["rounding_note"]!,
  note: r["note"]!,
  sourceIds: splitIds(r["source_ids"])
}))

const catalog = csvFiles.map((file) => ({
  file,
  publicUrl: `./archives/series/${file}`,
  rows: parsedFiles.get(file)!.records.length
}))

const out = `// Généré automatiquement par scripts/build-series.ts depuis archives/series/*.csv
// Ne pas éditer manuellement — modifier les fichiers CSV et relancer \`bun run build:series\`.

export type ObservationGrade = "primaire_lu" | "mixte" | "localise" | "secondaire_a_verifier"

export interface SeriesCatalogEntry {
  readonly file: string
  readonly publicUrl: string
  readonly rows: number
}

export const SERIES_CATALOG: ReadonlyArray<SeriesCatalogEntry> = ${JSON.stringify(catalog, null, 2)}

export const BIENS_NATIONAUX = ${JSON.stringify(biensNationaux, null, 2)} as const

export const SERIES_LAW_1716_1720 = ${JSON.stringify(law1716, null, 2)} as const

export const SERIES_CAISSE_ESCOMPTE_1776_1793 = ${JSON.stringify(caisse1776, null, 2)} as const

export const SERIES_ASSIGNATS_1789_1799 = ${JSON.stringify(assignats1789, null, 2)} as const

export const SERIES_BOE_1793_1821 = ${JSON.stringify(boe1793, null, 2)} as const

export const SERIES_CAPITAL_BDF_1800_1808 = ${JSON.stringify(capital1800, null, 2)} as const

export const SERIES_BDF_1800_1815 = ${JSON.stringify(bdf1800, null, 2)} as const

export const SERIES_BDF_1815_1913 = ${JSON.stringify(bdf1815, null, 2)} as const

export const SERIES_DIVIDENDES_DFIH_1815_1913 = ${JSON.stringify(dividendesDfih1815, null, 2)} as const

export const DISTRIBUTIONS_DFIH = ${JSON.stringify(distributions, null, 2)} as const

export const REDEMPTION_PRICES = ${JSON.stringify(redemptionPrices, null, 2)} as const

export const SERIES_REDEVANCE_BDF_1897_1913 = ${JSON.stringify(redevance1897, null, 2)} as const

export const SERIES_WWI_1913_1924 = ${JSON.stringify(wwi1913, null, 2)} as const

export const WHOLESALE_PRICES = ${JSON.stringify(prices, null, 2)} as const

export const SERIES_BDF_1924_1936 = ${JSON.stringify(bdf1924, null, 2)} as const

export const SERIES_TAUX_ESCOMPTE_1934_1936 = ${JSON.stringify(tauxEscompte1934, null, 2)} as const

export const SERIES_DEVALUATIONS_1945_1983 = ${JSON.stringify(devaluations1945, null, 2)} as const

export const SERIES_OR_FRANCE_US_1965_1969 = ${JSON.stringify(orFranceUs1965, null, 2)} as const

export const SERIES_DETTE_FRANCE_1950_2025 = ${JSON.stringify(dette1950, null, 2)} as const

export const SERIES_RESULTATS_BDF_2021_2025 = ${JSON.stringify(resultatsBdf2021, null, 2)} as const

export const SERIES_DETENTEURS_DETTE_2025 = ${JSON.stringify(detenteurs2025, null, 2)} as const
`

mkdirSync(GENERATED_DIR, { recursive: true })
writeFileSync(OUT_FILE, out, "utf8")

const totalRows = catalog.reduce((acc, c) => acc + c.rows, 0)
console.log(
  `[build-series] OK — ${csvFiles.length} fichiers CSV validés (5 contrôles, 0 erreur) · ${totalRows} lignes -> app/src/generated/series.generated.ts`
)
