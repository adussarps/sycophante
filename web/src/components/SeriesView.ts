import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import { CRASH_1805_STEPS } from "../data/century19Data.ts"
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

const ChartLens = Schema.Literals(["contrainte", "monnaie", "actionnaires"])
type ChartLens = typeof ChartLens.Type

export const SeriesMessage = UiSchema.TaggedEnum({
  SelectedYear: { yearLabel: Schema.String },
  SelectedLens: { lens: ChartLens },
  ClickedSource: { sourceId: Schema.String }
})

export const SeriesEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const SeriesDef = Html.component({
  name: "SeriesView",
  model: Schema.Struct({
    selectedYear: Schema.String,
    lens: ChartLens
  }),
  message: SeriesMessage,
  events: SeriesEvents
})

export const SeriesView = SeriesDef.make({
  init: () => ({
    selectedYear: "An XIII",
    lens: "contrainte" as ChartLens
  }),
  update: {
    SelectedYear: ($, { yearLabel }) => $.evolve({ selectedYear: yearLabel }),
    SelectedLens: ($, { lens }) => $.evolve({ lens }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(SeriesEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const inq = BANQUE_DE_FRANCE_INQUIRY
    const series = inq.annualSeries
    const selected =
      series.find((p) => p.yearLabel === model.selectedYear) ?? series[5]!
    const openSource = (sourceId: string) =>
      SeriesMessage.ClickedSource({ sourceId })
    const selectYear = (yearLabel: string) =>
      SeriesMessage.SelectedYear({ yearLabel })

    return h.div.class("view-series").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Pôle 1 · Série chiffrée 1800–1815 (16 exercices)"),
          h.h2.children("Escomptes, avances au Trésor, levier métallique et rente des actionnaires"),
          h.p.class("section-sub").children(
            "Choisissez un angle de lecture (2 à 3 graphiques par vue pour éviter la surcharge) puis cliquez sur n'importe quelle année pour inspecter ses bilans et ses sources brutes."
          )
        ),
        h.div.class("lens-tabs").children(
          ...([
            ["contrainte", "1. Contrainte d'État & Levier 66×"],
            ["monnaie", "2. Billets, Bourse & Encaisse métal"],
            ["actionnaires", "3. Dividendes, Capital 1800 & Rente post-1815"]
          ] as const).map(([id, label]) =>
            h.button
              .class("lens-tab", model.lens === id && "is-active")
              .attrs({ type: "button" })
              .on("click", SeriesMessage.SelectedLens({ lens: id }))
              .children(label)
          )
        ),

        model.lens === "contrainte" &&
          h.div.children(
            h.div.class("callout-plain").children(
              h.strong.children("En clair — qu'est-ce qu'une « avance au Trésor » ? "),
              "Le Trésor public (= la caisse de l'État) n'imprime plus ses propres billets depuis la banqueroute des assignats (1796). Pour payer l'armée avant que les impôts ne rentrent, il remet des reconnaissances de dette à la Banque de France, qui lui avance ses propres billets en papier contre un intérêt (4–6 % sous l'Empire, ramené à 0,2 % en juin 1936)."
            ),
            h.div.class("chart-card").children(
              h.div.class("chart-legend").children(
                h.span.class("chart-leg-item").children(
                  h.span.class("swatch", "swatch-commercial").children(),
                  "Escomptes au commerce (M F)"
                ),
                h.span.class("chart-leg-item").children(
                  h.span.class("swatch", "swatch-treasury").children(),
                  "Avances au Trésor (plancher, M F)"
                ),
                h.span.class("chart-leg-item").children(
                  h.span.class("swatch", "swatch-gold").children(),
                  "Ratio Trésor / Escomptes (% · 1814 = 317 %)"
                )
              ),
              ConstraintSvgChart(h, series, selected.yearLabel, selectYear)
            ),
            h.div.class("section-head", "sub-chart-head").children(
              h.div.class("kicker").children("« Argent gratuit » vs contrainte métallique"),
              h.h3.children("Que veut dire « 66× » en sept. 1805 ? 66 F de billets papier pour 1 F d'espèces en cave"),
              h.p.class("section-sub").children(
                "En temps normal, une banque prudente reste entre 2× et 4×. À 66× (79 M de billets / 1,2 M de métal le 23 sept. 1805), il suffit que 2 % des porteurs viennent réclamer des écus le même jour pour vider la caisse."
              )
            ),
            h.div.class("chart-card").children(
              MoneyLeverageSvgChart(h, series, selected.yearLabel, selectYear),
              SourceChipRow(h, ["BF-001", "BF-017", "POL-002", "BF-020"], openSource)
            ),
            h.div.class("section-head", "sub-chart-head").children(
              h.div.class("kicker").children("Décryptage pas à pas · Les banqueroutes de 1805–1806"),
              h.h3.children("Pourquoi Récamier, Desprez et Ouvrard ont sauté : un krach de liquidité en 4 temps"),
              h.p.class("section-sub").children(
                "Des promesses lointaines (impôts futurs + piastres coincées au Mexique) financées par du crédit très court, puis broyées en tenaille entre la coupure votée par Delessert (8 nov. 1805) et la saisie impériale (27 janv. – 6 avr. 1806)."
              )
            ),
            h.div.class("force-timeline").children(
              ...CRASH_1805_STEPS.map((st) =>
                h.article.class("force-step-card").children(
                  h.div.class("force-step-head").children(
                    h.span.class("force-step-num").children(st.step),
                    h.span.class("milestone-date").children(st.date)
                  ),
                  h.h3.children(st.title),
                  h.p.class("essay-p").children(st.body),
                  SourceChipRow(h, st.sourceIds, openSource)
                )
              )
            )
          ),

        model.lens === "monnaie" &&
          h.div.children(
            h.div.class("section-head", "sub-chart-head").children(
              h.div.class("kicker").children("Expansion monétaire · Billets vs Portefeuille (1800–1815)"),
              h.h3.children("Le billet du franc germinal passe de 23 M à 134 M (1812) puis s'effondre en 1814")
            ),
            h.div.class("chart-card").children(
              BilletsVsPortefeuilleSvg(h, series, selected.yearLabel, selectYear),
              SourceChipRow(h, ["BF-020", "BF-019"], openSource)
            ),
            h.div.class("section-head", "sub-chart-head").children(
              h.div.class("kicker").children("Confiance souveraine vs Bourse"),
              h.h3.children("Rente 5 % (7 F → 93,4 F) face au cours de l'action BdF (chute à 1 078 F le 8 mai 1806)")
            ),
            h.div.class("chart-card").children(
              RenteVsShareSvg(h, openSource),
              SourceChipRow(h, ["POL-002", "BF-020", "BF-016"], openSource)
            ),
            h.div.class("section-head", "sub-chart-head").children(
              h.div.class("kicker").children("Thermomètre de liquidité"),
              h.h3.children("Encaisse métallique min / max : les deux effondrements (1,2 M en 1805 · 5 M en 1814)")
            ),
            h.div.class("chart-card").children(
              SpecieRangeSvgChart(h, series, selected.yearLabel, selectYear)
            )
          ),

        model.lens === "actionnaires" &&
          h.div.children(
            h.div.class("section-head", "sub-chart-head").children(
              h.div.class("kicker").children("Rendement des actionnaires (1800–1815)"),
              h.h3.children("Le dividende baisse après le monopole de 1803 — mais est garanti à 6 % en 1808")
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
                "De 1803 à août 1914, la définition métallique du franc germinal (5 g d'argent / 0,3225 g d'or) ne change pas pendant 111 ans et les prix restent globalement stables. L'action passe de 1 228 F (1815) à 2 225 F (1825), 3 890 F (1845) puis ~6 800 F, tout en versant 64 à 133 F/an en or/argent stable (Fournier de Flaix, JSSP 1880)."
              ),
              SourceChipRow(h, ["BF-020", "BF-004"], openSource)
            ),
            h.div.class("section-head", "sub-chart-head").children(
              h.div.class("kicker").children("Qui met vraiment l'argent sur la table en 1800 ?"),
              h.h3.children("Au démarrage (An VIII), l'État apporte 65,9 % des actions libérées")
            ),
            h.div.class("chart-card").children(
              CapitalOrigin1800Svg(h, openSource),
              SourceChipRow(h, ["BF-001", "BF-020", "POL-001"], openSource)
            )
          ),

        h.div.class("inspector-card", "mt-16").children(
          h.div.class("inspector-head").children(
            h.div.children(
              h.span.class("inspector-kicker").children(`Exercice inspecté · ${selected.exercise}`),
              h.h3.class("inspector-title").children(selected.yearLabel)
            ),
            GradeBadge(h, selected.grade)
          ),
          h.div.class("kpi-grid").children(
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Escomptes commerce"),
              h.span.class("kpi-val").children(`${selected.commercialDiscountsM.toFixed(1)} M F`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Avances au Trésor"),
              h.span.class("kpi-val", "kpi-accent").children(`${selected.treasuryAdvancesM.toFixed(1)} M F`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Ratio Trésor / Esc."),
              h.span.class("kpi-val", selected.ratioPct >= 50 && "kpi-accent").children(`${selected.ratioPct.toFixed(1)} %`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Encaisse min / max"),
              h.span.class("kpi-val").children(`${selected.specieMinM} / ${selected.specieMaxM} M F`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Billets max"),
              h.span.class("kpi-val").children(`${selected.notesMaxM} M F`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Dividende / action"),
              h.span.class("kpi-val").children(`${selected.dividendF.toFixed(2)} F (${selected.dividendAnnualizedPct.toFixed(1)} %)`)
            )
          ),
          h.p.class("inspector-note").children(selected.note),
          selected.capitalNote !== undefined &&
            h.p.class("inspector-cap-note").children(
              h.strong.children("Capital : "),
              `${selected.capitalNominalM} M F (${selected.capitalNote})`
            ),
          SourceChipRow(h, selected.sourceIds, openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Qui possède la Banque fin 1808 ? · Donnée de seconde main à contrôler au SPAHI"),
          h.h2.children("D'après Bergeron (1978) et Plessis (2000), Napoléon serait le 3e actionnaire (1 000 actions) et les dirigeants pèseraient ~6,7 %"),
          h.p.class("section-sub").children(
            "Rigueur de la preuve : ce classement nominatif provient du registre d'émargements du 2e semestre 1808 cité par Louis Bergeron et Alain Plessis — registre que nous n'avons pas encore ouvert directement en salle de lecture au SPAHI (statut : secondaire_a_verifier)."
          )
        ),
        h.div.class("shareholders-box").children(
          h.div.class("inspector-head").children(
            h.span.class("mono").children("Source intermédiaire : Bergeron (1978) & Plessis (2000) d'après registre d'émargements 2e sem. 1808"),
            GradeBadge(h, "secondaire_a_verifier")
          ),
          h.div.class("table-scroll").children(
            h.table.class("data-table").children(
              h.thead.children(
                h.tr.children(
                  h.th.children("Rang / Actionnaire"),
                  h.th.children("Actions"),
                  h.th.children("Statut & note critique")
                )
              ),
              h.tbody.children(
                ...inq.shareholders1808.map((s) =>
                  h.tr.children(
                    h.td.children(h.strong.children(`${s.rank} — ${s.holder}`)),
                    h.td.class("mono").children(s.shares),
                    h.td.children(s.note)
                  )
                )
              )
            )
          ),
          SourceChipRow(h, ["BF-029", "ARC-003", "BF-019", "BF-004"], openSource)
        )
      )
    )
  }
})
