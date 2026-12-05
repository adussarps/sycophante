import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import { buildPieceHref } from "../framework/dossierTemplate.ts"
import {
  getSourceStatus,
  STATUS_SHORT_LABELS
} from "../framework/sourceResolver.ts"
import {
  GRADE_LABELS,
  LAYER_LABELS,
  STATUS_LABELS,
  VERDICT_LABELS,
  type ClaimVerdict,
  type DataGrade,
  type LayerKind,
  type VerificationStatus
} from "../framework/types.ts"

const TIER_GLYPHS: Readonly<Record<VerificationStatus, string>> = {
  confronte: "■",
  lu: "◩",
  localise: "□",
  a_localiser: "◌",
  cite: "○"
}

export const TierMark = <M>(
  h: Html.H<M>,
  status: VerificationStatus,
  compact = false
): View.Content<M, never> =>
  h.span
    .class("tier-mark", `tier-mark-${status}`)
    .attrs({ "data-tier": status })
    .children(
      h.span.class("tier-glyph").attrs({ "aria-hidden": "true" }).children(
        TIER_GLYPHS[status]
      ),
      h.span.children(compact ? STATUS_SHORT_LABELS[status] : STATUS_LABELS[status])
    )

export const LayerBadge = <M>(
  h: Html.H<M>,
  layer: LayerKind
): View.Content<M, never> =>
  h.span
    .class("badge", "badge-family-layer", `badge-layer-${layer}`)
    .children(LAYER_LABELS[layer])

export const StatusBadge = <M>(
  h: Html.H<M>,
  status: VerificationStatus
): View.Content<M, never> => TierMark(h, status, false)

export const VerdictBadge = <M>(
  h: Html.H<M>,
  verdict: ClaimVerdict,
  customLabel?: string
): View.Content<M, never> =>
  h.span
    .class("badge", "badge-family-verdict", `badge-verdict-${verdict}`)
    .children(customLabel ?? VERDICT_LABELS[verdict])

export const GradeBadge = <M>(
  h: Html.H<M>,
  grade: DataGrade
): View.Content<M, never> =>
  h.span
    .class("badge", "badge-family-grade", `badge-grade-${grade}`)
    .children(GRADE_LABELS[grade])

export const PieceChip = <M>(
  h: Html.H<M>,
  id: string,
  onOpen: (id: string) => M,
  explicitStatus?: VerificationStatus,
  page?: number
): View.Content<M, never> => {
  const status = explicitStatus ?? getSourceStatus(id)
  const palierLabel =
    status !== undefined ? STATUS_SHORT_LABELS[status] : "référence"
  const glyph = status !== undefined ? TIER_GLYPHS[status] : "·"
  const href = buildPieceHref(id, page)

  return h.a
    .class("source-chip", status !== undefined && `source-chip-${status}`)
    .attrs({
      href,
      "data-piece-id": id,
      ...(page !== undefined ? { "data-piece-page": String(page) } : {}),
      title: `Ouvrir la pièce ${id} (${palierLabel})`
    })
    .on("click", onOpen(id), { preventDefault: true })
    .children(
      h.span.class("source-chip-glyph").attrs({ "aria-hidden": "true" }).children(glyph),
      h.span.class("source-chip-id").children(id),
      h.span.class("source-chip-palier").children(palierLabel)
    )
}

export const SourceChipRow = <M>(
  h: Html.H<M>,
  sourceIds: ReadonlyArray<string>,
  onOpen: (id: string) => M
): View.Content<M, never> =>
  h.div.class("source-chip-row").children(
    h.span.class("source-chip-label").children("Pièces :"),
    ...sourceIds.map((id) => PieceChip(h, id, onOpen))
  )
