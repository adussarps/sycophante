import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import {
  BilletsVsPortefeuilleSvg,
  CapitalOrigin1800Svg,
  ConstraintSvgChart,
  DividendSvgChart,
  MoneyLeverageSvgChart,
  RenteVsShareSvg,
  SpecieRangeSvgChart
} from "./Charts.ts"
import { GradeBadge, SourceChipRow } from "./SourceChips.ts"

export const SeriesMessage = UiSchema.TaggedEnum({
  SelectedYear: { yearLabel: Schema.String },
  ClickedSource: { sourceId: Schema.String }
})

export const SeriesEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const SeriesDef = Html.component({
  name: "SeriesView",
  model: Schema.Struct({
    selectedYear: Schema.String
  }),
  message: SeriesMessage,
  events: SeriesEvents
})

export const SeriesView = SeriesDef.make({
  init: () => ({
    selectedYear: "1805"
  }),
  update: {
    SelectedYear: ($, { yearLabel }) => $.evolve({ selectedYear: yearLabel }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(SeriesEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const series = BANQUE_DE_FRANCE_INQUIRY.annualSeries
    const selected =
      series.find((p) => p.yearLabel === model.selectedYear) ?? series[5]!
    const selectYear = (yearLabel: string) =>
      SeriesMessage.SelectedYear({ yearLabel })
    const openSource = (sourceId: string) =>
      SeriesMessage.ClickedSource({ sourceId })

    return h.div.class("view-series").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Pôle 1 · Série chiffrée (16 exercices, An VIII – 1815)"),
          h.h2.children("L'indicateur de contrainte : escomptes commerciaux vs avances au Trésor"),
          h.p.class("section-sub").children(
            "Cliquez sur n'importe quelle année dans les graphiques SVG pour inspecter ses bilans, son niveau de preuve et ses sources brutes. Avertissement de Courtois (1881, p. 345) : avant 1820, les barres rouges constituent un plancher."
          )
        ),
        h.div.class("callout-plain").children(
          h.strong.children("En clair — qu'est-ce qu'une « avance au Trésor » ? "),
          "Le Trésor public (= la caisse de l'État) n'imprime plus ses propres billets depuis la banqueroute des assignats (1796). Pour payer l'armée avant que les impôts ne rentrent, il remet des reconnaissances de dette à la Banque de France, qui lui avance ses propres billets en papier contre un intérêt (4–6 % sous l'Empire, ramené à 0,2 % en juin 1936)."
        ),
        h.div.class("chart-card").children(
          h.div.class("chart-legend").children(
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-commercial").children(),
              "Escomptes « commerce » Paris (M F)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-treasury").children(),
              "Avances au Trésor (M F — plancher)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-gold").children(),
              "Ratio Trésor / Escomptes (%)"
            ),
            h.span.class("chart-leg-note").children("Points sous années : vert = primaire lu · bleu = mixte · or = secondaire")
          ),
          ConstraintSvgChart(h, series, selected.yearLabel, selectYear)
        ),
        h.div.class("inspector-card").children(
          h.div.class("inspector-head").children(
            h.div.children(
              h.span.class("inspector-kicker").children(`Exercice inspecté · ${selected.regime}`),
              h.h3.class("inspector-title").children(`${selected.exercise} (${selected.yearLabel})`)
            ),
            GradeBadge(h, selected.grade)
          ),
          h.div.class("kpi-grid").children(
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Escomptes Paris"),
              h.span.class("kpi-val").children(`${selected.commercialDiscountsM.toFixed(1)} M F`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Avances au Trésor"),
              h.span.class("kpi-val", "kpi-accent").children(`${selected.treasuryAdvancesM.toFixed(1)} M F`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Ratio Trésor / Escomptes"),
              h.span.class("kpi-val", "kpi-accent").children(`${selected.ratioPct.toFixed(1)} %`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Encaisse min / max"),
              h.span.class("kpi-val").children(`${selected.specieMinM} / ${selected.specieMaxM} M F`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Dividende annuel"),
              h.span.class("kpi-val").children(`${selected.dividendF} F (${selected.dividendAnnualizedPct.toFixed(1)} %)`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Capital statutaire"),
              h.span.class("kpi-val").children(`${selected.capitalNominalM} M F`)
            )
          ),
          h.p.class("inspector-note").children(selected.note),
          selected.capitalNote !== undefined &&
            h.p.class("inspector-cap-note").children(
              h.strong.children("Précision sur le capital réel : "),
              selected.capitalNote
            ),
          SourceChipRow(h, selected.sourceIds, openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Bilan des actionnaires · 1 235 F de dividendes en 15,5 ans (~7,97 %/an)"),
          h.h2.children("Rendement annuel de l'action face au plancher 6 % et à la rente 5 %"),
          h.p.class("section-sub").children(
            "Le rendement recule après le plafond de 1803 et la dilution à 90 M en 1806, mais bat durablement la rente 5 % consolidés à partir de 1807 et reste protégé par le plancher garanti à 6 % (art. 21, 1808) même en 1814."
          )
        ),
        h.div.class("chart-card").children(
          DividendSvgChart(h, series, selected.yearLabel, selectYear)
        ),
        h.div.class("callout-rothschild").children(
          h.div.class("callout-head").children(
            h.span.class("badge", "badge-verdict-confirme").children("Et après 1815 ? Un siècle sans inflation (1815–1914)"),
            h.strong.children("Peu importe les régimes, passé 1815 la rente en franc-or s'envole à vitesse grand V")
          ),
          h.p.children(
            "De 1803 à août 1914, la définition métallique du franc germinal (5 g d'argent / 0,3225 g d'or) ne change pas pendant 111 ans et les prix sont globalement stables (voire en baisse de 1815 à 1848). Pendant que défilent Restauration, Monarchie de Juillet, IIe République, Second Empire et IIIe République, l'action de la Banque passe de 1 228 F (1815) à 2 225 F (1825), 3 890 F (1845) puis jusqu'à ~6 800 F au pic du XIXe siècle, tout en versant 64 à 133 F/an en or/argent stable (Fournier de Flaix, JSSP 1880). C'est l'âge d'or de la rente bourgeoise — jusqu'au choc de 1914 qui détruit 99,95 % de la valeur-or du franc au XXe siècle."
          ),
          SourceChipRow(h, ["BF-020", "BF-004"], openSource)
        ),
        h.div.class("section-head", "sub-chart-head").children(
          h.div.class("kicker").children("Qui met vraiment l'argent sur la table en 1800 ?"),
          h.h3.children("Au démarrage (An VIII), l'État apporte 65,9 % des actions libérées — pas les banquiers"),
          h.p.class("section-sub").children(
            "Sur les 30 M F affichés par les statuts du 13 févr. 1800, seules 7 590 actions (7,59 M F) participent au 1er dividende : 5 000 sont payées par la Caisse d'amortissement (cautionnements publics, arrêté du 28 nivôse). L'État amorce la pompe, puis revend ses parts avec bénéfice en 1802."
          )
        ),
        h.div.class("chart-card").children(
          CapitalOrigin1800Svg(h, openSource),
          SourceChipRow(h, ["BF-001", "BF-020", "POL-001"], openSource)
        ),
        h.div.class("section-head", "sub-chart-head").children(
          h.div.class("kicker").children("« Argent gratuit » vs contrainte métallique (1800–1815)"),
          h.h3.children("Que veut dire « 66× » en sept. 1805 ? 66 F de billets papier pour 1 seul franc d'espèces dans le coffre"),
          h.p.class("section-sub").children(
            "En temps normal, une banque prudente reste entre 2× et 4× (2 à 4 F de billets papier pour 1 F d'or ou d'argent en cave). En sept. 1805, il circule 79 M F de billets contre seulement 1,2 M F de pièces dans le coffre (79 ÷ 1,2 ≈ 66×) : il suffit que 2 % des porteurs viennent réclamer des écus le même jour pour vider la banque."
          )
        ),
        h.div.class("chart-card").children(
          MoneyLeverageSvgChart(h, series, selected.yearLabel, selectYear),
          SourceChipRow(h, ["BF-001", "BF-017", "POL-002", "BF-020"], openSource)
        ),
        h.div.class("section-head", "sub-chart-head").children(
          h.div.class("kicker").children("Expansion monétaire · Billets en circulation vs Portefeuille (1800–1815)"),
          h.h3.children("Comment le billet du franc germinal conquiert Paris (23 M → 134 M en 1812) puis s'effondre en 1814"),
          h.p.class("section-sub").children(
            "Ligne verte : circulation maximale de billets (M F). Pointillés bleus : portefeuille d'escompte maximal (M F). En 1812, la circulation (134 M) décroche complètement du portefeuille commercial (42 M) sous l'effet des avances permanentes à l'État."
          )
        ),
        h.div.class("chart-card").children(
          BilletsVsPortefeuilleSvg(h, series, selected.yearLabel, selectYear),
          SourceChipRow(h, ["BF-020", "BF-019"], openSource)
        ),
        h.div.class("section-head", "sub-chart-head").children(
          h.div.class("kicker").children("Confiance souveraine vs Bourse · Rente 5 % consolidés et Action BdF (1799–1815)"),
          h.h3.children("La rente d'État passe de 7 F (1799) à 93,4 F (août 1807), tandis que l'action BdF encaisse la capture de mai 1806 (1 078 F)"),
          h.p.class("section-sub").children(
            "Pointillés bleus (axe gauche) : cours attestés de la rente 5 % consolidés. Ligne or (axe droit) : cours attestés de l'action Banque de France (nominal 1 000 F). Point rouge : chute à 1 077,50 F le 8 mai 1806 relevée dans Fouché (n° 1094) cinq jours avant le discours apaisant de Crétet."
          )
        ),
        h.div.class("chart-card").children(
          RenteVsShareSvg(h, openSource),
          SourceChipRow(h, ["POL-002", "BF-020", "BF-016"], openSource)
        ),
        h.div.class("section-head", "sub-chart-head").children(
          h.div.class("kicker").children("Thermomètre de liquidité · Encaisse métallique min / max"),
          h.h3.children("Les deux effondrements de l'encaisse : 1,2 M F en sept. 1805 et 5 M F en 1814")
        ),
        h.div.class("chart-card").children(
          SpecieRangeSvgChart(h, series, selected.yearLabel, selectYear)
        ),
        h.div.class("shareholders-box").children(
          h.h3.children("Qui détient les actions fin 1808 ? (Registre d'émargements 2e sem. 1808, Bergeron / Plessis)"),
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Rang"),
                h.th.children("Actionnaire"),
                h.th.children("Qualité"),
                h.th.children("Titres"),
                h.th.children("Part"),
                h.th.children("Observation")
              )
            ),
            h.tbody.children(
              ...BANQUE_DE_FRANCE_INQUIRY.shareholders1808.map((row) =>
                h.tr.children(
                  h.td.class("mono").children(row.rank),
                  h.td.children(h.strong.children(row.holder)),
                  h.td.children(row.role),
                  h.td.class("mono").children(row.shares),
                  h.td.class("mono").children(row.sharePct),
                  h.td.children(row.note)
                )
              )
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Tableau brut consolidé (1800–1815)"),
          h.h2.children("Les 16 exercices année par année")
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Exercice"),
                h.th.children("Escomptes (M F)"),
                h.th.children("Avances Trésor (M F)"),
                h.th.children("Ratio"),
                h.th.children("Encaisse min/max"),
                h.th.children("Dividende (F)"),
                h.th.children("Cours haut"),
                h.th.children("Statut")
              )
            ),
            h.tbody.children(
              ...series.map((pt) =>
                h.tr
                  .class(pt.yearLabel === selected.yearLabel && "is-row-selected")
                  .on("click", selectYear(pt.yearLabel))
                  .children(
                    h.td.children(h.strong.children(pt.exercise)),
                    h.td.class("mono").children(pt.commercialDiscountsM.toFixed(1)),
                    h.td.class("mono", "cell-accent").children(pt.treasuryAdvancesM.toFixed(1)),
                    h.td.class("mono").children(`${pt.ratioPct.toFixed(1)} %`),
                    h.td.class("mono").children(`${pt.specieMinM} / ${pt.specieMaxM}`),
                    h.td.class("mono").children(`${pt.dividendF}`),
                    h.td.class("mono").children(pt.shareHighF !== undefined ? `${pt.shareHighF} F` : "—"),
                    h.td.children(GradeBadge(h, pt.grade))
                  )
              )
            )
          )
        )
      )
    )
  }
})
