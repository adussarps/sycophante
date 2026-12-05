import { createHash } from "node:crypto"
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync
} from "node:fs"
import { join, resolve } from "node:path"

const ROOT = resolve(import.meta.dir, "..")
const ARCHIVES_DIR = join(ROOT, "archives")
const ENQUETES_DIR = join(ROOT, "enquetes")
const PIECES_DIR = join(ARCHIVES_DIR, "pieces")
const SERIES_DIR = join(ARCHIVES_DIR, "series")
const FACSIMILES_DIR = join(ARCHIVES_DIR, "facsimiles")
const PDF_DIR = join(ARCHIVES_DIR, "pdf")
const APP_DIR = join(ROOT, "app")
const PUBLIC_ARCHIVES = join(APP_DIR, "public", "archives")
const GENERATED_DIR = join(APP_DIR, "src", "generated")

const VALID_STATUSES = ["cite", "a_localiser", "localise", "lu", "confronte"] as const
type VerificationStatus = (typeof VALID_STATUSES)[number]
const VALID_STATUS_SET = new Set<string>(VALID_STATUSES)

interface StatusCounts {
  cite: number
  a_localiser: number
  localise: number
  lu: number
  confronte: number
}

const emptyStatusCounts = (): StatusCounts => ({
  cite: 0,
  a_localiser: 0,
  localise: 0,
  lu: 0,
  confronte: 0
})

const fileMeta = (filePath: string): { readonly bytes: number; readonly kb: number; readonly sha256: string } => {
  const buf = readFileSync(filePath)
  if (buf.length < 512) {
    const head = buf.toString("utf8")
    if (head.startsWith("version https://git-lfs.github.com/spec/v1")) {
      const oidMatch = head.match(/^oid sha256:([0-9a-f]{64})/m)
      const sizeMatch = head.match(/^size (\d+)/m)
      if (oidMatch && sizeMatch) {
        const bytes = Number(sizeMatch[1]!)
        return {
          bytes,
          kb: Math.round(bytes / 1024),
          sha256: oidMatch[1]!.slice(0, 16)
        }
      }
    }
  }
  const bytes = statSync(filePath).size
  return {
    bytes,
    kb: Math.round(bytes / 1024),
    sha256: createHash("sha256").update(buf).digest("hex").slice(0, 16)
  }
}

// Parseur CSV RFC 4180 minimal (guillemets, échappement "", retours ligne dans cellules)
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
  row.push(cell)
  if (row.some((c) => c.length > 0)) rows.push(row)
  return rows
}

const parseFrontmatter = (raw: string): Record<string, string> => {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return {}
  const out: Record<string, string> = {}
  for (const line of m[1]!.split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/)
    if (!kv) continue
    const key = kv[1]!
    let val = kv[2]!.trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    out[key] = val
  }
  return out
}

const errors: Array<string> = []

// 1. Lire toutes les pièces Markdown dans archives/pieces/
const pieceFiles = readdirSync(PIECES_DIR)
  .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
  .sort()
const validIds = new Set<string>(pieceFiles.map((f) => f.replace(/\.md$/, "")))

interface PieceMeta {
  readonly id: string
  readonly dossier: string
  readonly status: VerificationStatus
}
const pieceMetas = new Map<string, PieceMeta>()

for (const file of pieceFiles) {
  const expectedId = file.replace(/\.md$/, "")
  const fm = parseFrontmatter(readFileSync(join(PIECES_DIR, file), "utf8"))
  const id = fm.id ?? ""
  const dossier = fm.dossier ?? ""
  const status = fm.status ?? ""

  if (id !== expectedId) {
    errors.push(`archives/pieces/${file} : frontmatter id="${id}" != "${expectedId}"`)
  }
  if (!VALID_STATUS_SET.has(status)) {
    errors.push(`archives/pieces/${file} : statut frontmatter invalide "${status}"`)
  } else {
    pieceMetas.set(expectedId, {
      id: expectedId,
      dossier,
      status: status as VerificationStatus
    })
  }
}

// 2. Valider les dossiers sous enquetes/ : bordereau.csv obligatoire & unicité des préfixes d'analyses
const dossierDirs = readdirSync(ENQUETES_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort()

if (dossierDirs.length === 0) {
  errors.push("Aucun dossier d'enquête trouvé sous enquetes/")
}

interface BordereauRow {
  readonly id: string
  readonly dossier: string
  readonly title: string
  readonly cote: string
  readonly depot: string
  readonly date: string
  readonly nature: string
  readonly statut: VerificationStatus
  readonly ecart: string
  readonly url: string
}

const bordereauById = new Map<string, BordereauRow>()
const bordereauEntries: Array<BordereauRow> = []
const analysesCountByDossier = new Map<string, number>()
const bordereauCountsByDossier = new Map<string, { entries: number; byStatus: StatusCounts }>()

for (const slug of dossierDirs) {
  const dossierPath = join(ENQUETES_DIR, slug)

  // 2a. Vérifier bordereau.csv
  const csvPath = join(dossierPath, "bordereau.csv")
  const dossierStatusCounts = emptyStatusCounts()
  let dossierEntries = 0

  if (!existsSync(csvPath)) {
    errors.push(`enquetes/${slug} : bordereau.csv manquant`)
  } else {
    const parsed = parseCsv(readFileSync(csvPath, "utf8"))
    if (parsed.length < 2) {
      errors.push(`enquetes/${slug}/bordereau.csv : fichier vide ou sans lignes de données`)
    } else {
      const headers = parsed[0]!.map((h) => h.trim())
      const idIdx = headers.indexOf("id")
      const statutIdx = headers.indexOf("statut")
      const ecartIdx = headers.indexOf("ecart")
      const coteIdx = headers.indexOf("cote")
      const depotIdx = headers.indexOf("depot")
      const dateIdx = headers.indexOf("date")
      const natureIdx = headers.indexOf("nature")
      const titreIdx = headers.indexOf("titre")
      const chercheIdx = headers.indexOf("ce_qu_on_y_cherche")
      const urlIdx = headers.indexOf("url")

      if (idIdx < 0 || statutIdx < 0 || ecartIdx < 0) {
        errors.push(
          `enquetes/${slug}/bordereau.csv : colonnes obligatoires manquantes (id, statut, ecart)`
        )
      } else {
        for (let r = 1; r < parsed.length; r++) {
          const cols = parsed[r]!
          const lineNo = r + 1
          const id = (cols[idIdx] ?? "").trim()
          const statut = (cols[statutIdx] ?? "").trim()
          const ecart = (cols[ecartIdx] ?? "").trim()
          const cote = coteIdx >= 0 ? (cols[coteIdx] ?? "").trim() : ""
          const depot = depotIdx >= 0 ? (cols[depotIdx] ?? "").trim() : ""
          const date = dateIdx >= 0 ? (cols[dateIdx] ?? "").trim() : ""
          const nature = natureIdx >= 0 ? (cols[natureIdx] ?? "").trim() : ""
          const rawTitle =
            titreIdx >= 0
              ? (cols[titreIdx] ?? "").trim()
              : chercheIdx >= 0
                ? (cols[chercheIdx] ?? "").trim()
                : ""
          const url = urlIdx >= 0 ? (cols[urlIdx] ?? "").trim() : ""

          if (!id) {
            errors.push(`enquetes/${slug}/bordereau.csv:${lineNo} : id vide`)
            continue
          }
          if (bordereauById.has(id)) {
            const prev = bordereauById.get(id)!
            errors.push(
              `enquetes/${slug}/bordereau.csv:${lineNo} : id "${id}" dupliqué (déjà dans ${prev.dossier})`
            )
            continue
          }
          if (!VALID_STATUS_SET.has(statut)) {
            errors.push(
              `enquetes/${slug}/bordereau.csv:${lineNo} (${id}) : statut invalide "${statut}" (attendu : ${VALID_STATUSES.join(", ")})`
            )
            continue
          }
          if (!ecart) {
            errors.push(
              `enquetes/${slug}/bordereau.csv:${lineNo} (${id}) : champ "ecart" vide`
            )
          }

          const typedStatus = statut as VerificationStatus
          const row: BordereauRow = {
            id,
            dossier: slug,
            title: rawTitle || nature || id,
            cote,
            depot,
            date,
            nature: nature || "Pièce d'archive",
            statut: typedStatus,
            ecart,
            url
          }
          bordereauById.set(id, row)
          bordereauEntries.push(row)
          dossierStatusCounts[typedStatus]++
          dossierEntries++
        }
      }
    }
  }
  bordereauCountsByDossier.set(slug, { entries: dossierEntries, byStatus: dossierStatusCounts })

  // 2b. Vérifier l'unicité des préfixes numériques dans analyses/
  const analysesDir = join(dossierPath, "analyses")
  if (!existsSync(analysesDir)) {
    analysesCountByDossier.set(slug, 0)
  } else {
    const analysisFiles = readdirSync(analysesDir)
      .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
      .sort()
    analysesCountByDossier.set(slug, analysisFiles.length)

    const seenFull = new Map<string, string>()
    const seenBareNumeric = new Map<string, string>()
    const seenLetteredNumeric = new Map<string, string>()

    for (const file of analysisFiles) {
      const m = file.match(/^(\d+)([a-z])?-/)
      if (!m) {
        errors.push(
          `enquetes/${slug}/analyses/${file} : préfixe numérique attendu (ex. 01-... ou 04a-...)`
        )
        continue
      }
      const num = m[1]!
      const suffix = m[2] ?? ""
      const fullPrefix = `${num}${suffix}`

      if (seenFull.has(fullPrefix)) {
        errors.push(
          `enquetes/${slug}/analyses : préfixe "${fullPrefix}" dupliqué (${seenFull.get(fullPrefix)} et ${file})`
        )
      } else {
        seenFull.set(fullPrefix, file)
      }

      if (suffix === "") {
        if (seenLetteredNumeric.has(num)) {
          errors.push(
            `enquetes/${slug}/analyses : collision entre préfixe nu "${num}" (${file}) et suffixé (${seenLetteredNumeric.get(num)})`
          )
        }
        seenBareNumeric.set(num, file)
      } else {
        if (seenBareNumeric.has(num)) {
          errors.push(
            `enquetes/${slug}/analyses : collision entre préfixe nu "${num}" (${seenBareNumeric.get(num)}) et suffixé (${file})`
          )
        }
        seenLetteredNumeric.set(num, file)
      }
    }
  }
}

// 3. Vérifier que chaque pièce .md dans archives/pieces/ est dans un bordereau.csv avec statut cohérent et ecart non vide
const mdCountsByDossier = new Map<string, { piecesMd: number; mdByStatus: StatusCounts }>()
for (const slug of dossierDirs) {
  mdCountsByDossier.set(slug, { piecesMd: 0, mdByStatus: emptyStatusCounts() })
}

for (const id of [...validIds].sort()) {
  const row = bordereauById.get(id)
  const meta = pieceMetas.get(id)
  if (!row) {
    errors.push(`archives/pieces/${id}.md : absent de tout bordereau.csv`)
    continue
  }
  if (meta) {
    if (meta.status !== row.statut) {
      errors.push(
        `Incohérence de statut pour ${id} : archives/pieces/${id}.md="${meta.status}" vs enquetes/${row.dossier}/bordereau.csv="${row.statut}"`
      )
    }
    if (meta.dossier && meta.dossier !== row.dossier) {
      errors.push(
        `Incohérence de dossier pour ${id} : archives/pieces/${id}.md="${meta.dossier}" vs bordereau "${row.dossier}"`
      )
    }
    const bucket = mdCountsByDossier.get(row.dossier)
    if (bucket) {
      bucket.piecesMd++
      bucket.mdByStatus[meta.status]++
    }
  }
}

// 4. Vérifier l'intégrité référentielle de tous les sourceIds cités dans app/src/
const srcRoot = join(APP_DIR, "src")
const walkTs = (dir: string): Array<string> => {
  const out: Array<string> = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "generated") continue
    const full = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkTs(full))
    else if (entry.name.endsWith(".ts")) out.push(full)
  }
  return out
}

const idRegex = /"(PRE-\d{3}|BF-\d{3}|POL-\d{3}|CAP-\d{3}|P2-\d{3}|ARC-\d{3}|MOD-\d{3})"/g
const referencedIds = new Set<string>()
for (const file of walkTs(srcRoot)) {
  const text = readFileSync(file, "utf8")
  let m: RegExpExecArray | null
  while ((m = idRegex.exec(text)) !== null) {
    const id = m[1]!
    referencedIds.add(id)
    const rel = file.replace(`${ROOT}/`, "")
    if (!validIds.has(id)) {
      errors.push(`sourceId "${id}" cité dans ${rel} introuvable dans archives/pieces/`)
    }
    if (!bordereauById.has(id)) {
      errors.push(`sourceId "${id}" cité dans ${rel} absent de tout bordereau.csv`)
    }
  }
}

if (errors.length > 0) {
  console.error(`ERREURS D'INTÉGRITÉ DU CORPUS (${errors.length}) :`)
  for (const err of errors) console.error(`  - ${err}`)
  process.exit(1)
}

// 5. Associer automatiquement les PDF locaux (ex. BF-001_... -> BF-001 ; aussi BF-002/003/004/P2-003 -> législation)
const pdfFiles = existsSync(PDF_DIR)
  ? readdirSync(PDF_DIR)
      .filter((f) => f.endsWith(".pdf"))
      .sort()
  : []

const sharedPdfMap: Readonly<Record<string, string>> = {
  "BF-002": "BF-001_legislation-bdf-1800-1936.pdf",
  "BF-003": "BF-001_legislation-bdf-1800-1936.pdf",
  "BF-004": "BF-001_legislation-bdf-1800-1936.pdf",
  "P2-003": "BF-001_legislation-bdf-1800-1936.pdf"
}

const pdfsBySourceId = new Map<string, Array<{ file: string; kb: number; sha256: string }>>()
for (const file of pdfFiles) {
  const full = join(PDF_DIR, file)
  const { kb, sha256 } = fileMeta(full)
  const prefix = file.split("_")[0] ?? ""
  if (validIds.has(prefix)) {
    const arr = pdfsBySourceId.get(prefix) ?? []
    arr.push({ file, kb, sha256 })
    pdfsBySourceId.set(prefix, arr)
  }
}
for (const [id, file] of Object.entries(sharedPdfMap)) {
  const full = join(PDF_DIR, file)
  if (validIds.has(id) && existsSync(full)) {
    const arr = pdfsBySourceId.get(id) ?? []
    if (!arr.some((x) => x.file === file)) {
      const { kb, sha256 } = fileMeta(full)
      arr.push({ file, kb, sha256 })
      pdfsBySourceId.set(id, arr)
    }
  }
}

// 6. Synchroniser archives/ -> app/public/archives/ (miroir local servi par Vite)
rmSync(PUBLIC_ARCHIVES, { recursive: true, force: true })
mkdirSync(PUBLIC_ARCHIVES, { recursive: true })
cpSync(PIECES_DIR, join(PUBLIC_ARCHIVES, "pieces"), { recursive: true })
cpSync(SERIES_DIR, join(PUBLIC_ARCHIVES, "series"), { recursive: true })
cpSync(FACSIMILES_DIR, join(PUBLIC_ARCHIVES, "facsimiles"), { recursive: true })
if (existsSync(PDF_DIR)) {
  cpSync(PDF_DIR, join(PUBLIC_ARCHIVES, "pdf"), { recursive: true })
}

// 7. Calculer les compteurs unifiés par dossier et par palier
const seriesFiles = readdirSync(SERIES_DIR).filter((f) => f.endsWith(".csv")).sort()
const facsimileFiles = readdirSync(FACSIMILES_DIR).sort()

const totalByStatus = emptyStatusCounts()
const totalMdByStatus = emptyStatusCounts()
let totalAnalyses = 0
let totalBordereauEntries = 0
let totalPiecesMd = 0

const dossiersStats: Record<
  string,
  {
    readonly slug: string
    readonly analyses: number
    readonly bordereauEntries: number
    readonly piecesMd: number
    readonly byStatus: StatusCounts
    readonly mdByStatus: StatusCounts
  }
> = {}

for (const slug of dossierDirs) {
  const analyses = analysesCountByDossier.get(slug) ?? 0
  const bCounts = bordereauCountsByDossier.get(slug) ?? {
    entries: 0,
    byStatus: emptyStatusCounts()
  }
  const mCounts = mdCountsByDossier.get(slug) ?? {
    piecesMd: 0,
    mdByStatus: emptyStatusCounts()
  }

  dossiersStats[slug] = {
    slug,
    analyses,
    bordereauEntries: bCounts.entries,
    piecesMd: mCounts.piecesMd,
    byStatus: bCounts.byStatus,
    mdByStatus: mCounts.mdByStatus
  }

  totalAnalyses += analyses
  totalBordereauEntries += bCounts.entries
  totalPiecesMd += mCounts.piecesMd
  for (const st of VALID_STATUSES) {
    totalByStatus[st] += bCounts.byStatus[st]
    totalMdByStatus[st] += mCounts.mdByStatus[st]
  }
}

const corpusStats = {
  dossiers: dossiersStats,
  totals: {
    dossiers: dossierDirs.length,
    analyses: totalAnalyses,
    bordereauEntries: totalBordereauEntries,
    piecesMd: totalPiecesMd,
    series: seriesFiles.length,
    facsimiles: facsimileFiles.length,
    pdfs: pdfFiles.length,
    byStatus: totalByStatus,
    mdByStatus: totalMdByStatus
  }
}

// 8. Écrire archives/manifest.json + app/src/generated/archiveMirrors.ts
const manifest = {
  generatedAt: new Date().toISOString(),
  counts: {
    dossiers: dossierDirs.length,
    analyses: totalAnalyses,
    bordereauEntries: totalBordereauEntries,
    pieces: pieceFiles.length,
    series: seriesFiles.length,
    facsimiles: facsimileFiles.length,
    pdfs: pdfFiles.length
  },
  dossiers: dossiersStats,
  totals: corpusStats.totals,
  series: seriesFiles.map((f) => {
    const { bytes, sha256 } = fileMeta(join(SERIES_DIR, f))
    return { file: f, bytes, sha256 }
  }),
  pdfs: pdfFiles.map((f) => {
    const { kb, sha256 } = fileMeta(join(PDF_DIR, f))
    return { file: f, kb, sha256 }
  }),
  facsimiles: facsimileFiles.map((f) => {
    const { kb, sha256 } = fileMeta(join(FACSIMILES_DIR, f))
    return { file: f, kb, sha256 }
  })
}
writeFileSync(join(ARCHIVES_DIR, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8")

mkdirSync(GENERATED_DIR, { recursive: true })
const mirrorRecord: Record<
  string,
  { readonly mdUrl: string; readonly pdfs: ReadonlyArray<{ readonly label: string; readonly url: string; readonly kb: number }> }
> = {}
for (const id of [...validIds].sort()) {
  const pdfs = (pdfsBySourceId.get(id) ?? []).map((p) => ({
    label: p.file,
    url: `./archives/pdf/${p.file}`,
    kb: p.kb
  }))
  mirrorRecord[id] = {
    mdUrl: `./archives/pieces/${id}.md`,
    pdfs
  }
}

const genCode = `// Généré automatiquement par scripts/build-corpus.ts — ne pas éditer à la main.
export interface ArchiveMirrorEntry {
  readonly mdUrl: string
  readonly pdfs: ReadonlyArray<{
    readonly label: string
    readonly url: string
    readonly kb: number
  }>
}

export interface StatusCounts {
  readonly cite: number
  readonly a_localiser: number
  readonly localise: number
  readonly lu: number
  readonly confronte: number
}

export interface DossierCorpusStats {
  readonly slug: string
  readonly analyses: number
  readonly bordereauEntries: number
  readonly piecesMd: number
  readonly byStatus: StatusCounts
  readonly mdByStatus: StatusCounts
}

export interface CorpusStats {
  readonly dossiers: Readonly<Record<string, DossierCorpusStats>>
  readonly totals: {
    readonly dossiers: number
    readonly analyses: number
    readonly bordereauEntries: number
    readonly piecesMd: number
    readonly series: number
    readonly facsimiles: number
    readonly pdfs: number
    readonly byStatus: StatusCounts
    readonly mdByStatus: StatusCounts
  }
}

export interface BordereauEntry {
  readonly id: string
  readonly dossier: string
  readonly title: string
  readonly cote: string
  readonly depot: string
  readonly date: string
  readonly nature: string
  readonly statut: "cite" | "a_localiser" | "localise" | "lu" | "confronte"
  readonly ecart: string
  readonly url: string
}

export const CORPUS_STATS: CorpusStats = ${JSON.stringify(corpusStats, null, 2)} as const

export const BORDEREAU_ENTRIES: ReadonlyArray<BordereauEntry> = ${JSON.stringify(bordereauEntries, null, 2)} as const

export const ARCHIVE_MIRRORS: Readonly<Record<string, ArchiveMirrorEntry>> = ${JSON.stringify(mirrorRecord, null, 2)} as const

export const ARCHIVE_SERIES_URLS: ReadonlyArray<{ readonly file: string; readonly url: string }> = ${JSON.stringify(
  seriesFiles.map((f) => ({ file: f, url: `./archives/series/${f}` })),
  null,
  2
)} as const
`
writeFileSync(join(GENERATED_DIR, "archiveMirrors.ts"), genCode, "utf8")

const perDossierSummary = dossierDirs
  .map((slug) => {
    const s = dossiersStats[slug]!
    return `${slug}: ${s.analyses} analyses, ${s.bordereauEntries} bordereau (${s.piecesMd} MD) [confronte=${s.byStatus.confronte}, lu=${s.byStatus.lu}, localise=${s.byStatus.localise}, a_localiser=${s.byStatus.a_localiser}, cite=${s.byStatus.cite}]`
  })
  .join("\n  ")

console.log(
  `✓ build-corpus OK : ${dossierDirs.length} dossiers, ${totalAnalyses} analyses, ${totalBordereauEntries} entrées bordereau, ${pieceFiles.length} pièces MD (${referencedIds.size} sourceIds cités), ${seriesFiles.length} séries CSV, ${facsimileFiles.length} fac-similés, ${pdfFiles.length} PDF miroirs, 0 erreur.\n  ${perDossierSummary}`
)
