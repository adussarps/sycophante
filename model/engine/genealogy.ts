import type { DatalogResult } from "./datalog.ts"

interface Observation {
  readonly pieceId: string
  readonly label: string
  readonly locator: string
  readonly marker: string
  readonly kind: "origine_inconnue" | "repere" | "copie" | "traduction" | "citation" | "transmission"
  readonly parent?: string
  readonly account?: { readonly recordEvent: string; readonly subjectEvent: string }
}

export interface Genealogy {
  readonly exclude: string
  readonly observations: Readonly<Record<string, Observation>>
}

interface GenealogyDossier {
  readonly slug: string
  readonly pieces: Readonly<Record<string, { readonly status: "a_localiser" | "localise" | "lu" | "confronte" }>>
  readonly theses: Readonly<Record<string, {
    readonly id: string
    readonly title: string
    readonly genealogy?: Genealogy
    readonly supportingPieceIds: readonly string[]
  }>>
}

export const checkMarkers = (dossier: GenealogyDossier, readPiece: (id: string) => string) => {
  const errors: string[] = []
  for (const thesis of Object.values(dossier.theses)) {
    for (const [id, obs] of Object.entries(thesis.genealogy?.observations ?? {})) {
      if (!obs.marker.trim() || readPiece(obs.pieceId).split(obs.marker).length !== 2) {
        errors.push(`${dossier.slug}/${thesis.id}/${id} : fragment absent ou ambigu dans ${obs.pieceId}`)
      }
    }
  }
  return errors
}

export const genealogyReports = (dossier: GenealogyDossier, facts: DatalogResult) =>
  Object.values(dossier.theses).flatMap(({ id, title, genealogy, supportingPieceIds }) => {
    if (!genealogy) return []
    const { observations, exclude } = genealogy
    const rows = (name: string) => (facts.get(name) ?? []).filter(([thesis]) => thesis === id)
    const ids = (name: string) => new Set(rows(name).map(([, key]) => key!))
    const cycle = ids("lineage_cycle")
    if (cycle.size) throw new Error(`${dossier.slug}/${id} : transmission circulaire : ${[...cycle].join(", ")}`)
    const baseline = ids("support_observation")
    const removed = ids("removed_observation")
    const retained = ids("remaining_observation")
    const unknown = ids("unresolved_origin")
    const retrospective = new Map(rows("retrospective").map(([, key, written, end]) =>
      [key, { written: written!, end: end! }] as const
    ))
    const passages = Object.entries(observations).map(([key, obs]) => {
      const account = retrospective.get(key)
      if (baseline.has(key) && removed.has(key) === retained.has(key)) {
        throw new Error(`${id}/${key} : classement du passage incohérent`)
      }
      return {
        ...obs, key, status: dossier.pieces[obs.pieceId]!.status,
        support: baseline.has(key), removed: removed.has(key), unknown: unknown.has(key),
        ...(account && { retrospective: account })
      }
    })
    const read = new Set((facts.get("read_trace") ?? []).map(([piece]) => piece))
    const remaining = ids("remaining_support")
    const broad = ids("citation_exclusion")
    return [{
      thesisId: id, title, exclude, passages,
      before: { observations: baseline.size, pieces: supportingPieceIds, readTraces: supportingPieceIds.filter((p) => read.has(p)) },
      after: { observations: retained.size, pieces: [...remaining], readTraces: [...remaining].filter((p) => read.has(p)) },
      citationOnlyRemaining: supportingPieceIds.filter((p) => !broad.has(p))
    }]
  })
