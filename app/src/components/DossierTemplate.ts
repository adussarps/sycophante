import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  buildWorkfileUrl,
  PROOF_STATUS_LABELS,
  type DossierEntrySpec,
  type DossierNavItem,
  type DossierTimelineSpec,
  type EpisodeCalloutSpec,
  type EpisodeSubLink,
  type PieceEvidenceBlock,
  type SectionGapSpec,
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
 * Ruban de longue durée synchronisé (SVG piloté exclusivement par les variables --chart-*).
 * Cliquable pour ouvrir directement l'épisode correspondant au jalon daté.
 */
const renderLongTermStrip = <M>(
  h: Html.H<M>,
  timeline: DossierTimelineSpec,
  onNavigate: (id: string) => M
): View.Content<M, never> => {
  const pts = timeline.stripPoints
  if (pts.length === 0) return h.div.children()

  const W = 820
  const H = 144
  const padL = 44
  const padR = 44
  const padT = 26
  const padB = 46
  const plotW = W - padL - padR
  const plotH = H - padT - padB

  const maxRaw = Math.max(...pts.map((p) => p.value))
  const maxVal = maxRaw <= 10 ? Math.ceil(maxRaw / 2) * 2 : maxRaw <= 100 ? 100 : Math.ceil(maxRaw / 10) * 10

  const coords = pts.map((p, i) => {
    const x =
      pts.length === 1 ? padL + plotW / 2 : padL + (i / (pts.length - 1)) * plotW
    const clamped = Math.max(0, Math.min(maxVal, p.value))
    const y = padT + (1 - clamped / maxVal) * plotH
    return { ...p, x, y }
  })

  const pathD = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ")

  const areaD = `${pathD} L ${coords[coords.length - 1]!.x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${coords[0]!.x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`

  return h.section
    .class("long-term-strip")
    .attrs({ "aria-label": timeline.stripTitle })
    .children(
      h.div.class("long-term-strip-head").children(
        h.div.children(
          h.span.class("long-term-kicker").children(`Repère de longue durée · ${timeline.spanLabel}`),
          h.h2.class("long-term-title").children(timeline.stripTitle)
        ),
        h.span.class("long-term-unit").children(timeline.stripUnit)
      ),
      h.p.class("long-term-sub").children(...annotatePedagogicText(h, timeline.stripSubtitle)),
      h.div.class("long-term-canvas").children(
        h.svg
          .class("long-term-svg")
          .attrs({
            viewBox: `0 0 ${W} ${H}`,
            role: "img",
            "aria-label": timeline.stripTitle
          })
          .children(
            // Lignes de repère horizontales + graduation Y
            ...[0, 0.5, 1].map((frac) => {
              const y = padT + (1 - frac) * plotH
              const tickVal = Math.round(maxVal * frac)
              return h.g.children(
                h.line.attrs({
                  x1: String(padL),
                  x2: String(W - padR),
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
            // Aire légère sous la courbe
            h.path.attrs({
              d: areaD,
              fill: "var(--chart-zone-neutral)"
            }),
            // Courbe principale
            h.path.attrs({
              d: pathD,
              fill: "none",
              stroke: "var(--chart-series-2)",
              "stroke-width": "2"
            }),
            // Jalons datés cliquables
            ...coords.map((c) =>
              h.g
                .class("strip-node")
                .on("click", onNavigate(c.targetId))
                .children(
                  h.line.attrs({
                    x1: c.x.toFixed(1),
                    x2: c.x.toFixed(1),
                    y1: c.y.toFixed(1),
                    y2: (padT + plotH).toFixed(1),
                    stroke: c.alert ? "var(--chart-series-1)" : "var(--chart-axis)",
                    "stroke-width": "1",
                    "stroke-dasharray": "2 2"
                  }),
                  h.circle.attrs({
                    cx: c.x.toFixed(1),
                    cy: c.y.toFixed(1),
                    r: c.alert ? "5.5" : "4.2",
                    fill: c.alert ? "var(--chart-series-1)" : "var(--chart-bg)",
                    stroke: c.alert ? "var(--chart-series-1)" : "var(--chart-series-2)",
                    "stroke-width": "2"
                  }),
                  h.svgText
                    .attrs({
                      x: c.x.toFixed(1),
                      y: (padT + plotH + 17).toFixed(1),
                      "text-anchor": "middle",
                      fill: c.alert ? "var(--chart-series-1)" : "var(--chart-ink)",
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
          )
      )
    )
}

/**
 * Niveau 1 : Grande frise chronologique du dossier + courbe de longue durée + rail transversal.
 */
export const renderDossierTimeline = <M>(
  h: Html.H<M>,
  options: {
    readonly entry: DossierEntrySpec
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

  return h.div.class("dossier-timeline-page").children(
    h.header.class("dossier-entry-header").children(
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
      h.p.class("dossier-entry-question").children(...annotatePedagogicText(h, entry.question)),
      h.div.class("dossier-entry-answer").children(
        h.p.children(...annotatePedagogicText(h, entry.answer))
      ),
      h.p.class("pedagogic-hint").children(
        "Repères de lecture : les ",
        h.span.class("gloss-tip", "gloss-tip--unit").attrs({
          "data-gloss-kind": "unit",
          "data-gloss-title": "Unités et monnaies d'époque",
          "data-gloss-body": "Survolez, sélectionnez au clavier ou touchez une unité soulignée en ocre pour afficher sa signification et un ordre de grandeur concret d'époque.",
          "data-gloss-extra": "Exemple : en 1789, un ouvrier parisien gagne environ 1 à 1,5 livre tournois par jour.",
          tabindex: "0",
          role: "button",
          "aria-expanded": "false"
        }).children("unités monétaires"),
        " et les ",
        h.span.class("gloss-tip", "gloss-tip--term").attrs({
          "data-gloss-kind": "term",
          "data-gloss-title": "Termes financiers expliqués",
          "data-gloss-body": "Survolez, sélectionnez au clavier ou touchez un terme souligné en bleu pour afficher sa définition en français courant et un exemple chiffré.",
          "data-gloss-extra": "Exemple : l'escompte est le rachat avant échéance d'une promesse de paiement (1 000 livres à 60 jours rachetées 990 livres aujourd'hui).",
          tabindex: "0",
          role: "button",
          "aria-expanded": "false"
        }).children("termes financiers"),
        " s'expliquent au survol ou au clic (sans jamais modifier les citations d'archives)."
      )
    ),

    renderLongTermStrip(h, timeline, onNavigate),

    h.div.class("timeline-layout").children(
      // Colonne principale : Grande Frise chronologique (Niveau 1)
      h.section
        .class("timeline-main")
        .attrs({ "aria-label": `Grande frise chronologique du dossier ${entry.code}` })
        .children(
          h.div.class("timeline-section-head").children(
            h.span.class("timeline-section-kicker").children("Niveau 1 · Grande frise chronologique"),
            h.h2.class("timeline-section-title").children("Les ruptures datées de l'enquête")
          ),
          h.ol.class("timeline-spine").children(
            ...timeline.episodes.map((ep) => {
              const qIndexed = PIECES_INDEX[ep.quoteSourceId]
              const qStatus = qIndexed?.status ?? getSourceStatus(ep.quoteSourceId)
              const qPage =
                ep.quotePage ??
                (qIndexed?.supportKind === "pdf" || qIndexed?.supportKind === "iiif"
                  ? qIndexed.defaultPage
                  : null)
              const qHref = buildPieceHash(ep.quoteSourceId, qPage)
              return h.li.class("timeline-node").children(
                h.div.class("timeline-node-marker").attrs({ "aria-hidden": "true" }).children(
                  h.span.class("timeline-node-dot")
                ),
                h.div.class("timeline-node-content").children(
                  h.div.class("timeline-node-top").children(
                    h.span.class("timeline-node-date").children(ep.dateLabel),
                    h.span.class("timeline-node-code").children(`Épisode ${ep.code}`),
                    ep.contestedTargetId !== undefined &&
                      h.button
                        .class("disputed-anchor-btn")
                        .attrs({
                          type: "button",
                          title: "Ouvrir la confrontation historiographique sur cette date"
                        })
                        .on("click", onNavigate(ep.contestedTargetId))
                        .children(ep.contestedTag ?? "Récit confronté")
                  ),
                  h.h3.class("timeline-node-title").children(
                    h.button
                      .class("timeline-node-title-btn")
                      .attrs({ type: "button" })
                      .on("click", onNavigate(ep.id))
                      .children(ep.title)
                  ),
                  h.p.class("timeline-node-question").children(...annotatePedagogicText(h, ep.question)),
                  h.p.class("timeline-node-summary").children(...annotatePedagogicText(h, ep.summary)),
                  h.figure
                    .class(
                      "archive-quote",
                      "archive-quote--compact",
                      ep.quoteKind === "statute" && "archive-quote--statute"
                    )
                    .children(
                      h.blockquote
                        .class("archive-quote-text")
                        .children(wrapGuillemets(ep.quote)),
                      h.figcaption.class("archive-quote-foot").children(
                        h.span.class("archive-quote-ref").children(
                          h.span.class("mono").children(ep.quoteSourceId),
                          ` · ${ep.quoteCote}`
                        ),
                        h.div.class("archive-quote-controls").children(
                          qStatus !== undefined && TierMark(h, qStatus, true),
                          h.a
                            .class("archive-quote-action")
                            .attrs({
                              href: qHref,
                              "data-piece-id": ep.quoteSourceId,
                              ...(qPage !== null
                                ? { "data-piece-page": String(qPage) }
                                : {}),
                              title: `Ouvrir ${ep.quoteSourceId} dans la liseuse`
                            })
                            .children("Voir la pièce ↗")
                        )
                      )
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
                    h.span.class("timeline-depth-meta").children(ep.depthLabel),
                    h.button
                      .class("timeline-open-btn")
                      .attrs({ type: "button" })
                      .on("click", onNavigate(ep.id))
                      .children("Ouvrir le tiroir d'enquête →")
                  )
                )
              )
            })
          )
        ),

      // Rail transversal latéral (volets non événementiels)
      h.aside
        .class("transversal-rail")
        .attrs({ "aria-label": "Volets transversaux du dossier" })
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
                  h.p.class("rail-panel-summary").children(...annotatePedagogicText(h, panel.summary)),
                  panel.sourceIds !== undefined &&
                    panel.sourceIds.length > 0 &&
                    h.div.class("contested-chips").children(
                      ...panel.sourceIds.map((id) => PieceChip(h, id, onOpenSource))
                    )
                )
              )
            ),

          h.div.class("rail-block").children(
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
            )
          ),

          h.div.class("rail-block", "rail-proof-block").children(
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
 * - Niveau 1 (activeId === entryId) : grande frise pleine largeur + rail transversal,
 * - Niveau 2 (épisode, volet transversal ou annexe) : mini-frise latérale sticky + tiroir d'enquête ouvert.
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
  const isTimelineOverview = entryItem !== undefined && activeId === entryItem.id

  // Niveau 1 : vue Grande Frise pleine largeur (sans sidebar redondante)
  if (isTimelineOverview) {
    return h.div.class("timeline-shell").children(
      h.div.class("wrap", "timeline-wrap").children(content)
    )
  }

  // Ordre linéaire de pagination : épisodes chronologiques, puis transversaux, puis annexes
  const orderedNav: ReadonlyArray<DossierNavItem> = [
    ...sectionItems,
    ...transversalItems,
    ...annexItems
  ]
  const idx = orderedNav.findIndex((i) => i.id === activeId)
  const prev = idx > 0 ? orderedNav[idx - 1] : undefined
  const next = idx >= 0 && idx < orderedNav.length - 1 ? orderedNav[idx + 1] : undefined
  const spanLabel = options.spanLabel ?? options.dossierTitle

  return h.div.class("annales-shell").children(
    // Mini-frise latérale (desktop)
    h.aside
      .class("annales-toc")
      .attrs({ "aria-label": `Frise du dossier ${options.dossierCode}` })
      .children(
        h.div.class("annales-toc-inner").children(
          h.div.class("annales-toc-head").children(
            h.span.class("annales-toc-code").children(`Dossier ${options.dossierCode}`),
            h.span.class("annales-toc-title").children(options.dossierTitle)
          ),
          entryItem !== undefined &&
            h.div.class("annales-toc-group").children(
              h.button
                .class("annales-toc-back")
                .attrs({ type: "button" })
                .on("click", onNavigate(entryItem.id))
                .children(`← Grande frise (${spanLabel})`)
            ),
          h.div.class("annales-toc-group").children(
            h.div.class("annales-toc-group-label").children("Épisodes sur la frise"),
            h.div.class("mini-frise-list").children(
              ...sectionItems.map((item) => {
                const active = activeId === item.id
                return h.button
                  .class("annales-toc-link", "mini-frise-link", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-current": active ? "page" : "false"
                  })
                  .on("click", onNavigate(item.id))
                  .children(
                    h.span.class("annales-toc-num").children(item.dateLabel ?? item.code),
                    h.span.class("annales-toc-label").children(item.shortTitle)
                  )
              })
            )
          ),
          transversalItems.length > 0 &&
            h.div.class("annales-toc-group").children(
              h.div.class("annales-toc-group-label").children("Volets transversaux"),
              ...transversalItems.map((item) => {
                const active = activeId === item.id
                return h.button
                  .class("annales-toc-link", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-current": active ? "page" : "false"
                  })
                  .on("click", onNavigate(item.id))
                  .children(
                    h.span.class("annales-toc-num").children(item.dateLabel ?? item.code),
                    h.span.class("annales-toc-label").children(item.shortTitle)
                  )
              })
            ),
          annexItems.length > 0 &&
            h.div.class("annales-toc-group").children(
              h.div.class("annales-toc-group-label").children("Annexes"),
              ...annexItems.map((item) => {
                const active = activeId === item.id
                return h.button
                  .class("annales-toc-link", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-current": active ? "page" : "false"
                  })
                  .on("click", onNavigate(item.id))
                  .children(
                    h.span.class("annales-toc-num").children(item.code),
                    h.span.class("annales-toc-label").children(item.shortTitle)
                  )
              })
            )
        )
      ),

    // Colonne de lecture du tiroir d'épisode (Niveau 2)
    h.div.class("annales-main-col").children(
      // Barre mobile 390px : retour direct à la frise (zéro double tiroir superposé)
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

      // Fil d'Ariane desktop du tiroir Niveau 2
      h.div.class("episode-topbar").children(
        h.div.class("episode-breadcrumb").children(
          entryItem !== undefined &&
            h.button
              .class("episode-crumb-link")
              .attrs({ type: "button" })
              .on("click", onNavigate(entryItem.id))
              .children(`Dossier ${options.dossierCode} · ${spanLabel}`),
          h.span.class("episode-crumb-sep").children("›"),
          h.span.class("episode-crumb-current").children(
            activeItem !== undefined
              ? `${activeItem.dateLabel ?? activeItem.code} · ${activeItem.shortTitle}`
              : ""
          )
        ),
        entryItem !== undefined &&
          h.button
            .class("episode-back-btn")
            .attrs({ type: "button" })
            .on("click", onNavigate(entryItem.id))
            .children("← Retour à la frise")
      ),

      h.article.class("annales-article").children(content),

      h.nav
        .class("annales-pager")
        .attrs({ "aria-label": "Navigation dans le dossier" })
        .children(
          prev !== undefined
            ? h.button
                .class("pager-btn", "pager-prev")
                .attrs({ type: "button" })
                .on("click", onNavigate(prev.id))
                .children(
                  h.span.class("pager-dir").children("Précédent"),
                  h.span
                    .class("pager-title")
                    .children(`${prev.dateLabel ?? prev.code} · ${prev.shortTitle}`)
                )
            : entryItem !== undefined
              ? h.button
                  .class("pager-btn", "pager-prev")
                  .attrs({ type: "button" })
                  .on("click", onNavigate(entryItem.id))
                  .children(
                    h.span.class("pager-dir").children("Niveau 1"),
                    h.span.class("pager-title").children("Retour à la grande frise")
                  )
              : h.button
                  .class("pager-btn", "pager-prev")
                  .attrs({ type: "button" })
                  .on("click", onBackHome())
                  .children(
                    h.span.class("pager-dir").children("Accueil"),
                    h.span.class("pager-title").children("Tous les dossiers")
                  ),
          next !== undefined
            ? h.button
                .class("pager-btn", "pager-next")
                .attrs({ type: "button" })
                .on("click", onNavigate(next.id))
                .children(
                  h.span.class("pager-dir").children("Suivant"),
                  h.span
                    .class("pager-title")
                    .children(`${next.dateLabel ?? next.code} · ${next.shortTitle}`)
                )
            : entryItem !== undefined
              ? h.button
                  .class("pager-btn", "pager-next")
                  .attrs({ type: "button" })
                  .on("click", onNavigate(entryItem.id))
                  .children(
                    h.span.class("pager-dir").children("Fin du dossier"),
                    h.span.class("pager-title").children("Revenir à la grande frise")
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
    h.p.class("section-q-question").children(...annotatePedagogicText(h, props.question)),
    h.div.class("section-q-answer").children(h.p.children(...annotatePedagogicText(h, props.answer)))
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
      h.p.class("evidence-context").children(...annotatePedagogicText(h, block.contextBefore)),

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
      h.p.class("evidence-piece-context").children(...annotatePedagogicText(h, block.pieceContext)),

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
    h.p.class("episode-callout-text").children(...annotatePedagogicText(h, callout.text)),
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
        h.p.class("section-chart-sub").children(...annotatePedagogicText(h, props.subtitle))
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
    h.p.class("section-gap-text").children(...annotatePedagogicText(h, gap.text)),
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
    h.p.class("annex-summary").children(...annotatePedagogicText(h, props.summary))
  )
