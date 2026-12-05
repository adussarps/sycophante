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
  "cite",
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

export interface SourceFacsimile {
  readonly src: string
  readonly caption: string
}

export interface SourcePiece {
  readonly id: string
  readonly title: string
  readonly cote: string
  readonly depot: string
  readonly date: string
  readonly period:
    | "1716-1797"
    | "1800-1815"
    | "1924-1936"
    | "1945-1973"
    | "1973-1998"
    | "1999-2025"
    | "transversal"
  readonly nature: string
  readonly layer: LayerKind
  readonly status: VerificationStatus
  readonly url: string
  readonly secondaryUrl?: string
  readonly facsimile?: SourceFacsimile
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
  readonly targetGroup: "memoire" | "guillemin" | "lacroix_riz_1800" | "lacroix_riz_1936"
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

export interface CapitalistProfile {
  readonly id: string
  readonly name: string
  readonly dates: string
  readonly camp: "survivant" | "krach" | "hors_regence"
  readonly role: string
  readonly amountM: number
  readonly amountLabel: string
  readonly amountKind: "fortune" | "passif" | "dot_compte" | "creance"
  readonly originAndAssets: string
  readonly stateHonors: string
  readonly archiveNote: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface RivalryEpisode {
  readonly id: string
  readonly period: string
  readonly title: string
  readonly winners: string
  readonly losers: string
  readonly mechanism: string
  readonly keyStat: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface PoliceBulletin {
  readonly id: string
  readonly date: string
  readonly period: "1800" | "1805" | "1806"
  readonly ref: string
  readonly title: string
  readonly quote: string
  readonly hiddenTruth: string
  readonly caution: string
  readonly sourceId: string
}

export interface PoleArcItem {
  readonly id: string
  readonly period: string
  readonly direction: "etat_vers_banque" | "banque_vers_etat"
  readonly directionLabel: string
  readonly headline: string
  readonly proof: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface Pole2Episode {
  readonly id: string
  readonly period: string
  readonly title: string
  readonly verdictTag: string
  readonly summary: string
  readonly keyFacts: ReadonlyArray<string>
  readonly sourceIds: ReadonlyArray<string>
}

export interface LrAuditSlice {
  readonly id: string
  readonly label: string
  readonly count: number
  readonly pct: number
  readonly color: string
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
  readonly commensurabilityNote: string
  readonly thesisOfficial: string
  readonly thesisCounter: string
  readonly arc: ReadonlyArray<PoleArcItem>
  readonly verdictPoints: ReadonlyArray<VerdictPoint>
  readonly doubts: ReadonlyArray<DoubtItem>
  readonly milestones: ReadonlyArray<NormativeMilestone>
  readonly claims: ReadonlyArray<ClaimTest>
  readonly annualSeries: ReadonlyArray<AnnualPoint>
  readonly shareholders1808: ReadonlyArray<ShareholderRow>
  readonly genesisSteps: ReadonlyArray<{
    readonly date: string
    readonly title: string
    readonly detail: string
    readonly sourceIds: ReadonlyArray<string>
  }>
  readonly capitalists: ReadonlyArray<CapitalistProfile>
  readonly rivalries: ReadonlyArray<RivalryEpisode>
  readonly policeBulletins: ReadonlyArray<PoliceBulletin>
  readonly pole2Episodes: ReadonlyArray<Pole2Episode>
  readonly lrAuditSlices: ReadonlyArray<LrAuditSlice>
  readonly sources: ReadonlyArray<SourcePiece>
}

export const LAYER_LABELS: Readonly<Record<LayerKind, string>> = {
  trace: "Trace primaire",
  interpretation: "Interprétation",
  memoire: "Mémoire institutionnelle"
}

export const STATUS_LABELS: Readonly<Record<VerificationStatus, string>> = {
  cite: "Cité",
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
