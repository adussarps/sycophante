import { readFileSync } from "node:fs"

export const readTable = (path: string) => {
  const [headers, ...rows] = parseCsv(readFileSync(path, "utf8"))
  if (!headers?.length || new Set(headers).size !== headers.length) throw new Error(`En-tête invalide : ${path}`)
  return rows.map((row, index) => {
    if (row.length !== headers.length) throw new Error(`Colonnes incohérentes : ${path}, entrée ${index + 1}`)
    return Object.fromEntries(headers.map((key, i) => [key.trim(), row[i]!.trim()]))
  })
}

// Parseur CSV RFC 4180 minimal (guillemets, échappement "", retours ligne dans cellules)
export const parseCsv = (raw: string): Array<Array<string>> => {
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

export interface RawMediaItem {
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

export const parseFrontmatter = (raw: string): ParsedFrontmatter => {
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
    if (current.provider) {
      const provider = current.provider
      if (provider !== "gallica" && provider !== "archive" && provider !== "erara") {
        throw new Error(`${item.id} : fournisseur de média inconnu : ${provider}`)
      }
      item.provider = provider
    }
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

export interface CompiledExcerpt {
  readonly observation?: string
  readonly printedPage?: number
  readonly heading: string
  readonly locator: string
  readonly media?: string
  readonly page?: number
  readonly facsimile?: string
  readonly quote: string
}

export interface CompiledNumericNote {
  readonly heading: string
  readonly locator?: string
  readonly body: string
}

export const parseBodySections = (raw: string): {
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
      let observation: string | undefined
      let printedPage: number | undefined
      let media: string | undefined
      let page: number | undefined
      let facsimile: string | undefined
      const quoteLines: Array<string> = []

      const codeMatch = rest.match(/```text\r?\n([\s\S]*?)\r?\n```/)
      if (codeMatch) {
        quoteLines.push(codeMatch[1]!.trim())
      } else {
        for (const line of rest.split(/\r?\n/)) {
          const metaMatch = line.match(/^-\s+(locator|observation|printed_page|media|page|facsimile):\s*(.*)$/)
          if (metaMatch) {
            const k = metaMatch[1]!
            const v = unquoteYaml(metaMatch[2]!)
            if (k === "locator") locator = v
            else if (k === "observation") observation = v
            else if (k === "printed_page") printedPage = Number(v)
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
        locator: observation ? locator : locator || heading,
        ...(observation ? { observation } : {}),
        ...(printedPage !== undefined ? { printedPage } : {}),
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

export const sharedPdfMap: Readonly<Record<string, string>> = {
  "BF-002": "BF-001_legislation-bdf-1800-1936.pdf",
  "BF-003": "BF-001_legislation-bdf-1800-1936.pdf",
  "BF-004": "BF-001_legislation-bdf-1800-1936.pdf",
  "P2-003": "BF-001_legislation-bdf-1800-1936.pdf",
  "MOD-001": "BF-001_legislation-bdf-1800-1936.pdf",
  "MOD-004": "BF-001_legislation-bdf-1800-1936.pdf",
  "MOD-009": "BF-001_legislation-bdf-1800-1936.pdf",
  "MOU-004": "MOU-024_berges-uqam-2024-sd-knochen-kaltenbrunner.pdf"
}
