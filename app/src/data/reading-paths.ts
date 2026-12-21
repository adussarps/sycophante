import { PIECES_INDEX } from "../generated/piecesIndex.ts"
import { SEMANTIC_INDEX, type SemanticEvent } from "../generated/semanticIndex.ts"

const { actors, events, relations } = SEMANTIC_INDEX
const _track = (key: string) => {
  const actor = actors.find((a) => a.key === key)
  if (!actor) throw new Error(`Acteur absent : ${key}`)
  return actor
}

export const people = [_track("allen_dulles"), _track("william_donovan"), _track("thomas_braden")]
const bank = _track("banque_de_france")

const _passages = (event: SemanticEvent) => Object.entries(event.reading?.passages ?? {}).map(([id, quote]) => {
  const piece = PIECES_INDEX[id]
  if (!piece) throw new Error(`Fiche absente : ${id}`)
  return { piece, quote, page: event.evidencePages?.[id] }
})

// Only collapse readings of the same event, not all events that cite one publication.
const _path = (tracks: typeof people) => {
  const keys = new Set(tracks.flatMap((actor) => actor.eventKeys))
  const dated = events.filter((e) => keys.has(e.key) && e.reading).sort((a, b) => a.start.localeCompare(b.start))
  const groups = new Map<string, SemanticEvent[]>()
  for (const e of dated) {
    const key = `${e.id}:${e.start}:${e.end}`
    groups.set(key, [...(groups.get(key) ?? []), e])
  }
  return [...groups.values()].map((group) => {
    const event = group[0]!
    const passages = group.flatMap(_passages)
    const first = passages[0]!
    const identical = passages.length > 1 && !!first.piece.url && passages.every(({ piece, quote }) =>
      piece.url === first.piece.url && piece.date === first.piece.date && quote === first.quote)
    const links = relations.filter((rel) => group.some((e) => e.key === rel.eventKey))
    return {
      event, reading: event.reading!, passages, identical, links,
      participants: tracks.filter((actor) => group.some((e) => e.actorIds.includes(actor.key)))
    }
  })
}

export const pathways = {
  people: { tracks: people, stops: _path(people), initial: "ev_braden_dulles" },
  bank: { tracks: [bank], stops: _path([bank]), initial: "ev_indemnisation_juillet" }
}
export type ReadingStop = (typeof pathways.people.stops)[number]

// Read the quoted denominations, not the interest ceiling from the earlier law.
export const exchangeTerms = (quote: string) => {
  const match = quote.match(/fixé à ([\d ]+) francs.*à concurrence de ([\d ]+) francs.*nominal de ([\d ]+) francs.*intérêt annuel de (\d+) %/)
  if (!match) throw new Error("MOD-029 : vérifier les conditions citées dans la note 7")
  const [price, principal, face, rate] = match.slice(1).map((n) => Number(n.replaceAll(" ", "")))
  if (!price || !principal || !face || !rate || principal % face || principal > price) {
    throw new Error("MOD-029 : montants incompatibles avec un échange en titres entiers")
  }
  return { price, principal, face, rate, bonds: principal / face, difference: price - principal, coupon: principal * rate / 100 }
}
