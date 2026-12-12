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
const PUBLIC_PIECES_JSON = join(PUBLIC_ARCHIVES, "pieces-json")
const GENERATED_DIR = join(APP_DIR, "src", "generated")

const STRICT_LFS =
  process.argv.includes("--strict-lfs") ||
  process.env.STRICT_LFS === "1" ||
  process.env.STRICT_LFS === "true"

const VALID_STATUSES = ["cite", "a_localiser", "localise", "lu", "confronte"] as const
type VerificationStatus = (typeof VALID_STATUSES)[number]
const VALID_STATUS_SET = new Set<string>(VALID_STATUSES)

const VALID_LAYERS = ["trace", "interpretation", "memoire"] as const
type PieceLayer = (typeof VALID_LAYERS)[number]
const VALID_LAYER_SET = new Set<string>(VALID_LAYERS)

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

interface FileMetaResult {
  readonly bytes: number
  readonly kb: number
  readonly sha256: string
  readonly isLfsPointer: boolean
}

const fileMeta = (filePath: string): FileMetaResult => {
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
          sha256: oidMatch[1]!.slice(0, 16),
          isLfsPointer: true
        }
      }
      return {
        bytes: buf.length,
        kb: 0,
        sha256: createHash("sha256").update(buf).digest("hex").slice(0, 16),
        isLfsPointer: true
      }
    }
  }
  const bytes = statSync(filePath).size
  return {
    bytes,
    kb: Math.round(bytes / 1024),
    sha256: createHash("sha256").update(buf).digest("hex").slice(0, 16),
    isLfsPointer: false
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

const unquoteYaml = (raw: string): string => {
  const val = raw.trim()
  if (val.startsWith('"') && val.endsWith('"')) {
    try {
      return JSON.parse(val)
    } catch {
      return val.slice(1, -1)
    }
  }
  if (val.startsWith("'") && val.endsWith("'")) {
    return val.slice(1, -1)
  }
  return val
}

interface RawMediaItem {
  id: string
  kind: "facsimile" | "pdf" | "iiif" | "normatif" | "external"
  file?: string
  thumb?: string
  label: string
  caption?: string
  page?: number
  default_page?: number
  provider?: "gallica" | "archive" | "erara"
  ark?: string
  ia_id?: string
  erara_id?: string
  source_url?: string
  external_url?: string
}

interface ParsedFrontmatter {
  scalars: Record<string, string>
  media: Array<RawMediaItem>
}

const parseFrontmatter = (raw: string): ParsedFrontmatter => {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return { scalars: {}, media: [] }

  const scalars: Record<string, string> = {}
  const media: Array<RawMediaItem> = []
  const lines = m[1]!.split(/\r?\n/)

  let inMedia = false
  let current: Record<string, string> | null = null

  const flushCurrent = () => {
    if (!current) return
    const item: RawMediaItem = {
      id: current.id ?? `media-${media.length + 1}`,
      kind: (current.kind ?? "external") as RawMediaItem["kind"],
      label: current.label ?? current.file ?? "Document"
    }
    if (current.file) item.file = current.file
    if (current.thumb) item.thumb = current.thumb
    if (current.caption) item.caption = current.caption
    if (current.page !== undefined && current.page !== "") item.page = Number(current.page)
    if (current.default_page !== undefined && current.default_page !== "") {
      item.default_page = Number(current.default_page)
    }
    if (current.provider) item.provider = current.provider as RawMediaItem["provider"]
    if (current.ark) item.ark = current.ark
    if (current.ia_id) item.ia_id = current.ia_id
    if (current.erara_id) item.erara_id = current.erara_id
    if (current.source_url) item.source_url = current.source_url
    if (current.external_url) item.external_url = current.external_url
    media.push(item)
    current = null
  }

  for (const line of lines) {
    if (/^media:\s*$/.test(line)) {
      inMedia = true
      continue
    }
    if (inMedia) {
      const startItem = line.match(/^\s{2}-\s+([a-zA-Z0-9_]+):\s*(.*)$/)
      if (startItem) {
        flushCurrent()
        current = {}
        current[startItem[1]!] = unquoteYaml(startItem[2]!)
        continue
      }
      const contItem = line.match(/^\s{4}([a-zA-Z0-9_]+):\s*(.*)$/)
      if (contItem && current) {
        current[contItem[1]!] = unquoteYaml(contItem[2]!)
        continue
      }
      if (/^[a-zA-Z0-9_]+:/.test(line)) {
        flushCurrent()
        inMedia = false
      } else {
        continue
      }
    }
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/)
    if (!kv) continue
    scalars[kv[1]!] = unquoteYaml(kv[2]!)
  }
  flushCurrent()

  return { scalars, media }
}

interface CompiledExcerpt {
  readonly heading: string
  readonly locator: string
  readonly media?: string
  readonly page?: number
  readonly facsimile?: string
  readonly quote: string
}

interface CompiledNumericNote {
  readonly heading: string
  readonly locator?: string
  readonly body: string
}

const parseBodySections = (raw: string): {
  readonly synthesis: string
  readonly verbatimExcerpts: Array<CompiledExcerpt>
  readonly numericNotes: Array<CompiledNumericNote>
  readonly ecart: string
  readonly limits: string
} => {
  const fmEnd = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/)
  const body = fmEnd ? raw.slice(fmEnd[0].length) : raw

  const sections = new Map<string, string>()
  const matches = [...body.matchAll(/^##\s+(.+)$/gm)]
  for (let i = 0; i < matches.length; i++) {
    const title = matches[i]![1]!.trim()
    const start = matches[i]!.index! + matches[i]![0].length
    const end = i + 1 < matches.length ? matches[i + 1]!.index! : body.length
    sections.set(title, body.slice(start, end).trim())
  }

  const synthesis = sections.get("Synthèse analytique") ?? sections.get("Synthèse") ?? ""
  const ecart = sections.get("Écart constaté") ?? ""
  const limits = sections.get("Limites") ?? ""

  const verbatimExcerpts: Array<CompiledExcerpt> = []
  const rawVerbatim = sections.get("Extraits verbatim") ?? sections.get("Extraits bruts archivés") ?? ""
  if (rawVerbatim) {
    const blocks = rawVerbatim.split(/^###\s+/m).slice(1)
    for (const block of blocks) {
      const nl = block.indexOf("\n")
      if (nl < 0) continue
      const heading = block.slice(0, nl).trim()
      const rest = block.slice(nl + 1).trim()

      let locator = ""
      let media: string | undefined
      let page: number | undefined
      let facsimile: string | undefined
      const quoteLines: Array<string> = []

      const codeMatch = rest.match(/```text\r?\n([\s\S]*?)\r?\n```/)
      if (codeMatch) {
        quoteLines.push(codeMatch[1]!.trim())
      } else {
        for (const line of rest.split(/\r?\n/)) {
          const metaMatch = line.match(/^-\s+(locator|media|page|facsimile):\s*(.*)$/)
          if (metaMatch) {
            const k = metaMatch[1]!
            const v = unquoteYaml(metaMatch[2]!)
            if (k === "locator") locator = v
            else if (k === "media") media = v
            else if (k === "page") page = Number(v)
            else if (k === "facsimile") facsimile = v
            continue
          }
          if (/^>\s?/.test(line)) {
            quoteLines.push(line.replace(/^>\s?/, ""))
          }
        }
      }

      const quote = quoteLines.join("\n").trim()
      if (!quote) continue

      verbatimExcerpts.push({
        heading,
        locator: locator || heading,
        ...(media ? { media } : {}),
        ...(page !== undefined && !Number.isNaN(page) ? { page } : {}),
        ...(facsimile ? { facsimile } : {}),
        quote
      })
    }
  }

  const numericNotes: Array<CompiledNumericNote> = []
  const rawNumeric = sections.get("Relevés chiffrés") ?? ""
  if (rawNumeric) {
    const blocks = rawNumeric.split(/^###\s+/m).slice(1)
    for (const block of blocks) {
      const nl = block.indexOf("\n")
      if (nl < 0) continue
      const heading = block.slice(0, nl).trim()
      const rest = block.slice(nl + 1).trim()
      let locator: string | undefined
      const bodyLines: Array<string> = []
      for (const line of rest.split(/\r?\n/)) {
        const lm = line.match(/^-\s+locator:\s*(.*)$/)
        if (lm) {
          locator = unquoteYaml(lm[1]!)
        } else {
          bodyLines.push(line)
        }
      }
      const noteBody = bodyLines.join("\n").trim()
      if (!noteBody) continue
      numericNotes.push({
        heading,
        ...(locator ? { locator } : {}),
        body: noteBody
      })
    }
  }

  return { synthesis, verbatimExcerpts, numericNotes, ecart, limits }
}

interface PieceCitationRef {
  readonly route: string
  readonly dossier: string
  readonly label: string
}

const computeReverseCitations = (): Map<string, Array<PieceCitationRef>> => {
  const map = new Map<string, Array<PieceCitationRef>>()
  const specs = [
    { file: join(APP_DIR, "src", "data", "dossier00Content.ts"), dossier: "D00", prefix: "d0" },
    { file: join(APP_DIR, "src", "data", "dossier01Content.ts"), dossier: "D01", prefix: "d1" },
    { file: join(APP_DIR, "src", "data", "dossier02Content.ts"), dossier: "D02", prefix: "d2" }
  ]

  const idRe = /"(PRE-\d{3}|BF-\d{3}|POL-\d{3}|CAP-\d{3}|P2-\d{3}|ARC-\d{3}|MOD-\d{3}|SYN-\d{3}|MON-\d{3}|MOU-\d{3})"/g

  for (const spec of specs) {
    if (!existsSync(spec.file)) continue
    const text = readFileSync(spec.file, "utf8")

    // Parse NAV_ITEMS to get code & shortTitle per route id
    const navMeta = new Map<string, { code: string; shortTitle: string }>()
    const navRe = /id:\s*"((?:d0|d1|d2)_[a-z0-9_]+)"[\s\S]{0,180}?code:\s*"([^"]+)"[\s\S]{0,120}?shortTitle:\s*"([^"]+)"/g
    let nm: RegExpExecArray | null
    while ((nm = navRe.exec(text)) !== null) {
      navMeta.set(nm[1]!, { code: nm[2]!, shortTitle: nm[3]! })
    }

    // Split by top-level export const blocks
    const exportMatches = [...text.matchAll(/^export const ([A-Z0-9_]+)\b/gm)]
    for (let i = 0; i < exportMatches.length; i++) {
      const name = exportMatches[i]![1]!
      // Ignore DOSSIER00_SOURCES metadata array so we only index actual narrative citations
      if (name.endsWith("_SOURCES") || name.endsWith("_NAV_ITEMS")) continue

      const start = exportMatches[i]!.index!
      const end = i + 1 < exportMatches.length ? exportMatches[i + 1]!.index! : text.length
      const chunk = text.slice(start, end)

      let route = `${spec.prefix}_entree`
      const secNum = name.match(/(?:^|_)SECTION_(\d+)/)
      const annNum = name.match(/(?:^|_)A(\d+)(?:_|$)/)
      if (secNum) {
        route = `${spec.prefix}_s${secNum[1]}`
      } else if (annNum) {
        route = `${spec.prefix}_a${annNum[1]}`
      } else if (name.includes("ENTRY")) {
        route = `${spec.prefix}_entree`
      } else if (name.includes("COMPARATIVE") || name.includes("CLAIMS") || name.includes("SCHOOLS")) {
        route = `${spec.prefix}_a1`
      } else if (name.includes("SERIES") || name.includes("COMMENSURABILITY") || name.includes("BIENS")) {
        route = `${spec.prefix}_a2`
      } else if (name.includes("READING_ROOM") || name.includes("PRIVATE_ARCHIVE") || name.includes("FOREIGN_ARCHIVES") || name.includes("WORKFILES")) {
        route = `${spec.prefix}_a3`
      }

      const meta = navMeta.get(route)
      const label = meta
        ? meta.code === "00"
          ? `${spec.dossier} · Entrée`
          : `${spec.dossier} · §${meta.code} ${meta.shortTitle}`
        : `${spec.dossier} · ${route}`

      idRe.lastIndex = 0
      let im: RegExpExecArray | null
      while ((im = idRe.exec(chunk)) !== null) {
        const pieceId = im[1]!
        const list = map.get(pieceId) ?? []
        if (!list.some((x) => x.route === route)) {
          list.push({ route, dossier: spec.dossier, label })
          map.set(pieceId, list)
        }
      }
    }
  }

  return map
}

const errors: Array<string> = []
const lfsWarnings: Array<string> = []
const lfsMissingFiles = new Set<string>()

// 0. Scanner l'état LFS de tous les binaires dans archives/facsimiles/ et archives/pdf/
const facsimileFiles = readdirSync(FACSIMILES_DIR, { withFileTypes: true })
  .filter((d) => d.isFile() && !d.name.startsWith("."))
  .map((d) => d.name)
  .sort()

const thumbsDir = join(FACSIMILES_DIR, "thumbs")
const thumbFiles = existsSync(thumbsDir)
  ? readdirSync(thumbsDir, { withFileTypes: true })
      .filter((d) => d.isFile() && !d.name.startsWith("."))
      .map((d) => d.name)
      .sort()
  : []

const pdfFiles = existsSync(PDF_DIR)
  ? readdirSync(PDF_DIR, { withFileTypes: true })
      .filter((d) => d.isFile() && d.name.endsWith(".pdf"))
      .map((d) => d.name)
      .sort()
  : []

const checkLfsBinary = (relKey: string, fullPath: string): FileMetaResult => {
  const meta = fileMeta(fullPath)
  if (meta.isLfsPointer) {
    lfsMissingFiles.add(relKey)
    const msg = `${relKey} est un pointeur Git LFS non matérialisé (${meta.kb} Ko attendus) — exécutez "git lfs pull"`
    if (STRICT_LFS) {
      errors.push(msg)
    } else {
      lfsWarnings.push(msg)
    }
  }
  return meta
}

const pdfMetaMap = new Map<string, FileMetaResult>()
for (const file of pdfFiles) {
  pdfMetaMap.set(file, checkLfsBinary(`pdf/${file}`, join(PDF_DIR, file)))
}

const facMetaMap = new Map<string, FileMetaResult>()
for (const file of facsimileFiles) {
  facMetaMap.set(file, checkLfsBinary(`facsimiles/${file}`, join(FACSIMILES_DIR, file)))
}
for (const file of thumbFiles) {
  checkLfsBinary(`facsimiles/thumbs/${file}`, join(thumbsDir, file))
}

// 1. Lire et valider toutes les pièces Markdown dans archives/pieces/
const pieceFiles = readdirSync(PIECES_DIR)
  .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
  .sort()
const validIds = new Set<string>(pieceFiles.map((f) => f.replace(/\.md$/, "")))

interface ParsedPieceFull {
  readonly id: string
  readonly dossier: string
  readonly title: string
  readonly cote: string
  readonly depot: string
  readonly date: string
  readonly period: string
  readonly nature: string
  readonly layer: PieceLayer
  readonly status: VerificationStatus
  readonly url: string
  readonly secondaryUrl?: string
  readonly gallicaUrl?: string
  readonly defaultPage?: number
  readonly media: Array<RawMediaItem>
  readonly synthesis: string
  readonly verbatimExcerpts: Array<CompiledExcerpt>
  readonly numericNotes: Array<CompiledNumericNote>
  readonly ecart: string
  readonly limits: string
}

const parsedPieces = new Map<string, ParsedPieceFull>()

for (const file of pieceFiles) {
  const expectedId = file.replace(/\.md$/, "")
  const raw = readFileSync(join(PIECES_DIR, file), "utf8")
  const { scalars: fm, media } = parseFrontmatter(raw)
  const body = parseBodySections(raw)

  const id = fm.id ?? ""
  const dossier = fm.dossier ?? ""
  const status = fm.status ?? ""
  const layer = fm.layer ?? ""

  if (id !== expectedId) {
    errors.push(`archives/pieces/${file} : frontmatter id="${id}" != "${expectedId}"`)
  }
  if (!VALID_STATUS_SET.has(status)) {
    errors.push(`archives/pieces/${file} : statut frontmatter invalide "${status}"`)
  }
  if (!VALID_LAYER_SET.has(layer)) {
    errors.push(
      `archives/pieces/${file} : layer frontmatter invalide "${layer}" (attendu : ${VALID_LAYERS.join(", ")})`
    )
  }
  if (status === "localise" && body.verbatimExcerpts.length > 0) {
    errors.push(
      `archives/pieces/${file} : une pièce au statut "localise" ne peut pas contenir d'extraits verbatim (${body.verbatimExcerpts.length} trouvé(s))`
    )
  }

  for (const m of media) {
    if (m.kind === "facsimile") {
      if (!m.file || !existsSync(join(FACSIMILES_DIR, m.file))) {
        errors.push(`archives/pieces/${file} : media facsimile introuvable "${m.file ?? ""}"`)
      }
      if (m.thumb && !existsSync(join(FACSIMILES_DIR, m.thumb))) {
        errors.push(`archives/pieces/${file} : vignette facsimile introuvable "${m.thumb}"`)
      }
    } else if (m.kind === "pdf") {
      if (!m.file || !existsSync(join(PDF_DIR, m.file))) {
        errors.push(`archives/pieces/${file} : media pdf introuvable "${m.file ?? ""}"`)
      }
    }
  }

  if (VALID_STATUS_SET.has(status) && VALID_LAYER_SET.has(layer)) {
    parsedPieces.set(expectedId, {
      id: expectedId,
      dossier,
      title: fm.title ?? expectedId,
      cote: fm.cote ?? "",
      depot: fm.depot ?? "",
      date: fm.date ?? "",
      period: fm.period ?? "",
      nature: fm.nature ?? "Pièce d'archive",
      layer: layer as PieceLayer,
      status: status as VerificationStatus,
      url: fm.url ?? "",
      ...(fm.secondary_url ? { secondaryUrl: fm.secondary_url } : {}),
      ...(fm.gallica_url ? { gallicaUrl: fm.gallica_url } : {}),
      ...(fm.default_page && !Number.isNaN(Number(fm.default_page))
        ? { defaultPage: Number(fm.default_page) }
        : {}),
      media,
      synthesis: body.synthesis,
      verbatimExcerpts: body.verbatimExcerpts,
      numericNotes: body.numericNotes,
      ecart: body.ecart,
      limits: body.limits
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

// 3. Vérifier la bijection complète entre bordereau.csv (81) et archives/pieces/*.md (81)
const mdCountsByDossier = new Map<string, { piecesMd: number; mdByStatus: StatusCounts }>()
for (const slug of dossierDirs) {
  mdCountsByDossier.set(slug, { piecesMd: 0, mdByStatus: emptyStatusCounts() })
}

for (const row of bordereauEntries) {
  if (!validIds.has(row.id)) {
    errors.push(
      `enquetes/${row.dossier}/bordereau.csv : entrée "${row.id}" sans fiche archives/pieces/${row.id}.md`
    )
  }
}

for (const id of [...validIds].sort()) {
  const row = bordereauById.get(id)
  const meta = parsedPieces.get(id)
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

const idRegex = /"(PRE-\d{3}|BF-\d{3}|POL-\d{3}|CAP-\d{3}|P2-\d{3}|ARC-\d{3}|MOD-\d{3}|SYN-\d{3}|MON-\d{3}|MOU-\d{3})"/g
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

if (lfsWarnings.length > 0) {
  console.warn(
    `⚠ AVERTISSEMENT GIT LFS (${lfsWarnings.length} fichier(s) encore à l'état de pointeur — exécutez "git lfs pull" pour matérialiser les médias locaux ; en CI, --strict-lfs bloque le build) :`
  )
  for (const w of lfsWarnings.slice(0, 8)) console.warn(`  - ${w}`)
  if (lfsWarnings.length > 8) console.warn(`  - … et ${lfsWarnings.length - 8} autre(s).`)
}

// 5. Associer automatiquement les PDF locaux (ex. BF-001_... -> BF-001 ; aussi lois partagées dans le recueil BdF)
const sharedPdfMap: Readonly<Record<string, string>> = {
  "BF-002": "BF-001_legislation-bdf-1800-1936.pdf",
  "BF-003": "BF-001_legislation-bdf-1800-1936.pdf",
  "BF-004": "BF-001_legislation-bdf-1800-1936.pdf",
  "P2-003": "BF-001_legislation-bdf-1800-1936.pdf",
  "MOD-001": "BF-001_legislation-bdf-1800-1936.pdf",
  "MOD-004": "BF-001_legislation-bdf-1800-1936.pdf",
  "MOD-009": "BF-001_legislation-bdf-1800-1936.pdf",
  "MOU-004": "MOU-024_berges-uqam-2024-sd-knochen-kaltenbrunner.pdf"
}

const pdfsBySourceId = new Map<string, Array<{ file: string; kb: number; sha256: string }>>()
for (const file of pdfFiles) {
  const { kb, sha256 } = pdfMetaMap.get(file)!
  const prefix = file.split("_")[0] ?? ""
  if (validIds.has(prefix)) {
    const arr = pdfsBySourceId.get(prefix) ?? []
    arr.push({ file, kb, sha256 })
    pdfsBySourceId.set(prefix, arr)
  }
}
for (const [id, file] of Object.entries(sharedPdfMap)) {
  const meta = pdfMetaMap.get(file)
  if (validIds.has(id) && meta) {
    const arr = pdfsBySourceId.get(id) ?? []
    if (!arr.some((x) => x.file === file)) {
      arr.push({ file, kb: meta.kb, sha256: meta.sha256 })
      pdfsBySourceId.set(id, arr)
    }
  }
}

// 6. Synchroniser archives/ -> app/public/archives/ (miroir local servi par Vite)
rmSync(PUBLIC_ARCHIVES, { recursive: true, force: true })
mkdirSync(PUBLIC_ARCHIVES, { recursive: true })
mkdirSync(PUBLIC_PIECES_JSON, { recursive: true })
cpSync(PIECES_DIR, join(PUBLIC_ARCHIVES, "pieces"), { recursive: true })
cpSync(SERIES_DIR, join(PUBLIC_ARCHIVES, "series"), { recursive: true })
cpSync(FACSIMILES_DIR, join(PUBLIC_ARCHIVES, "facsimiles"), { recursive: true })
if (existsSync(PDF_DIR)) {
  cpSync(PDF_DIR, join(PUBLIC_ARCHIVES, "pdf"), { recursive: true })
}

// 7. Compiler toutes les pièces en app/public/archives/pieces-json/<id>.json + index léger piecesIndex.ts
const reverseCitations = computeReverseCitations()

type SupportKind = "facsimile" | "pdf" | "iiif" | "normatif" | "external" | "salle"

interface CompiledMedia {
  readonly id: string
  readonly kind: "facsimile" | "pdf" | "iiif" | "normatif" | "external"
  readonly label: string
  readonly url?: string
  readonly thumbUrl?: string
  readonly caption?: string
  readonly page?: number
  readonly defaultPage?: number
  readonly kb?: number
  readonly lfsMissing?: boolean
  readonly provider?: "gallica" | "archive" | "erara"
  readonly ark?: string
  readonly iaId?: string
  readonly eraraId?: string
  readonly sourceUrl?: string
  readonly externalUrl?: string
}

interface PieceIndexEntry {
  readonly id: string
  readonly dossier: string
  readonly title: string
  readonly cote: string
  readonly depot: string
  readonly date: string
  readonly period: string
  readonly nature: string
  readonly layer: PieceLayer
  readonly status: VerificationStatus
  readonly url: string
  readonly secondaryUrl?: string
  readonly gallicaUrl?: string
  readonly hasLocalCopy: boolean
  readonly supportKind: SupportKind
  readonly supportLabel: string
  readonly mediaCount: number
  readonly defaultPage: number
  readonly thumbUrl?: string
  readonly facsimileCaption?: string
  readonly excerptCount: number
  readonly numericNoteCount: number
  readonly firstExcerpt?: {
    readonly heading: string
    readonly locator: string
    readonly page?: number
    readonly quote: string
  }
  readonly synthesis: string
  readonly ecart: string
  readonly limits: string
  readonly citedIn: ReadonlyArray<PieceCitationRef>
  readonly jsonUrl: string
  readonly mdUrl: string
  readonly lfsMissing: boolean
}

const supportLabelFor = (kind: SupportKind): string => {
  switch (kind) {
    case "facsimile":
      return "Scan"
    case "pdf":
      return "PDF"
    case "iiif":
      return "IIIF"
    case "normatif":
      return "Texte officiel"
    case "external":
      return "Portail"
    case "salle":
      return "Salle"
  }
}

const piecesIndexMap: Record<string, PieceIndexEntry> = {}
const piecesList: Array<PieceIndexEntry> = []

for (const row of bordereauEntries) {
  const piece = parsedPieces.get(row.id)!
  const citedIn = reverseCitations.get(piece.id) ?? []

  const compiledMedia: Array<CompiledMedia> = piece.media.map((m) => {
    if (m.kind === "facsimile" && m.file) {
      const fMeta = facMetaMap.get(m.file)
      const isMissing = lfsMissingFiles.has(`facsimiles/${m.file}`)
      const thumbPath = m.thumb ?? `thumbs/${m.file}`
      const hasThumb = existsSync(join(FACSIMILES_DIR, thumbPath))
      return {
        id: m.id,
        kind: "facsimile",
        label: m.label,
        url: `./archives/facsimiles/${m.file}`,
        ...(hasThumb ? { thumbUrl: `./archives/facsimiles/${thumbPath}` } : {}),
        ...(m.caption ? { caption: m.caption } : {}),
        ...(m.page !== undefined ? { page: m.page } : {}),
        ...(fMeta ? { kb: fMeta.kb } : {}),
        ...(isMissing ? { lfsMissing: true } : {}),
        ...(m.source_url ? { sourceUrl: m.source_url } : {}),
        ...(m.external_url ? { externalUrl: m.external_url } : {})
      }
    }
    if (m.kind === "pdf" && m.file) {
      const pMeta = pdfMetaMap.get(m.file)
      const isMissing = lfsMissingFiles.has(`pdf/${m.file}`)
      return {
        id: m.id,
        kind: "pdf",
        label: m.label,
        url: `./archives/pdf/${m.file}`,
        defaultPage: m.default_page ?? 1,
        ...(pMeta ? { kb: pMeta.kb } : {}),
        ...(isMissing ? { lfsMissing: true } : {}),
        ...(m.source_url ? { sourceUrl: m.source_url } : {}),
        ...(m.external_url ? { externalUrl: m.external_url } : {})
      }
    }
    if (m.kind === "iiif") {
      return {
        id: m.id,
        kind: "iiif",
        label: m.label,
        provider: m.provider,
        ...(m.ark ? { ark: m.ark } : {}),
        ...(m.ia_id ? { iaId: m.ia_id } : {}),
        ...(m.erara_id ? { eraraId: m.erara_id } : {}),
        defaultPage: m.default_page ?? 1,
        ...(m.source_url ? { sourceUrl: m.source_url } : {}),
        ...(m.external_url ? { externalUrl: m.external_url } : {})
      }
    }
    return {
      id: m.id,
      kind: m.kind,
      label: m.label,
      ...(m.source_url ? { sourceUrl: m.source_url } : {}),
      ...(m.external_url ? { externalUrl: m.external_url } : {})
    }
  })

  // Determine primary support kind in priority order (local-first)
  let supportKind: SupportKind = "salle"
  if (compiledMedia.some((m) => m.kind === "facsimile")) {
    supportKind = "facsimile"
  } else if (compiledMedia.some((m) => m.kind === "pdf")) {
    supportKind = "pdf"
  } else if (compiledMedia.some((m) => m.kind === "iiif")) {
    supportKind = "iiif"
  } else if (compiledMedia.some((m) => m.kind === "normatif")) {
    supportKind = "normatif"
  } else if (piece.status !== "localise" && (compiledMedia.length > 0 || piece.url)) {
    supportKind = "external"
  } else if (compiledMedia.some((m) => m.kind === "external")) {
    supportKind = "salle"
  }

  const firstFac = compiledMedia.find((m) => m.kind === "facsimile")
  const firstPdf = compiledMedia.find((m) => m.kind === "pdf")
  const firstIiif = compiledMedia.find((m) => m.kind === "iiif")
  const defaultPage =
    piece.defaultPage ?? firstPdf?.defaultPage ?? firstIiif?.defaultPage ?? firstFac?.page ?? 1

  const preferredFac =
    compiledMedia.find((m) => m.kind === "facsimile" && m.page === defaultPage) ?? firstFac
  const thumbUrl = preferredFac?.thumbUrl ?? preferredFac?.url
  const anyLfsMissing = compiledMedia.some((m) => m.lfsMissing === true)
  const hasLocalCopy = compiledMedia.some(
    (m) => (m.kind === "facsimile" || m.kind === "pdf") && !m.lfsMissing
  )

  const resolvedUrl = piece.url || row.url
  const gallicaCandidate =
    piece.gallicaUrl ??
    (resolvedUrl.includes("gallica.bnf.fr") ? resolvedUrl : undefined) ??
    (piece.secondaryUrl?.includes("gallica.bnf.fr") ? piece.secondaryUrl : undefined) ??
    compiledMedia.find((m) => m.externalUrl?.includes("gallica.bnf.fr"))?.externalUrl ??
    (() => {
      const g = compiledMedia.find((m) => m.provider === "gallica" && m.ark)
      return g?.ark ? `https://gallica.bnf.fr/${g.ark.replace(/^\/+/, "")}` : undefined
    })()

  const compiledDoc = {
    id: piece.id,
    dossier: piece.dossier,
    title: piece.title,
    cote: piece.cote || row.cote,
    depot: piece.depot || row.depot,
    date: piece.date || row.date,
    period: piece.period,
    nature: piece.nature || row.nature,
    layer: piece.layer,
    status: piece.status,
    url: resolvedUrl,
    ...(piece.secondaryUrl ? { secondaryUrl: piece.secondaryUrl } : {}),
    ...(gallicaCandidate ? { gallicaUrl: gallicaCandidate } : {}),
    hasLocalCopy,
    supportKind,
    supportLabel: supportLabelFor(supportKind),
    defaultPage,
    synthesis: piece.synthesis,
    ...(piece.ecart ? { ecart: piece.ecart } : row.ecart ? { ecart: row.ecart } : {}),
    limits: piece.limits,
    media: compiledMedia,
    verbatimExcerpts: piece.verbatimExcerpts,
    numericNotes: piece.numericNotes,
    citedIn,
    mdUrl: `./archives/pieces/${piece.id}.md`
  }

  writeFileSync(
    join(PUBLIC_PIECES_JSON, `${piece.id}.json`),
    JSON.stringify(compiledDoc, null, 2) + "\n",
    "utf8"
  )

  const firstEx = piece.verbatimExcerpts[0]
  const indexEntry: PieceIndexEntry = {
    id: piece.id,
    dossier: piece.dossier,
    title: piece.title,
    cote: piece.cote || row.cote,
    depot: piece.depot || row.depot,
    date: piece.date || row.date,
    period: piece.period,
    nature: piece.nature || row.nature,
    layer: piece.layer,
    status: piece.status,
    url: resolvedUrl,
    ...(piece.secondaryUrl ? { secondaryUrl: piece.secondaryUrl } : {}),
    ...(gallicaCandidate ? { gallicaUrl: gallicaCandidate } : {}),
    hasLocalCopy,
    supportKind,
    supportLabel: supportLabelFor(supportKind),
    mediaCount: compiledMedia.length,
    defaultPage,
    ...(thumbUrl ? { thumbUrl } : {}),
    ...(preferredFac?.caption ? { facsimileCaption: preferredFac.caption } : {}),
    excerptCount: piece.verbatimExcerpts.length,
    numericNoteCount: piece.numericNotes.length,
    ...(firstEx
      ? {
          firstExcerpt: {
            heading: firstEx.heading,
            locator: firstEx.locator,
            ...(firstEx.page !== undefined ? { page: firstEx.page } : {}),
            quote: firstEx.quote
          }
        }
      : {}),
    synthesis: piece.synthesis,
    ecart: piece.ecart || row.ecart,
    limits: piece.limits,
    citedIn,
    jsonUrl: `./archives/pieces-json/${piece.id}.json`,
    mdUrl: `./archives/pieces/${piece.id}.md`,
    lfsMissing: anyLfsMissing
  }

  piecesIndexMap[piece.id] = indexEntry
  piecesList.push(indexEntry)
}

// 8. Calculer les compteurs unifiés par dossier et par palier
const seriesFiles = readdirSync(SERIES_DIR).filter((f) => f.endsWith(".csv")).sort()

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

// 9. Écrire archives/manifest.json + app/src/generated/archiveMirrors.ts + app/src/generated/piecesIndex.ts
const manifest = {
  generatedAt: new Date().toISOString(),
  counts: {
    dossiers: dossierDirs.length,
    analyses: totalAnalyses,
    bordereauEntries: totalBordereauEntries,
    pieces: pieceFiles.length,
    series: seriesFiles.length,
    facsimiles: facsimileFiles.length,
    thumbs: thumbFiles.length,
    pdfs: pdfFiles.length
  },
  dossiers: dossiersStats,
  totals: corpusStats.totals,
  series: seriesFiles.map((f) => {
    const { bytes, sha256 } = fileMeta(join(SERIES_DIR, f))
    return { file: f, bytes, sha256 }
  }),
  pdfs: pdfFiles.map((f) => {
    const { kb, sha256 } = pdfMetaMap.get(f)!
    return { file: f, kb, sha256 }
  }),
  facsimiles: facsimileFiles.map((f) => {
    const { kb, sha256 } = facMetaMap.get(f)!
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

const genArchiveMirrors = `// Généré automatiquement par scripts/build-corpus.ts — ne pas éditer à la main.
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
writeFileSync(join(GENERATED_DIR, "archiveMirrors.ts"), genArchiveMirrors, "utf8")

const genPiecesIndex = `// Généré automatiquement par scripts/build-corpus.ts — ne pas éditer à la main.
export type PieceSupportKind = "facsimile" | "pdf" | "iiif" | "normatif" | "external" | "salle"
export type PieceLayer = "trace" | "interpretation" | "memoire"
export type PieceStatus = "cite" | "a_localiser" | "localise" | "lu" | "confronte"

export interface PieceCitationRef {
  readonly route: string
  readonly dossier: string
  readonly label: string
}

export interface PieceIndexExcerptPreview {
  readonly heading: string
  readonly locator: string
  readonly page?: number
  readonly quote: string
}

export interface PieceIndexEntry {
  readonly id: string
  readonly dossier: string
  readonly title: string
  readonly cote: string
  readonly depot: string
  readonly date: string
  readonly period: string
  readonly nature: string
  readonly layer: PieceLayer
  readonly status: PieceStatus
  readonly url: string
  readonly secondaryUrl?: string
  readonly gallicaUrl?: string
  readonly hasLocalCopy: boolean
  readonly supportKind: PieceSupportKind
  readonly supportLabel: string
  readonly mediaCount: number
  readonly defaultPage: number
  readonly thumbUrl?: string
  readonly facsimileCaption?: string
  readonly excerptCount: number
  readonly numericNoteCount: number
  readonly firstExcerpt?: PieceIndexExcerptPreview
  readonly synthesis: string
  readonly ecart: string
  readonly limits: string
  readonly citedIn: ReadonlyArray<PieceCitationRef>
  readonly jsonUrl: string
  readonly mdUrl: string
  readonly lfsMissing: boolean
}

export interface CompiledPieceMedia {
  readonly id: string
  readonly kind: "facsimile" | "pdf" | "iiif" | "normatif" | "external"
  readonly label: string
  readonly url?: string
  readonly thumbUrl?: string
  readonly caption?: string
  readonly page?: number
  readonly defaultPage?: number
  readonly kb?: number
  readonly lfsMissing?: boolean
  readonly provider?: "gallica" | "archive" | "erara"
  readonly ark?: string
  readonly iaId?: string
  readonly eraraId?: string
  readonly sourceUrl?: string
  readonly externalUrl?: string
}

export interface CompiledPieceExcerpt {
  readonly heading: string
  readonly locator: string
  readonly media?: string
  readonly page?: number
  readonly facsimile?: string
  readonly quote: string
}

export interface CompiledPieceNumericNote {
  readonly heading: string
  readonly locator?: string
  readonly body: string
}

export interface CompiledPieceDocument {
  readonly id: string
  readonly dossier: string
  readonly title: string
  readonly cote: string
  readonly depot: string
  readonly date: string
  readonly period: string
  readonly nature: string
  readonly layer: PieceLayer
  readonly status: PieceStatus
  readonly url: string
  readonly secondaryUrl?: string
  readonly gallicaUrl?: string
  readonly hasLocalCopy: boolean
  readonly supportKind: PieceSupportKind
  readonly supportLabel: string
  readonly defaultPage: number
  readonly synthesis: string
  readonly ecart?: string
  readonly limits: string
  readonly media: ReadonlyArray<CompiledPieceMedia>
  readonly verbatimExcerpts: ReadonlyArray<CompiledPieceExcerpt>
  readonly numericNotes: ReadonlyArray<CompiledPieceNumericNote>
  readonly citedIn: ReadonlyArray<PieceCitationRef>
  readonly mdUrl: string
}

export const PIECES_INDEX: Readonly<Record<string, PieceIndexEntry>> = ${JSON.stringify(piecesIndexMap, null, 2)} as const

export const PIECES_LIST: ReadonlyArray<PieceIndexEntry> = ${JSON.stringify(piecesList, null, 2)} as const
`
writeFileSync(join(GENERATED_DIR, "piecesIndex.ts"), genPiecesIndex, "utf8")

const supportCounts = piecesList.reduce<Record<string, number>>((acc, p) => {
  acc[p.supportKind] = (acc[p.supportKind] ?? 0) + 1
  return acc
}, {})

const perDossierSummary = dossierDirs
  .map((slug) => {
    const s = dossiersStats[slug]!
    return `${slug}: ${s.analyses} analyses, ${s.bordereauEntries} bordereau (${s.piecesMd} MD) [confronte=${s.byStatus.confronte}, lu=${s.byStatus.lu}, localise=${s.byStatus.localise}, a_localiser=${s.byStatus.a_localiser}, cite=${s.byStatus.cite}]`
  })
  .join("\n  ")

console.log(
  `✓ build-corpus OK : ${dossierDirs.length} dossiers, ${totalAnalyses} analyses, ${totalBordereauEntries} entrées bordereau, ${pieceFiles.length} pièces MD & JSON (${referencedIds.size} sourceIds cités), ${seriesFiles.length} séries CSV, ${facsimileFiles.length} fac-similés WebP (+${thumbFiles.length} vignettes), ${pdfFiles.length} PDF miroirs, 0 erreur.\n  Supports : ${Object.entries(supportCounts).map(([k, v]) => `${k}=${v}`).join(", ")}\n  ${perDossierSummary}`
)
