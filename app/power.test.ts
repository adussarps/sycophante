import { readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { expect, test } from "bun:test"
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs"
import { evaluateDatalog, parseDatalog } from "../model/engine/datalog.ts"
import { powerReport } from "../model/engine/power.ts"
import { checkEvidenceMarkers, type CueDossier, projectDossierToEdb, runCue } from "../model/engine/verify-model.ts"
import { parseBodySections, parseFrontmatter } from "../scripts/corpus-input.ts"
import { bankMoments } from "./src/data/bank-moments.ts"
import { findObservations } from "./src/data/proof-timeline.ts"

const root = resolve(import.meta.dirname, "..")
const _read = (id: string) => readFileSync(join(root, "archives/pieces", `${id}.md`), "utf8")
const exported = runCue(["export", "dossiers/01-banque-de-france-1796-1945.cue", "-e", "dossier"], join(root, "model"))
if (!exported.ok) throw new Error(exported.stderr)
const dossier: CueDossier = JSON.parse(exported.stdout)
const power = dossier.power
if (!power) throw new Error("Enquête sur les deux cents absente")
const rules = parseDatalog(readFileSync(join(root, "model/schema/rules.dl"), "utf8"))

test("Chaque renvoi paginé de la frise narrative mène à un extrait du bon document", () => {
  for (const moment of bankMoments) {
    for (const { piece, page } of moment.sources) {
      const record = _read(piece)
      if (page === undefined) continue
      const excerpts = parseBodySections(record).verbatimExcerpts.filter((excerpt) => excerpt.page === page)
      const media = parseFrontmatter(record).media
      expect(excerpts.some((excerpt) => media.some((m) => m.id === excerpt.media && m.kind === "pdf")),
        `${moment.year} : ${piece}, vue ${page}`).toBe(true)
    }
  }
})

test("Une question de paiement retrouve le vote et sa limite, pas une preuve de paiement", () => {
  const [vote] = findObservations("Les 750 millions ont-ils été versés en 1936 ?")
  expect(vote?.piece.id).toBe("P2-002")
  expect(vote?.question?.gaps).toContain("paiement")
  expect(findObservations("Qui a voté les 750 millions en 1925 ?")).toHaveLength(0)
  expect(findObservations("Qui a voté les 750 milliards en 1936 ?")).toHaveLength(0)
  expect(findObservations("Le vote du 15 juin 1936").at(0)?.piece.id).toBe("P2-002")
  expect(findObservations("Les fonds du Trésor en juin 1936").at(0)?.track).toBe("tresor")
  expect(findObservations("Qui pouvait voter en 1803 ?").map((o) => o.page)).toEqual([8])
})

test("La recherche respecte les noms, les montants et les dates de publication", () => {
  expect(findObservations("Perregaux a-t-il été arrêté ?").at(0)?.piece.id).toBe("POL-002")
  expect(findObservations("Duchemin en 1925")).toHaveLength(0)
  expect(findObservations("Quelle part de capital pour les 200 actionnaires ?").at(0)?.piece.id).toBe("BF-032")
  expect(findObservations("Neymarck").at(0)?.question).toBeUndefined()
  expect(findObservations("Dividende en 1808").find((o) => o.piece.id === "BF-019")?.year).toBe(1809)
  expect(findObservations("Trésor 24 milliards").map((o) => o.page)).toEqual([252])
  expect(findObservations("BF-999")).toHaveLength(0)
})

test("Le collège fondateur distingue les régents des censeurs et les mentions des détenteurs vérifiés", () => {
  const { founding, atlas } = powerReport(power, evaluateDatalog(rules, projectDossierToEdb(dossier)))
  expect(founding).toEqual({ regents: 15, bankers: 8, censors: 3 })
  expect(atlas.filter((entry) => !entry.readTrace).map((entry) => entry.pieceId)).toEqual(["BF-029"])
  const appointments = atlas.filter((entry) => entry.kind === "nomination").flatMap((entry) => entry.participants)
  expect(new Set(appointments.map(({ name }) => name)).size).toBe(18)
  expect(checkEvidenceMarkers(dossier, (id) => _read(id).replace("CENSEURS MM. SABATIER", "RÉGENTS MM. SABATIER")))
    .toContainEqual(expect.stringContaining("incompatible pour Sabatier"))
  expect(checkEvidenceMarkers(dossier, (id) => _read(id).replace("Laffitte, associé de M. Perregaux", "Laffitte")))
    .toContainEqual(expect.stringContaining("atlas/POL-002"))
})

test("Le bulletin 309 ne désigne pas Perregaux comme la personne arrêtée", () => {
  const targets = dossier.documentedRelations
    .filter((r) => r.kind === "targets_for_arrest" && r.pieceId === "POL-002")
    .map((r) => r.toActor)
  expect(targets).toEqual(["commissionnaires_1805"])
})

test("Les deux listes de l’Oratoire sont intégralement relevées sur les vues 5 et 6", async () => {
  const pdf = parseFrontmatter(_read("BF-001")).media.find((m) => m.kind === "pdf")
  if (!pdf?.file) throw new Error("Recueil absent")
  const task = getDocument({ data: new Uint8Array(readFileSync(join(root, "archives/pdf", pdf.file))), verbosity: 0 })
  try {
    for (const entry of power.atlas.filter((e) => e.kind === "nomination")) {
      if (!entry.page) throw new Error("Page de nomination absente")
      const { items } = await (await task.promise).getPage(entry.page).then((p) => p.getTextContent())
      const text = items.map((i) => "str" in i ? i.str : "").join(" ").replace(/\s+/g, " ")
      const record = parseBodySections(_read(entry.pieceId)).verbatimExcerpts.find((e) => e.page === entry.page)
      expect(text).toContain(record!.quote)
    }
  } finally {
    await task.destroy()
  }
})

test("Deux cents : les titres ne sont pas des électeurs", () => {
  expect(power.estimate).toEqual({
    pieceId: "BF-032", holders: 28358, members: 200, shares: 182500,
    represented: 30000, memberTenths: 7, shareTenths: 164
  })
  expect(checkEvidenceMarkers(dossier, _read)).toEqual([])
  expect(checkEvidenceMarkers(dossier, (id) => _read(id).replace("30 000 actions représentées", "35 000 actions représentées")))
    .toEqual([expect.stringContaining("Neymarck")])
  expect(checkEvidenceMarkers(dossier, (id) => _read(id).replace("- page: 211", "- page: 210")))
    .toEqual([expect.stringContaining("scrutin/P2-003")])
})

test("Une séance du Conseil sur le Trésor ne démontre ni le paiement ni un vote sur un crédit privé", () => {
  const facts = evaluateDatalog(rules, projectDossierToEdb(dossier))
  expect(powerReport(power, facts).cases.map(({ id, gaps }) => [id, gaps])).toEqual([
    ["capital", ["registre"]], ["scrutin", ["presence"]], ["conseil", ["vote"]],
    ["tresor", ["paiement"]], ["familles", ["concertation", "parente"]]
  ])
  const result = evaluateDatalog(rules, {
    power_case: [["familles"]],
    power_link: [["familles", "parente", "A"], ["familles", "concertation", "B"]],
    piece: [["A", "trace", "lu", "primary_record", "FR"], ["B", "trace", "localise", "primary_record", "FR"]]
  })
  expect(result.get("power_gap")).toEqual([["familles", "concertation"]])
})

test("Le retrait virtuel prédit exactement les nouvelles lacunes d’une réévaluation sans la fiche", () => {
  const edb = projectDossierToEdb(dossier)
  const { cases } = powerReport(power, evaluateDatalog(rules, edb))
  expect(cases.flatMap((c) => c.losses)).toEqual([
    { role: "compte", pieceId: "BF-019" }, { role: "vote", pieceId: "P2-002" }
  ])
  for (const id of new Set(cases.flatMap((c) => c.links.map((l) => l.pieceId)))) {
    const reduced = new Map(edb)
    reduced.set("piece", edb.get("piece")!.filter(([piece]) => piece !== id))
    const after = powerReport(power, evaluateDatalog(rules, reduced))
    for (const item of cases) {
      const losses = item.losses.filter((l) => l.pieceId === id).map((l) => l.role)
      expect(after.cases.find((c) => c.id === item.id)?.gaps, `${item.id} sans ${id}`)
        .toEqual([...item.gaps, ...losses].sort())
    }
  }
})

test("Les fragments de droit et la mention de Delaisi sont présents sur les vues PDF indiquées", async () => {
  const _normalize = (s: string) => s.replaceAll("’", "'").replace(/\s+/g, " ")
  const links = Object.values(power.cases).flatMap((q) => q.links).filter((link) => link.page !== undefined)
  expect(links.map(({ page }) => page)).toEqual([3, 8, 207, 211, 14, 16, 208, 252, 209, 9])
  for (const { pieceId, page, marker } of links) {
    const pdf = parseFrontmatter(_read(pieceId)).media.find((m) => m.kind === "pdf")
    if (!pdf?.file || !page) throw new Error(`Support absent : ${pieceId}`)
    const task = getDocument({ data: new Uint8Array(readFileSync(join(root, "archives/pdf", pdf.file))), verbosity: 0 })
    try {
      const view = await (await task.promise).getPage(page)
      const { items } = await view.getTextContent()
      const text = _normalize(items.map((i) => "str" in i ? i.str : "").join(" "))
      expect(text, pieceId).toContain(_normalize(marker))
    } finally {
      await task.destroy()
    }
  }
})
