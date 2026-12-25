import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import { SEMANTIC_INDEX, type SemanticEvent, type SemanticRelation } from "../generated/semanticIndex.ts"
import { DOSSIERS_CATALOG } from "./dossiersCatalog.ts"
import { RELATION_KIND_LABELS } from "./semantic-labels.ts"

const { actors, events, pieces, relations } = SEMANTIC_INDEX
const eventsByKey = new Map(events.map((event) => [event.key, event]))
const actorNames = new Map(actors.map((actor) => [actor.key, actor.label]))
const _name = (id: string) => {
  const name = actorNames.get(id)
  if (!name) throw new Error(`Acteur inconnu : ${id}`)
  return name
}

export const source = (id: string) => {
  const piece = pieces[id]
  if (!piece) throw new Error(`Fiche non modélisée : ${id}`)
  return piece
}

// Datalog finds the common root. Display one actual citation path per branch,
// never a direct arrow for a transitive dependency.
export const citationPath = (from: string, root: string) => {
  const paths = [[from]]
  const seen = new Set([from])
  for (const path of paths) {
    const last = path[path.length - 1]!
    if (last === root) return path
    for (const next of source(last).cites) {
      if (seen.has(next)) continue
      seen.add(next)
      paths.push([...path, next])
    }
  }
  throw new Error(`Filiation introuvable : ${from} → ${root}`)
}

const laneNames = new Map([
  ["01", "Banque de France : les actionnaires privés"],
  ["02", "Banque de France : de la nationalisation à l’euro"],
  ["03", "La synarchie : enquête sur un complot allégué"],
  ["05", "L’arrestation de Jean Moulin et ses suites"],
  ["06", "Qui finance l’art moderne aux États-Unis ?"],
  ["07", "Les États-Unis et la construction européenne"]
])

// These are headings for whole periods, not claims about an individual result.
export const stationHeadings = new Map([
  ["01:1796", "La fondation de la Banque de France et les pouvoirs de Bonaparte"],
  ["01:1815", "Les billets en 1848 et le crédit accordé à la Commune de Paris en 1871"],
  ["01:1914", "Les crises du franc, le prêt Morgan et la réforme de 1936"],
  ["01:1945", "La loi qui transfère les actions de la Banque à l’État"],
  ["02:1945", "La nationalisation de la Banque et l’indemnisation des actionnaires"],
  ["02:1948", "Comment le Trésor finance ses dépenses avec l’aide des banques"],
  ["02:1960", "L’or, le remboursement des anciens actionnaires et la fin des achats obligatoires de bons du Trésor"],
  ["02:1973", "Les avances de la Banque à l’État et le recours aux marchés financiers"],
  ["02:1992", "Le traité de Maastricht, l’indépendance de la Banque et la naissance de l’euro"],
  ["02:2009", "Les banques centrales face aux crises des dettes publiques en Europe"],
  ["03:1815", "La publication de la doctrine synarchique en 1882"],
  ["03:1914", "Les origines supposées du Mouvement synarchique d’Empire"],
  ["03:1940", "Le rapport Chavin et les accusations contre le gouvernement de Vichy"],
  ["03:1945", "Les enquêtes d’après-guerre et la publication du Pacte synarchique"],
  ["05:1940", "Allen Dulles à Berne et les renseignements transmis à Londres"],
  ["05:1943", "L’arrestation de Jean Moulin à Caluire et les soupçons visant René Hardy"],
  ["05:1945", "Le premier procès de René Hardy et le recrutement de Klaus Barbie par les Américains"],
  ["05:1948", "Le second procès de René Hardy et la fuite de Klaus Barbie en Bolivie"],
  ["05:1992", "La justice face aux récits sur René Hardy et les époux Aubrac"],
  ["05:2009", "Jean Moulin au cinéma : la fiction de László Nemes"],
  ["06:1914", "Duchamp, les avantages fiscaux des donateurs et le salaire fédéral de Pollock"],
  ["06:1943", "Le contrat de Jackson Pollock avec Peggy Guggenheim"],
  ["06:1945", "La controverse sur l’exposition Advancing American Art et la création de la CIA"],
  ["06:1948", "La guerre froide culturelle et les expositions américaines en Europe"],
  ["06:1960", "Les financements clandestins de la CIA et la fiscalité des dons d’art"],
  ["06:1973", "La vente aux enchères de la collection Scull à New York"],
  ["07:1940", "Le projet d’union franco-britannique de juin 1940"],
  ["07:1945", "Les accords financiers Blum-Byrnes et les débuts des opérations clandestines américaines"],
  ["07:1948", "Du plan Marshall au traité de Rome : le financement américain de l’unité européenne"],
  ["07:1960", "Le conflit commercial sur la volaille et les révélations sur les financements de la CIA"],
  ["07:1992", "L’exception culturelle dans les négociations commerciales de 1993"]
])
const datedSlugs = new Set([...events, ...relations].map((row) => row.dossierSlug))
export const lanes = [...datedSlugs].sort().map((slug) => {
  const code = slug.slice(0, 2)
  const dossier = DOSSIERS_CATALOG.find((d) => d.code === code)
  if (!dossier) throw new Error(`Dossier absent du catalogue : ${slug}`)
  return { slug, code, label: laneNames.get(code) ?? dossier.title, dossier }
})

const _fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
  .replaceAll("œ", "oe").replaceAll("’", "'")
const _words = (s: string) => (_fold(s).match(/[a-z]+|\d+/g) ?? [])
  .map((word) => word.replace(/^nationalis(?:ant|e|ee|ees|er|ation)$/, "nationalisation"))
const ignore = new Set(_words("a au aux avec ce ces cette d dans de des du en entre et est était été il ils l la le les leur on par pour qu que quel quelle quels quelles qui sait sont sur t un une y quand peut quoi trouve pourquoi comment sources documents faits événements relations"))
const _entry = (item: SemanticEvent | SemanticRelation) => {
  const { dossierSlug, start, end } = item
  const report = EPISTEMIC_REPORTS[dossierSlug]
  if (!report) throw new Error(`Rapport absent : ${dossierSlug}`)
  const event = "certainty" in item ? item : undefined
  const relation = "fromActor" in item ? item : undefined
  const basis = relation?.eventKey ? eventsByKey.get(relation.eventKey) : event
  const actorIds = "actorIds" in item ? item.actorIds : [item.fromActor, item.toActor]
  const evidence = ("evidencePieceIds" in item ? item.evidencePieceIds : [item.pieceId]).map(source)
  const text = "label" in item ? item.label : item.note
  const kind = relation ? RELATION_KIND_LABELS[relation.kind] : ""
  const roots = event ? report.sharedEventRoots.filter((pair) => pair.eventId === event.id) : []
  return {
    key: `${dossierSlug}:${event ? "event" : "relation"}:${item.id}`,
    dossierSlug, start, end, event, relation, basis, text, roots, evidence,
    actors: actorIds.map((id) => ({ id, name: _name(id) })),
    traces: evidence.filter((p) => report.readTraceIds.includes(p.id)),
    words: new Set(_words([text, kind, ...actorIds.map(_name)].join(" ")))
  }
}

export const chronology = [...events, ...relations].map(_entry).sort((a, b) =>
  a.start.localeCompare(b.start) || a.key.localeCompare(b.key))
export type Entry = (typeof chronology)[number]

// Unequal periods keep the dense 1940s readable. Each record is counted once.
const first = Number(chronology[0]!.start.slice(0, 4))
const latest = Math.max(...chronology.map((e) => Number(e.end.slice(0, 4))))
const boundaries = [first, ...[1815, 1914, 1940, 1943, 1945, 1948, 1960, 1973, 1992, 2009]
  .filter((year) => first < year && year <= latest)]
export const periods = boundaries.map((start, i) => ({ start, end: (boundaries[i + 1] ?? latest + 1) - 1 }))
export const station = (entry: Entry) => {
  const year = Number(entry.start.slice(0, 4))
  const period = periods.find((p) => p.start <= year && year <= p.end)
  if (!period) throw new Error(`Période absente : ${entry.start}`)
  return `${entry.dossierSlug}:${period.start}`
}

const year = String.raw`(?:1[0-9]{3}|20[0-9]{2})`
const range = new RegExp(`\\b(?:entre |de )?(${year})\\s*(?:et|a|[-–—])\\s*(${year})\\b`)
const single = new RegExp(`\\b(?:(avant|apres|depuis|jusqu'en) )?(${year})\\b`)
const _window = (query: string) => {
  const span = query.match(range)
  if (span) return { from: Number(span[1]), to: Number(span[2]), rest: query.replace(range, "") }
  const match = query.match(single)
  if (!match) return { from: 0, to: Infinity, rest: query }
  const value = Number(match[2])
  const rest = query.replace(single, "")
  switch (match[1]) {
    case "avant": return { from: 0, to: value - 1, rest }
    case "apres": return { from: value + 1, to: Infinity, rest }
    case "depuis": return { from: value, to: Infinity, rest }
    case "jusqu'en": return { from: 0, to: value, rest }
    default: return { from: value, to: value, rest }
  }
}

const funding = /\bfinanc(?:e|ee|es|ees|ent|ait|aient|ements?)\b/
const recipient = /^qui (?:a |avait )?financ(?:e|ee|es|ees|ent|ait|aient)\b/
const donor = /^qui (?:est|etait|a ete) finance[es]* par\b/
const pair = /^(?:quels? (?:liens?|rapports?)|quelles? relations?) entre (.+?) et (.+?)[ ?]*$/
const _terms = (s: string) => _words(s).filter((word) => !ignore.has(word))
const _matches = (name: string, terms: readonly string[]) => {
  const words = _words(name)
  return terms.length > 0 && terms.every((term) => words.includes(term))
}
export const coverageOptions = ["all", "trace", "missing", "shared"] as const
export type Coverage = (typeof coverageOptions)[number]

export const searchChronology = (query: string, coverage: Coverage = "all") => {
  const folded = _fold(query.trim()).replace(/\s+/g, " ")
  const reference = /\b[a-z]+\d*-\d{3}\b/g
  const refs = folded.match(reference)?.map((id) => id.toUpperCase()) ?? []
  const { from, to, rest } = _window(folded.replace(reference, ""))
  const finance = funding.test(rest)
  const names = rest.trim().match(pair)
  const direction = recipient.test(rest) ? "to" : donor.test(rest) ? "from" : null
  const left = _terms(names?.[1] ?? "")
  const right = _terms(names?.[2] ?? "")
  const terms = names ? [...left, ...right] : _terms(rest.replace(funding, ""))
  const empty = folded !== "" && !terms.length && !refs.length && !finance && rest === folded
  const records = chronology.filter((row) => {
    if (empty || from > to || Number(row.end.slice(0, 4)) < from || Number(row.start.slice(0, 4)) > to) return false
    if (coverage === "trace" && !row.traces.length) return false
    if (coverage === "missing" && row.traces.length) return false
    if (coverage === "shared" && !row.roots.length) return false
    if (!refs.every((id) => row.evidence.some((p) => p.id === id))) return false
    if (names) {
      if (!row.relation) return false
      const { fromLabel, toLabel } = row.relation
      return (_matches(fromLabel, left) && _matches(toLabel, right)) ||
        (_matches(fromLabel, right) && _matches(toLabel, left))
    }
    if (finance && row.relation?.kind !== "finances") return false
    const words = direction && row.relation
      ? new Set(_words(direction === "to" ? row.relation.toLabel : row.relation.fromLabel))
      : row.words
    return terms.every((word) => words.has(word))
  })
  return { records, from, to, finance, direction, terms, refs, direct: !!names }
}
