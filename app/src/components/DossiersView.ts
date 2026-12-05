import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { AVAILABLE_CYCLES, DOSSIERS_CATALOG } from "../data/dossiersCatalog.ts"
import { PROOF_STATUS_LABELS } from "../framework/dossierTemplate.ts"

export const DossiersMessage = UiSchema.TaggedEnum({
  ClickedOpenDossier: { dossierId: Schema.String },
  ClickedCycleFilter: { cycle: Schema.String }
})

export const DossiersEvents = UiSchema.TaggedEnum({
  RequestedOpenDossier: { dossierId: Schema.String }
})

const DossiersDef = Html.component({
  name: "DossiersView",
  props: Schema.Struct({}),
  model: Schema.Struct({
    cycleFilter: Schema.String
  }),
  message: DossiersMessage,
  events: DossiersEvents
})

export const DossiersView = DossiersDef.make({
  init: () => ({ cycleFilter: "all" }),
  update: {
    ClickedOpenDossier: ($, { dossierId }) =>
      $.emit(DossiersEvents.RequestedOpenDossier({ dossierId })),
    ClickedCycleFilter: ($, { cycle }) => $.evolve({ cycleFilter: cycle })
  },
  view: (h, model) => {
    const visible =
      model.cycleFilter === "all"
        ? DOSSIERS_CATALOG
        : DOSSIERS_CATALOG.filter((d) => d.cycle === model.cycleFilter)

    return h.div.class("home-root").children(
      h.header.class("home-header").children(
        h.div.class("wrap").children(
          h.h1.class("home-title").children("Enquêtes sur pièces"),
          h.div
            .class("cycle-filter-bar")
            .attrs({ role: "group", "aria-label": "Filtrer par cycle" })
            .children(
              h.span.class("cycle-filter-label").children("Cycle :"),
              h.button
                .class("cycle-pill", model.cycleFilter === "all" && "is-active")
                .attrs({ type: "button" })
                .on("click", DossiersMessage.ClickedCycleFilter({ cycle: "all" }))
                .children("Tous"),
              ...AVAILABLE_CYCLES.map((cycle) =>
                h.button
                  .class(
                    "cycle-pill",
                    model.cycleFilter === cycle && "is-active"
                  )
                  .attrs({ type: "button" })
                  .on(
                    "click",
                    DossiersMessage.ClickedCycleFilter({ cycle })
                  )
                  .children(cycle)
              )
            )
        )
      ),
      h.section.class("home-list-section").children(
        h.div.class("wrap").children(
          h.div.class("home-dossier-list").children(
            ...visible.map((dossier) =>
              h.article
                .class("home-dossier-card")
                .children(
                  h.div.class("home-card-top").children(
                    h.span.class("home-card-cycle").children(dossier.cycle),
                    h.span.class("mono", "muted-text").children(
                      `Dossier ${dossier.code}`
                    )
                  ),
                  h.h2.class("home-card-title").children(
                    h.button
                      .class("home-card-title-btn")
                      .attrs({ type: "button" })
                      .on(
                        "click",
                        DossiersMessage.ClickedOpenDossier({
                          dossierId: dossier.id
                        })
                      )
                      .children(dossier.title)
                  ),
                  h.p.class("home-card-question").children(dossier.question),
                  h.p.class("home-card-result").children(dossier.result),
                  h.p.class("home-card-proof").children(
                    h.span
                      .class("proof-pill", `proof-pill-${dossier.proofStatus}`)
                      .children(PROOF_STATUS_LABELS[dossier.proofStatus]),
                    h.span.class("home-card-gap").children(dossier.proofGap)
                  )
                )
            )
          )
        )
      )
    )
  }
})
