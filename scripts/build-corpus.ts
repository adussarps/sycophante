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
const PIECES_DIR = join(ARCHIVES_DIR, "pieces")
const SERIES_DIR = join(ARCHIVES_DIR, "series")
const FACSIMILES_DIR = join(ARCHIVES_DIR, "facsimiles")
const PDF_DIR = join(ARCHIVES_DIR, "pdf")
const APP_DIR = join(ROOT, "app")
const PUBLIC_ARCHIVES = join(APP_DIR, "public", "archives")
const GENERATED_DIR = join(APP_DIR, "src", "generated")

const sha256Of = (filePath: string): string =>
  createHash("sha256").update(readFileSync(filePath)).digest("hex").slice(0, 16)

// 1. Lire toutes les pièces Markdown dans archives/pieces/
const pieceFiles = readdirSync(PIECES_DIR)
  .filter((f) => f.endsWith(".md"))
  .sort()
const validIds = new Set<string>(pieceFiles.map((f) => f.replace(/\.md$/, "")))

// 2. Associer automatiquement les PDF locaux (ex. BF-001_... -> BF-001 ; aussi BF-002/003/004/P2-003 -> législation)
const pdfFiles = existsSync(PDF_DIR)
  ? readdirSync(PDF_DIR)
      .filter((f) => f.endsWith(".pdf"))
      .sort()
  : []

const sharedPdfMap: Readonly<Record<string, string>> = {
  "BF-002": "BF-001_legislation-bdf-1800-1936.pdf",
  "BF-003": "BF-001_legislation-bdf-1800-1936.pdf",
  "BF-004": "BF-001_legislation-bdf-1800-1936.pdf",
  "P2-003": "BF-001_legislation-bdf-1800-1936.pdf",
  "MOU-004": "MOU-024_berges-uqam-2024-sd-knochen-kaltenbrunner.pdf"
}

const pdfsBySourceId = new Map<string, Array<{ file: string; kb: number; sha256: string }>>()
for (const file of pdfFiles) {
  const full = join(PDF_DIR, file)
  const kb = Math.round(statSync(full).size / 1024)
  const sha256 = sha256Of(full)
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
      arr.push({ file, kb: Math.round(statSync(full).size / 1024), sha256: sha256Of(full) })
      pdfsBySourceId.set(id, arr)
    }
  }
}

// 3. Synchroniser archives/ -> app/public/archives/ (miroir local servi par Vite)
rmSync(PUBLIC_ARCHIVES, { recursive: true, force: true })
mkdirSync(PUBLIC_ARCHIVES, { recursive: true })
cpSync(PIECES_DIR, join(PUBLIC_ARCHIVES, "pieces"), { recursive: true })
cpSync(SERIES_DIR, join(PUBLIC_ARCHIVES, "series"), { recursive: true })
cpSync(FACSIMILES_DIR, join(PUBLIC_ARCHIVES, "facsimiles"), { recursive: true })
if (existsSync(PDF_DIR)) {
  cpSync(PDF_DIR, join(PUBLIC_ARCHIVES, "pdf"), { recursive: true })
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

const missingRefs: Array<{ file: string; id: string }> = []
const idRegex = /"(PRE-\d{3}|BF-\d{3}|POL-\d{3}|CAP-\d{3}|P2-\d{3}|ARC-\d{3}|MOD-\d{3}|SYN-\d{3}|MON-\d{3}|MOU-\d{3})"/g
for (const file of walkTs(srcRoot)) {
  const text = readFileSync(file, "utf8")
  let m: RegExpExecArray | null
  while ((m = idRegex.exec(text)) !== null) {
    const id = m[1]!
    if (!validIds.has(id)) {
      missingRefs.push({ file: file.replace(`${ROOT}/`, ""), id })
    }
  }
}

if (missingRefs.length > 0) {
  console.error("ERREUR D'INTÉGRITÉ : sourceIds introuvables dans archives/pieces/ :")
  for (const r of missingRefs) console.error(`  - ${r.id} cité dans ${r.file}`)
  process.exit(1)
}

// 5. Écrire archives/manifest.json + app/src/generated/archiveMirrors.ts
const seriesFiles = readdirSync(SERIES_DIR).filter((f) => f.endsWith(".csv")).sort()
const facsimileFiles = readdirSync(FACSIMILES_DIR).sort()

const manifest = {
  generatedAt: new Date().toISOString(),
  counts: {
    pieces: pieceFiles.length,
    series: seriesFiles.length,
    facsimiles: facsimileFiles.length,
    pdfs: pdfFiles.length
  },
  series: seriesFiles.map((f) => ({
    file: f,
    bytes: statSync(join(SERIES_DIR, f)).size,
    sha256: sha256Of(join(SERIES_DIR, f))
  })),
  pdfs: pdfFiles.map((f) => ({
    file: f,
    kb: Math.round(statSync(join(PDF_DIR, f)).size / 1024),
    sha256: sha256Of(join(PDF_DIR, f))
  })),
  facsimiles: facsimileFiles.map((f) => ({
    file: f,
    kb: Math.round(statSync(join(FACSIMILES_DIR, f)).size / 1024),
    sha256: sha256Of(join(FACSIMILES_DIR, f))
  }))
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

export const ARCHIVE_MIRRORS: Readonly<Record<string, ArchiveMirrorEntry>> = ${JSON.stringify(mirrorRecord, null, 2)} as const

export const ARCHIVE_SERIES_URLS: ReadonlyArray<{ readonly file: string; readonly url: string }> = ${JSON.stringify(
  seriesFiles.map((f) => ({ file: f, url: `./archives/series/${f}` })),
  null,
  2
)} as const
`
writeFileSync(join(GENERATED_DIR, "archiveMirrors.ts"), genCode, "utf8")

console.log(
  `✓ build-corpus OK : ${pieceFiles.length} pièces MD, ${seriesFiles.length} séries CSV, ${facsimileFiles.length} fac-similés, ${pdfFiles.length} PDF miroirs, 0 référence cassée.`
)
