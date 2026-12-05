import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { MODERN_SOURCES } from "../data/banqueDeFranceModern.ts"
import { LayerBadge, StatusBadge } from "./SourceChips.ts"

const LayerFilter = Schema.Literals(["all", "trace", "interpretation", "memoire"])
type LayerFilter = typeof LayerFilter.Type

const StatusFilter = Schema.Literals(["all", "confronte", "lu", "localise", "cite"])
type StatusFilter = typeof StatusFilter.Type

export const ModernSourcesMessage = UiSchema.TaggedEnum({
  SetLayer: { layer: LayerFilter },
  SetStatus: { status: StatusFilter },
  ChangedQuery: { query: Schema.String },
  ClickedOpen: { sourceId: Schema.String }
})

export const ModernSourcesEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const ModernSourcesDef = Html.component({
  name: "ModernSourcesView",
  model: Schema.Struct({
    layer: LayerFilter,
    status: StatusFilter,
    query: Schema.String
  }),
  message: ModernSourcesMessage,
  events: ModernSourcesEvents
})

export const ModernSourcesView = ModernSourcesDef.make({
  init: () => ({
    layer: "all" as LayerFilter,
    status: "all" as StatusFilter,
    query: ""
  }),
  update: {
    SetLayer: ($, { layer }) => $.evolve({ layer }),
    SetStatus: ($, { status }) => $.evolve({ status }),
    ChangedQuery: ($, { query }) => $.evolve({ query }),
    ClickedOpen: ($, { sourceId }) =>
      $.emit(ModernSourcesEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const q = model.query.trim().toLowerCase()
    const filtered = MODERN_SOURCES.filter((s) => {
      if (model.layer !== "all" && s.layer !== model.layer) return false
      if (model.status !== "all" && s.status !== model.status) return false
      if (q.length > 0) {
        const hay = `${s.id} ${s.title} ${s.cote} ${s.depot} ${s.summary}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return h.div.class("view-sources").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Dossier 02 · Bordereau des sources primaires (1945–2025)"),
          h.h2.children("Lois verbatim, décisions constitutionnelles, arrêts et bilans officiels"),
          h.p.class("section-sub").children(
            "Règle du sycophante : aucune cote, article ou série statistique sans source vérifiée. Cliquez sur « Inspecter la pièce » pour lire les extraits verbatim et l'écart constaté."
          )
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Étage :"),
            ...(
              [
                ["all", "Tous"],
                ["trace", "Traces primaires"],
                ["interpretation", "Interprétations"],
                ["memoire", "Mémoire"]
              ] as const
            ).map(([id, label]) =>
              h.button
                .class("filter-pill", model.layer === id && "is-active")
                .attrs({ type: "button" })
                .on("click", ModernSourcesMessage.SetLayer({ layer: id }))
                .children(label)
            )
          ),
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Palier :"),
            ...(
              [
                ["all", "Tous"],
                ["confronte", "Confronté"],
                ["lu", "Lu sur pièce"],
                ["localise", "Localisé"],
                ["cite", "Cité"]
              ] as const
            ).map(([id, label]) =>
              h.button
                .class("filter-pill", model.status === id && "is-active")
                .attrs({ type: "button" })
                .on("click", ModernSourcesMessage.SetStatus({ status: id }))
                .children(label)
            )
          ),
          h.div.class("filter-search").children(
            h.input
              .class("search-input")
              .attrs({
                type: "search",
                placeholder: "Filtrer (1973, 93-324, TFUE, PEPP, or…)",
                value: model.query
              })
              .on("input", ({ value }) =>
                ModernSourcesMessage.ChangedQuery({
                  query: value
                })
              )
          )
        ),
        h.div.class("source-grid").children(
          ...filtered.map((s) =>
            h.article.class("card", "source-card").children(
              h.div.class("source-card-top").children(
                h.span.class("source-card-id").children(s.id),
                h.div.class("source-card-badges").children(
                  LayerBadge(h, s.layer),
                  StatusBadge(h, s.status)
                )
              ),
              h.h3.class("source-card-title").children(s.title),
              h.div.class("source-card-meta").children(`${s.date} · ${s.depot}`),
              h.div.class("mono", "source-card-meta").children(s.cote),
              h.p.class("source-card-summary").children(s.summary),
              s.excerpts.length > 0 &&
                h.span
                  .class("source-card-excerpt-pill")
                  .children(`${s.excerpts.length} extrait(s) verbatim prêt(s)`),
              h.div.class("source-card-actions").children(
                h.button
                  .class("btn-primary")
                  .attrs({ type: "button" })
                  .on("click", ModernSourcesMessage.ClickedOpen({ sourceId: s.id }))
                  .children("Inspecter la pièce"),
                h.a
                  .class("btn-secondary")
                  .attrs({
                    href: s.url,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Source ↗")
              )
            )
          )
        )
      )
    )
  }
})
