import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { resolveSourceById } from "../framework/sourceResolver.ts"
import { ARCHIVE_MIRRORS } from "../generated/archiveMirrors.ts"
import { LayerBadge, StatusBadge } from "./SourceChips.ts"

export const SourceDrawerMessage = UiSchema.TaggedEnum({
  ClickedClose: {},
  ClickedSelect: { sourceId: Schema.String }
})

export const SourceDrawerEvents = UiSchema.TaggedEnum({
  RequestedClose: {},
  RequestedSelect: { sourceId: Schema.String }
})

const SourceDrawerDef = Html.component({
  name: "SourceDrawer",
  props: Schema.Struct({
    sourceId: Schema.String
  }),
  model: Schema.Struct({}),
  message: SourceDrawerMessage,
  events: SourceDrawerEvents
})

const isHttpUrl = (url: string | undefined): url is string =>
  url !== undefined && (url.startsWith("https://") || url.startsWith("http://"))

export const SourceDrawer = SourceDrawerDef.make({
  init: () => ({}),
  update: {
    ClickedClose: ($) => $.emit(SourceDrawerEvents.RequestedClose()),
    ClickedSelect: ($, { sourceId }) =>
      $.emit(SourceDrawerEvents.RequestedSelect({ sourceId }))
  },
  view: (h) => {
    const piece = resolveSourceById(h.props.sourceId)
    if (piece === undefined) {
      return h.div
        .class("drawer-backdrop")
        .on("click", SourceDrawerMessage.ClickedClose())
        .children()
    }

    const isOpenedPiece = piece.status === "lu" || piece.status === "confronte"
    const isCitedOnly = piece.status === "cite"
    const mirror = ARCHIVE_MIRRORS[piece.id]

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
          "aria-label": `Pièce ${piece.id}`
        })
        .children(
          h.header.class("drawer-head").children(
            h.div.class("drawer-head-meta").children(
              h.span.class("drawer-id").children(piece.id),
              LayerBadge(h, piece.layer),
              StatusBadge(h, piece.status)
            ),
            h.button
              .class("drawer-close")
              .attrs({ type: "button", "aria-label": "Fermer la pièce" })
              .on("click", SourceDrawerMessage.ClickedClose())
              .children("Fermer ×")
          ),
          h.div.class("drawer-body").children(
            h.h2.class("drawer-title").children(piece.title),
            h.dl.class("drawer-meta-grid").children(
              h.dt.children("Cote / Référence"),
              h.dd.class("mono").children(piece.cote),
              h.dt.children("Dépôt"),
              h.dd.children(piece.depot),
              h.dt.children("Date"),
              h.dd.children(piece.date),
              h.dt.children("Nature"),
              h.dd.children(piece.nature)
            ),
            (mirror !== undefined ||
              isHttpUrl(piece.url) ||
              isHttpUrl(piece.secondaryUrl)) &&
              h.div.class("drawer-actions").children(
                mirror !== undefined &&
                  h.a
                    .class("btn-primary")
                    .attrs({
                      href: mirror.mdUrl,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    })
                    .children("Miroir archivé local (.md) ↗"),
                ...(mirror?.pdfs ?? []).map((pdf) =>
                  h.a
                    .class("btn-primary")
                    .attrs({
                      href: pdf.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    })
                    .children(`PDF miroir local (${pdf.kb} Ko) ↗`)
                ),
                isHttpUrl(piece.url) &&
                  h.a
                    .class("btn-secondary")
                    .attrs({
                      href: piece.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    })
                    .children("Lien d'origine externe ↗"),
                isHttpUrl(piece.secondaryUrl) &&
                  h.a
                    .class("btn-secondary")
                    .attrs({
                      href: piece.secondaryUrl,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    })
                    .children("Copie ou miroir externe ↗")
              ),
            piece.facsimile !== undefined &&
              h.section.class("drawer-section").children(
                h.h3.children("Fac-similé de la pièce originale"),
                h.figure.class("facsimile-fig").children(
                  h.a
                    .attrs({
                      href: piece.facsimile.src,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      title: "Ouvrir l'image en pleine taille"
                    })
                    .children(
                      h.img.class("facsimile-img").attrs({
                        src: piece.facsimile.src,
                        alt: piece.facsimile.caption,
                        loading: "lazy"
                      })
                    ),
                  h.figcaption
                    .class("facsimile-cap")
                    .children(piece.facsimile.caption)
                )
              ),
            h.section.class("drawer-section").children(
              h.h3.children(
                isOpenedPiece
                  ? "Ce que la pièce établit"
                  : isCitedOnly
                    ? "Mention relevée chez l'auteur"
                    : "Objet recherché sur cette cote"
              ),
              h.p.children(piece.summary)
            ),
            piece.gap !== undefined &&
              h.section.class("drawer-section", "drawer-gap").children(
                h.h3.children("Écart constaté avec les récits"),
                h.p.children(piece.gap)
              ),
            isOpenedPiece &&
              piece.excerpts.length > 0 &&
              h.section.class("drawer-section").children(
                h.h3.children("Extraits bruts lus sur pièce (verbatim)"),
                ...piece.excerpts.map((ex) =>
                  h.figure.class("raw-excerpt").children(
                    h.figcaption.class("raw-excerpt-cap").children(
                      h.span.class("raw-excerpt-label").children(ex.label),
                      h.span.class("raw-excerpt-loc").children(ex.locator)
                    ),
                    h.blockquote
                      .class("raw-excerpt-text")
                      .children(ex.text)
                  )
                )
              ),
            isOpenedPiece &&
              piece.excerpts.length === 0 &&
              h.section.class("drawer-section", "drawer-empty").children(
                h.h3.children("Extraits bruts lus sur pièce (verbatim)"),
                h.p.children(
                  "La pièce a été lue sur l'original ou le miroir archivé ; consulter le miroir local (.md) ou le PDF ci-dessus pour le texte intégral."
                )
              ),
            !isOpenedPiece &&
              !isCitedOnly &&
              h.section.class("drawer-section", "drawer-empty").children(
                h.h3.children("Notice de localisation — pièce non ouverte"),
                h.p.children(
                  "Cette pièce est au palier « localisé » : la cote existe dans l'instrument de recherche, mais le document original n'a pas encore été ouvert. Aucune citation verbatim n'est produite à ce stade."
                ),
                ...piece.excerpts.map((ex) =>
                  h.figure.class("raw-excerpt", "raw-excerpt-notice").children(
                    h.figcaption.class("raw-excerpt-cap").children(
                      h.span.class("raw-excerpt-label").children(ex.label),
                      h.span.class("raw-excerpt-loc").children(ex.locator)
                    ),
                    h.blockquote
                      .class("raw-excerpt-text")
                      .children(ex.text)
                  )
                )
              ),
            isCitedOnly &&
              h.section.class("drawer-section", "drawer-empty").children(
                h.h3.children("Mention chez l'auteur — pièce non ouverte"),
                h.p.children(
                  "Cette cote provient de l'appareil de notes d'un auteur et n'a été ni localisée au catalogue ni ouverte. Une cote citée prouve qu'un auteur l'a mentionnée ; elle ne prouve rien du document."
                )
              ),
            h.section.class("drawer-section", "drawer-limits").children(
              h.h3.children("Limites : ce que cette pièce ne prouve pas"),
              h.p.children(piece.limits)
            )
          )
        )
    )
  }
})
