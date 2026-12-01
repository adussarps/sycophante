import { Schema } from "effect"

/**
 * Framework sycophante — modèle épistémique typé d'une enquête historique.
 *
 * Règle fondatrice : toute affirmation porte un identifiant de pièce (`sourceIds`)
 * et un étage épistémique explicite (`trace` | `interpretation` | `memoire`).
 * Une pièce ne monte de statut que sur lecture effective.
 */

export const LayerKind = Schema.Literals([
  "trace",
  "interpretation",
  "memoire"
])
export type LayerKind = typeof LayerKind.Type

export const VerificationStatus = Schema.Literals([
  "a_localiser",
  "localise",
  "lu",
  "confronte"
])
export type VerificationStatus = typeof VerificationStatus.Type

export const DataGrade = Schema.Literals([
  "primaire_lu",
  "mixte",
  "secondaire_a_verifier"
])
export type DataGrade = typeof DataGrade.Type

export const ClaimVerdict = Schema.Literals([
  "confirme",
  "tronque",
  "erreur_factuelle",
  "refute"
])
export type ClaimVerdict = typeof ClaimVerdict.Type

export interface RawExcerpt {
  readonly label: string
  readonly locator: string
  readonly text: string
}

export interface SourcePiece {
  readonly id: string
  readonly title: string
  readonly cote: string
  readonly depot: string
  readonly date: string
  readonly period: "1800-1815" | "1924-1936" | "transversal"
  readonly nature: string
  readonly layer: LayerKind
  readonly status: VerificationStatus
  readonly url: string
  readonly secondaryUrl?: string
  readonly summary: string
  readonly gap?: string
  readonly limits: string
  readonly excerpts: ReadonlyArray<RawExcerpt>
}

export interface NormativeMilestone {
  readonly id: string
  readonly date: string
  readonly title: string
  readonly legalNature: string
  readonly createsBank: string
  readonly governance: string
  readonly stateLink: string
  readonly verdictTag: string
  readonly sourceId: string
}

export interface ClaimTest {
  readonly id: string
  readonly targetGroup: "memoire" | "guillemin" | "lacroix_riz"
  readonly author: string
  readonly work: string
  readonly workDate: string
  readonly locator: string
  readonly layer: LayerKind
  readonly quote: string
  readonly verdict: ClaimVerdict
  readonly verdictLabel: string
  readonly analysis: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface AnnualPoint {
  readonly exercise: string
  readonly yearLabel: string
  readonly capitalNominalM: number
  readonly capitalNote?: string
  readonly commercialDiscountsM: number
  readonly treasuryAdvancesM: number
  readonly ratioPct: number
  readonly specieMinM: number
  readonly specieMaxM: number
  readonly notesMaxM: number
  readonly dividendF: number
  readonly dividendAnnualizedPct: number
  readonly shareHighF?: number
  readonly grade: DataGrade
  readonly regime: string
  readonly note: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface VerdictPoint {
  readonly id: string
  readonly title: string
  readonly statement: string
  readonly detail: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface DoubtItem {
  readonly id: string
  readonly title: string
  readonly explanation: string
  readonly nextStep: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface ShareholderRow {
  readonly rank: string
  readonly holder: string
  readonly role: string
  readonly shares: string
  readonly sharePct: string
  readonly note: string
}

export interface InquiryMeta {
  readonly slug: string
  readonly title: string
  readonly subtitle: string
  readonly periodLabel: string
  readonly updatedAt: string
  readonly question: string
  readonly indicator: string
  readonly decidabilityRule: string
  readonly thesisOfficial: string
  readonly thesisCounter: string
  readonly verdictPoints: ReadonlyArray<VerdictPoint>
  readonly doubts: ReadonlyArray<DoubtItem>
  readonly milestones: ReadonlyArray<NormativeMilestone>
  readonly claims: ReadonlyArray<ClaimTest>
  readonly annualSeries: ReadonlyArray<AnnualPoint>
  readonly shareholders1808: ReadonlyArray<ShareholderRow>
  readonly sources: ReadonlyArray<SourcePiece>
}

export const LAYER_LABELS: Readonly<Record<LayerKind, string>> = {
  trace: "Trace primaire",
  interpretation: "Interprétation",
  memoire: "Mémoire institutionnelle"
}

export const STATUS_LABELS: Readonly<Record<VerificationStatus, string>> = {
  a_localiser: "À localiser",
  localise: "Localisé",
  lu: "Lu sur pièce",
  confronte: "Confronté"
}

export const VERDICT_LABELS: Readonly<Record<ClaimVerdict, string>> = {
  confirme: "Confirmé sur pièces",
  tronque: "Tronqué / exagéré",
  erreur_factuelle: "Erreur factuelle",
  refute: "Réfuté sur pièces"
}

export const GRADE_LABELS: Readonly<Record<DataGrade, string>> = {
  primaire_lu: "Primaire lu",
  mixte: "Contrôlé primaire",
  secondaire_a_verifier: "Secondaire à vérifier"
}
