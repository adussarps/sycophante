import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { resolveSourceById } from "../framework/sourceResolver.ts"
import {
  buildPieceHash,
  supportKindClass,
  supportKindShortLabel,
  supportKindTooltip
} from "../framework/supportBadge.ts"
import { ARCHIVE_MIRRORS } from "../generated/archiveMirrors.ts"
import { LEGAL_PROOFS } from "../generated/legalProofs.ts"
import { PIECES_INDEX } from "../generated/piecesIndex.ts"
import { LayerBadge, TierMark, VerdictBadge } from "./SourceChips.ts"

export const SourceDrawerMessage = UiSchema.TaggedEnum({
  ClickedClose: {},
  ClickedSelect: { sourceId: Schema.String },
  ClickedOpenReader: {
    pieceId: Schema.String,
    page: Schema.NullOr(Schema.Number)
  },
  ClickedCitedSection: { sectionId: Schema.String }
})

export const SourceDrawerEvents = UiSchema.TaggedEnum({
  RequestedClose: {},
  RequestedSelect: { sourceId: Schema.String },
  RequestedOpenReader: {
    pieceId: Schema.String,
    page: Schema.NullOr(Schema.Number)
  },
  RequestedNavigateSection: { sectionId: Schema.String }
})

const SourceDrawerDef = Html.component({
  name: "SourceDrawer",
  props: Schema.Struct({
    sourceId: Schema.String,
    contextLabel: Schema.optional(Schema.String)
  }),
  model: Schema.Struct({}),
  message: SourceDrawerMessage,
  events: SourceDrawerEvents
})

const isHttpUrl = (url: string | undefined): url is string =>
  url !== undefined && (url.startsWith("https://") || url.startsWith("http://"))

const isGallicaUrl = (url: string | undefined): url is string =>
  isHttpUrl(url) && url.includes("gallica.bnf.fr")

export const SourceDrawer = SourceDrawerDef.make({
  init: () => ({}),
  update: {
    ClickedClose: ($) => $.emit(SourceDrawerEvents.RequestedClose()),
    ClickedSelect: ($, { sourceId }) =>
      $.emit(SourceDrawerEvents.RequestedSelect({ sourceId })),
    ClickedOpenReader: ($, { pieceId, page }) =>
      $.emit(SourceDrawerEvents.RequestedOpenReader({ pieceId, page })),
    ClickedCitedSection: ($, { sectionId }) =>
      $.emit(SourceDrawerEvents.RequestedNavigateSection({ sectionId }))
  },
  view: (h) => {
    const piece = resolveSourceById(h.props.sourceId)
    const indexed = PIECES_INDEX[h.props.sourceId]
    if (piece === undefined && indexed === undefined) {
      return h.div
        .class("drawer-backdrop")
        .on("click", SourceDrawerMessage.ClickedClose())
        .children()
    }

    const id = indexed?.id ?? piece!.id
    const title = indexed?.title ?? piece!.title
    const layer = indexed?.layer ?? piece!.layer
    const status = indexed?.status ?? piece!.status
    const cote = indexed?.cote ?? piece!.cote
    const depot = indexed?.depot ?? piece!.depot
    const date = indexed?.date ?? piece!.date
    const nature = indexed?.nature ?? piece!.nature
    const url = indexed?.url ?? piece?.url
    const secondaryUrl = indexed?.secondaryUrl ?? piece?.secondaryUrl
    const gallicaRefUrl =
      (isGallicaUrl(indexed?.gallicaUrl) ? indexed.gallicaUrl : undefined) ??
      (isGallicaUrl(url) ? url : undefined) ??
      (isGallicaUrl(secondaryUrl) ? secondaryUrl : undefined)
    const synthesis = indexed?.synthesis || piece?.summary || ""
    const gap = indexed?.ecart || piece?.gap
    const limits = indexed?.limits || piece?.limits || ""

    const isOpenedPiece = status === "lu" || status === "confronte"
    const isCitedOnly = status === "cite"
    const mirror = ARCHIVE_MIRRORS[id]
    const contextLabel = h.props.contextLabel ?? "Retour à l'enquête"
    const supportKind = indexed?.supportKind ?? "note"
    const defaultPage = indexed?.defaultPage ?? null
    const readerPage =
      indexed?.supportKind === "pdf" || indexed?.supportKind === "iiif"
        ? defaultPage
        : null
    const thumbSrc = indexed?.thumbUrl ?? piece?.facsimile?.src
    const firstExcerpt = indexed?.firstExcerpt
    const fallbackExcerpts = piece?.excerpts ?? []
    const citedIn = indexed?.citedIn ?? []
    const pieceHash = buildPieceHash(id, readerPage)

    const readerCtaLabel =
      indexed?.supportKind === "facsimile"
        ? "Ouvrir le fac-similé dans la liseuse →"
        : indexed?.supportKind === "pdf" && defaultPage
          ? firstExcerpt?.printedPage && firstExcerpt.page === defaultPage
            ? `Ouvrir le PDF · vue ${defaultPage} (page imprimée ${firstExcerpt.printedPage}) →`
            : `Ouvrir le PDF dans la liseuse (p. ${defaultPage}) →`
          : indexed?.supportKind === "iiif"
            ? "Ouvrir l'original IIIF dans la liseuse →"
            : indexed?.supportKind === "salle"
              ? "Ouvrir la notice en salle dans la liseuse →"
              : "Ouvrir dans la liseuse →"

    return h.div.class("drawer-root").children(
      h.div
        .class("drawer-backdrop")
        .on("click", SourceDrawerMessage.ClickedClose())
        .children(),
      h.aside
        .class("drawer-panel")
        .attrs({
          role: "dialog",
          "aria-modal": "true",
          "aria-label": `Pièce d'archive ${id}`
        })
        .children(
          h.header.class("drawer-head").children(
            h.div.class("drawer-head-top").children(
              h.span.class("drawer-breadcrumb").children(
                `Niveau 3 · Pièce d'archive · ${id}`
              ),
              h.button
                .class("drawer-close")
                .attrs({ type: "button", "aria-label": "Fermer la pièce" })
                .on("click", SourceDrawerMessage.ClickedClose())
                .children(
                  h.span.class("drawer-close-desktop").children("Fermer ×"),
                  h.span.class("drawer-close-mobile").children(`← ${contextLabel}`)
                )
            ),
            h.div.class("drawer-head-meta").children(
              h.span.class("drawer-id").children(id),
              LayerBadge(h, layer),
              TierMark(h, status, false),
              h.span
                .class(supportKindClass(supportKind))
                .attrs({ title: supportKindTooltip(supportKind) })
                .children(supportKindShortLabel(supportKind)),
              h.a
                .class("drawer-permalink")
                .attrs({
                  href: pieceHash,
                  "data-piece-id": id,
                  title: `Ouvrir la pièce ${id} dans la liseuse`
                })
                .children(pieceHash)
            )
          ),
          h.div.class("drawer-body").children(
            h.h2.class("drawer-title").children(title),

            // 1. Action primaire : ouvrir dans la liseuse (pour toutes les 81 pièces du bordereau)
            indexed !== undefined &&
              h.div.class("drawer-actions").children(
                h.button
                  .class("btn-primary", "drawer-reader-cta")
                  .attrs({ type: "button" })
                  .on(
                    "click",
                    SourceDrawerMessage.ClickedOpenReader({
                      pieceId: id,
                      page: readerPage
                    })
                  )
                  .children(readerCtaLabel)
              ),

            // 2. Vignette WebP cliquable vers la liseuse si un fac-similé local existe
            thumbSrc !== undefined &&
              indexed !== undefined &&
              h.button
                .class("drawer-thumb-card")
                .attrs({
                  type: "button",
                  title: "Ouvrir le fac-similé en haute définition dans la liseuse"
                })
                .on(
                  "click",
                  SourceDrawerMessage.ClickedOpenReader({
                    pieceId: id,
                    page: null
                  })
                )
                .children(
                  h.img.class("drawer-thumb-img").attrs({
                    src: thumbSrc,
                    alt: `Aperçu de la pièce ${id} — ${title}`,
                    loading: "lazy"
                  }),
                  h.div.class("drawer-thumb-bar").children(
                    h.span.children("Fac-similé original archivé"),
                    h.span.children("Inspecter dans la liseuse →")
                  )
                ),

            // 3. Extrait verbatim EN PREMIER (pièces lues ou confrontées)
            isOpenedPiece &&
              firstExcerpt !== undefined &&
              h.section.class("drawer-section").children(
                h.h3.children(
                  indexed && indexed.excerptCount > 1
                    ? `Extrait verbatim lu sur pièce (1 / ${indexed.excerptCount})`
                    : "Extrait verbatim lu sur pièce"
                ),
                h.figure.class("archive-quote", "archive-quote--drawer").children(
                  h.div.class("archive-quote-head").children(
                    h.span.class("archive-quote-label").children(firstExcerpt.heading),
                    firstExcerpt.locator &&
                      h.span.class("mono").children(
                        firstExcerpt.locator,
                        firstExcerpt.printedPage !== undefined &&
                          ` · p. imprimée ${firstExcerpt.printedPage} · vue PDF ${firstExcerpt.page}`
                      )
                  ),
                  h.blockquote
                    .class("archive-quote-text")
                    .children(firstExcerpt.quote)
                ),
                indexed !== undefined &&
                  indexed.excerptCount > 1 &&
                  h.a
                    .class("reader-secondary-link")
                    .attrs({ href: buildPieceHash(id, firstExcerpt.page ?? readerPage) })
                    .on(
                      "click",
                      SourceDrawerMessage.ClickedOpenReader({
                        pieceId: id,
                        page: firstExcerpt.page ?? readerPage
                      }),
                      { preventDefault: true }
                    )
                    .children(
                      `Lire les ${indexed.excerptCount} extraits verbatim dans la liseuse →`
                    )
              ),

            isOpenedPiece &&
              firstExcerpt === undefined &&
              fallbackExcerpts.length > 0 &&
              h.section.class("drawer-section").children(
                h.h3.children("Extraits lus sur pièce (transcription)"),
                ...fallbackExcerpts.map((ex) =>
                  h.figure.class("archive-quote", "archive-quote--drawer").children(
                    h.div.class("archive-quote-head").children(
                      h.span.class("archive-quote-label").children(ex.label),
                      h.span.class("mono").children(ex.locator)
                    ),
                    h.blockquote
                      .class("archive-quote-text")
                      .children(ex.text)
                  )
                )
              ),

            !isOpenedPiece &&
              !isCitedOnly &&
              h.section.class("drawer-section", "drawer-empty").children(
                h.h3.children("Notice de localisation — pièce non ouverte"),
                h.p.children(
                  "Cette pièce est au palier « localisé » : la cote existe dans l'instrument de recherche, mais le document original n'a pas encore été ouvert. Aucune citation verbatim n'est produite à ce stade."
                )
              ),

            isCitedOnly &&
              h.section.class("drawer-section", "drawer-empty").children(
                h.h3.children("Mention chez l'auteur — pièce non ouverte"),
                h.p.children(
                  "Cette cote provient de l'appareil de notes d'un auteur et n'a été ni localisée au catalogue ni ouverte. Une cote citée prouve qu'un auteur l'a mentionnée ; elle ne prouve rien du document."
                )
              ),

            ...Object.values(LEGAL_PROOFS).flatMap((proof) =>
              Object.values(proof.links).filter((link) => link.pieceId === id).map((link) =>
                h.section.class("drawer-section", "drawer-gap").children(
                  h.h3.children(`Affirmation examinée · ${proof.id}`),
                  h.p.children(h.strong.children(proof.text)),
                  h.div.children(VerdictBadge(h, proof.verdict)),
                  h.p.children(link.reason),
                  h.p.children(proof.limit),
                  h.button.class("reader-secondary-link").attrs({ type: "button" })
                    .on("click", SourceDrawerMessage.ClickedOpenReader({ pieceId: id, page: link.page }))
                    .children(`Lire le passage · vue PDF ${link.page} →`)
                )
              )
            ),

            // 4. Synthèse & écart
            synthesis.length > 0 &&
              h.section.class("drawer-section").children(
                h.h3.children(
                  isOpenedPiece
                    ? "Synthèse analytique"
                    : isCitedOnly
                      ? "Mention relevée chez l'auteur"
                      : "Objet recherché sur cette cote"
                ),
                h.p.children(synthesis)
              ),

            gap !== undefined &&
              gap.length > 0 &&
              h.section.class("drawer-section", "drawer-gap").children(
                h.h3.children("Écart constaté avec les récits"),
                h.p.children(gap)
              ),

            limits.length > 0 &&
              h.section.class("drawer-section", "drawer-limits").children(
                h.h3.children("Limites : ce que cette pièce ne prouve pas"),
                h.p.children(limits)
              ),

            // 5. Renvois inverses « Citée dans »
            citedIn.length > 0 &&
              h.section.class("drawer-section").children(
                h.h3.children("Citée dans"),
                h.div.class("reader-cited-list").children(
                  ...citedIn.map((ref) =>
                    h.button
                      .class("reader-cited-chip")
                      .attrs({ type: "button" })
                      .on(
                        "click",
                        SourceDrawerMessage.ClickedCitedSection({
                          sectionId: ref.route
                        })
                      )
                      .children(`${ref.label} →`)
                  )
                )
              ),

            // 6. Notice archivistique compacte
            h.dl.class("drawer-meta-grid").children(
              h.dt.children("Cote / Référence"),
              h.dd.class("mono").children(cote),
              h.dt.children("Dépôt"),
              h.dd.children(depot),
              h.dt.children("Date"),
              h.dd.children(date),
              h.dt.children("Nature"),
              h.dd.children(nature)
            ),

            // 7. Liens secondaires discrets (source externe & fiche brute .md)
            h.div.class("drawer-footer-meta").children(
              gallicaRefUrl !== undefined &&
                h.a
                  .class("reader-secondary-link")
                  .attrs({
                    href: gallicaRefUrl,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Référence originale sur Gallica (BnF) ↗"),
              isHttpUrl(url) &&
                url !== gallicaRefUrl &&
                h.a
                  .class("reader-secondary-link")
                  .attrs({
                    href: url,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Lien d'origine externe ↗"),
              isHttpUrl(secondaryUrl) &&
                secondaryUrl !== gallicaRefUrl &&
                h.a
                  .class("reader-secondary-link")
                  .attrs({
                    href: secondaryUrl,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children(
                    isGallicaUrl(secondaryUrl)
                      ? "Second document sur Gallica (BnF) ↗"
                      : "Miroir externe ↗"
                  ),
              (indexed?.mdUrl ?? mirror?.mdUrl) &&
                h.a
                  .class("reader-secondary-link")
                  .attrs({
                    href: indexed?.mdUrl ?? mirror?.mdUrl ?? "",
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Fiche brute (.md) ↗")
            )
          )
        )
    )
  }
})
