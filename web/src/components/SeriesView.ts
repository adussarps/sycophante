import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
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
    const maxFlow = 720
    const maxDiv = 12
    const openSource = (sourceId: string) =>
      SeriesMessage.ClickedSource({ sourceId })

    return h.div.class("view-series").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Série chiffrée · 16 exercices (An VIII – 1815)"),
          h.h2.children("L'indicateur : escomptes commerciaux vs avances au Trésor"),
          h.p.class("section-sub").children(
            "Cliquez sur une année pour inspecter l'exercice, son niveau de preuve et ses sources. Avertissement de Courtois (1881, p. 345) : avant 1820, une partie des effets publics reste logée dans les escomptes « commerciaux » — les barres rouges sont donc un plancher."
          )
        ),
        h.div.class("chart-card").children(
          h.div.class("chart-legend").children(
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-commercial").children(),
              "Escomptes « commerce » Paris (M F)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-treasury").children(),
              "Avances directes au Trésor (M F — plancher)"
            ),
            h.span.class("chart-leg-note").children("Cliquez une colonne pour inspecter")
          ),
          h.div.class("bar-chart").children(
            ...series.map((pt) => {
              const isSelected = pt.yearLabel === selected.yearLabel
              const hComm = Math.max(2, Math.round((pt.commercialDiscountsM / maxFlow) * 100))
              const hTreas = Math.max(2, Math.round((pt.treasuryAdvancesM / maxFlow) * 100))
              return h.button
                .class("bar-col", isSelected && "is-selected")
                .attrs({
                  type: "button",
                  title: `${pt.exercise} (${pt.yearLabel}) : Escomptes ${pt.commercialDiscountsM} M F, Avances Trésor ${pt.treasuryAdvancesM} M F (${pt.ratioPct} %)`
                })
                .on("click", SeriesMessage.SelectedYear({ yearLabel: pt.yearLabel }))
                .children(
                  h.div.class("bar-ratio").children(`${Math.round(pt.ratioPct)}%`),
                  h.div.class("bar-pair").children(
                    h.div
                      .class("bar", "bar-commercial")
                      .attrs({ style: `height: ${hComm}%` })
                      .children(),
                    h.div
                      .class("bar", "bar-treasury")
                      .attrs({ style: `height: ${hTreas}%` })
                      .children()
                  ),
                  h.div.class("bar-label").children(pt.yearLabel),
                  h.div
                    .class("bar-grade-dot", `dot-${pt.grade}`)
                    .attrs({ title: pt.grade })
                    .children()
                )
            })
          )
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
          h.div.class("kicker").children("Bilan des actionnaires · Rendement et propriété (1800–1815)"),
          h.h2.children("Ce que rapporte une action de 1 000 F : 1 235 F en 15,5 ans (~7,97 %/an)"),
          h.p.class("section-sub").children(
            "Le rendement baisse après 1803–1806 (plafond de 1803 puis dilution à 90 M), mais le plancher statutaire à 6 % (décret 1808, art. 21) protège l'actionnaire même lors de l'invasion de 1814. Ligne pointillée : plancher garanti de 6 %."
          )
        ),
        h.div.class("chart-card").children(
          h.div.class("div-chart").children(
            h.div
              .class("div-floor-line")
              .attrs({ style: `bottom: ${Math.round((6 / maxDiv) * 100)}%` })
              .children(h.span.class("div-floor-tag").children("Plancher statutaire 6 % (1808)")),
            ...series.map((pt) => {
              const isSelected = pt.yearLabel === selected.yearLabel
              const hPct = Math.round((pt.dividendAnnualizedPct / maxDiv) * 100)
              return h.button
                .class("div-col", isSelected && "is-selected")
                .attrs({ type: "button" })
                .on("click", SeriesMessage.SelectedYear({ yearLabel: pt.yearLabel }))
                .children(
                  h.div.class("bar-ratio").children(`${pt.dividendAnnualizedPct.toFixed(1)}%`),
                  h.div.class("div-bar-wrap").children(
                    h.div
                      .class("bar", "bar-dividend")
                      .attrs({ style: `height: ${hPct}%` })
                      .children()
                  ),
                  h.div.class("bar-label").children(pt.yearLabel)
                )
            })
          )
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
                  .on("click", SeriesMessage.SelectedYear({ yearLabel: pt.yearLabel }))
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
