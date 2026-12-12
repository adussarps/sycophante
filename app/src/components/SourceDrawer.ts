import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { getSourceById } from "../data/banqueDeFrance.ts"
import { getModernSourceById } from "../data/banqueDeFranceModern.ts"
import { getPrologueSourceById } from "../data/prologueData.ts"
import { getMoulinSourceById } from "../data/moulinData.ts"
import { getSynarchieSourceById } from "../data/synarchieData.ts"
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

export const SourceDrawer = SourceDrawerDef.make({
  init: () => ({}),
  update: {
    ClickedClose: ($) => $.emit(SourceDrawerEvents.RequestedClose()),
    ClickedSelect: ($, { sourceId }) =>
      $.emit(SourceDrawerEvents.RequestedSelect({ sourceId }))
  },
  view: (h) => {
    const piece =
      getSourceById(h.props.sourceId) ??
      getModernSourceById(h.props.sourceId) ??
      getPrologueSourceById(h.props.sourceId) ??
      getSynarchieSourceById(h.props.sourceId) ??
      getMoulinSourceById(h.props.sourceId)
    if (piece === undefined) {
      return h.div.class("drawer-backdrop").on("click", SourceDrawerMessage.ClickedClose()).children()
    }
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
          "aria-label": `Pièce brute ${piece.id}`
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
            (() => {
              const mirror = ARCHIVE_MIRRORS[piece.id]
              return h.div.class("drawer-actions").children(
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
                h.a
                  .class("btn-secondary")
                  .attrs({
                    href: piece.url,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Lien d'origine externe ↗"),
                piece.secondaryUrl !== undefined &&
                  h.a
                    .class("btn-secondary")
                    .attrs({
                      href: piece.secondaryUrl,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    })
                    .children("Copie / miroir externe ↗")
              )
            })(),
            piece.facsimile !== undefined &&
              h.section.class("drawer-section").children(
                h.h3.children("Fac-similé de la pièce originale (cliquer pour agrandir)"),
                h.figure.class("facsimile-fig").children(
                  h.a
                    .attrs({
                      href: piece.facsimile.src,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      title: "Ouvrir l'image en pleine taille"
                    })
                    .children(
                      h.img
                        .class("facsimile-img")
                        .attrs({
                          src: piece.facsimile.src,
                          alt: piece.facsimile.caption,
                          loading: "lazy"
                        })
                    ),
                  h.figcaption.class("facsimile-cap").children(
                    piece.facsimile.caption
                  )
                )
              ),
            h.section.class("drawer-section").children(
              h.h3.children("Ce que la pièce établit"),
              h.p.children(piece.summary)
            ),
            piece.gap !== undefined &&
              h.section.class("drawer-section", "drawer-gap").children(
                h.h3.children("Écart constaté avec les récits"),
                h.p.children(piece.gap)
              ),
            piece.excerpts.length > 0 &&
              h.section.class("drawer-section").children(
                h.h3.children("Extraits bruts lus sur pièce (verbatim)"),
                ...piece.excerpts.map((ex) =>
                  h.figure.class("raw-excerpt").children(
                    h.figcaption.class("raw-excerpt-cap").children(
                      h.span.class("raw-excerpt-label").children(ex.label),
                      h.span.class("raw-excerpt-loc").children(ex.locator)
                    ),
                    h.blockquote.class("raw-excerpt-text").children(ex.text)
                  )
                )
              ),
            piece.excerpts.length === 0 &&
              h.section.class("drawer-section", "drawer-empty").children(
                h.h3.children("Texte brut"),
                h.p.children(
                  "Aucun extrait verbatim n'est encore transcrit dans le dépôt : cette pièce est au palier « localisé » et reste à ouvrir via le lien ci-dessus ou en salle de lecture."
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
