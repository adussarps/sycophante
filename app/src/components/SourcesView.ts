import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { SOURCES } from "../data/banqueDeFrance.ts"
import { LayerBadge, StatusBadge } from "./SourceChips.ts"

const LayerFilter = Schema.Literals(["all", "trace", "interpretation", "memoire"])
type LayerFilter = typeof LayerFilter.Type

const StatusFilter = Schema.Literals(["all", "confronte", "lu", "localise", "cite"])
type StatusFilter = typeof StatusFilter.Type

export const SourcesMessage = UiSchema.TaggedEnum({
  SetLayer: { layer: LayerFilter },
  SetStatus: { status: StatusFilter },
  ChangedQuery: { query: Schema.String },
  ClickedOpen: { sourceId: Schema.String }
})

export const SourcesEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const SourcesDef = Html.component({
  name: "SourcesView",
  model: Schema.Struct({
    layer: LayerFilter,
    status: StatusFilter,
    query: Schema.String
  }),
  message: SourcesMessage,
  events: SourcesEvents
})

export const SourcesView = SourcesDef.make({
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
      $.emit(SourcesEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const q = model.query.trim().toLowerCase()
    const filtered = SOURCES.filter((s) => {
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
          h.div.class("kicker").children("Sources brutes & Bordereau de dépouillement"),
          h.h2.children("Accès direct aux pièces, cotes et extraits verbatim"),
          h.p.class("section-sub").children(
            "Règle du sycophante : aucune cote n'entre dans le bordereau sans la source qui l'atteste. Cliquez sur « Inspecter la pièce » pour lire les extraits bruts verbatim, ou ouvrez directement l'archive originale."
          )
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Étage :"),
            ...([
              ["all", "Tous"],
              ["trace", "Traces primaires"],
              ["interpretation", "Interprétations"],
              ["memoire", "Mémoire institutionnelle"]
            ] as const).map(([id, label]) =>
              h.button
                .class("filter-pill", model.layer === id && "is-active")
                .attrs({ type: "button" })
                .on("click", SourcesMessage.SetLayer({ layer: id }))
                .children(label)
            )
          ),
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Palier :"),
            ...([
              ["all", "Tous"],
              ["confronte", "Confronté"],
              ["lu", "Lu sur pièce"],
              ["localise", "Localisé"],
              ["cite", "Cité"]
            ] as const).map(([id, label]) =>
              h.button
                .class("filter-pill", model.status === id && "is-active")
                .attrs({ type: "button" })
                .on("click", SourcesMessage.SetStatus({ status: id }))
                .children(label)
            )
          ),
          h.div.class("filter-search").children(
            h.input
              .class("search-input")
              .attrs({
                type: "search",
                placeholder: "Filtrer par cote, auteur, date, mot-clé…",
                value: model.query,
                "aria-label": "Rechercher dans le bordereau"
              })
              .on("input", ({ value }) =>
                SourcesMessage.ChangedQuery({ query: value })
              )
          )
        ),
        h.div.class("result-count").children(
          `${filtered.length} pièce${filtered.length > 1 ? "s" : ""} sur ${SOURCES.length}`
        ),
        h.div.class("source-grid").children(
          ...filtered.map((s) =>
            h.article.class("source-card").children(
              h.div.class("source-card-top").children(
                h.span.class("source-card-id").children(s.id),
                h.div.class("source-card-badges").children(
                  LayerBadge(h, s.layer),
                  StatusBadge(h, s.status)
                )
              ),
              h.h3.class("source-card-title").children(s.title),
              h.div.class("source-card-meta").children(
                h.span.class("mono").children(s.cote),
                h.span.children(` · ${s.depot} · ${s.date}`)
              ),
              h.p.class("source-card-summary").children(s.summary),
              (s.excerpts.length > 0 || s.facsimile !== undefined) &&
                h.div.class("source-card-excerpt-pill").children(
                  `${s.facsimile !== undefined ? "Fac-similé original + " : ""}${s.excerpts.length} extrait${s.excerpts.length > 1 ? "s" : ""} brut${s.excerpts.length > 1 ? "s" : ""} verbatim`
                ),
              h.div.class("source-card-actions").children(
                h.button
                  .class("btn-primary-sm")
                  .attrs({ type: "button" })
                  .on("click", SourcesMessage.ClickedOpen({ sourceId: s.id }))
                  .children("Inspecter la pièce brute →"),
                h.a
                  .class("btn-link-sm")
                  .attrs({
                    href: s.url,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Archive originale ↗")
              )
            )
          )
        )
      )
    )
  }
})
