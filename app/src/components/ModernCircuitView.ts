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
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Coulisses américaines déclassifiées (1947–1971) · 23 FRUS, 3 CIA CREST & 4 FOMC"),
          h.h2.children("Du Plan Marshall à la guerre de l'or (1965–1968) puis à Camp David (15 août 1971)"),
          h.p.class("section-sub").children(
            "Sans les bulletins de Fouché, ce sont les câbles américains déclassifiés (FRUS, CIA, verbatim FOMC) qui livrent l'envers du décor — et réfutent au passage la légende du « cuirassé français vidant Fort Knox »."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-memoire").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("1965–1966 · Opération « Vide-Gousset »"),
              h.span.class("rivalry-stat").children("$1 485,1 M (~1 320 t d'or)")
            ),
            h.h3.children("La vraie guerre de l'or — et la fin du mythe du « cuirassé à Fort Knox »"),
            h.p.class("essay-p").children(
              "Entre 1965 et 1966, la Banque de France convertit $884,2 M puis $600,9 M en or auprès des États-Unis ($1 485,1 M au total), poussant Washington à étudier dès mars–juillet 1966 la rupture dollar-or (FRUS 1964–68 Vol. VIII, d99). Mais aucun cuirassé n'est allé à Fort Knox : l'or étranger était déposé à la Fed de New York et rapatrié discrètement par l'opération « Vide-Gousset » (ABF 1280200801 AR 411) via des cargos de la Compagnie générale transatlantique et des avions Air France (De Gaulle avait évoqué le croiseur Colbert, dissuadé par Giscard)."
            ),
            SourceChipRow(h, ["MOD-027"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Mai 1968 & 15 août 1971"),
              h.span.class("rivalry-stat").children("-$925 M d'or revendus aux USA")
            ),
            h.h3.children("L'humiliant retournement de Mai 1968 — puis la fin de Bretton Woods"),
            h.p.class("essay-p").children(
              "La crise de Mai 1968 renverse le rapport de force en quelques semaines : près de $3 Mds de réserves évaporés dès septembre (FRUS d203), tirage FMI de $885 M, paquets de secours à Bâle ($1,3 Md) et Bonn ($2 Mds), et revente nette de $600 M d'or au Trésor américain en 1968 puis $325 M en 1969 — soit 62,3 % des achats 1965–1966 restitués à Washington ! Trois ans plus tard, à Camp David (13–15 août 1971, FRUS 1969–76 Vol. III), Nixon ferme unilatéralement le guichet-or et ouvre l'ère des changes flottants."
            ),
            SourceChipRow(h, ["MOD-027", "MOD-003"], openSource)
          )
        )
      )
    )
  }
})
