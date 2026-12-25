import { SEMANTIC_INDEX } from "../generated/semanticIndex.ts"
import { chronology, searchChronology } from "./chronology.ts"
import { RELATION_KIND_LABELS } from "./semantic-labels.ts"

// Only the lettering and placement are editorial. Identities, dates and links
// come from the index, including separate records between the same two actors.
type Position = readonly [id: string, label: string, x: number, y: number]
const positions: readonly Position[] = [
  ["banque_de_france", "Banque de France", 1350, 300],
  ["bonaparte_etat", "Bonaparte & l’État", 1120, 187],
  ["perregaux", "J.-F. Perregaux", 985, 90],
  ["ouvrard_negociants", "Ouvrard & Cie", 1190, 65],
  ["fouche_police", "Fouché & la Police", 1385, 68],
  ["commissionnaires_1805", "Commissionnaires", 1650, 68],
  ["regents_haute_banque", "Régence & Haute banque", 1025, 345],
  ["cartel_gauches", "Cartel des gauches", 1005, 524],
  ["commune_paris", "Commune de Paris", 1360, 153],
  ["morgan_wall_street", "J.P. Morgan & Co.", 1590, 175],
  ["poincare", "Raymond Poincaré", 1690, 249],
  ["montagu_norman_boe", "Norman & la BoE", 1310, 538],
  ["front_populaire_blum", "Front populaire", 1185, 460],
  ["etat_francais_tresor", "État & Trésor public", 1685, 397],
  ["gouvernement_pompidou_giscard", "Exécutif Pompidou–Giscard", 1508, 550],
  ["conseil_constitutionnel", "Conseil constitutionnel", 1190, 278],

  ["us_treasury_irs", "Trésor américain & IRS", 160, 90],
  ["collectors_donors", "Donateurs américains", 500, 90],
  ["wpa_fap", "Federal Art Project", 130, 205],
  ["jackson_pollock", "Jackson Pollock", 350, 277],
  ["peggy_guggenheim", "Peggy Guggenheim", 128, 350],
  ["us_congress_truman", "Congrès & Truman", 735, 105],
  ["us_modernist_artists", "Modernistes américains", 660, 270],
  ["moma_institution", "MoMA & partenaires", 760, 410],
  ["cia_iod", "CIA · OPC / IOD (art)", 365, 460],
  ["soviet_cultural_bloc", "Bloc culturel soviétique", 130, 530],
  ["ccf_farfield", "CCF & Farfield", 610, 532],

  ["beregovoy_tresor", "Bérégovoy & Trésor", 1950, 90],
  ["marches_obligataires", "Marchés obligataires", 2225, 180],
  ["bank_of_england", "Bank of England", 2490, 110],
  ["hm_treasury", "HM Treasury", 2560, 285],
  ["bundesbank_karlsruhe", "Bundesbank & Karlsruhe", 1940, 305],
  ["bce_eurosyst", "BCE & Eurosystème", 2225, 370],
  ["gouvernements_espagne_italie", "Espagne & Italie", 1990, 520],
  ["grece_syriza", "Gouvernement grec", 2490, 508],

  ["docteur_martin", "Henri Martin", 160, 745],
  ["presse_collabo_1941", "Presse collaborationniste", 450, 745],
  ["chavin_husson", "Chavin & Husson", 735, 745],
  ["technocrates_darlan", "Cabinet Darlan", 450, 995],

  ["frenay", "Henri Frenay", 1165, 842],
  ["moulin", "Jean Moulin", 1285, 688],
  ["rsha_sd", "RSHA / Sipo-SD", 985, 685],
  ["sipo_marseille", "Sipo-SD · Marseille", 1008, 947],
  ["hardy", "René Hardy", 1485, 688],
  ["barbie", "Klaus Barbie", 1490, 895],
  ["allies_us_uk", "Services alliés", 1680, 756],
  ["cic_us_army", "CIC · US Army", 1650, 1080],
  ["oss_berne", "Station OSS de Berne", 1060, 1100],
  ["combat", "Combat", 1350, 1100],

  ["us_state_trade", "Administration américaine", 2250, 820],
  ["french_state_cnc", "État français & CNC", 1940, 712],
  ["hollywood_mpaa", "Hollywood & MPAA", 1940, 905],
  ["us_cia_opc", "CIA · OPC / IOD (Europe)", 2225, 1045],
  ["soviet_bloc", "URSS & partis communistes", 1940, 1115],
  ["european_movement", "Mouvement européen", 2520, 1120],
  ["thomas_braden", "Thomas W. Braden", 2200, 680],
  ["allen_dulles", "Allen W. Dulles", 2510, 680],
  ["jean_monnet", "Jean Monnet", 2590, 970],
  ["eec_six", "CEE", 2510, 813]
]

const names = new Map(SEMANTIC_INDEX.actors.map(({ key, label }) => [key, label]))
export const places = new Map(positions.map(([id, label, x, y]) => {
  const name = names.get(id)
  if (!name) throw new Error(`Acteur de la carte absent du modèle : ${id}`)
  return [id, { id, name, label, x, y }] as const
}))

const _place = (id: string) => {
  const point = places.get(id)
  if (!point) throw new Error(`Position manquante sur la carte : ${id}`)
  return point
}

const links = chronology.flatMap((row) => {
  const r = row.relation
  if (!r) return []
  const from = _place(r.fromActor)
  const to = _place(r.toActor)
  const verb = r.kind === "targets_for_arrest" ? "Cible pour arrestation" : RELATION_KIND_LABELS[r.kind]
  if (!verb) throw new Error(`Relation sans libellé : ${r.kind}`)
  const year = row.start.slice(0, 4)
  const end = row.end.slice(0, 4)
  const date = row.basis?.reading?.date ?? (year === end ? year : `${year}–${end}`)
  return [{ row, from, to, verb, year, date, pair: [from.id, to.id].sort().join(":") }]
})

export const edges = links.map((link) => {
  const { from, to, pair } = link
  const parallel = links.filter((other) => other.pair === pair)
  const dx = to.x - from.x
  const dy = to.y - from.y
  // Offset parallel arcs along a common normal, even for opposite directions.
  const offset = (parallel.indexOf(link) - (parallel.length - 1) / 2) * (parallel.length > 2 ? 34 : 48)
  const normal = (from.id < to.id ? offset : -offset) / Math.hypot(dx, dy)
  const x = (from.x + to.x) / 2 - dy * normal
  const y = (from.y + to.y) / 2 + dx * normal
  const path = `M${from.x} ${from.y} Q${x - dy * normal} ${y + dx * normal} ${to.x} ${to.y}`
  return { ...link, path, x, y, angle: Math.atan2(dy, dx) * 180 / Math.PI }
})
export type Edge = (typeof edges)[number]

export const matchingEdges = (query: string, actor: string) => {
  const matches = new Set(searchChronology(query).records)
  return edges.filter(({ row, from, to }) => matches.has(row) && (!actor || from.id === actor || to.id === actor))
}
