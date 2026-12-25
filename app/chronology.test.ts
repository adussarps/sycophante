import { expect, test } from "bun:test"
import { chronology, citationPath, lanes, periods, searchChronology, source, station, stationHeadings } from "./src/data/chronology.ts"
import { observations, proofHeadings } from "./src/data/proof-timeline.ts"
import { exchangeTerms, pathways } from "./src/data/reading-paths.ts"
import { edges, matchingEdges, places } from "./src/data/relation-map.ts"
import { SEMANTIC_INDEX } from "./src/generated/semanticIndex.ts"

test("Chaque point des deux frises a un intitulé, sans titre orphelin", () => {
  const keys = chronology.map((row) => `${row.dossierSlug.slice(0, 2)}:${station(row).split(":")[1]}`)
  expect(new Set(stationHeadings.keys())).toEqual(new Set(keys))
  expect(new Set(proofHeadings.keys())).toEqual(new Set(observations.map((o) => `${o.track}/${o.year}`)))
})

test("La carte conserve les relations parallèles et leur sens, sans créer de lien par simple mention", () => {
  expect(edges.map((edge) => edge.row.relation!.id).sort()).toEqual(SEMANTIC_INDEX.relations.map((r) => r.id).sort())
  expect(new Set(edges.map(({ x, y }) => `${x}:${y}`)).size).toBe(edges.length)
  expect(new Set(places.keys())).toEqual(new Set(SEMANTIC_INDEX.relations.flatMap((r) => [r.fromActor, r.toActor])))
  const credit = matchingEdges("Banque de France et Trésor", "etat_francais_tresor")
  expect(credit.map((e) => e.year)).toEqual(["1948", "1952", "1973", "2015"])
  expect(matchingEdges("Qui finance Combat ?", "").map((e) => e.from.id)).toEqual(["oss_berne"])
  expect(matchingEdges("Qui finance Combat ?", "allen_dulles")).toHaveLength(0)
})

test("Chaque entrée appartient à un seul repère, y compris les deux lectures de la loi de 1945", () => {
  const cells = new Set(lanes.flatMap((lane) => periods.map((period) => `${lane.slug}:${period.start}`)))
  expect(chronology.length).toBe(SEMANTIC_INDEX.events.length + SEMANTIC_INDEX.relations.length)
  expect(new Set(chronology.map((e) => e.key)).size).toBe(chronology.length)
  expect(chronology.every((e) => cells.has(station(e)))).toBe(true)
  const readings = searchChronology("Nationalisation en 1945").records
  expect(readings.map((e) => e.evidence.map((p) => p.id))).toEqual([["MOD-001"], ["MOD-001", "MOD-002"]])
  expect(readings.every((e) => e.event?.evidencePages?.["MOD-001"] === 304)).toBe(true)
  expect(source("MOD-001").dossierSlug).toBe("02-banque-de-france-1945-2025")
})

test("L’indemnisation distingue les deux plafonds et le remboursement rapporté par la Cour", () => {
  const { records } = searchChronology("Indemnisation des actionnaires")
  expect(records.map((e) => [e.start, e.event?.evidencePages, e.traces.length])).toEqual([
    ["1945-12-02", { "MOD-001": 304 }, 1],
    ["1946-04-08", { "MOD-001": 308 }, 1],
    ["1946-05-17", { "MOD-001": 310 }, 1],
    ["1946-07-19", undefined, 0],
    ["1965-01-01", { "MOD-018": 10 }, 0]
  ])
  const terms = records.find((row) => row.event?.id === "ev_indemnisation_juillet")!.event!.reading!.passages["MOD-029"]!
  expect(exchangeTerms(terms)).toEqual({ price: 28029, principal: 28000, face: 7000, rate: 3, bonds: 4, difference: 29, coupon: 840 })
  expect(() => exchangeTerms(terms.replace("7 000", "7 500"))).toThrow()
  expect(pathways.bank.stops.map((s) => s.event.id)).toEqual(records.map((e) => e.event!.id))
})

test("Un acteur traverse les dossiers sans hériter des actes de son service", () => {
  const dulles = SEMANTIC_INDEX.actors.find((a) => a.key === "allen_dulles")!
  expect(dulles.dossiers).toEqual(["05-mystere-moulin", "07-architecture-transatlantique"])
  expect(dulles.kind).toBe("person")
  expect(searchChronology("Dulles en 1942", "trace").records).toHaveLength(0)
  expect(searchChronology("Dulles en 1942").records[0]!.evidence[0]!.date).toBe("2012-11-09")
  expect(searchChronology("Dulles en 1943").records.map((row) => row.event?.id)).toEqual(["ev_delegation_geneve"])
  expect(searchChronology("Qui finance Combat ?").records.map((r) => r.relation?.fromActor)).toEqual(["oss_berne"])
  expect(searchChronology("Qui est financé par Dulles ?").records).toHaveLength(0)
  expect(searchChronology("Quel lien entre Donovan et Dulles ?").records).toHaveLength(0)
  expect(searchChronology("Donovan et Dulles").records).toHaveLength(2)
  expect(searchChronology("Quel lien entre Dulles et Braden en 1948 ?").records).toHaveLength(0)
  for (const query of ["Quel lien entre Dulles et Braden ?", "Quelle relation entre Thomas Braden et Allen Dulles en 1950 ?"]) {
    const { records } = searchChronology(query)
    expect(records).toHaveLength(1)
    expect(records[0]!.relation).toMatchObject({ kind: "assistant_to", fromActor: "thomas_braden", toActor: "allen_dulles" })
    expect(records[0]!.basis?.evidencePages).toEqual({ "TRN-012": 10 })
  }
})

test("Deux fiches du même témoignage, une seule station ; quatre passages distincts chez Aldrich", () => {
  expect(SEMANTIC_INDEX.actors.filter((a) => a.label === "Thomas W. Braden")).toHaveLength(1)
  expect(searchChronology("Braden en 1967").records).toHaveLength(2)
  const { stops } = pathways.people
  expect(stops.filter((s) => s.identical).map((s) => s.passages.map((p) => p.piece.id))).toEqual([["ART-010", "TRN-019"]])
  expect(stops.flatMap((s) => s.passages.filter((p) => p.piece.id === "TRN-012").map((p) => p.page))).toEqual([3, 12, 15, 10])
  expect(stops.flatMap((s) => s.links.map((l) => l.kind))).toEqual(["assistant_to"])
})

test("Le sens du financement et la période comptent, sans déduire un lien des personnes citées ensemble", () => {
  const pollock = searchChronology("Qui a financé Jackson Pollock entre 1943 et 1944 ?")
  expect(pollock.records.map((e) => e.relation?.fromActor)).toEqual(["wpa_fap", "peggy_guggenheim"])
  expect(searchChronology("Qui finance Pollock après 1943 ?").records.map((e) => e.relation?.fromActor))
    .toEqual(["peggy_guggenheim"])
  expect(searchChronology("Qui a financé la Banque de France en 1924 ?").records.map((e) => e.relation?.fromActor))
    .toEqual(["morgan_wall_street"])
  expect(searchChronology("Qui est financé par la CIA ?").records.map((e) => e.relation?.toActor))
    .toEqual(["european_movement", "ccf_farfield"])
  expect(searchChronology("Qui finance la CIA ?").records).toEqual([])
  expect(searchChronology("Qui finance Pollock entre 1950 et 1935 ?").records).toEqual([])
  expect(searchChronology("Moulin en 1805").records).toEqual([])
  expect(searchChronology("BF-999").records).toEqual([])
})

test("Une fiche citée en amont ne remplace pas une trace directement rattachée", () => {
  const trace = searchChronology("", "trace").records
  const missing = searchChronology("", "missing").records
  expect(trace.length + missing.length).toBe(chronology.length)
  expect(trace.every((e) => e.traces.every((p) => p.layer === "trace" && ["lu", "confronte"].includes(p.status)))).toBe(true)
  expect(searchChronology("Rapport Chavin en 1941", "missing").records.some((e) => e.event?.id === "ev_rapport_chavin_1941")).toBe(true)
  const shared = searchChronology("", "shared").records
  expect(shared.length).toBeGreaterThan(0)
  for (const entry of shared) {
    for (const { left, right, root } of entry.roots) {
      for (const id of [left, right]) {
        expect(entry.evidence.some((p) => p.id === id)).toBe(true)
        const path = citationPath(id, root)
        expect(path.at(-1)).toBe(root)
        expect(path.slice(1).every((to, i) => source(path[i]!).cites.includes(to))).toBe(true)
      }
    }
  }
  expect(citationPath("SYN-008", "SYN-004")).toEqual(["SYN-008", "SYN-006", "SYN-004"])
})
