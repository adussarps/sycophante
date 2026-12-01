import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  HISTORICAL_PRECEDENTS,
  MONOPOLY_FORCE_STEPS,
  MONOPOLY_LOSERS
} from "../data/principeAndFounders.ts"
import { LeveragePrincipleSvg } from "./Charts.ts"
import { SourceChipRow } from "./SourceChips.ts"

export const PrincipeMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String }
})

export const PrincipeEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const PrincipeDef = Html.component({
  name: "PrincipeView",
  model: Schema.Struct({}),
  message: PrincipeMessage,
  events: PrincipeEvents
})

export const PrincipeView = PrincipeDef.make({
  init: () => ({}),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(PrincipeEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h) => {
    const openSource = (sourceId: string) =>
      PrincipeMessage.ClickedSource({ sourceId })

    return h.div.class("view-principe").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre I · De John Law aux assignats (1716–1800)"),
          h.h2.children("Pas seulement une rente : un siècle d'expérimentation capitaliste sur le levier sur l'or"),
          h.p.class("section-sub").children(
            "Comme le rappelle Gabriel Ramon dès l'ouverture de son Histoire de la Banque de France (1929, f36), 1800 n'arrive pas dans le vide : c'est la quatrième tentative française en 84 ans pour multiplier le crédit à partir d'un stock limité de métal précieux — après deux banqueroutes traumatiques."
          )
        ),
        h.div.class("essay-intro").children(
          h.p.children(
            "Réduire la Banque de France à un simple « hold-up » de banquiers manque la moitié de son histoire. Sous le Directoire, l'argent coûte 24 à 36 % par an : aucune industrie, aucun grand négoce ne peut financer son cycle d'exploitation à ce prix. L'invention capitaliste qu'on importe d'Amsterdam et de Londres consiste à créer un effet de levier fractionnaire sur l'or et l'argent : émettre 3 à 5 francs de billets contre 1 franc en cave, afin de ramener l'escompte à 4–6 %. Le problème français tient en une ligne : chaque fois que l'État se sert dans le portefeuille pour financer ses déficits (1720, 1783–1793, 1796, puis 1805 et 1814), la mécanique bascule de la création de crédit à la ruée aux guichets."
          ),
          SourceChipRow(h, ["BF-024", "BF-001", "POL-001"], openSource)
        ),
        h.div.class("precedent-grid").children(
          ...HISTORICAL_PRECEDENTS.map((st) =>
            h.article.class("precedent-card").children(
              h.div.class("milestone-head").children(
                h.span.class("milestone-date").children(st.period),
                h.span.class("milestone-tag").children(st.actors)
              ),
              h.h3.children(st.name),
              h.dl.class("milestone-dl").children(
                h.dt.children("L'innovation financière"),
                h.dd.children(st.innovation),
                h.dt.children("Comment la machine casse"),
                h.dd.children(st.failureMechanism),
                h.dt.children("Trace laissée dans l'histoire"),
                h.dd.children(st.legacy)
              ),
              SourceChipRow(h, st.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre II · Anatomie du levier fractionnaire"),
          h.h2.children("Les deux boucles : comment le billet abaisse le prix de l'argent — et comment il explose"),
          h.p.class("section-sub").children(
            "Cliquez sur n'importe quel bloc du schéma pour ouvrir la pièce primaire correspondante (statuts de 1800, Ramon sur 1783, PV du 24 sept. 1805, bulletins de Fouché)."
          )
        ),
        h.div.class("chart-card").children(
          LeveragePrincipleSvg(h, openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre III · La formation du monopole par la force (1797–1803)"),
          h.h2.children("Raid bancaire, descente militaire du 27 décembre 1802 et article 30 de la loi de 1803"),
          h.p.class("section-sub").children(
            "Le monopole d'émission ne s'est pas imposé par la supériorité naturelle de la Banque de France : entre 1797 et 1802, sa rivale — la Caisse d'escompte du commerce — croît plus vite qu'elle auprès des marchands parisiens. Il a fallu la troupe et la loi pour l'abattre."
          )
        ),
        h.div.class("force-timeline").children(
          ...MONOPOLY_FORCE_STEPS.map((st) =>
            h.article.class("force-step-card").children(
              h.div.class("force-step-head").children(
                h.span.class("force-step-num").children(st.step),
                h.span.class("milestone-date").children(st.date)
              ),
              h.h3.children(st.title),
              h.p.class("essay-p").children(st.narrative),
              SourceChipRow(h, st.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre IV · Qui paie l'addition du monopole ?"),
          h.h2.children("Les trois catégories de perdants documentées dans les archives"),
          h.p.class("section-sub").children(
            "Chaque monopole dessine une frontière entre ceux qui accèdent directement au réescompte à 4–5 % et ceux qui paient la marge d'intermédiation."
          )
        ),
        h.div.class("losers-grid").children(
          ...MONOPOLY_LOSERS.map((l) =>
            h.article.class("loser-card").children(
              h.div.class("rivalry-top").children(
                h.h3.children(l.group),
                h.span.class("rivalry-stat").children(l.scale)
              ),
              h.p.class("essay-p").children(l.mechanism),
              h.blockquote.class("claim-quote").children(l.archiveVoice),
              SourceChipRow(h, l.sourceIds, openSource)
            )
          )
        )
      )
    )
  }
})
