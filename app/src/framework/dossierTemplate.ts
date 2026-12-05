/**
 * Gabarit commun des dossiers sycophante.
 *
 * Modèle partagé entre le Dossier 01 (1796-1945) et les Dossiers 00 et 02 :
 * - carte d'accueil à cinq champs,
 * - entrée de dossier sur un écran,
 * - section-question avec séparation visuelle trace / conclusion / limite,
 * - trois annexes fixes (A1, A2, A3).
 */

export const GITHUB_REPO_BLOB_BASE =
  "https://github.com/adussarps/sycophante/blob/main"

export const buildWorkfileUrl = (repoPath: string): string =>
  `${GITHUB_REPO_BLOB_BASE}/${repoPath.replace(/^\/+/, "")}`

export type ProofStatusKind = "etabli" | "provisoire" | "en_cours"

export const PROOF_STATUS_LABELS: Readonly<Record<ProofStatusKind, string>> = {
  etabli: "Établi sur pièces",
  provisoire: "Instruit, verdict provisoire",
  en_cours: "En cours"
}

export type CycleTag = "Monnaie et État"

export interface DossierCardMeta {
  readonly id: string
  readonly code: "00" | "01" | "02"
  readonly title: string
  readonly question: string
  readonly result: string
  readonly proofStatus: ProofStatusKind
  readonly proofGap: string
  readonly cycle: CycleTag
}

export interface DossierNavItem {
  readonly id: string
  readonly kind: "entry" | "section" | "annex"
  readonly code: string
  readonly shortTitle: string
  readonly question?: string
}

export interface ContestedNarrativeItem {
  readonly label: string
  readonly statement: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface DossierEntrySpec {
  readonly code: string
  readonly title: string
  readonly question: string
  readonly answer: string
  readonly contested: ReadonlyArray<ContestedNarrativeItem>
  readonly proofStatus: ProofStatusKind
  readonly proofDetail: string
  readonly firstSectionId: string
  readonly firstSectionLabel: string
  readonly updatedLabel: string
}

export interface PieceEvidenceBlock {
  readonly contextBefore?: string
  readonly pieceHeading?: string
  readonly sourceId: string
  readonly cote: string
  readonly folio?: string
  readonly pieceSays: string
  readonly conclusion: string
  readonly cannotDraw?: string
}

export interface WorkfileLink {
  readonly label: string
  readonly repoPath: string
}

export interface SectionGapSpec {
  readonly text: string
  readonly sourceIds?: ReadonlyArray<string>
}
