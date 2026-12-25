/**
 * Gabarit commun des dossiers sycophante.
 *
 * Modèle partagé entre les Dossiers 00, 01 et 02 :
 * - carte d'accueil à cinq champs,
 * - Niveau 1 : grande frise chronologique + courbe de longue durée + rail transversal,
 * - Niveau 2 : tiroir d'épisode / d'enquête avec blocs « Pièce au dossier » (.archive-quote verbatim),
 * - Niveau 3 : tiroir d'archive (fac-similé, transcription verbatim, palier, écart),
 * - trois annexes fixes (A1, A2, A3).
 */

export const GITHUB_REPO_BLOB_BASE =
  "https://github.com/adussarps/sycophante/blob/main"

export const buildWorkfileUrl = (repoPath: string): string =>
  `${GITHUB_REPO_BLOB_BASE}/${repoPath.replace(/^\/+/, "")}`

export const buildPieceHref = (sourceId: string, page?: number): string =>
  page !== undefined ? `#piece/${sourceId}/p/${page}` : `#piece/${sourceId}`

export type ProofStatusKind = "etabli" | "provisoire" | "en_cours"

export const PROOF_STATUS_LABELS: Readonly<Record<ProofStatusKind, string>> = {
  etabli: "Établi sur pièces",
  provisoire: "Instruit, verdict provisoire",
  en_cours: "En cours"
}

export type CycleTag =
  | "Monnaie et État"
  | "Réseaux et complots"
  | "Culture, marché et État"
  | "Résistance et mémoire"

export interface DossierCardMeta {
  readonly id: string
  readonly code: "00" | "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08"
  readonly title: string
  readonly question: string
  readonly result: string
  readonly proofStatus: ProofStatusKind
  readonly proofGap: string
  readonly cycle: CycleTag
}

export interface DossierNavItem {
  readonly id: string
  readonly kind: "entry" | "section" | "transversal" | "annex"
  readonly code: string
  readonly dateLabel?: string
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
  /** Cadrage analytique avant la citation (hors bloc .archive-quote) */
  readonly contextBefore?: string
  /** Intitulé court de la pièce ou de l'acte cité */
  readonly pieceHeading?: string
  readonly sourceId: string
  readonly cote: string
  readonly folio?: string
  readonly date?: string
  /** Numéro de page connu pour préparer le deep link #piece/<id>/p/<page> */
  readonly page?: number
  /** "statute" = lois/arrêts en romain droit ; "archive" = PV/lettres/dépêches en italique léger */
  readonly quoteKind?: "archive" | "statute"
  /** Citation primaire verbatim tirée du document (zéro paraphrase) */
  readonly pieceSays: string
  /** Cadrage analytique ou données complémentaires placés hors du bloc de citation */
  readonly pieceContext?: string
  /** Mention explicite si la citation relève d'un palier secondaire à vérifier */
  readonly quoteTierNote?: string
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

export interface StoryStep {
  readonly period: string
  readonly text: string
}

export interface MechanismExampleSpec {
  readonly title: string
  readonly intro?: string
  readonly steps: ReadonlyArray<string>
  readonly takeaway?: string
}

export interface EpisodeBridgeSpec {
  readonly text: string
  readonly targetId: string
  readonly targetLabel: string
}

export interface FiveStepEpisodeSpec {
  /** Temps 1 : Le problème concret (2–3 phrases courtes sans prérequis) */
  readonly problem: ReadonlyArray<string>
  /** Temps 2 : La machine expliquée sur un exemple concret chiffré */
  readonly mechanismExample: MechanismExampleSpec
  /** Temps 3 : Le point de bascule sur le même exemple / acteur */
  readonly tippingPoint: ReadonlyArray<string>
  /** Temps 5 : Le pont causal vers l'acte suivant */
  readonly bridgeToNext: EpisodeBridgeSpec
}

export interface TimelineMilestoneSpec {
  readonly id: string
  readonly startYear: number
  readonly endYear?: number
  readonly dateLabel: string
  readonly code: string
  readonly title: string
  readonly question: string
  readonly summary: string
  /** Ce qui change concrètement à cet acte (Couche 1 du framework didactique) */
  readonly whatChanges: string
  /** Connecteur causal explicite vers l'acte suivant */
  readonly triggersNext: string
  readonly quote: string
  readonly quoteSourceId: string
  readonly quoteCote: string
  readonly quotePage?: number
  readonly quoteKind?: "archive" | "statute"
  readonly depthLabel: string
  readonly contestedTargetId?: string
  readonly contestedTag?: string
  readonly mirrorTag?: string
  readonly mirrorTargetId?: string
}

export interface TransversalPanelLink {
  readonly id: string
  readonly kind: "confrontation" | "counterpart" | "balance" | "annex"
  readonly kicker: string
  readonly title: string
  readonly summary: string
  readonly sourceIds?: ReadonlyArray<string>
}

export interface LongTermStripPoint {
  readonly year: string
  readonly label: string
  readonly value: number
  readonly targetId: string
  readonly alert?: boolean
}

export interface LongTermStripSegment {
  readonly label?: string
  readonly points: ReadonlyArray<LongTermStripPoint>
  /** Libellé d'un vide historique explicite affiché en coupure après ce segment */
  readonly gapAfterLabel?: string
}

export interface LongTermStripCounterpart {
  readonly year: string
  readonly label: string
  readonly detail: string
  readonly value: number
  readonly targetId: string
}

export interface DossierTimelineSpec {
  readonly spanLabel: string
  /** Bandeau « L'histoire en 30 secondes » placé en tête du dossier */
  readonly storyIn30s: ReadonlyArray<StoryStep>
  readonly stripTitle: string
  readonly stripSubtitle: string
  readonly stripUnit: string
  readonly stripPoints: ReadonlyArray<LongTermStripPoint>
  /** Segments disjoints pour couper visuellement les vides historiques (ex. 56 ans sans banque) */
  readonly stripSegments?: ReadonlyArray<LongTermStripSegment>
  /** Contre-champ étranger affiché à part (jamais relié par une courbe continue) */
  readonly stripCounterpart?: LongTermStripCounterpart
  readonly episodes: ReadonlyArray<TimelineMilestoneSpec>
  readonly transversals: ReadonlyArray<TransversalPanelLink>
  readonly annexes: ReadonlyArray<TransversalPanelLink>
}

export interface EpisodeSubLink {
  readonly label: string
  readonly targetId: string
  readonly detail: string
}

export interface EpisodeCalloutSpec {
  readonly kicker: string
  readonly title: string
  readonly text: string
  readonly sourceIds?: ReadonlyArray<string>
}

export interface DossierBridgeLink {
  readonly label: string
  /** Route cible (hash sans « # ») d'un autre dossier, par ex. « art-moderne » */
  readonly targetId: string
  readonly detail: string
}

/** Bandeau de mise en contexte reliant deux dossiers (passerelle inter-dossiers). */
export interface DossierBridgeSpec {
  readonly kicker: string
  readonly title: string
  readonly text: string
  readonly links: ReadonlyArray<DossierBridgeLink>
  readonly sourceIds?: ReadonlyArray<string>
}
