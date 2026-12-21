import type { DatalogResult } from "./datalog.ts"

interface PowerLink {
  readonly year: number
  readonly through?: number
  readonly role: "regle" | "compte" | "vote" | "mention" | "piste" | "registre" | "presence" | "paiement" | "parente" | "concertation" | "estimation"
  readonly pieceId: string
  readonly page?: number
  readonly locator: string
  readonly marker: string
  readonly reading: string
}

interface PowerQuestion {
  readonly question: string
  readonly answer: string
  readonly next: string
  readonly links: readonly PowerLink[]
}

interface AtlasEntry {
  readonly eventId: string
  readonly start: string
  readonly end: string
  readonly title: string
  readonly kind: "nomination" | "correspondance" | "association" | "titres_rapportes" | "audience" | "vote"
  readonly pieceId: string
  readonly page?: number
  readonly locator: string
  readonly limit: string
  readonly participants: readonly {
    readonly name: string
    readonly role: string
    readonly occupation?: "banquier" | "négociant" | "ancien négociant" | "notaire"
    readonly marker: string
  }[]
}

export interface PowerInquiry {
  readonly atlas: readonly AtlasEntry[]
  readonly estimate: {
    readonly pieceId: string
    readonly holders: number
    readonly members: number
    readonly shares: number
    readonly represented: number
    readonly memberTenths: number
    readonly shareTenths: number
  }
  readonly cases: Readonly<Record<string, PowerQuestion>>
}

export const powerReport = ({ estimate, cases, atlas }: PowerInquiry, facts: DatalogResult) => {
  const read = new Set((facts.get("read_trace") ?? []).map(([id]) => id))
  const officers = atlas.filter((entry) => entry.kind === "nomination" &&
    entry.start.startsWith("1800-02-") && read.has(entry.pieceId)).flatMap((entry) => entry.participants)
  const regents = officers.filter(({ role }) => role === "régent")
  return {
    estimate,
    founding: {
      regents: regents.length,
      bankers: regents.filter(({ occupation }) => occupation === "banquier").length,
      censors: officers.filter(({ role }) => role === "censeur").length
    },
    atlas: atlas.map((entry) => ({ ...entry, readTrace: read.has(entry.pieceId) })),
    cases: Object.entries(cases).map(([id, question]) => ({
      id, ...question,
      needs: (facts.get("power_need") ?? []).filter(([key]) => key === id).map(([, role]) => role!),
      losses: (facts.get("power_loss") ?? []).filter(([key]) => key === id)
        .map(([, role, pieceId]) => ({ role: role!, pieceId: pieceId! })),
      gaps: (facts.get("power_gap") ?? []).filter(([key]) => key === id).map(([, role]) => role!)
    }))
  }
}
