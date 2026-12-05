import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  buildWorkfileUrl,
  PROOF_STATUS_LABELS,
  type DossierEntrySpec,
  type DossierNavItem,
  type PieceEvidenceBlock,
  type SectionGapSpec,
  type WorkfileLink
} from "../framework/dossierTemplate.ts"
import {
  buildPieceHash,
  supportKindShortLabel
} from "../framework/supportBadge.ts"
import { PIECES_INDEX } from "../generated/piecesIndex.ts"
import { PieceChip, SourceChipRow } from "./SourceChips.ts"

/**
 * Gabarit commun de mise en page d'un dossier (style revue savante / Annales).
 * Réutilisable tel quel par les Dossiers 00, 01 et 02.
 */
export const renderDossierShell = <M>(
  h: Html.H<M>,
  options: {
    readonly dossierCode: string
    readonly dossierTitle: string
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
  const annexItems = items.filter((i) => i.kind === "annex")

  const idx = items.findIndex((i) => i.id === activeId)
  const prev = idx > 0 ? items[idx - 1] : undefined
  const next = idx >= 0 && idx < items.length - 1 ? items[idx + 1] : undefined

  return h.div.class("annales-shell").children(
    h.aside
      .class("annales-toc")
      .attrs({ "aria-label": `Sommaire du dossier ${options.dossierCode}` })
      .children(
        h.div.class("annales-toc-inner").children(
          h.div.class("annales-toc-head").children(
            h.span.class("annales-toc-code").children(`Dossier ${options.dossierCode}`),
            h.span.class("annales-toc-title").children(options.dossierTitle)
          ),
          entryItem !== undefined &&
            h.div.class("annales-toc-group").children(
              h.button
                .class("annales-toc-link", activeId === entryItem.id && "is-active")
                .attrs({
                  type: "button",
                  "aria-current": activeId === entryItem.id ? "page" : "false"
                })
                .on("click", onNavigate(entryItem.id))
                .children(
                  h.span.class("annales-toc-num").children(entryItem.code),
                  h.span.class("annales-toc-label").children(entryItem.shortTitle)
                )
            ),
          h.div.class("annales-toc-group").children(
            h.div.class("annales-toc-group-label").children("Sections"),
            ...sectionItems.map((item) => {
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
    h.div.class("annales-main-col").children(
      h.nav
        .class("annales-mobile-nav")
        .attrs({ "aria-label": "Sections du dossier" })
        .children(
          ...items.map((item) => {
            const active = activeId === item.id
            return h.button
              .class("annales-mobile-pill", active && "is-active")
              .attrs({ type: "button" })
              .on("click", onNavigate(item.id))
              .children(
                item.kind === "entry"
                  ? item.shortTitle
                  : `${item.code}. ${item.shortTitle}`
              )
          })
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
                    .children(
                      prev.kind === "entry"
                        ? prev.shortTitle
                        : `${prev.code}. ${prev.shortTitle}`
                    )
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
                    .children(`${next.code}. ${next.shortTitle}`)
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
 * Entrée d'un dossier sur un écran (titre, question, réponse, Ce qui est contesté,
 * statut de la preuve, lien vers la section 1).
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
        h.span.class("proof-pill", `proof-pill-${spec.proofStatus}`).children(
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
 * En-tête normalisé d'une section-question :
 * titre court (<= 60 c.), sous-titre = question à l'indicatif, réponse en 1-2 phrases.
 */
export const renderSectionHeader = <M>(
  h: Html.H<M>,
  props: {
    readonly code: string
    readonly title: string
    readonly question: string
    readonly answer: string
  }
): View.Content<M, never> =>
  h.header.class("section-q-header").children(
    h.div.class("section-q-kicker").children(`Section ${props.code}`),
    h.h1.class("section-q-title").children(props.title),
    h.p.class("section-q-question").children(props.question),
    h.div.class("section-q-answer").children(h.p.children(props.answer))
  )

/**
 * Bloc probatoire normalisé : séparation visuelle nette entre
 * « Ce que dit la pièce » (citation, cote, folio, palier),
 * « Ce qu'on en conclut » (une phrase) et, en option, « Ce qu'on ne peut pas en tirer ».
 */
export const renderPieceEvidenceBlock = <M>(
  h: Html.H<M>,
  block: PieceEvidenceBlock,
  onOpenSource: (id: string) => M
): View.Content<M, never> => {
  const indexed = PIECES_INDEX[block.sourceId]
  const readerPage =
    indexed?.supportKind === "pdf" || indexed?.supportKind === "iiif"
      ? indexed.defaultPage
      : null
  const readerHref = indexed ? buildPieceHash(indexed.id, readerPage) : undefined
  const readerLabel = indexed
    ? readerPage
      ? `Liseuse · ${supportKindShortLabel(indexed.supportKind)} p. ${readerPage} →`
      : `Liseuse · ${supportKindShortLabel(indexed.supportKind)} →`
    : ""

  return h.div.class("evidence-unit").children(
    block.contextBefore !== undefined &&
      h.p.class("evidence-context").children(block.contextBefore),
    h.div.class("evidence-pair").children(
      h.div.class("evidence-piece").children(
        h.div.class("evidence-piece-head").children(
          h.span.class("evidence-tag-piece").children("Ce que dit la pièce"),
          PieceChip(h, block.sourceId, onOpenSource),
          readerHref !== undefined &&
            h.a
              .class("evidence-reader-link")
              .attrs({
                href: readerHref,
                title: `Ouvrir ${block.sourceId} dans la liseuse de pièces originales`
              })
              .children(readerLabel)
        ),
        block.pieceHeading !== undefined &&
          h.div.class("evidence-piece-heading").children(block.pieceHeading),
        h.div.class("evidence-cote-line").children(
          h.span.class("mono").children(block.cote),
          block.folio !== undefined &&
            h.span.class("evidence-folio").children(` · ${block.folio}`)
        ),
        h.blockquote.class("evidence-quote").children(block.pieceSays)
      ),
      h.div.class("evidence-conclusion").children(
        h.span.class("evidence-tag-conclusion").children("Ce qu'on en conclut"),
        h.p.children(block.conclusion)
      ),
      block.cannotDraw !== undefined &&
        h.div.class("evidence-limit").children(
          h.span
            .class("evidence-tag-limit")
            .children("Ce qu'on ne peut pas en tirer"),
          h.p.children(block.cannotDraw)
        )
    )
  )
}

/**
 * Cadre d'une courbe unique répondant à la question de la section.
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
        h.p.class("section-chart-sub").children(props.subtitle)
    ),
    h.div.class("section-chart-canvas").children(props.chart),
    h.figcaption.class("section-chart-cap").children(
      h.p.children(props.caption),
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
    h.p.class("section-gap-text").children(gap.text),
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
    h.p.class("annex-summary").children(props.summary)
  )
