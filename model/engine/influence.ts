import type { DatalogResult } from "./datalog.ts"

interface InfluenceObservation {
  readonly pieceId: string
  readonly role: "contact" | "convergence" | "financement" | "dependance" | "coordination" |
    "instruction" | "controle" | "objection" | "versement" | "budget" | "attribution" | "demande" | "decision" | "effet"
  readonly locator: string
  readonly page?: number
  readonly marker: string
  readonly reading: string
}

export interface Influence {
  readonly kind: "part_budget" | "influence"
  readonly question: string
  readonly limit: string
  readonly alternative: string
  readonly test: string
  readonly observations: Readonly<Record<string, InfluenceObservation>>
  readonly rebattet?: {
    readonly unit: "GBP"
    readonly usFunds: number
    readonly spending: number
    readonly priorFunds: number
    readonly adjustedSpending: number
    readonly shareTenths: number
    readonly adjustedShareTenths: number
  }
}

interface InfluenceClaim {
  readonly id: string
  readonly text: string
  readonly influence?: Influence
}

export const influenceReports = (claims: Readonly<Record<string, InfluenceClaim>>, facts: DatalogResult) =>
  Object.values(claims).flatMap(({ id, text, influence }) => {
    if (!influence) return []
    const { observations, ...scope } = influence
    const traces = facts.get("influence_trace") ?? []
    return [{
      ...scope, claimId: id, text,
      gaps: (facts.get("influence_gap") ?? []).filter(([claim]) => claim === id).map(([, role]) => role!),
      observations: Object.entries(observations).map(([key, obs]) => ({
        ...obs, key,
        primary: traces.some(([claim, observation, piece, role]) =>
          claim === id && observation === key && piece === obs.pieceId && role === obs.role)
      }))
    }]
  })
