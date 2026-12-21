import { createHash } from "node:crypto"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { evaluateDatalog, parseDatalog } from "../model/engine/datalog.ts"
import { resolveLegalProofs } from "../model/engine/legal-proof.ts"
import {
  buildDossierReport,
  checkEvidenceMarkers,
  projectDossierToEdb,
  runCue,
  verifyConversions,
  type CueDossier
} from "../model/engine/verify-model.ts"
import { parseBodySections, parseFrontmatter, readTable, sharedPdfMap } from "./corpus-input.ts"

interface Finding {
  readonly priority: "P1" | "P2" | "P3"
  readonly code: string
  readonly target: string
  readonly detail: string
}

interface ManifestEntry {
  readonly file: string
  readonly sha256: string
}

const isRead = (status: string) => status === "lu" || status === "confronte"
const precise = /\b(?:pp?\.|pages?|fol(?:io)?s?\.?|art(?:icle)?s?\.?|note|col\.|chap(?:itre)?\.?|tableau|vue)\s*(?:n°\s*)?(?:\d|[IVXLCDM]+\b)|§\s*\d/iu
const indirect = /synthèse|paraphrase|reconstitution|résumé|traduction|citée? par|d’après|d'après/iu

export const describePiece = (id: string, raw: string) => {
  const { scalars, media } = parseFrontmatter(raw)
  const { verbatimExcerpts, numericNotes } = parseBodySections(raw)
  const reported = raw.split(/^## /m).filter((s) => s.startsWith("Repères et citations rapportées"))
  const reportedHeadings = reported.flatMap((s) => [...s.matchAll(/^### (.+)$/gm)].map((m) => m[1]!.trim()))
  const declaredBlocks = raw.split(/^## /m)
    .filter((s) => /^(Extraits verbatim|Extraits bruts archivés|Relevés chiffrés)\s*(?:\n|$)/.test(s))
    .flatMap((s) => s.match(/^### /gm) ?? []).length
  const headings = [...raw.matchAll(/^### (.+)$/gm)]
  const used = new Set<number>()
  const observations = [
    ...verbatimExcerpts.map((v) => ({
      kind: "extrait" as const, heading: v.heading, locator: v.locator, page: v.page
    })),
    ...numericNotes.map((n) => ({
      kind: "relevé" as const, heading: n.heading, locator: n.locator, page: undefined
    })),
    ...reportedHeadings.map((heading) => ({
      kind: "rapporté" as const, heading, locator: undefined, page: undefined
    }))
  ].map((item) => {
    const match = headings.find((m) => m[1]!.trim() === item.heading && !used.has(m.index))
    if (!match) throw new Error(`${id} : titre de relevé introuvable : ${item.heading}`)
    const start = match.index
    used.add(start)
    const block = raw.slice(start).split(/^#{2,3} /m)[1] ?? ""
    const location = block.match(/^\*Localisation\s*:\s*(.+?)\*?\s*$/m)?.[1]
    const locator = location || item.locator || item.heading
    return {
      ...item,
      locator,
      line: raw.slice(0, start).split("\n").length,
      located: (item.page ?? 0) > 0 || precise.test(`${item.heading} ${locator}`),
      indirect: item.kind === "rapporté" || (item.kind === "extrait" && indirect.test(`${item.heading} ${locator}`))
    }
  })
  const { status = "", layer = "", nature = "", dossier = "", cote = "", url = "" } = scalars
  return {
    id, declaredId: scalars.id, dossier, status, layer, nature, cote, url,
    title: scalars.title,
    excerpts: verbatimExcerpts.length,
    numericNotes: numericNotes.length,
    declaredBlocks,
    reported: reportedHeadings.length,
    quotes: verbatimExcerpts.map((e) => e.quote),
    observations,
    media,
    hasLimits: /^## Limites[^\n]*\n\s*[^#\s]/m.test(raw)
  }
}

type Piece = Omit<ReturnType<typeof describePiece>, "quotes">
interface IndexedPiece extends Piece {
  readonly mirrors: readonly string[]
}

export const inspectFile = (data: Buffer, file: string) => {
  const sha256 = createHash("sha256").update(data).digest("hex")
  const prefix = data.subarray(0, 64).toString("ascii")
  const pointer = prefix.startsWith("version https://git-lfs.github.com/spec/")
  const valid = file.endsWith(".pdf") ? prefix.startsWith("%PDF-")
    : file.endsWith(".webp") ? prefix.startsWith("RIFF") && prefix.slice(8, 12) === "WEBP"
    : data.length > 0
  return { file, bytes: data.length, sha256, state: pointer ? "pointeur LFS" : valid ? "présent" : "format inattendu" }
}

const inventory = (archives: string, findings: Finding[]) => {
  const manifest: Record<string, ManifestEntry[]> = JSON.parse(readFileSync(join(archives, "manifest.json"), "utf8"))
  return ["pdf", "facsimiles", "series"].flatMap((dir) => {
    const expected = new Map(manifest[dir === "pdf" ? "pdfs" : dir]!.map((v) => [v.file, v.sha256]))
    const actual = readdirSync(join(archives, dir)).filter((name) => /\.(pdf|webp|csv)$/i.test(name))
    return [...new Set([...expected.keys(), ...actual])].sort().map((name) => {
      const file = `${dir}/${name}`
      const info = actual.includes(name)
        ? inspectFile(readFileSync(join(archives, file)), file)
        : { file, state: "absent", sha256: "", bytes: 0 }
      const prefix = expected.get(name)
      const matches = !!prefix && info.sha256.startsWith(prefix)
      if (info.state !== "présent" || !matches) {
        findings.push({
          priority: "P1", code: "support", target: file,
          detail: `${info.state} ; ${!prefix ? "hors manifeste" : matches ? "empreinte conforme" : "empreinte à vérifier"}`
        })
      }
      return { ...info, matches }
    })
  })
}

const checkRecord = (piece: Piece, findings: Finding[]) => {
  const { id, status, layer, nature, observations } = piece
  if (piece.declaredId !== id || !["trace", "interpretation", "memoire"].includes(layer) ||
      !["a_localiser", "cite", "localise", "lu", "confronte"].includes(status)) {
    findings.push({ priority: "P1", code: "notice", target: id, detail: "Identifiant, étage ou statut invalide." })
  }
  const directBlocks = piece.excerpts + piece.numericNotes
  if (directBlocks !== piece.declaredBlocks) findings.push({
    priority: "P2", code: "bloc", target: id,
    detail: `${piece.declaredBlocks} blocs annoncés pour ${directBlocks} extraits ou relevés reconnus. Examiner les blocs vides ou non structurés.`
  })
  if (isRead(status) && !directBlocks) {
    findings.push({ priority: "P1", code: "lecture", target: id, detail: "Lecture déclarée sans extrait ni relevé structuré." })
  }
  if (!isRead(status) && directBlocks) {
    findings.push({ priority: "P1", code: "lecture", target: id, detail: "Pièce non lue : distinguer les citations rapportées." })
  }
  if (!piece.cote || !piece.hasLimits) {
    findings.push({ priority: "P2", code: "description", target: id, detail: "Compléter la cote ou les limites de la fiche." })
  }
  if (layer === "trace" && /synthèse|historiogr|monographie|analyse |rétrospective|mémoires? d['’]acteur|témoignage|article universitaire/iu.test(nature)) {
    findings.push({ priority: "P2", code: "étage", target: id, detail: `Trace ou fiche composite ? ${nature}` })
  }
  for (const item of observations) {
    const target = `${id}:${item.line}`
    if (!item.located) findings.push({ priority: "P3", code: "repère", target, detail: `Vérifier le repère (${item.kind}) : ${item.locator}` })
    if (item.kind === "extrait" && item.indirect) findings.push({ priority: "P2", code: "attribution", target, detail: `Vérifier la nature de l’extrait : ${item.heading}` })
  }
}

// Une même amorce longue est un indice de reprise, pas une preuve d'identité.
const words = (text: string) => text.toLowerCase().match(/[\p{L}\d]+/gu) ?? []
const quoteKey = (text: string) => {
  const prefix = words(text).slice(0, 12)
  return prefix.length === 12 ? prefix.join(" ") : ""
}

interface SeineInputs {
  readonly notes: string
  readonly analysis: string
  readonly rows: readonly Record<string, string>[]
}

export const compareSeine = ({ notes, analysis, rows }: SeineInputs) => {
  const months = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]
  const results = []
  const lines = analysis.split("\n")
  for (const [index, line] of notes.split("\n").entries()) {
    for (const match of line.matchAll(/(\d+(?:,\d+)?) l\. \(([\p{L}.]+) (\d{4})\)/gu)) {
      const month = months.indexOf(match[2]!.toLowerCase()) + 1
      if (!month) continue
      const date = `${match[3]}-${String(month).padStart(2, "0")}`
      const row = rows.findIndex((r) => r.date === date)
      const cell = rows[row]?.seine_value_100l
      const value = Number(match[1]!.replace(",", "."))
      const seriesValue = cell && Number.isFinite(Number(cell)) ? Number(cell) : null
      const lineIndex = lines.findIndex((s) => s.toLowerCase().startsWith(`| **${match[2]} ${match[3]}**`.toLowerCase()))
      const field = lines[lineIndex]?.split("|")[4] ?? ""
      const bounds = [...field.matchAll(/`~?(\d+,\d+)`/g)].map((m) => Number(m[1]!.replace(",", ".")))
      const midpoint = bounds.length === 2 ? (bounds[0]! + bounds[1]!) / 2 : null
      results.push({ date, value, noteLine: index + 1, seriesValue, entry: row + 1 || null, bounds, midpoint, analysisLine: lineIndex + 1 || null })
    }
  }
  return results
}

export const auditEvidence = (root: string) => {
  const findings: Finding[] = []
  const archives = join(root, "archives")
  const files = inventory(archives, findings)
  const groups = new Map<string, Set<string>>()
  const quotes = new Map<string, Array<{ id: string; text: string }>>()
  const pieces = readdirSync(join(archives, "pieces")).filter((f) => f.endsWith(".md")).sort().map((file) => {
    const id = file.slice(0, -3)
    const raw = readFileSync(join(archives, "pieces", file), "utf8")
    const { quotes: excerpts, ...piece } = describePiece(id, raw)
    checkRecord(piece, findings)
    for (const quote of excerpts) {
      const key = quoteKey(quote)
      if (!key) continue
      const entries = quotes.get(key) ?? []
      entries.push({ id, text: quote })
      quotes.set(key, entries)
    }
    const paths = new Set(files.filter((f) => f.file.startsWith(`pdf/${id}_`)).map((f) => f.file))
    if (sharedPdfMap[id]) paths.add(`pdf/${sharedPdfMap[id]}`)
    for (const m of piece.media) {
      if (m.kind === "pdf" || m.kind === "facsimile") paths.add(`${m.kind === "pdf" ? "pdf" : "facsimiles"}/${m.file}`)
    }
    const mirrors = files.filter((f) => paths.has(f.file) && f.state === "présent")
    for (const path of paths) {
      if (!mirrors.some((m) => m.file === path)) {
        findings.push({ priority: "P1", code: "miroir", target: id, detail: `Support indisponible : ${path}` })
      }
    }
    const keys = mirrors.map((m) => `sha256:${m.sha256}`)
    if (piece.url) {
      if (URL.canParse(piece.url) && /^https?:\/\//.test(piece.url)) {
        keys.push(piece.url.split("#")[0]!)
      } else findings.push({ priority: "P2", code: "url", target: id, detail: "Adresse principale à vérifier." })
    }
    for (const key of keys) {
      const ids = groups.get(key) ?? new Set<string>()
      ids.add(id)
      groups.set(key, ids)
    }
    return { ...piece, mirrors: mirrors.map((m) => m.file) }
  })
  const byId = new Map(pieces.map((p) => [p.id, p]))
  for (const [key, ids] of groups) {
    if (ids.size > 1) findings.push({
      priority: "P2", code: "support-commun", target: [...ids].join(", "),
      detail: `Vérifier si les pièces sont distinctes : ${key}`
    })
  }

  const registered = new Set<string>()
  const dossiers = readdirSync(join(root, "enquetes"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort()
  const analyses: string[] = []
  for (const dossier of dossiers) {
    const dir = join("enquetes", dossier, "analyses")
    if (existsSync(join(root, dir))) {
      for (const name of readdirSync(join(root, dir)).sort()) {
        if (!name.endsWith(".md") || name.toLowerCase() === "readme.md") continue
        const path = join(dir, name)
        analyses.push(path)
        const lines = readFileSync(join(root, path), "utf8").split("\n")
        for (const [i, line] of lines.entries()) {
          for (const [, text] of line.matchAll(/«\s*([^»]+?)\s*»/g)) {
            for (const source of quotes.get(quoteKey(text!)) ?? []) {
              const original = words(source.text).join(" ")
              const reprise = words(text!).join(" ")
              if (original.startsWith(reprise) || reprise.startsWith(original)) continue
              findings.push({
                priority: "P2", code: "citation-variante", target: `${source.id} / ${path}:${i + 1}`,
                detail: `Comparer à l’original : « ${source.text} » / « ${text} ».`
              })
            }
          }
        }
      }
    }
    const path = join(root, "enquetes", dossier, "bordereau.csv")
    if (!existsSync(path)) {
      findings.push({ priority: "P1", code: "bordereau", target: dossier, detail: "Bordereau absent." })
      continue
    }
    for (const row of readTable(path)) {
      const id = row.id!
      const p = byId.get(id)
      if (!p || registered.has(id) || dossier !== p.dossier || p.status !== row.statut || (row.etage && row.etage !== p.layer)) {
        findings.push({ priority: "P1", code: "bordereau", target: id, detail: `Vérifier l’unicité, le dossier, l’étage et le statut : ${dossier}.` })
      }
      registered.add(id)
    }
  }
  for (const p of pieces) {
    if (!registered.has(p.id)) findings.push({ priority: "P1", code: "bordereau", target: p.id, detail: "Fiche non inscrite." })
  }

  const models = auditModels({ model: join(root, "model"), byId, findings })
  const { series, seine } = auditSeries({ root, files, byId, findings, analyses })
  findings.sort((a, b) => a.priority.localeCompare(b.priority) || a.code.localeCompare(b.code, "fr") || a.target.localeCompare(b.target, "fr"))
  const unmodelled = dossiers.filter((slug) => !models.some((m) => m.slug === slug))
  const modelledIds = new Set(models.flatMap((m) => m.pieces.map((p) => p.id)))
  const coverage = dossiers.map((slug) => {
    const records = pieces.filter((p) => p.dossier === slug)
    return {
      slug,
      records: records.length,
      read: records.filter((p) => isRead(p.status)).length,
      mirrored: records.filter((p) => p.mirrors.length > 0).length,
      outsideModel: records.filter((p) => !modelledIds.has(p.id)).map((p) => p.id)
    }
  })
  return { dossiers, coverage, unmodelled, analyses, pieces, files, series, seine, models, findings }
}

interface AuditContext {
  readonly byId: ReadonlyMap<string, IndexedPiece>
  readonly findings: Finding[]
}

interface ModelInputs extends AuditContext {
  readonly model: string
}

const auditModels = ({ model, byId, findings }: ModelInputs) => {
  const rules = parseDatalog(readFileSync(join(model, "schema/rules.dl"), "utf8"))
  return readdirSync(join(model, "dossiers")).filter((f) => f.endsWith(".cue")).sort().map((name) => {
    const result = runCue(["export", `dossiers/${name}`, "-e", "dossier", "--out", "json"], model)
    if (!result.ok) throw new Error(`Export CUE impossible pour ${name} : ${result.stderr}`)
    const dossier: CueDossier = JSON.parse(result.stdout)
    let legalProofs: ReturnType<typeof resolveLegalProofs> = []
    try {
      legalProofs = resolveLegalProofs(dossier, join(model, "../archives"))
    } catch (error) {
      findings.push({ priority: "P1", code: "preuve", target: dossier.slug, detail: String(error) })
    }
    const facts = evaluateDatalog(rules, projectDossierToEdb(dossier))
    for (const detail of checkEvidenceMarkers(dossier, (id) => byId.has(id)
      ? readFileSync(join(model, "../archives/pieces", `${id}.md`), "utf8") : "")) {
      findings.push({ priority: "P1", code: "repère-documentaire", target: dossier.slug, detail })
    }
    const { citationCycles, echoChamberTheses, counts, conversions, decisiveLinks, weakClaims, genealogies, influence, power } =
      buildDossierReport(dossier, facts, "")
    if (conversions) {
      try {
        verifyConversions(dossier, join(model, ".."))
      } catch (error) {
        findings.push({ priority: "P1", code: "calcul", target: dossier.slug, detail: String(error) })
      }
      for (const [id, conversion] of Object.entries(conversions)) {
        if (conversion.proxy) findings.push({
          priority: "P2", code: "barème", target: id, detail: conversion.limit
        })
      }
    }
    for (const { a, b } of citationCycles) {
      findings.push({ priority: "P2", code: "cycle", target: `${a}, ${b}`, detail: "Remonter les citations réciproques." })
    }
    for (const { thesisId, singleRootId } of echoChamberTheses) {
      findings.push({ priority: "P2", code: "source-unique", target: `${dossier.slug}/${thesisId}`, detail: `Une seule racine renseignée : ${singleRootId}.` })
    }
    for (const p of Object.values(dossier.pieces)) {
      const record = byId.get(p.id)
      if (!record || record.status !== p.status || record.layer !== p.layer) {
        findings.push({ priority: "P1", code: "modèle", target: p.id, detail: `Statut ou étage incompatible avec ${name}.` })
      }
      if (!record) continue
      if (record.excerpts !== p.excerptCount ||
          (p.numericNoteCount !== undefined && p.numericNoteCount !== record.numericNotes)) findings.push({
        priority: "P2", code: "décompte", target: p.id,
        detail: `CUE : ${p.excerptCount} extrait(s), ${p.numericNoteCount ?? "?"} relevé(s) ; fiche : ${record.excerpts} extrait(s), ${record.numericNotes} relevé(s), ${record.reported} citation(s) rapportée(s).`
      })
      if (p.hasLocalMirror !== Boolean(record.mirrors.length)) findings.push({
        priority: "P2", code: "copie", target: p.id,
        detail: `Miroir CUE : ${p.hasLocalMirror ? "oui" : "non"} ; supports locaux : ${record.mirrors.join(", ") || "aucun"}. Vérifier leur portée.`
      })
    }
    const claims = Object.values(dossier.claims).map(({ id, text, verdict, pieceIds }) => {
      const { readTraces, locatedTraces } = traceCoverage(pieceIds, byId)
      const missing = pieceIds.filter((key) => !byId.has(key) || !dossier.pieces[key])
      if (missing.length) findings.push({
        priority: "P1", code: "référence", target: `${dossier.slug}/${id}`,
        detail: `Fiche absente du corpus ou du modèle : ${missing.join(", ")}.`
      })
      if (verdict === "confirme" || verdict === "refute") {
        if (!readTraces.length) findings.push({
          priority: "P1", code: "sans-trace-lue", target: `${dossier.slug}/${id}`, detail: `${verdict} : ${text} (${pieceIds.join(", ")})`
        })
        else if (weakClaims.some((claim) => claim.claimId === id)) findings.push({
          priority: "P1", code: "sens-du-lien", target: `${dossier.slug}/${id}`, detail: `Aucun passage décisif pour le verdict : ${text}`
        })
        else if (!locatedTraces.length) findings.push({
          priority: "P2", code: "sans-repère", target: `${dossier.slug}/${id}`, detail: `Localiser le passage pertinent : ${text} (${readTraces.join(", ")})`
        })
      }
      return { id, text, verdict, pieceIds, readTraces, locatedTraces }
    })
    return {
      slug: dossier.slug, counts, claims, legalProofs, decisiveLinks, conversions, genealogies, influence, power, weakClaims, citationCycles, echoChamberTheses,
      pieces: Object.values(dossier.pieces).map(({ id, cites, excerptCount, hasLocalMirror }) => ({ id, cites, excerptCount, hasLocalMirror }))
    }
  })
}

export const traceCoverage = (pieceIds: readonly string[], byId: ReadonlyMap<string, Piece>) => {
  const readTraces = pieceIds.filter((key) => {
    const record = byId.get(key)
    return record && record.layer === "trace" && isRead(record.status)
  })
  const locatedTraces = readTraces.filter((key) =>
    byId.get(key)!.observations.some((o) => o.located && o.kind !== "rapporté")
  )
  return { readTraces, locatedTraces }
}

interface SeriesInputs extends AuditContext {
  readonly root: string
  readonly files: ReturnType<typeof inventory>
  readonly analyses: readonly string[]
}

const auditSeries = ({ root, files, byId, findings, analyses }: SeriesInputs) => {
  const archives = join(root, "archives")
  const series = files.filter((f) => f.file.startsWith("series/")).map(({ file, state }) => {
    if (state !== "présent") return { file, rows: null, unlinked: null }
    const rows = readTable(join(archives, file))
    const unlinked: number[] = []
    rows.forEach((row, i) => {
      const ids = (row.source_ids ?? row.source_id ?? "").split(";").map((s) => s.trim()).filter(Boolean)
      if (!ids.length) unlinked.push(i + 1)
      for (const id of ids) {
        if (!byId.has(id)) findings.push({ priority: "P1", code: "référence", target: `${file} #${i + 1}`, detail: `Fiche inconnue : ${id}` })
      }
    })
    if (unlinked.length) findings.push({
      priority: "P3", code: "série", target: file, detail: `${unlinked.length}/${rows.length} entrées sans identifiant de fiche structuré.`
    })
    return { file, rows: rows.length, unlinked }
  })

  const seinePath = "series/1789-1799-assignats-et-rente.csv"
  const analysis = analyses.find((path) => path.startsWith("enquetes/00-") && path.includes("/analyses/02-"))
  const seine = analysis && byId.has("PRE-007") && files.some((f) => f.file === seinePath && f.state === "présent")
    ? compareSeine({
        notes: readFileSync(join(archives, "pieces/PRE-007.md"), "utf8"),
        analysis: readFileSync(join(root, analysis), "utf8"),
        rows: readTable(join(archives, seinePath))
      })
    : []
  for (const observation of seine) {
    const { date, value, seriesValue, bounds, midpoint, noteLine, entry, analysisLine } = observation
    if (value !== seriesValue) findings.push({
      priority: "P2", code: "valeur", target: `PRE-007:${noteLine} / ${date}`,
      detail: `${value} livres métal pour 100 livres contre ${seriesValue ?? "valeur absente"} dans ${seinePath} (entrée ${entry ?? "absente"}). ` +
        (midpoint === null ? "" : `${analysis}:${analysisLine} donne ${bounds.join(" → ")}, milieu ${midpoint}. `) +
        "Vérifier la décade et la convention mensuelle."
    })
  }
  for (const date of ["1794-12", "1795-06"]) {
    if (!seine.some((r) => r.date === date && r.midpoint !== null)) findings.push({
      priority: "P2", code: "rapprochement", target: date,
      detail: "Rapprochement Seine incomplet : vérifier la fiche PRE-007 et le tableau de l’analyse 02."
    })
  }

  return { series, seine }
}

export const renderAudit = (report: ReturnType<typeof auditEvidence>) => {
  const { dossiers, pieces, models, unmodelled, files, analyses, series, findings } = report
  const read = pieces.filter((p) => isRead(p.status))
  const counts = (dir: string) => files.filter((f) => f.file.startsWith(dir) && f.state === "présent").length
  const lines = [
    "# Audit documentaire de Sycophante",
    "",
    `${dossiers.length} dossiers, ${pieces.length} fiches, ${analyses.length} analyses, ${series.length} séries.`,
    `${counts("pdf/")} PDF, ${counts("facsimiles/")} fac-similés au format attendu. Aucun test des sites distants.`,
    `${read.length} fiches déclarées lues ou confrontées, dont ${read.filter((p) => !p.mirrors.length).length} sans support local associé.`,
    `${pieces.reduce((n, p) => n + p.excerpts, 0)} extraits déclarés, ${pieces.reduce((n, p) => n + p.numericNotes, 0)} relevés chiffrés, ${pieces.reduce((n, p) => n + p.reported, 0)} repères ou citations rapportées.`,
    `${models.length} modèles, ${models.flatMap((m) => m.claims).length} affirmations. Dossiers sans modèle propre : ${unmodelled.join(", ") || "aucun"}.`,
    `Parcours juridiques localisés : ${models.flatMap((m) => m.legalProofs).length}. Analyses de financement et d’influence : ${models.flatMap((m) => m.influence ?? []).length}. Aucun verdict révisé automatiquement.`,
    "",
    "| Dossier | Fiches | Lues ou confrontées | Avec support local | Absentes de tous les modèles |",
    "| --- | ---: | ---: | ---: | ---: |",
    ...report.coverage.map((d) => `| ${d.slug} | ${d.records} | ${d.read} | ${d.mirrored} | ${d.outsideModel.length} |`),
    "",
    "Pistes de relecture, pas des verdicts. Une adresse commune ne prouve pas une source commune.",
    "Une copie ne prouve pas la lecture. Un repère détecté ne garantit ni la citation ni sa portée.",
    "Contrôles numériques ciblés : Seine (PRE-007) et simulation d’Anzin (PRE-009).",
    ...models.flatMap((m) => (m.power?.cases ?? []).map(({ id, gaps, next }) =>
      `${m.slug} · ${id} · rôles sans trace lue : ${gaps.join(", ") || "aucun"}. ${next}`
    )),
    ...models.flatMap((m) => (m.influence ?? []).map(({ claimId, gaps, limit }) =>
      `${m.slug} · ${claimId} · rôles sans trace lue : ${gaps.join(", ") || "aucun"}. ${limit}`
    )),
    ...models.flatMap((m) => (m.genealogies ?? []).map(({ thesisId, exclude, before, after, passages }) =>
      `${m.slug} · ${thesisId} sans ${exclude} : ${before.observations} → ${after.observations} passages, ` +
      `${before.pieces.length} → ${after.pieces.length} fiches. ${after.readTraces.length} trace(s) lue(s) restante(s). ` +
      `Retraits simulés : ${passages.filter((p) => p.support && p.removed).map((p) => p.key).join(", ")}. ` +
      "Les autres passages ne sont pas pour autant indépendants."
    )),
    ...models.flatMap((m) => Object.entries(m.conversions ?? {}).map(([id, calc]) =>
      `${id} · Datalog · pièces à rapprocher : ${[...new Set(calc.gaps.map((g) => g.missing))].join(", ")}.`
    ))
  ]
  for (const [key, label] of [["P1", "Examiner en premier"], ["P2", "Confronter"], ["P3", "Compléter les repères"]]) {
    const group = findings.filter((f) => f.priority === key)
    lines.push("", `## ${key} — ${label} (${group.length})`)
    for (const code of new Set(group.map((f) => f.code))) {
      const items = group.filter((f) => f.code === code)
      lines.push("", `### ${code} (${items.length})`, "")
      for (const item of items) lines.push(`- \`${item.target}\` : ${item.detail.replace(/\s+/g, " ")}`)
    }
  }
  return lines.join("\n")
}

if (import.meta.main) {
  const args = process.argv.slice(2)
  if (args.some((arg) => arg !== "--json")) throw new Error("Usage : bun run audit:evidence [--json]")
  const report = auditEvidence(resolve(import.meta.dirname, ".."))
  console.log(args.includes("--json") ? JSON.stringify(report, null, 2) : renderAudit(report))
}
