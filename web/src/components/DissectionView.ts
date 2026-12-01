import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import {
  LayerBadge,
  SourceChipRow,
  VerdictBadge
} from "./SourceChips.ts"

const TargetFilter = Schema.Literals([
  "all",
  "memoire",
  "guillemin",
  "lacroix_riz_1800",
  "lacroix_riz_1936"
])
type TargetFilter = typeof TargetFilter.Type

const VerdictFilter = Schema.Literals([
  "all",
  "confirme",
  "tronque",
  "erreur_factuelle",
  "refute"
])
type VerdictFilter = typeof VerdictFilter.Type

export const DissectionMessage = UiSchema.TaggedEnum({
  ClickedTarget: { target: TargetFilter },
  ClickedVerdict: { verdict: VerdictFilter },
  ClickedSource: { sourceId: Schema.String }
})

export const DissectionEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const DissectionDef = Html.component({
  name: "DissectionView",
  model: Schema.Struct({
    target: TargetFilter,
    verdict: VerdictFilter
  }),
  message: DissectionMessage,
  events: DissectionEvents
})

const TARGET_OPTIONS: ReadonlyArray<{ readonly id: TargetFilter; readonly label: string }> = [
  { id: "all", label: "Toutes (10)" },
  { id: "memoire", label: "Mémoire officielle (2025 / 1806)" },
  { id: "guillemin", label: "Henri Guillemin (1969)" },
  { id: "lacroix_riz_1800", label: "Annie Lacroix-Riz (sur 1800–1815)" },
  { id: "lacroix_riz_1936", label: "Annie Lacroix-Riz (sur 1936)" }
]

const VERDICT_OPTIONS: ReadonlyArray<{ readonly id: VerdictFilter; readonly label: string }> = [
  { id: "all", label: "Tous verdicts" },
  { id: "confirme", label: "Confirmé" },
  { id: "tronque", label: "Tronqué / exagéré" },
  { id: "erreur_factuelle", label: "Erreur factuelle" },
  { id: "refute", label: "Réfuté sur pièces" }
]

export const DissectionView = DissectionDef.make({
  init: () => ({
    target: "all" as TargetFilter,
    verdict: "all" as VerdictFilter
  }),
  update: {
    ClickedTarget: ($, { target }) => $.evolve({ target }),
    ClickedVerdict: ($, { verdict }) => $.evolve({ verdict }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(DissectionEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const claims = BANQUE_DE_FRANCE_INQUIRY.claims
    const filtered = claims.filter(
      (c) =>
        (model.target === "all" || c.targetGroup === model.target) &&
        (model.verdict === "all" || c.verdict === model.verdict)
    )
    const openSource = (sourceId: string) =>
      DissectionMessage.ClickedSource({ sourceId })

    return h.div.class("view-dissection").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Table de dissection · Pôle 1 & Pôle 2"),
          h.h2.children("Dix affirmations exactes passées au crible des pièces brutes"),
          h.p.class("section-sub").children(
            "On ne réfute jamais un auteur en bloc : on isole une phrase exacte, sa référence, puis on la confronte à la pièce primaire. Les cas confirmés (Guillemin sur févr. 1800 ; Lacroix-Riz sur -2 738 M et Mallet 1936) côtoient les erreurs factuelles et les contresens."
          )
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Cible :"),
            ...TARGET_OPTIONS.map((opt) =>
              h.button
                .class("filter-pill", model.target === opt.id && "is-active")
                .attrs({ type: "button" })
                .on("click", DissectionMessage.ClickedTarget({ target: opt.id }))
                .children(opt.label)
            )
          ),
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Verdict :"),
            ...VERDICT_OPTIONS.map((opt) =>
              h.button
                .class("filter-pill", model.verdict === opt.id && "is-active")
                .attrs({ type: "button" })
                .on("click", DissectionMessage.ClickedVerdict({ verdict: opt.id }))
                .children(opt.label)
            )
          )
        ),
        h.div.class("result-count").children(
          `${filtered.length} affirmation${filtered.length > 1 ? "s" : ""} affichée${filtered.length > 1 ? "s" : ""} sur ${claims.length}`
        ),
        filtered.length === 0 &&
          h.div.class("empty-state").children(
            "Aucune affirmation ne correspond à cette combinaison de filtres."
          ),
        h.div.class("claim-stack").children(
          ...filtered.map((c) =>
            h.article.class("claim-card", `claim-verdict-${c.verdict}`).children(
              h.div.class("claim-head").children(
                h.div.class("claim-author-block").children(
                  h.strong.children(c.author),
                  h.span.class("claim-work").children(`${c.work} (${c.workDate}, ${c.locator})`)
                ),
                h.div.class("claim-badges").children(
                  LayerBadge(h, c.layer),
                  VerdictBadge(h, c.verdict, c.verdictLabel)
                )
              ),
              h.div.class("claim-columns").children(
                h.div.class("claim-col", "claim-quote-col").children(
                  h.div.class("col-kicker").children("Affirmation citée"),
                  h.blockquote.class("claim-quote").children(c.quote)
                ),
                h.div.class("claim-col", "claim-evidence-col").children(
                  h.div.class("col-kicker").children("Confrontation aux pièces brutes"),
                  h.p.class("claim-analysis").children(c.analysis),
                  SourceChipRow(h, c.sourceIds, openSource)
                )
              )
            )
          )
        )
      )
    )
  }
})
