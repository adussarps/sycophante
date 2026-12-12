import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { MODERN_SCHOOLS } from "../data/banqueDeFranceModern.ts"
import { EpistemicAuditSection } from "./EpistemicAuditSection.ts"
import { LayerBadge, SourceChipRow, VerdictBadge } from "./SourceChips.ts"

export const ModernThesesMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String }
})

export const ModernThesesEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const ModernThesesDef = Html.component({
  name: "ModernThesesView",
  model: Schema.Struct({}),
  message: ModernThesesMessage,
  events: ModernThesesEvents
})

export const ModernThesesView = ModernThesesDef.make({
  init: () => ({}),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(ModernThesesEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h) => {
    const openSource = (sourceId: string) =>
      ModernThesesMessage.ClickedSource({ sourceId })

    return h.div.class("view-dissection").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Confrontation d'écoles · 1945–2025"),
          h.h2.children("Cinq récits passés au crible des textes bruts et des bilans"),
          h.p.class("section-sub").children(
            "Comme dans le Dossier 01, aucun récit — ni le mythe viral de 1973, ni le discours officiel de neutralité technique — ne résiste intact à l'épreuve des pièces primaires. Chaque école éclaire une face réelle du mécanisme et porte un angle mort identifiable."
          )
        ),
        h.div.class("police-stack").children(
          ...MODERN_SCHOOLS.map((sc) =>
            h.article.class("card").children(
              h.div.class("milestone-head").children(
                h.div.class("source-card-badges").children(
                  LayerBadge(h, sc.layer),
                  VerdictBadge(h, sc.verdict, sc.verdictLabel)
                ),
                h.span.class("milestone-date").children(sc.authors)
              ),
              h.h3.children(sc.school),
              h.p.class("essay-p").children(
                h.strong.children("Thèse soutenue : "),
                sc.thesis
              ),
              h.p.class("police-truth").children(
                h.strong.children("Ce que les pièces confirment : "),
                sc.confirmedPart
              ),
              h.p.class("police-caution").children(
                h.strong.children("Angle mort / écart constaté : "),
                sc.blindSpot
              ),
              SourceChipRow(h, sc.sourceIds, openSource)
            )
          )
        )
      ),
      EpistemicAuditSection(h, "02-banque-de-france-1945-2025", "Audit", openSource)
    )
  }
})
