import { readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { expect, test } from "bun:test"
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs"
import { evaluateDatalog, parseDatalog } from "../model/engine/datalog.ts"
import {
  buildDossierReport,
  buildSemanticIndex,
  checkEventPassages,
  checkEvidenceMarkers,
  type CueDossier,
  projectDossierToEdb,
  runCue
} from "../model/engine/verify-model.ts"
import { parseBodySections, parseFrontmatter } from "../scripts/corpus-input.ts"

const root = resolve(import.meta.dirname, "..")
const read = (id: string) => readFileSync(join(root, "archives/pieces", `${id}.md`), "utf8")
const exported = runCue(["export", "dossiers/07-architecture-transatlantique.cue", "-e", "dossier"], join(root, "model"))
if (!exported.ok) throw new Error(exported.stderr)
const dossier: CueDossier = JSON.parse(exported.stdout)

test("Une citation déplacée sur une autre vue et une identité personne-service sont refusées", () => {
  expect(checkEventPassages(dossier, read)).toEqual([])
  const event = dossier.events.ev_braden_dulles!
  expect(checkEventPassages({
    ...dossier, events: { [event.id]: { ...event, evidencePages: { "TRN-012": 3 } } }
  }, read)).toEqual([expect.stringContaining("passage absent ou ambigu")])
  const person = dossier.actors.allen_dulles!
  const conflict: CueDossier = {
    ...dossier, slug: "autre", actors: { allen_dulles: { ...person, kind: "state_service" } }
  }
  expect(() => buildSemanticIndex([dossier, conflict], "")).toThrow("identité incompatible")
})

test("ACUE : les deux diagnostics restent ouverts et les montants sont ceux du passage de Rebattet", () => {
  const rules = parseDatalog(readFileSync(join(root, "model/schema/rules.dl"), "utf8"))
  const facts = evaluateDatalog(rules, projectDossierToEdb(dossier))
  const report = buildDossierReport(dossier, facts, "")
  expect(report.influence?.map(({ claimId, gaps }) => [claimId, gaps])).toEqual([
    ["CL-05", ["attribution", "budget", "versement"]],
    ["CL-11", ["decision", "demande", "effet"]]
  ])
  expect(report.influence?.flatMap((c) => c.observations).filter((obs) => obs.primary)).toEqual([])
  expect(report.influence?.find((c) => c.kind === "part_budget")?.rebattet).toEqual({
    unit: "GBP", spending: 1000000, priorFunds: 100000, usFunds: 440000,
    adjustedSpending: 900000, shareTenths: 440, adjustedShareTenths: 489
  })
  expect(checkEvidenceMarkers(dossier, read)).toEqual([])
  expect(checkEvidenceMarkers(dossier, (id) => read(id).replace("£440,000", "£540,000"))).toEqual([
    expect.stringContaining("montants incompatibles")
  ])
})

test("Aldrich : chaque extrait, y compris les réserves, figure à la page annoncée du PDF local", async () => {
  const raw = read("TRN-012")
  const excerpts = parseBodySections(raw).verbatimExcerpts
  const media = parseFrontmatter(raw).media.find((m) => m.id === "aldrich-1997")
  if (!media?.file) throw new Error("PDF Aldrich absent")
  expect(excerpts.map((e) => [e.printedPage, e.page])).toEqual([
    [185, 3], [192, 10], [194, 12], [197, 15], [207, 25], [212, 30], [214, 32], [214, 32]
  ])
  const task = getDocument({ data: new Uint8Array(readFileSync(join(root, "archives/pdf", media.file))), verbosity: 0 })
  try {
    const pdf = await task.promise
    for (const excerpt of excerpts) {
      expect(excerpt.media).toBe(media.id)
      const page = await pdf.getPage(excerpt.page!)
      const { items } = await page.getTextContent()
      let text = items.map((item) => "str" in item ? item.str : "").join(" ").replace(/\s+/g, " ").trim()
      expect(text.slice(0, 42).replaceAll(" ", "")).toContain(String(excerpt.printedPage))
      for (const part of excerpt.quote.split(" [...] ")) {
        expect(text).toContain(part)
        text = text.slice(text.indexOf(part) + part.length)
      }
    }
  } finally {
    await task.destroy()
  }
})
