import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  buildWorkfileUrl,
  PROOF_STATUS_LABELS,
  type DossierBridgeSpec,
  type DossierEntrySpec,
  type DossierNavItem,
  type DossierTimelineSpec,
  type EpisodeCalloutSpec,
  type EpisodeSubLink,
  type FiveStepEpisodeSpec,
  type LongTermStripPoint,
  type LongTermStripSegment,
  type PieceEvidenceBlock,
  type SectionGapSpec,
  type StoryStep,
  type WorkfileLink
} from "../framework/dossierTemplate.ts"
import {
  getSourceStatus,
  resolveSourceById
} from "../framework/sourceResolver.ts"
import {
  buildPieceHash,
  supportKindShortLabel
} from "../framework/supportBadge.ts"
import { PIECES_INDEX } from "../generated/piecesIndex.ts"
import { annotatePedagogicText } from "../framework/glossaire.ts"
import { PieceChip, SourceChipRow, TierMark } from "./SourceChips.ts"

const wrapGuillemets = (raw: string): string => {
  const trimmed = raw.trim()
  if (trimmed.startsWith("«") || trimmed.startsWith("“")) return trimmed
  return `«\u00A0${trimmed}\u00A0»`
}

/**
 * Bandeau « L'histoire en 30 secondes » (Couche 1 du framework didactique).
 * 3 à 4 étapes numérotées en français courant pour comprendre toute la trajectoire
 * avant d'ouvrir le premier acte.
 */
const renderStoryIn30s = <M>(
  h: Html.H<M>,
  steps: ReadonlyArray<StoryStep>
): View.Content<M, never> => {
  if (steps.length === 0) return h.div.children()
  return h.section
    .class("story-30s")
    .attrs({ "aria-label": "L'histoire en 30 secondes" })
    .children(
      h.div.class("story-30s-head").children(
        h.span.class("story-30s-kicker").children("L'histoire en 30 secondes"),
        h.span
          .class("story-30s-hint")
          .children(`${steps.length} étapes clés pour suivre le fil`)
      ),
      h.ol.class("story-30s-grid").children(
        ...steps.map((step, i) =>
          h.li.class("story-30s-step").children(
            h.div.class("story-30s-step-top").children(
              h.span.class("story-30s-num").children(`0${i + 1}`),
              h.span.class("story-30s-period").children(step.period)
            ),
            h.p
              .class("story-30s-text")
              .children(...annotatePedagogicText(h, step.text))
          )
        )
      )
    )
}

/**
 * Ruban de longue durée synchronisé (SVG piloté exclusivement par les variables --chart-*).
 * Supporte les coupures explicites sur les vides historiques (stripSegments) et un contre-champ
 * étranger détaché (stripCounterpart) pour ne jamais relier deux époques disjointes ou deux pays.
 */
const renderLongTermStrip = <M>(
  h: Html.H<M>,
  timeline: DossierTimelineSpec,
  onNavigate: (id: string) => M
): View.Content<M, never> => {
  const segments: ReadonlyArray<LongTermStripSegment> =
    timeline.stripSegments !== undefined && timeline.stripSegments.length > 0
      ? timeline.stripSegments
      : timeline.stripPoints.length > 0
        ? [{ points: timeline.stripPoints }]
        : []

  const allPts: ReadonlyArray<LongTermStripPoint> = segments.flatMap(
    (s) => s.points
  )
  if (allPts.length === 0) return h.div.children()

  const counterpart = timeline.stripCounterpart
  const W = 920
  const H = 166
  const padL = 44
  const padR = 24
  const padT = 30
  const padB = 50
  const counterpartW = counterpart !== undefined ? 182 : 0
  const counterpartGap = counterpart !== undefined ? 48 : 0
  const mainPlotW = W - padL - padR - counterpartW - counterpartGap
  const plotH = H - padT - padB

  const allValues = [
    ...allPts.map((p) => p.value),
    ...(counterpart !== undefined ? [counterpart.value] : [])
  ]
  const maxRaw = Math.max(...allValues)
  const maxVal =
    maxRaw <= 10
      ? Math.ceil(maxRaw / 2) * 2
      : maxRaw <= 100
        ? 100
        : Math.ceil(maxRaw / 10) * 10

  const yOfVal = (v: number): number => {
    const clamped = Math.max(0, Math.min(maxVal, v))
    return padT + (1 - clamped / maxVal) * plotH
  }

  // Répartition horizontale honnête : espaces réservés pour les coupures explicites
  const gapCount = segments.filter(
    (s, idx) => idx < segments.length - 1 && s.gapAfterLabel !== undefined
  ).length
  const smallBreakCount = segments.length - 1 - gapCount
  const explicitGapW = gapCount > 0 ? 112 : 0
  const smallBreakW = smallBreakCount > 0 ? 34 : 0
  const usableW = Math.max(
    180,
    mainPlotW - gapCount * explicitGapW - smallBreakCount * smallBreakW
  )
  const totalPointSlots = Math.max(1, allPts.length - 1)

  interface PositionedSegment {
    readonly label?: string | undefined
    readonly gapAfterLabel?: string | undefined
    readonly startX: number
    readonly endX: number
    readonly gapStartX?: number | undefined
    readonly gapEndX?: number | undefined
    readonly coords: ReadonlyArray<LongTermStripPoint & { readonly x: number; readonly y: number }>
  }

  const positionedSegments: Array<PositionedSegment> = []
  let cursorX = padL
  const totalUnits = segments.reduce(
    (acc, s) => acc + Math.max(1, s.points.length - 1),
    0
  )

  for (let sIdx = 0; sIdx < segments.length; sIdx++) {
    const seg = segments[sIdx]!
    const segUnits = Math.max(1, seg.points.length - 1)
    const segW =
      segments.length === 1
        ? mainPlotW
        : (segUnits / Math.max(1, totalUnits)) * usableW
    const segStartX = cursorX
    const coords = seg.points.map((p, i) => {
      const x =
        seg.points.length === 1
          ? segStartX + segW / 2
          : segStartX + (i / (seg.points.length - 1)) * segW
      return { ...p, x, y: yOfVal(p.value) }
    })
    const segEndX = segStartX + segW
    let gapStartX: number | undefined
    let gapEndX: number | undefined
    if (sIdx < segments.length - 1) {
      const isExplicitGap = seg.gapAfterLabel !== undefined
      const stepGap = isExplicitGap ? explicitGapW : smallBreakW
      gapStartX = segEndX + 10
      gapEndX = segEndX + stepGap - 10
      cursorX = segEndX + stepGap
    } else {
      cursorX = segEndX
    }
    positionedSegments.push({
      label: seg.label,
      gapAfterLabel: seg.gapAfterLabel,
      startX: segStartX,
      endX: segEndX,
      gapStartX,
      gapEndX,
      coords
    })
  }

  // Silence unused variable warning if single segment
  void totalPointSlots

  const cpX0 = padL + mainPlotW + counterpartGap
  const cpCenterX = cpX0 + counterpartW / 2

  return h.section
    .class("long-term-strip")
    .attrs({ "aria-label": timeline.stripTitle })
    .children(
      h.div.class("long-term-strip-head").children(
        h.div.children(
          h.span
            .class("long-term-kicker")
            .children(`Repère de longue durée · ${timeline.spanLabel}`),
          h.h2.class("long-term-title").children(timeline.stripTitle)
        ),
        h.span.class("long-term-unit").children(timeline.stripUnit)
      ),
      h.p
        .class("long-term-sub")
        .children(...annotatePedagogicText(h, timeline.stripSubtitle)),
      h.div.class("long-term-canvas").children(
        h.svg
          .class("long-term-svg")
          .attrs({
            viewBox: `0 0 ${W} ${H}`,
            role: "img",
            "aria-label": timeline.stripTitle
          })
          .children(
            // Lignes de repère horizontales + graduation Y (uniquement sur la zone principale)
            ...[0, 0.5, 1].map((frac) => {
              const y = padT + (1 - frac) * plotH
              const tickVal = Math.round(maxVal * frac)
              return h.g.children(
                h.line.attrs({
                  x1: String(padL),
                  x2: String(padL + mainPlotW),
                  y1: y.toFixed(1),
                  y2: y.toFixed(1),
                  stroke: "var(--chart-grid)",
                  "stroke-width": "1",
                  ...(frac === 0.5 ? { "stroke-dasharray": "3 3" } : {})
                }),
                h.svgText
                  .attrs({
                    x: String(padL - 8),
                    y: (y + 3).toFixed(1),
                    "text-anchor": "end",
                    fill: "var(--chart-muted)",
                    "font-family": "var(--mono)",
                    "font-size": "9.5"
                  })
                  .children(String(tickVal))
              )
            }),

            // Segments disjoints + coupures explicites
            ...positionedSegments.flatMap((seg) => {
              const pathD = seg.coords
                .map(
                  (c, i) =>
                    `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`
                )
                .join(" ")
              const areaD =
                seg.coords.length > 1
                  ? `${pathD} L ${seg.coords[seg.coords.length - 1]!.x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${seg.coords[0]!.x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
                  : ""

              const segElements: Array<View.Content<M, never>> = []

              if (seg.label !== undefined) {
                segElements.push(
                  h.svgText
                    .attrs({
                      x: ((seg.startX + seg.endX) / 2).toFixed(1),
                      y: String(padT - 11),
                      "text-anchor": "middle",
                      fill: "var(--chart-muted)",
                      "font-family": "var(--mono)",
                      "font-size": "9",
                      "font-weight": "600"
                    })
                    .children(seg.label)
                )
              }

              if (areaD.length > 0) {
                segElements.push(
                  h.path.attrs({
                    d: areaD,
                    fill: "var(--chart-zone-neutral)"
                  })
                )
              }

              if (seg.coords.length > 1) {
                segElements.push(
                  h.path.attrs({
                    d: pathD,
                    fill: "none",
                    stroke: "var(--chart-series-2)",
                    "stroke-width": "2"
                  })
                )
              }

              // Coupure explicite (ex. 56 ans sans banque)
              if (
                seg.gapAfterLabel !== undefined &&
                seg.gapStartX !== undefined &&
                seg.gapEndX !== undefined
              ) {
                const gx = seg.gapStartX
                const gw = Math.max(20, seg.gapEndX - seg.gapStartX)
                const midX = gx + gw / 2
                const parts = seg.gapAfterLabel.split(" · ")
                segElements.push(
                  h.g.class("strip-gap-band").children(
                    h.rect.attrs({
                      x: gx.toFixed(1),
                      y: String(padT),
                      width: gw.toFixed(1),
                      height: String(plotH),
                      fill: "var(--chart-surface)",
                      stroke: "var(--chart-axis)",
                      "stroke-width": "1",
                      "stroke-dasharray": "3 3",
                      rx: "2"
                    }),
                    h.svgText
                      .attrs({
                        x: midX.toFixed(1),
                        y: (padT + plotH / 2 - (parts.length > 1 ? 4 : -3)).toFixed(1),
                        "text-anchor": "middle",
                        fill: "var(--chart-muted)",
                        "font-family": "var(--mono)",
                        "font-size": "8.5",
                        "font-weight": "600"
                      })
                      .children(parts[0]!),
                    ...(parts.length > 1
                      ? [
                          h.svgText
                            .attrs({
                              x: midX.toFixed(1),
                              y: (padT + plotH / 2 + 10).toFixed(1),
                              "text-anchor": "middle",
                              fill: "var(--chart-muted)",
                              "font-family": "var(--sans)",
                              "font-size": "8.5"
                            })
                            .children(parts.slice(1).join(" · "))
                        ]
                      : [])
                  )
                )
              }

              // Points cliquables du segment
              for (const c of seg.coords) {
                segElements.push(
                  h.g
                    .class("strip-node")
                    .on("click", onNavigate(c.targetId))
                    .children(
                      h.line.attrs({
                        x1: c.x.toFixed(1),
                        x2: c.x.toFixed(1),
                        y1: c.y.toFixed(1),
                        y2: (padT + plotH).toFixed(1),
                        stroke: c.alert
                          ? "var(--chart-series-1)"
                          : "var(--chart-axis)",
                        "stroke-width": "1",
                        "stroke-dasharray": "2 2"
                      }),
                      h.circle.attrs({
                        cx: c.x.toFixed(1),
                        cy: c.y.toFixed(1),
                        r: c.alert ? "5.5" : "4.2",
                        fill: c.alert
                          ? "var(--chart-series-1)"
                          : "var(--chart-bg)",
                        stroke: c.alert
                          ? "var(--chart-series-1)"
                          : "var(--chart-series-2)",
                        "stroke-width": "2"
                      }),
                      h.svgText
                        .attrs({
                          x: c.x.toFixed(1),
                          y: (padT + plotH + 17).toFixed(1),
                          "text-anchor": "middle",
                          fill: c.alert
                            ? "var(--chart-series-1)"
                            : "var(--chart-ink)",
                          "font-family": "var(--mono)",
                          "font-size": "10.5",
                          "font-weight": c.alert ? "600" : "500"
                        })
                        .children(c.year),
                      h.svgText
                        .attrs({
                          x: c.x.toFixed(1),
                          y: (padT + plotH + 31).toFixed(1),
                          "text-anchor": "middle",
                          fill: "var(--chart-muted)",
                          "font-family": "var(--sans)",
                          "font-size": "9.5"
                        })
                        .children(c.label)
                    )
                )
              }

              return segElements
            }),

            // Contre-champ étranger détaché (jamais relié à la série française)
            counterpart !== undefined &&
              h.g
                .class("strip-node", "strip-counterpart-group")
                .on("click", onNavigate(counterpart.targetId))
                .children(
                  h.line.attrs({
                    x1: (cpX0 - counterpartGap / 2).toFixed(1),
                    x2: (cpX0 - counterpartGap / 2).toFixed(1),
                    y1: String(padT - 14),
                    y2: String(H - 12),
                    stroke: "var(--chart-axis)",
                    "stroke-width": "1.2",
                    "stroke-dasharray": "4 4"
                  }),
                  h.rect.attrs({
                    x: cpX0.toFixed(1),
                    y: String(padT - 6),
                    width: String(counterpartW),
                    height: String(plotH + 12),
                    fill: "var(--chart-surface)",
                    stroke: "var(--chart-series-4)",
                    "stroke-width": "1",
                    rx: "3"
                  }),
                  h.svgText
                    .attrs({
                      x: cpCenterX.toFixed(1),
                      y: String(padT - 12),
                      "text-anchor": "middle",
                      fill: "var(--chart-series-4)",
                      "font-family": "var(--mono)",
                      "font-size": "8.8",
                      "font-weight": "600"
                    })
                    .children("Contre-champ · Autre pays"),
                  // Barre de comparaison ancrée à 0
                  h.rect.attrs({
                    x: (cpCenterX - 18).toFixed(1),
                    y: yOfVal(counterpart.value).toFixed(1),
                    width: "36",
                    height: Math.max(
                      4,
                      padT + plotH - yOfVal(counterpart.value)
                    ).toFixed(1),
                    fill: "var(--chart-series-4)",
                    opacity: "0.24",
                    rx: "2"
                  }),
                  h.circle.attrs({
                    cx: cpCenterX.toFixed(1),
                    cy: yOfVal(counterpart.value).toFixed(1),
                    r: "5",
                    fill: "var(--chart-bg)",
                    stroke: "var(--chart-series-4)",
                    "stroke-width": "2.2"
                  }),
                  h.svgText
                    .attrs({
                      x: cpCenterX.toFixed(1),
                      y: (padT + plotH + 17).toFixed(1),
                      "text-anchor": "middle",
                      fill: "var(--chart-series-4)",
                      "font-family": "var(--mono)",
                      "font-size": "10.5",
                      "font-weight": "600"
                    })
                    .children(`${counterpart.year} · ${counterpart.label}`),
                  h.svgText
                    .attrs({
                      x: cpCenterX.toFixed(1),
                      y: (padT + plotH + 31).toFixed(1),
                      "text-anchor": "middle",
                      fill: "var(--chart-muted)",
                      "font-family": "var(--sans)",
                      "font-size": "9"
                    })
                    .children(counterpart.detail)
                )
          )
      )
    )
}

/**
 * Niveau 1 : Grande frise chronologique horizontale (gauche -> droite sur desktop,
 * verticale sur mobile) + bandeau « L'histoire en 30 secondes » + ruban longue durée
 * + volets transversaux et annexes.
 */
export const renderDossierTimeline = <M>(
  h: Html.H<M>,
  options: {
    readonly entry: DossierEntrySpec
    readonly opening?: View.Content<M, never>
    readonly timeline: DossierTimelineSpec
    readonly onNavigate: (id: string) => M
    readonly onOpenSource: (id: string) => M
  }
): View.Content<M, never> => {
  const { entry, timeline, onNavigate, onOpenSource } = options
  const confrontationLink = timeline.transversals.find(
    (t) => t.kind === "confrontation"
  )
  const otherTransversals = timeline.transversals.filter(
    (t) => t.kind !== "confrontation"
  )
  const isScrollableRail = timeline.episodes.length > 4

  return h.div.class("dossier-timeline-page").children(
    options.opening ?? h.header.class("dossier-entry-header").children(
      h.div.class("dossier-entry-kicker").children(
        h.span.class("mono").children(`Dossier ${entry.code} · ${timeline.spanLabel}`),
        h.span.class("kicker-sep").children("·"),
        h.span.class("proof-mark", `proof-mark-${entry.proofStatus}`).children(
          PROOF_STATUS_LABELS[entry.proofStatus]
        ),
        h.span.class("kicker-sep").children("·"),
        h.span.class("mono", "muted-text").children(entry.updatedLabel)
      ),
      h.h1.class("dossier-entry-title").children(entry.title),
      h.p
        .class("dossier-entry-question")
        .children(...annotatePedagogicText(h, entry.question)),
      h.div
        .class("dossier-entry-answer")
        .children(h.p.children(...annotatePedagogicText(h, entry.answer))),
      h.p
        .class("pedagogic-hint")
        .children(
          "Repères de lecture : survoler ou toucher les ",
          h.span.class("gloss-tip", "gloss-tip--unit").children("unités soulignées en ocre"),
          " et les ",
          h.span.class("gloss-tip", "gloss-tip--term").children("notions soulignées en bleu"),
          " pour afficher l'ordre de grandeur ou un exemple concret."
        )
    ),

    renderStoryIn30s(h, timeline.storyIn30s),

    renderLongTermStrip(h, timeline, onNavigate),

    // Grande frise horizontale pleine largeur (gauche -> droite sur desktop >= 960px)
    h.section
      .class("timeline-main")
      .attrs({
        "aria-label": `Grande frise chronologique du dossier ${entry.code}`
      })
      .children(
        h.div.class("timeline-section-head").children(
          h.div.children(
            h.span
              .class("timeline-section-kicker")
              .children("Niveau 1 · Grande frise chronologique"),
            h.h2
              .class("timeline-section-title")
              .children("De gauche à droite : les actes de l'enquête")
          ),
          h.span
            .class("timeline-scroll-hint")
            .children(
              isScrollableRail
                ? `${timeline.episodes.length} actes · faire défiler horizontalement →`
                : `${timeline.episodes.length} actes chronologiques · cliquer un acte pour ouvrir son tiroir`
            )
        ),

        // Repères rapides sur l'axe temporel quand il y a plus de 4 actes
        isScrollableRail &&
          h.nav
            .class("timeline-axis-nav")
            .attrs({ "aria-label": "Accès rapide aux actes de la frise" })
            .children(
              ...timeline.episodes.map((ep) =>
                h.button
                  .class("timeline-axis-pill")
                  .attrs({ type: "button" })
                  .on("click", onNavigate(ep.id))
                  .children(
                    h.span.class("timeline-axis-pill-date").children(ep.dateLabel),
                    h.span.class("timeline-axis-pill-title").children(ep.title)
                  )
              )
            ),

        h.div
          .class(
            "timeline-track-viewport",
            isScrollableRail && "is-scrollable"
          )
          .children(
            h.ol
              .class(
                "timeline-track",
                isScrollableRail ? "is-scrollable" : "is-grid"
              )
              .children(
                ...timeline.episodes.map((ep, idx) => {
                  const isLast = idx === timeline.episodes.length - 1
                  const qIndexed = PIECES_INDEX[ep.quoteSourceId]
                  const qStatus =
                    qIndexed?.status ?? getSourceStatus(ep.quoteSourceId)
                  const qPage =
                    ep.quotePage ??
                    (qIndexed?.supportKind === "pdf" ||
                    qIndexed?.supportKind === "iiif"
                      ? qIndexed.defaultPage
                      : null)
                  const qHref = buildPieceHash(ep.quoteSourceId, qPage)

                  return h.li
                    .class("timeline-node", isLast && "is-last")
                    .attrs({ "data-timeline-act": ep.id })
                    .children(
                      h.div.class("timeline-node-axis").children(
                        h.span
                          .class("timeline-node-dot")
                          .attrs({ "aria-hidden": "true" }),
                        h.span
                          .class("timeline-node-code")
                          .children(`Acte ${ep.code}`),
                        h.span.class("timeline-node-date").children(ep.dateLabel),
                        !isLast &&
                          h.span
                            .class("timeline-axis-arrow")
                            .attrs({ "aria-hidden": "true" })
                            .children("→")
                      ),
                      h.div.class("timeline-node-content").children(
                        h.div.class("timeline-node-top").children(
                          h.h3.class("timeline-node-title").children(
                            h.button
                              .class("timeline-node-title-btn")
                              .attrs({ type: "button" })
                              .on("click", onNavigate(ep.id))
                              .children(ep.title)
                          ),
                          ep.contestedTargetId !== undefined &&
                            h.button
                              .class("disputed-anchor-btn")
                              .attrs({
                                type: "button",
                                title:
                                  "Ouvrir la confrontation historiographique sur cette date"
                              })
                              .on("click", onNavigate(ep.contestedTargetId))
                              .children(ep.contestedTag ?? "Récit confronté")
                        ),
                        h.p
                          .class("timeline-node-question")
                          .children(...annotatePedagogicText(h, ep.question)),
                        h.div.class("timeline-what-changes").children(
                          h.span
                            .class("timeline-field-kicker")
                            .children("Ce qui change ici"),
                          h.p.children(...annotatePedagogicText(h, ep.whatChanges))
                        ),
                        h.div.class("timeline-triggers-next").children(
                          h.span.class("timeline-trigger-kicker").children(
                            h.span
                              .class("timeline-trigger-arrow-h")
                              .attrs({ "aria-hidden": "true" })
                              .children("→"),
                            h.span
                              .class("timeline-trigger-arrow-v")
                              .attrs({ "aria-hidden": "true" })
                              .children("↓"),
                            isLast
                              ? " Ce que ça ouvre"
                              : " Ce que ça déclenche"
                          ),
                          h.p.children(...annotatePedagogicText(h, ep.triggersNext))
                        ),
                        ep.mirrorTargetId !== undefined &&
                          ep.mirrorTag !== undefined &&
                          h.div.class("timeline-mirror-row").children(
                            h.button
                              .class("timeline-mirror-btn")
                              .attrs({ type: "button" })
                              .on("click", onNavigate(ep.mirrorTargetId))
                              .children(`En miroir · ${ep.mirrorTag} →`)
                          ),
                        h.div.class("timeline-node-foot").children(
                          h.div.class("timeline-node-meta-row").children(
                            h.span
                              .class("timeline-depth-meta")
                              .children(ep.depthLabel),
                            h.div.class("timeline-piece-mini").children(
                              qStatus !== undefined &&
                                TierMark(h, qStatus, true),
                              h.a
                                .class("archive-quote-action")
                                .attrs({
                                  href: qHref,
                                  "data-piece-id": ep.quoteSourceId,
                                  ...(qPage !== null
                                    ? { "data-piece-page": String(qPage) }
                                    : {}),
                                  title: `Ouvrir ${ep.quoteSourceId} (${ep.quoteCote}) dans la liseuse`
                                })
                                .children(`${ep.quoteSourceId} ↗`)
                            )
                          ),
                          h.button
                            .class("timeline-open-btn")
                            .attrs({ type: "button" })
                            .on("click", onNavigate(ep.id))
                            .children("Ouvrir l'acte →")
                        )
                      )
                    )
                })
              )
          )
      ),

    // Volet transversal & annexes sous la frise horizontale
    h.aside
      .class("timeline-below-shelf")
      .attrs({ "aria-label": "Volets transversaux et annexes du dossier" })
      .children(
        h.div.class("rail-block").children(
          h.div.class("rail-kicker").children("Rail transversal · Historiographie"),
          h.h2.class("rail-heading").children("Ce qui est contesté"),
          h.ul.class("rail-contested-list").children(
            ...entry.contested.map((item) =>
              h.li.class("rail-contested-item").children(
                h.div.class("rail-contested-text").children(
                  h.strong.children(`${item.label} : `),
                  ...annotatePedagogicText(h, item.statement)
                ),
                h.div.class("contested-chips").children(
                  ...item.sourceIds.map((id) => PieceChip(h, id, onOpenSource))
                )
              )
            )
          ),
          confrontationLink !== undefined &&
            h.button
              .class("rail-open-btn")
              .attrs({ type: "button" })
              .on("click", onNavigate(confrontationLink.id))
              .children("Ouvrir le banc de confrontation →")
        ),

        otherTransversals.length > 0 &&
          h.div.class("rail-block").children(
            h.div.class("rail-kicker").children("Contre-champs et bilans"),
            ...otherTransversals.map((panel) =>
              h.div.class("rail-panel-card").children(
                h.span.class("rail-panel-kind").children(panel.kicker),
                h.h3.class("rail-panel-title").children(
                  h.button
                    .class("rail-panel-title-btn")
                    .attrs({ type: "button" })
                    .on("click", onNavigate(panel.id))
                    .children(`${panel.title} →`)
                ),
                h.p
                  .class("rail-panel-summary")
                  .children(...annotatePedagogicText(h, panel.summary)),
                panel.sourceIds !== undefined &&
                  panel.sourceIds.length > 0 &&
                  h.div.class("contested-chips").children(
                    ...panel.sourceIds.map((id) => PieceChip(h, id, onOpenSource))
                  )
              )
            )
          ),

        h.div.class("rail-block", "rail-annex-proof-col").children(
          h.div.class("rail-kicker").children("Annexes de référence"),
          h.ul.class("rail-annex-list").children(
            ...timeline.annexes.map((a) =>
              h.li.children(
                h.button
                  .class("rail-annex-btn")
                  .attrs({ type: "button" })
                  .on("click", onNavigate(a.id))
                  .children(
                    h.span.class("rail-annex-code").children(a.kicker),
                    h.span.class("rail-annex-title").children(a.title)
                  )
              )
            )
          ),
          h.div.class("rail-proof-inline").children(
            h.div.class("rail-kicker").children("État de la preuve"),
            h.p.class("rail-proof-text").children(
              h.strong.children(`${PROOF_STATUS_LABELS[entry.proofStatus]}. `),
              ...annotatePedagogicText(h, entry.proofDetail)
            )
          )
        )
      )
  )
}

/**
 * Gabarit commun d'un dossier :
 * - Niveau 1 (activeId === entryId) : grande frise horizontale pleine largeur,
 * - Niveau 2 (acte, volet transversal ou annexe) : bandeau horizontal des actes en tête
 *   + tiroir détaillé ouvert en dessous sur toute la largeur lisible (prose 64ch, graphiques/pièces pleins)
 *   + navigation « Acte précédent / Acte suivant ».
 */
export const renderDossierShell = <M>(
  h: Html.H<M>,
  options: {
    readonly dossierCode: string
    readonly dossierTitle: string
    readonly spanLabel?: string
    readonly items: ReadonlyArray<DossierNavItem>
    readonly activeId: string
    readonly onNavigate: (id: string) => M
    readonly onBackHome: () => M
    readonly content: View.Content<M, never>
  }
): View.Content<M, never> => {
  const { items, activeId, onNavigate, onBackHome, content } = options
  const entryItem = items.find((i) => i.kind === "entry")
  const sectionItems = items.filter((i) => i.kind === "section")
  const transversalItems = items.filter((i) => i.kind === "transversal")
  const annexItems = items.filter((i) => i.kind === "annex")
  const activeItem = items.find((i) => i.id === activeId)
  const isTimelineOverview =
    entryItem !== undefined && activeId === entryItem.id

  // Niveau 1 : vue Grande Frise horizontale pleine largeur
  if (isTimelineOverview) {
    return h.div.class("timeline-shell").children(
      h.div.class("wrap", "timeline-wrap").children(content)
    )
  }

  // Ordre linéaire de pagination : actes chronologiques, puis transversaux, puis annexes
  const orderedNav: ReadonlyArray<DossierNavItem> = [
    ...sectionItems,
    ...transversalItems,
    ...annexItems
  ]
  const idx = orderedNav.findIndex((i) => i.id === activeId)
  const prev = idx > 0 ? orderedNav[idx - 1] : undefined
  const next =
    idx >= 0 && idx < orderedNav.length - 1 ? orderedNav[idx + 1] : undefined
  const spanLabel = options.spanLabel ?? options.dossierTitle

  const prevLabel =
    prev !== undefined
      ? prev.kind === "section"
        ? "Acte précédent"
        : "Précédent"
      : "Niveau 1"
  const nextLabel =
    next !== undefined
      ? next.kind === "section"
        ? "Acte suivant"
        : "Suivant"
      : "Fin du dossier"

  return h.div.class("episode-shell").children(
    // Barre mobile (< 960px) : retour direct à la frise
    entryItem !== undefined &&
      h.div.class("episode-mobile-bar").children(
        h.button
          .class("episode-mobile-back")
          .attrs({ type: "button" })
          .on("click", onNavigate(entryItem.id))
          .children(`← Frise ${spanLabel}`),
        activeItem !== undefined &&
          h.span.class("episode-mobile-title").children(activeItem.shortTitle)
      ),

    // Ruban horizontal des actes en tête (desktop >= 960px) : tiroir détaillé juste en dessous
    h.header
      .class("episode-ribbon-bar")
      .attrs({ "aria-label": `Navigation horizontale du dossier ${options.dossierCode}` })
      .children(
        h.div.class("wrap", "episode-ribbon-inner").children(
          h.div.class("episode-ribbon-top").children(
            entryItem !== undefined &&
              h.button
                .class("episode-back-btn")
                .attrs({ type: "button" })
                .on("click", onNavigate(entryItem.id))
                .children(`← Grande frise · ${spanLabel}`),
            h.div.class("episode-ribbon-aux").children(
              ...transversalItems.map((item) => {
                const active = activeId === item.id
                return h.button
                  .class("ribbon-aux-btn", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-current": active ? "page" : "false"
                  })
                  .on("click", onNavigate(item.id))
                  .children(item.shortTitle)
              }),
              ...annexItems.map((item) => {
                const active = activeId === item.id
                return h.button
                  .class("ribbon-aux-btn", "ribbon-annex-btn", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-current": active ? "page" : "false",
                    title: item.shortTitle
                  })
                  .on("click", onNavigate(item.id))
                  .children(`${item.code} · ${item.shortTitle}`)
              })
            )
          ),
          h.nav
            .class("episode-ribbon-track")
            .attrs({ "aria-label": "Actes chronologiques du dossier" })
            .children(
              ...sectionItems.map((item) => {
                const active = activeId === item.id
                return h.button
                  .class("episode-ribbon-step", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-current": active ? "page" : "false",
                    "data-ribbon-act": item.id
                  })
                  .on("click", onNavigate(item.id))
                  .children(
                    h.span
                      .class("episode-ribbon-dot")
                      .attrs({ "aria-hidden": "true" }),
                    h.span.class("episode-ribbon-meta").children(
                      h.span
                        .class("episode-ribbon-code")
                        .children(`Acte ${item.code}`),
                      item.dateLabel !== undefined &&
                        h.span
                          .class("episode-ribbon-date")
                          .children(item.dateLabel)
                    ),
                    h.span
                      .class("episode-ribbon-title")
                      .children(item.shortTitle)
                  )
              })
            )
        )
      ),

    // Tiroir détaillé ouvert en dessous sur toute la largeur lisible
    h.div.class("wrap", "episode-drawer-wrap").children(
      h.article.class("episode-drawer-panel", "annales-article").children(content),

      h.nav
        .class("annales-pager")
        .attrs({ "aria-label": "Navigation entre actes" })
        .children(
          prev !== undefined
            ? h.button
                .class("pager-btn", "pager-prev")
                .attrs({ type: "button" })
                .on("click", onNavigate(prev.id))
                .children(
                  h.span.class("pager-dir").children(`← ${prevLabel}`),
                  h.span
                    .class("pager-title")
                    .children(
                      `${prev.dateLabel ?? prev.code} · ${prev.shortTitle}`
                    )
                )
            : entryItem !== undefined
              ? h.button
                  .class("pager-btn", "pager-prev")
                  .attrs({ type: "button" })
                  .on("click", onNavigate(entryItem.id))
                  .children(
                    h.span.class("pager-dir").children("← Niveau 1"),
                    h.span
                      .class("pager-title")
                      .children("Retour à la grande frise")
                  )
              : h.button
                  .class("pager-btn", "pager-prev")
                  .attrs({ type: "button" })
                  .on("click", onBackHome())
                  .children(
                    h.span.class("pager-dir").children("← Accueil"),
                    h.span.class("pager-title").children("Tous les dossiers")
                  ),
          next !== undefined
            ? h.button
                .class("pager-btn", "pager-next")
                .attrs({ type: "button" })
                .on("click", onNavigate(next.id))
                .children(
                  h.span.class("pager-dir").children(`${nextLabel} →`),
                  h.span
                    .class("pager-title")
                    .children(
                      `${next.dateLabel ?? next.code} · ${next.shortTitle}`
                    )
                )
            : entryItem !== undefined
              ? h.button
                  .class("pager-btn", "pager-next")
                  .attrs({ type: "button" })
                  .on("click", onNavigate(entryItem.id))
                  .children(
                    h.span.class("pager-dir").children("Fin du dossier"),
                    h.span
                      .class("pager-title")
                      .children("Revenir à la grande frise")
                  )
              : h.button
                  .class("pager-btn", "pager-next")
                  .attrs({ type: "button" })
                  .on("click", onBackHome())
                  .children(
                    h.span.class("pager-dir").children("Fin du dossier"),
                    h.span.class("pager-title").children("Retour aux dossiers")
                  )
        )
    )
  )
}

/**
 * Conservé pour compatibilité si appelé sans timeline.
 */
export const renderDossierEntry = <M>(
  h: Html.H<M>,
  spec: DossierEntrySpec,
  onNavigate: (id: string) => M,
  onOpenSource: (id: string) => M
): View.Content<M, never> =>
  h.div.class("dossier-entry").children(
    h.header.class("dossier-entry-header").children(
      h.div.class("dossier-entry-kicker").children(
        h.span.class("mono").children(`Dossier ${spec.code}`),
        h.span.class("kicker-sep").children("·"),
        h.span.class("proof-mark", `proof-mark-${spec.proofStatus}`).children(
          PROOF_STATUS_LABELS[spec.proofStatus]
        ),
        h.span.class("kicker-sep").children("·"),
        h.span.class("mono", "muted-text").children(spec.updatedLabel)
      ),
      h.h1.class("dossier-entry-title").children(spec.title),
      h.p.class("dossier-entry-question").children(spec.question)
    ),
    h.section.class("dossier-entry-answer").children(
      h.p.children(spec.answer)
    ),
    h.section.class("dossier-entry-contested").children(
      h.h2.class("entry-subhead").children("Ce qui est contesté"),
      h.ul.class("contested-list").children(
        ...spec.contested.map((item) =>
          h.li.class("contested-item").children(
            h.div.class("contested-text").children(
              h.strong.children(`${item.label} : `),
              item.statement
            ),
            h.div.class("contested-chips").children(
              ...item.sourceIds.map((id) => PieceChip(h, id, onOpenSource))
            )
          )
        )
      )
    ),
    h.section.class("dossier-entry-proof").children(
      h.h2.class("entry-subhead").children("État de la preuve"),
      h.p.children(
        h.strong.children(`${PROOF_STATUS_LABELS[spec.proofStatus]}. `),
        spec.proofDetail
      )
    ),
    h.div.class("dossier-entry-cta").children(
      h.button
        .class("btn-primary", "entry-start-btn")
        .attrs({ type: "button" })
        .on("click", onNavigate(spec.firstSectionId))
        .children(spec.firstSectionLabel)
    )
  )

/**
 * En-tête normalisé d'un épisode ou volet transversal (Niveau 2).
 */
export const renderSectionHeader = <M>(
  h: Html.H<M>,
  props: {
    readonly code: string
    readonly dateLabel?: string | undefined
    readonly kindLabel?: string | undefined
    readonly title: string
    readonly question: string
    readonly answer: string
    readonly contestedTargetId?: string | undefined
    readonly contestedTag?: string | undefined
    readonly onNavigate?: ((id: string) => M) | undefined
  }
): View.Content<M, never> =>
  h.header.class("section-q-header").children(
    h.div.class("section-q-kicker-row").children(
      h.div.class("section-q-kicker").children(
        props.dateLabel !== undefined
          ? `${props.kindLabel ?? "Épisode"} ${props.code} · ${props.dateLabel}`
          : `${props.kindLabel ?? "Épisode"} ${props.code}`
      ),
      props.contestedTargetId !== undefined &&
        props.onNavigate !== undefined &&
        h.button
          .class("disputed-anchor-btn")
          .attrs({ type: "button" })
          .on("click", props.onNavigate(props.contestedTargetId))
          .children(props.contestedTag ?? "Récit confronté")
    ),
    h.h1.class("section-q-title").children(props.title),
    h.p
      .class("section-q-question")
      .children(...annotatePedagogicText(h, props.question)),
    h.div
      .class("section-q-answer")
      .children(h.p.children(...annotatePedagogicText(h, props.answer)))
  )

/**
 * Bloc probatoire normalisé :
 * 1) Cadrage analytique (contextBefore),
 * 2) Bloc « Pièce au dossier » (.archive-quote) STRICTEMENT réservé à la citation primaire verbatim,
 *    avec cote, folio, palier .tier-mark, miniature fac-similé quand disponible et lien #piece/<id>,
 * 3) Complément analytique hors citation (pieceContext),
 * 4) Ce qu'on en conclut + limite éventuelle.
 */
export const renderPieceEvidenceBlock = <M>(
  h: Html.H<M>,
  block: PieceEvidenceBlock,
  onOpenSource: (id: string) => M
): View.Content<M, never> => {
  const indexed = PIECES_INDEX[block.sourceId]
  const piece = resolveSourceById(block.sourceId)
  const thumbSrc = indexed?.thumbUrl ?? piece?.facsimile?.src
  const thumbAlt =
    piece?.facsimile?.caption ??
    (indexed !== undefined
      ? `Fac-similé de la pièce ${indexed.id} — ${indexed.title}`
      : `Fac-similé de la pièce ${block.sourceId}`)
  const readerPage =
    block.page ??
    (indexed?.supportKind === "pdf" || indexed?.supportKind === "iiif"
      ? indexed.defaultPage
      : null)
  const pieceHref = buildPieceHash(block.sourceId, readerPage)
  const readerLabel =
    thumbSrc !== undefined
      ? readerPage !== null
        ? `Voir le fac-similé (p. ${readerPage}) ↗`
        : "Voir le fac-similé ↗"
      : indexed !== undefined
        ? readerPage !== null
          ? `Liseuse · ${supportKindShortLabel(indexed.supportKind)} p. ${readerPage} ↗`
          : `Liseuse · ${supportKindShortLabel(indexed.supportKind)} ↗`
        : "Ouvrir la pièce ↗"
  const headLabel =
    block.pieceHeading !== undefined
      ? block.date !== undefined
        ? `${block.pieceHeading} · ${block.date}`
        : block.pieceHeading
      : piece?.date !== undefined
        ? `${piece.nature} · ${piece.date}`
        : "Pièce d'archive"

  return h.div.class("evidence-unit").children(
    block.contextBefore !== undefined &&
      h.p
        .class("evidence-context")
        .children(...annotatePedagogicText(h, block.contextBefore)),

    h.figure
      .class(
        "archive-quote",
        block.quoteKind === "statute" && "archive-quote--statute"
      )
      .children(
        h.div.class("archive-quote-head").children(
          h.span.class("archive-quote-label").children(headLabel),
          PieceChip(h, block.sourceId, onOpenSource)
        ),
        h.div
          .class(
            "archive-quote-body",
            thumbSrc !== undefined && "has-thumb"
          )
          .children(
            h.blockquote
              .class("archive-quote-text")
              .children(wrapGuillemets(block.pieceSays)),
            thumbSrc !== undefined &&
              h.a
                .class("archive-quote-thumb-link")
                .attrs({
                  href: pieceHref,
                  "data-piece-id": block.sourceId,
                  ...(readerPage !== null
                    ? { "data-piece-page": String(readerPage) }
                    : {}),
                  title: `Ouvrir le fac-similé de ${block.sourceId} dans la liseuse`
                })
                .children(
                  h.img.class("archive-quote-thumb").attrs({
                    src: thumbSrc,
                    alt: thumbAlt,
                    loading: "lazy"
                  })
                )
          ),
        h.figcaption.class("archive-quote-foot").children(
          h.span.class("archive-quote-ref").children(
            h.span.class("mono", "archive-quote-id").children(block.sourceId),
            ` · ${block.cote}`,
            block.folio !== undefined && ` · ${block.folio}`
          ),
          h.div.class("archive-quote-controls").children(
            block.quoteTierNote !== undefined &&
              h.span.class("archive-quote-tier-note").children(block.quoteTierNote),
            h.a
              .class("archive-quote-action")
              .attrs({
                href: pieceHref,
                "data-piece-id": block.sourceId,
                ...(readerPage !== null
                  ? { "data-piece-page": String(readerPage) }
                  : {}),
                title: `Ouvrir ${block.sourceId} dans la liseuse de pièces originales`
              })
              .children(readerLabel)
          )
        )
      ),

    block.pieceContext !== undefined &&
      h.p
        .class("evidence-piece-context")
        .children(...annotatePedagogicText(h, block.pieceContext)),

    h.div.class("evidence-analysis").children(
      h.div.class("evidence-conclusion").children(
        h.span.class("evidence-tag-conclusion").children("Ce qu'on en conclut"),
        h.p.children(...annotatePedagogicText(h, block.conclusion))
      ),
      block.cannotDraw !== undefined &&
        h.div.class("evidence-limit").children(
          h.span
            .class("evidence-tag-limit")
            .children("Ce qu'on ne peut pas en tirer"),
          h.p.children(...annotatePedagogicText(h, block.cannotDraw))
        )
    )
  )
}

/**
 * Encart critique (rectification sur pièces, clause de commensurabilité, point de méthode d'épisode).
 */
export const renderEpisodeCallout = <M>(
  h: Html.H<M>,
  callout: EpisodeCalloutSpec,
  onOpenSource: (id: string) => M
): View.Content<M, never> =>
  h.aside.class("episode-callout").children(
    h.span.class("episode-callout-kicker").children(callout.kicker),
    h.h2.class("episode-callout-title").children(callout.title),
    h.p
      .class("episode-callout-text")
      .children(...annotatePedagogicText(h, callout.text)),
    callout.sourceIds !== undefined &&
      callout.sourceIds.length > 0 &&
      SourceChipRow(h, callout.sourceIds, onOpenSource)
  )

/**
 * Passerelles internes vers sous-enquêtes ou volets transversaux depuis un épisode (Niveau 2).
 */
export const renderEpisodeSubLinks = <M>(
  h: Html.H<M>,
  title: string,
  links: ReadonlyArray<EpisodeSubLink>,
  onNavigate: (id: string) => M
): View.Content<M, never> =>
  h.section.class("episode-sublinks").children(
    h.h2.class("episode-sublinks-title").children(title),
    h.div.class("episode-sublinks-grid").children(
      ...links.map((link) =>
        h.button
          .class("episode-sublink-card")
          .attrs({ type: "button" })
          .on("click", onNavigate(link.targetId))
          .children(
            h.span.class("episode-sublink-label").children(`${link.label} →`),
            h.span.class("episode-sublink-detail").children(link.detail)
          )
      )
    )
  )

/**
 * Cadre d'une courbe unique répondant à la question de l'épisode.
 */
export const renderChartFigure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly subtitle?: string
    readonly chart: View.Content<M, never>
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
  },
  onOpenSource: (id: string) => M
): View.Content<M, never> =>
  h.figure.class("section-chart-fig").children(
    h.div.class("section-chart-head").children(
      h.h2.class("section-chart-title").children(props.title),
      props.subtitle !== undefined &&
        h.p
          .class("section-chart-sub")
          .children(...annotatePedagogicText(h, props.subtitle))
    ),
    h.div.class("section-chart-canvas").children(props.chart),
    h.figcaption.class("section-chart-cap").children(
      h.p.children(...annotatePedagogicText(h, props.caption)),
      SourceChipRow(h, props.sourceIds, onOpenSource)
    )
  )

/**
 * Ligne de lacune placée là où elle mord.
 */
export const renderGapLine = <M>(
  h: Html.H<M>,
  gap: SectionGapSpec,
  onOpenSource: (id: string) => M
): View.Content<M, never> =>
  h.aside.class("section-gap-line").children(
    h.span.class("section-gap-label").children("Lacune du dossier"),
    h.p
      .class("section-gap-text")
      .children(...annotatePedagogicText(h, gap.text)),
    gap.sourceIds !== undefined &&
      gap.sourceIds.length > 0 &&
      SourceChipRow(h, gap.sourceIds, onOpenSource)
  )

/**
 * Liens « Dossier de travail » vers les fichiers Markdown dans enquetes/.../analyses/ sur GitHub.
 */
export const renderWorkfileLinks = <M>(
  h: Html.H<M>,
  links: ReadonlyArray<WorkfileLink>
): View.Content<M, never> =>
  h.footer.class("workfile-bar").children(
    h.span.class("workfile-label").children("Dossier de travail"),
    h.ul.class("workfile-list").children(
      ...links.map((link) =>
        h.li.children(
          h.a
            .class("workfile-link")
            .attrs({
              href: buildWorkfileUrl(link.repoPath),
              target: "_blank",
              rel: "noopener noreferrer"
            })
            .children(`${link.label} ↗`)
        )
      )
    )
  )

/**
 * En-tête normalisé d'une annexe (A1, A2, A3).
 */
export const renderAnnexHeader = <M>(
  h: Html.H<M>,
  props: {
    readonly code: "A1" | "A2" | "A3"
    readonly title: string
    readonly summary: string
  }
): View.Content<M, never> =>
  h.header.class("section-q-header", "annex-header").children(
    h.div.class("section-q-kicker").children(`Annexe ${props.code}`),
    h.h1.class("section-q-title").children(props.title),
    h.p
      .class("annex-summary")
      .children(...annotatePedagogicText(h, props.summary))
  )

/**
 * Gabarit didactique en 5 temps (Couche 2 du framework) :
 * 1. Le problème concret (sans prérequis)
 * 2. La machine expliquée sur un exemple concret chiffré (encadré distinct des citations d'archive)
 * 3. Le point de bascule + graphique principal (AVANT les preuves primaires)
 * 4. Les pièces à conviction (citations .archive-quote verbatim intactes) + lacune
 * 5. Le pont causal vers l'acte suivant + liens de travail
 */
export const renderFiveStepSection = <M>(
  h: Html.H<M>,
  props: {
    readonly code: string
    readonly dateLabel?: string | undefined
    readonly kindLabel?: string | undefined
    readonly title: string
    readonly question: string
    readonly answer: string
    readonly contestedTargetId?: string | undefined
    readonly contestedTag?: string | undefined
    readonly fiveSteps: FiveStepEpisodeSpec
    readonly blocks: ReadonlyArray<PieceEvidenceBlock>
    readonly figureNode?: View.Content<M, never> | undefined
    readonly callout?: EpisodeCalloutSpec | undefined
    readonly subLinks?: ReadonlyArray<EpisodeSubLink> | undefined
    readonly gap: SectionGapSpec
    readonly workfiles: ReadonlyArray<WorkfileLink>
    readonly onNavigate: (id: string) => M
    readonly onOpenSource: (sourceId: string) => M
  }
): View.Content<M, never> =>
  h.div.class("dossier-section-body", "five-step-section").children(
    renderSectionHeader(h, {
      code: props.code,
      dateLabel: props.dateLabel,
      kindLabel: props.kindLabel ?? "Acte",
      title: props.title,
      question: props.question,
      answer: props.answer,
      contestedTargetId: props.contestedTargetId,
      contestedTag: props.contestedTag,
      onNavigate: props.onNavigate
    }),

    // Temps 1 — Le problème concret
    h.section.class("five-step-block", "step-problem").children(
      h.div.class("step-kicker").children("1 · Le problème concret"),
      ...props.fiveSteps.problem.map((p) =>
        h.p
          .class("annales-prose", "step-prose")
          .children(...annotatePedagogicText(h, p))
      )
    ),

    // Temps 2 — La machine expliquée sur un exemple concret chiffré
    h.section
      .class("five-step-block", "step-mechanism", "mechanism-box")
      .children(
        h.div.class("step-kicker").children("2 · Comment marche la machine ?"),
        h.h2
          .class("mechanism-title")
          .children(props.fiveSteps.mechanismExample.title),
        props.fiveSteps.mechanismExample.intro !== undefined &&
          h.p
            .class("annales-prose", "mechanism-intro")
            .children(
              ...annotatePedagogicText(h, props.fiveSteps.mechanismExample.intro)
            ),
        h.ol.class("mechanism-steps").children(
          ...props.fiveSteps.mechanismExample.steps.map((step) =>
            h.li
              .class("mechanism-step-item")
              .children(...annotatePedagogicText(h, step))
          )
        ),
        props.fiveSteps.mechanismExample.takeaway !== undefined &&
          h.p
            .class("annales-prose", "mechanism-takeaway")
            .children(
              ...annotatePedagogicText(
                h,
                props.fiveSteps.mechanismExample.takeaway
              )
            )
      ),

    // Temps 3 — Le point de bascule + graphique principal AVANT les pièces primaires
    h.section.class("five-step-block", "step-tipping").children(
      h.div.class("step-kicker").children("3 · Le point de bascule"),
      ...props.fiveSteps.tippingPoint.map((p) =>
        h.p
          .class("annales-prose", "step-prose")
          .children(...annotatePedagogicText(h, p))
      ),
      props.figureNode !== undefined &&
        h.div.class("step-figure-wrap").children(props.figureNode)
    ),

    // Temps 4 — Les pièces à conviction (archives primaires verbatim intactes)
    h.section.class("five-step-block", "step-evidence").children(
      h.div.class("step-kicker").children("4 · Les pièces à conviction"),
      h.p
        .class("annales-note", "step-evidence-note")
        .children(
          "Chaque citation encadrée ci-dessous reproduit le texte original sans reformulation. Cliquer sur la cote ouvre la pièce et son fac-similé."
        ),
      ...props.blocks.map((block) =>
        renderPieceEvidenceBlock(h, block, props.onOpenSource)
      ),
      props.callout !== undefined &&
        renderEpisodeCallout(h, props.callout, props.onOpenSource),
      renderGapLine(h, props.gap, props.onOpenSource)
    ),

    // Temps 5 — Le pont causal vers l'étape suivante
    h.section.class("five-step-block", "step-bridge", "bridge-box").children(
      h.div.class("step-kicker").children("5 · La suite sur la frise"),
      h.p
        .class("annales-prose", "bridge-text")
        .children(...annotatePedagogicText(h, props.fiveSteps.bridgeToNext.text)),
      h.button
        .class("btn-secondary", "bridge-next-btn")
        .attrs({ type: "button" })
        .on("click", props.onNavigate(props.fiveSteps.bridgeToNext.targetId))
        .children(`${props.fiveSteps.bridgeToNext.targetLabel} →`)
    ),

    props.subLinks !== undefined &&
      renderEpisodeSubLinks(
        h,
        "Prolongements et comparaisons",
        props.subLinks,
        props.onNavigate
      ),

    renderWorkfileLinks(h, props.workfiles)
  )

/**
 * Bandeau de passerelle inter-dossiers : met en contexte le dossier courant
 * et offre des boutons de navigation directe vers les dossiers liés.
 */
export const renderDossierBridgeBanner = <M>(
  h: Html.H<M>,
  bridge: DossierBridgeSpec,
  onNavigate: (id: string) => M,
  onOpenSource: (id: string) => M
): View.Content<M, never> =>
  h.aside
    .class("dossier-bridge-banner")
    .attrs({ "aria-label": bridge.title })
    .children(
      h.span.class("episode-callout-kicker").children(bridge.kicker),
      h.h2.class("episode-callout-title").children(bridge.title),
      h.p
        .class("episode-callout-text")
        .children(...annotatePedagogicText(h, bridge.text)),
      h.div.class("dossier-bridge-links").children(
        ...bridge.links.map((link) =>
          h.button
            .class("episode-sublink-card", "dossier-bridge-link")
            .attrs({ type: "button" })
            .on("click", onNavigate(link.targetId))
            .children(
              h.span.class("episode-sublink-label").children(`${link.label} →`),
              h.span.class("episode-sublink-detail").children(link.detail)
            )
        )
      ),
      bridge.sourceIds !== undefined &&
        bridge.sourceIds.length > 0 &&
        SourceChipRow(h, bridge.sourceIds, onOpenSource)
    )
