import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { DEVALUATIONS_1945_1983 } from "../data/banqueDeFranceModern.ts"
import { CircuitVsMarketSvg } from "./ModernCharts.ts"
import { SourceChipRow } from "./SourceChips.ts"

export const ModernCircuitMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String }
})

export const ModernCircuitEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const ModernCircuitDef = Html.component({
  name: "ModernCircuitView",
  model: Schema.Struct({}),
  message: ModernCircuitMessage,
  events: ModernCircuitEvents
})

export const ModernCircuitView = ModernCircuitDef.make({
  init: () => ({}),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(ModernCircuitEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h) => {
    const openSource = (sourceId: string) =>
      ModernCircuitMessage.ClickedSource({ sourceId })

    return h.div.class("view-principe").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Régime 1 · Nationalisation & Circuit du Trésor (1945–1973)"),
          h.h2.children("Comment le Trésor bouclait son financement — et quel prix il payait"),
          h.p.class("section-sub").children(
            "Le « Circuit du Trésor » n'était pas une planche à billets sans règle : c'était un système de répression financière (planchers bancaires, correspondants captifs, crédit sélectif, contrôle des changes) qui tenait la dette basse au prix d'un bilan monétaire contraint par la balance des paiements."
          )
        ),
        h.div.class("chart-card").children(
          CircuitVsMarketSvg(h, openSource),
          h.p.class("inspector-note").children(
            "Cliquez sur n'importe quel bloc du schéma pour ouvrir la pièce primaire correspondante."
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Anatomie institutionnelle (1945–1967)"),
          h.h2.children("Les quatre rouages réels du modèle d'après-guerre")
        ),
        h.div.class("two-col").children(
          h.article.class("card").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("2 décembre 1945"),
              h.span.class("rivalry-stat").children("100 % capital État")
            ),
            h.h3.children("Nationalisation avec indemnisation sur 20 ans"),
            h.p.class("essay-p").children(
              "La loi n° 45-015 transfère la totalité des actions de la Banque de France à l'État au 1er janvier 1946 et nationalise les 4 grandes banques de dépôts. Les anciens actionnaires ne sont pas expropriés sans contrepartie : ils reçoivent quatre obligations nominatives à 3 % par action, amorties jusqu'au 1er janvier 1965."
            ),
            SourceChipRow(h, ["MOD-001", "MOD-002", "MOD-018"], openSource)
          ),
          h.article.class("card").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("1948–1967"),
              h.span.class("rivalry-stat").children("25 % → 20 % → 0 %")
            ),
            h.h3.children("Les planchers de bons du Trésor"),
            h.p.class("essay-p").children(
              "Dès septembre 1948, les banques doivent immobiliser 25 % de leurs dépôts en bons du Trésor en compte courant (ramenés à 20 % en janvier 1961). Double fonction : assurer la trésorerie de l'État à taux administré et geler la liquidité bancaire contre l'inflation. Supprimés dès 1967 par Michel Debré et Jean-Yves Haberer."
            ),
            SourceChipRow(h, ["MOD-003", "MOD-018"], openSource)
          ),
          h.article.class("card").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("1946–1984"),
              h.span.class("rivalry-stat").children("Crédit sélectif")
            ),
            h.h3.children("Conseil national du crédit & réescompte « hors plafond »"),
            h.p.class("essay-p").children(
              "Sous le Plan Monnet et le CNC, la Banque de France oriente le crédit vers les secteurs prioritaires (reconstruction, énergie, logement, exportations) via le réescompte du crédit à moyen terme mobilisable, tout en plafonnant le crédit non prioritaire. Comme l'a montré Éric Monnet, la politique monétaire opère par quantités bien plus que par le taux d'intérêt."
            ),
            SourceChipRow(h, ["MOD-002", "MOD-003", "MOD-018"], openSource)
          ),
          h.article.class("card").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("1949–2006"),
              h.span.class("rivalry-stat").children("Bilan = 13,2 % PIB")
            ),
            h.h3.children("Un bilan central cinq fois plus petit que sous QE"),
            h.p.class("essay-p").children(
              "Contre le cliché d'une « planche à billets effrénée », le Bulletin de la Banque de France n° 234 établit que le bilan total de la Banque n'a représenté en moyenne que 13,2 % du PIB de 1949 à 2006 — contre 68,2 % en juin 2020 sous le QE de la BCE. De plus, les gouverneurs (Baumgartner 1949–1960, Wormser 1969–1974) résistaient régulièrement aux demandes du gouvernement."
            ),
            SourceChipRow(h, ["MOD-016", "MOD-018"], openSource)
          )
        )
      ),

      // L'envers du circuit : les dévaluations
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("L'envers du Circuit · La sanction de la balance des paiements"),
          h.h2.children("Sept séquences de dévaluation entre 1945 et 1983"),
          h.p.class("section-sub").children(
            "Le financement administré et l'inflation ont allégé la dette publique, mais ils n'ont jamais aboli la contrainte extérieure : chaque surchauffe ou déficit commercial se soldait par une crise de devises et une dévaluation."
          )
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Date"),
                h.th.children("Épisode"),
                h.th.children("Ampleur"),
                h.th.children("Parité / repère"),
                h.th.children("Mécanisme")
              )
            ),
            h.tbody.children(
              ...DEVALUATIONS_1945_1983.map((d) =>
                h.tr
                  .on("click", openSource(d.sourceIds[0] ?? "MOD-003"))
                  .children(
                    h.td.class("mono").children(d.date),
                    h.td.children(h.strong.children(d.name)),
                    h.td.class("cell-accent", "mono").children(d.rate),
                    h.td.class("mono").children(d.parityNote),
                    h.td.children(d.context)
                  )
              )
            )
          )
        )
      )
    )
  }
})
