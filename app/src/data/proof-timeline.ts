import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import { PIECES_INDEX, type PieceIndexEntry } from "../generated/piecesIndex.ts"

const report = EPISTEMIC_REPORTS["01-banque-de-france-1796-1945"]?.power
if (!report) throw new Error("La frise requiert le rapport formel du dossier 01")
export const bankInquiry = report

export const tracks = [
  { id: "acteurs", name: "Personnes citées dans les archives" },
  { id: "capital", name: "Actionnaires et dividendes" },
  { id: "scrutin", name: "Droit de vote à l’assemblée" },
  { id: "conseil", name: "Pouvoirs du Conseil de la Banque" },
  { id: "tresor", name: "Crédits au Trésor public" },
  { id: "familles", name: "La thèse des « 200 familles »" }
] as const

export const proofHeadings = new Map([
  ["acteurs/1800", "Les premiers régents et censeurs de la Banque de France"],
  ["acteurs/1805", "La lettre de Perregaux à Napoléon et l’arrestation de deux commissionnaires"],
  ["acteurs/1808", "Trois titulaires de dividendes cités dans les études du registre de 1808"],
  ["acteurs/1925", "Le gouverneur et deux régents rencontrent le président de la République"],
  ["acteurs/1936", "Qui soutient la demande de 750 millions de francs de Vincent Auriol ?"],
  ["capital/1808", "Qui figure en tête du registre des dividendes selon les historiens ?"],
  ["capital/1809", "Combien d’actions donnent droit au dividende du second semestre 1808 ?"],
  ["capital/1896", "Quelle part du capital Neymarck attribue-t-il aux deux cents premiers actionnaires dans son étude de 1896 ?"],
  ["scrutin/1800", "Quels actionnaires peuvent voter selon les statuts de 1800 ?"],
  ["scrutin/1803", "Combien de temps faut-il détenir ses actions pour voter après la loi de 1803 ?"],
  ["scrutin/1936", "Comment la réforme de 1936 ouvre-t-elle le vote au-delà des 200 premiers actionnaires ?"],
  ["conseil/1806", "Qui nomme les dirigeants et qui autorise les crédits après la réforme de Napoléon ?"],
  ["conseil/1936", "Combien de sièges les actionnaires conservent-ils au Conseil général ?"],
  ["tresor/1936", "Les 750 millions de francs votés en juin 1936 ont-ils été versés au Trésor ?"],
  ["familles/1936", "Qu’affirme le titre de la brochure de Francis Delaisi sur les « 200 familles » ?"],
  ["familles/2012", "La reprise de Delaisi par Annie Lacroix-Riz apporte-t-elle une preuve indépendante ?"]
])

export const roles = new Map([
  ["compte", "Compte de résultat"], ["registre", "Registre nominatif"],
  ["regle", "Texte de droit"], ["presence", "Feuille de présence"],
  ["vote", "Vote du Conseil"], ["paiement", "Écriture de paiement"],
  ["parente", "Lien de parenté"], ["concertation", "Action concertée"],
  ["estimation", "Estimation publiée"], ["mention", "Reprise historiographique"],
  ["piste", "Piste non vérifiée"]
])

type Question = (typeof report.cases)[number]
type Participation = (typeof report.atlas)[number]
export interface Observation {
  readonly track: string
  readonly year: number
  readonly through?: number
  readonly piece: PieceIndexEntry
  readonly page?: number
  readonly locator: string
  readonly text: string
  readonly title: string
  readonly quote?: string
  readonly question?: Question
  readonly role?: string
  readonly entry?: Participation
}

const _piece = (id: string) => {
  const piece = PIECES_INDEX[id]
  if (!piece) throw new Error(`Pièce absente de l’index : ${id}`)
  return piece
}
const _date = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", {
  timeZone: "UTC", year: "numeric", month: "long", day: "numeric"
})
const { holders, members, represented, shares, shareTenths, memberTenths } = report.estimate
const _fr = (n: number) => n.toLocaleString("fr-FR")
const estimate = `${members} places pour ${_fr(holders)} actionnaires en 1895 (≈ ${_fr(memberTenths / 10)} %). Environ ${_fr(represented)} actions sur ${_fr(shares)} (≈ ${_fr(shareTenths / 10)} % du capital).`

export const observations: readonly Observation[] = [
  ...report.cases.flatMap((question) => question.links.map((link) => ({
    track: question.id, role: link.role, year: link.year, piece: _piece(link.pieceId),
    ...(link.role !== "estimation" && { question }),
    ...(link.through && { through: link.through }),
    ...(link.page && { page: link.page }),
    ...(link.page || link.role === "estimation" ? { quote: link.marker } : {}),
    title: roles.get(link.role) ?? link.role, locator: link.locator,
    text: link.role === "estimation" ? `${estimate} ${link.reading}` : link.reading
  }))),
  ...report.atlas.map((entry) => ({
    track: "acteurs", entry, year: Number(entry.start.slice(0, 4)), piece: _piece(entry.pieceId),
    ...(entry.page && { page: entry.page }),
    title: entry.title,
    locator: `${_date(entry.start)}${entry.end === entry.start ? "" : ` – ${_date(entry.end)}`} · ${entry.locator}`,
    text: entry.limit
  }))
].sort((a, b) => a.year - b.year)

// Search the transcribed passages, not the PDF collection or a generated answer.
const _fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
  .replaceAll("œ", "oe").replace(/\bdeux cents?\b/g, "200").replace(/(\d)[ \u202f\u00a0](?=\d{3}\b)/g, "$1")
const aliases = [
  ["vote", "vote", "voter", "votaient", "votent", "vota", "voix", "scrutin", "suffrage"],
  ["paiement", "verse", "verser", "versement", "paye", "payer", "decaisse", "recu"],
  ["capital", "possede", "possedaient", "detient", "detenaient", "proprietaire", "detention"],
  ["concertation", "entente", "ensemble", "concert", "coordination", "controle", "controlaient", "dirigeaient"],
  ["nomination", "nomme", "nommer", "nommait", "nomment", "choisit", "choisissait"],
  ["credit", "escompte", "decide", "decidait", "veto"],
  ["arrestation", "arrete", "arretee", "arretent"],
  ["napoleon", "empereur", "bonaparte"]
] as const
const synonyms = new Map(aliases.flatMap(([key, ...words]) => words.map((word) => [_fold(word), key] as const)))
const skip = new Set("les des une qui que quel quelle quelles quels quand combien comment pourquoi quoi dont sans dans avec entre ont est ete etait etaient sont ils leur aux par sur pour peut pouvait fait cette elle avait doit banque france prouve prouvent preuve sait bien vraiment".split(" "))
const _words = (s: string) => new Set((_fold(s).match(/[a-z]+|\d+/g) ?? [])
  .filter((word) => (/^\d/.test(word) || word.length > 2) && !skip.has(word))
  .map((word) => word.replace(/([a-z]{3,})s$/, "$1"))
  .map((word) => synonyms.get(word) ?? word))

const _amounts = (value: string) => [..._fold(value).matchAll(/\b(\d+)\s*(million|milliard|franc|action)s?\b/g)]
  .map(([, number, unit]) => `${number} ${unit}`)
const calendarDay = /\b\d{1,2}\s+(?:janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre)\b/g
const index = observations.map((fact) => {
  const people = fact.entry?.participants.map((p) => `${p.name} ${p.role} ${p.occupation ?? ""}`).join(" ")
  const passage = [fact.title, fact.text, fact.quote, people].join(" ")
  const words = _words(passage)
  const topics = _words([fact.track, fact.locator, fact.question?.question, fact.question?.answer,
    ...(fact.question?.needs ?? []), fact.entry?.kind === "nomination" ? "nomination fondateur fondation" : ""].join(" "))
  return { fact, words, topics, amounts: new Set(_amounts(passage)) }
})
const names = new Set(report.atlas.flatMap((e) => e.participants.flatMap((p) =>
  [..._words(p.name)].filter((word) => /^[a-z]{4,}$/.test(word) && !["fond", "pere", "aine"].includes(word)))))

export const findObservations = (query: string) => {
  const refs = new Set(_fold(query).match(/\b[a-z]+\d*-\d{3}\b/g) ?? [])
  const remaining = _fold(query).replace(/\b[a-z]+\d*-\d{3}\b/g, "")
  const amounts = _amounts(remaining)
  const days = remaining.match(calendarDay) ?? []
  const terms = [..._words(remaining.replace(calendarDay, ""))]
  const dates = terms.filter((term) => /^(1[789]|20)\d\d$/.test(term)).map(Number)
  const keywords = terms.filter((term) => !dates.includes(Number(term)))
  const strict = keywords.filter((term) => names.has(term) || /^\d{2,}$/.test(term))
  return index.flatMap(({ fact, words, topics, amounts: found }) => {
    if (refs.size && !refs.has(fact.piece.id.toLowerCase())) return []
    if (amounts.some((value) => !found.has(value))) return []
    if (days.length && !days.some((day) => (_fold(fact.locator).match(calendarDay) ?? []).some((d) => day === d))) return []
    if (dates.length && !dates.some((y) => (y >= fact.year && y <= (fact.through ?? fact.year)) ||
      fact.text.includes(String(y)))) return []
    if (strict.some((term) => !words.has(term))) return []
    const hits = keywords.filter((term) => words.has(term) || topics.has(term))
    if (!hits.length && !refs.size && !days.length && (keywords.length || !dates.length)) return []
    const relevance = hits.reduce((sum, term) => sum + (words.has(term) ? 3 : 1), 0)
    // A question about a missing payment belongs with the vote and its proof test,
    // ahead of a second description of the same meeting in the people index.
    const score = relevance + (fact.role ? 1 : 0) + (fact.role && hits.includes(fact.role) ? 2 : 0)
      + (hits.some((term) => fact.question?.gaps.includes(term)) ? 3 : 0)
    return [{ fact, score }]
  }).sort((a, b) => b.score - a.score).map(({ fact }) => fact)
}
