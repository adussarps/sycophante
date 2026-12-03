import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  BDF_RESULTS_SERIES,
  DEBT_HOLDERS_2025
} from "../data/banqueDeFranceModern.ts"
import { BdfLossesSvg, DebtHoldersBarSvg } from "./ModernCharts.ts"
import { GradeBadge, SourceChipRow } from "./SourceChips.ts"

export const ModernEuroMessage = UiSchema.TaggedEnum({
  SelectedYear: { year: Schema.String },
  ClickedSource: { sourceId: Schema.String }
})

export const ModernEuroEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const ModernEuroDef = Html.component({
  name: "ModernEuroView",
  model: Schema.Struct({
    selectedYear: Schema.String
  }),
  message: ModernEuroMessage,
  events: ModernEuroEvents
})

export const ModernEuroView = ModernEuroDef.make({
  init: () => ({
    selectedYear: "2024"
  }),
  update: {
    SelectedYear: ($, { year }) => $.evolve({ selectedYear: year }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(ModernEuroEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const openSource = (sourceId: string) =>
      ModernEuroMessage.ClickedSource({ sourceId })
    const selected =
      BDF_RESULTS_SERIES.find((p) => p.year === model.selectedYear) ??
      BDF_RESULTS_SERIES[3]!

    return h.div.class("view-pole2").children(
      // 1. La preuve constitutionnelle du 3 août 1993
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Régime 3 · Maastricht (1992), Censure (3 août 1993) & Eurosystème (1999–2025)"),
          h.h2.children("L'acte juridique exact du transfert de souveraineté — prouvé par le Conseil constitutionnel"),
          h.p.class("section-sub").children(
            "Si 1973 est un mythe juridique, la séquence 1992–1994 est documentée par une pièce irréfutable : la décision n° 93-324 DC du 3 août 1993."
          )
        ),
        h.div.class("callout-rothschild").children(
          h.div.class("callout-head").children(
            h.span.class("badge", "badge-layer-trace").children("Trace primaire décisive"),
            h.strong.children("Décision n° 93-324 DC du 3 août 1993 — Le Conseil constitutionnel censure l'indépendance")
          ),
          h.blockquote.class("raw-excerpt-text").children(
            "« Considérant que la définition de la politique monétaire est un élément essentiel et indissociable de la politique économique générale dont la détermination et la conduite incombent au Gouvernement, sous la direction du Premier ministre [art. 20 et 21 de la Constitution] ; […] les dispositions de la loi, en tant qu'elles proscrivent toute instruction du Gouvernement, méconnaissent la compétence de celui-ci […] dès lors qu'elles ne peuvent être regardées comme résultant de l'application du Traité visé par l'article 88-2. »"
          ),
          h.p.children(
            "Parce que le Traité de Maastricht (ratifié en France à 51,04 % le 20 sept. 1992) n'était pas encore entré en vigueur en août 1993, la loi Balladur est partiellement censurée. Quatre mois plus tard (Maastricht en vigueur le 1er nov. 1993), la loi n° 93-1444 du 31 décembre 1993 rétablit mot pour mot l'indépendance au 1er janvier 1994 — date exacte où entre aussi en vigueur l'article 3 interdisant tout découvert ou prêt au Trésor."
          ),
          SourceChipRow(h, ["MOD-007", "MOD-008", "MOD-009"], openSource)
        )
      ),

      // 2. Art. 123 TFUE vs QE/PEPP et bataille juridique CJUE / Karlsruhe
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Le paradoxe de l'Eurosystème (2015–2022)"),
          h.h2.children("Interdiction du marché primaire (art. 123 TFUE), mais ~830 Md€ rachetés sur le secondaire")
        ),
        h.div.class("two-col").children(
          h.article.class("card").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("PSPP 2015–22 · PEPP 2020–22"),
              h.span.class("rivalry-stat").children("~830,4 Md€ (pic 2022)")
            ),
            h.h3.children("Le retour géant du bilan central"),
            h.p.class("essay-p").children(
              "En rachetant des titres publics français sur le marché secondaire (528,1 Md€ PSPP en avril 2022 + 302,3 Md€ PEPP en mars 2022 selon les séries CSV BCE), l'Eurosystème a contourné économiquement l'interdiction primaire : la charge d'intérêts française est tombée à 1,3–1,4 % du PIB (32,7 Md€) en 2020 malgré le choc Covid. Avec le QT, l'encours reflue vers ~640–650 Md€ fin 2025 (~597 Md€ oct. 2026)."
            ),
            SourceChipRow(h, ["MOD-010", "MOD-013", "MOD-015"], openSource)
          ),
          h.article.class("card").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("2015 · 2018 · 5 mai 2020"),
              h.span.class("rivalry-stat").children("CJUE vs Karlsruhe")
            ),
            h.h3.children("Une souveraineté sous surveillance judiciaire"),
            h.p.class("essay-p").children(
              "Dans Gauweiler (2015) et Weiss (2018), la CJUE valide OMT et PSPP sous des « garanties » anti-contournement. Le 5 mai 2020, la Cour constitutionnelle allemande (2 BvR 859/15) juge l'arrêt Weiss « incompréhensible » et met la BCE sous ultimatum de 3 mois. Preuve que ce parapluie reste supranational, conditionnel et politiquement révocable."
            ),
            SourceChipRow(h, ["MOD-010", "MOD-011"], openSource)
          )
        )
      ),

      // 3. Choc comptable 2023–2025 : Pertes record et apurement par l'or
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Rapports annuels Banque de France (2021–2025)"),
          h.h2.children("Le choc des pertes 2023–2024 — et comment le stock d'or apure 2025"),
          h.p.class("section-sub").children(
            "Lorsque la BCE porte son taux de dépôt à 4 %, la Banque de France rémunère massivement les réserves des banques commerciales au passif tout en détenant des OAT QE à taux bas à l'actif. Résultat : -12,4 Md€ (2023) puis -17,9 Md€ ordinaire (-7,7 Md€ net) en 2024, avant un apurement comptable en 2025 par reprise de la réserve or/devises (RRRODE)."
          )
        ),
        h.div.class("chart-card").children(
          h.div.class("chart-legend").children(
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-red").children(),
              "Résultat ordinaire avant FRG / RRRODE (Md€ · -12,4 en 2023 ; -17,9 en 2024)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-green").children(),
              "Résultat net après provisions / reprise RRRODE (Md€ · -7,7 en 2024 → +8,1 en 2025)"
            )
          ),
          BdfLossesSvg(h, BDF_RESULTS_SERIES, selected.year, (year) =>
            ModernEuroMessage.SelectedYear({ year })
          )
        ),
        h.div.class("inspector-card").children(
          h.div.class("inspector-head").children(
            h.div.children(
              h.span.class("inspector-kicker").children("Exercice comptable inspecté · Banque de France"),
              h.h3.class("inspector-title").children(`Exercice ${selected.year}`)
            ),
            GradeBadge(h, "primaire_lu")
          ),
          h.div.class("kpi-grid").children(
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Total du bilan BdF"),
              h.span.class("kpi-val").children(`${selected.balanceSheetBn.toLocaleString("fr-FR")} Md€`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Résultat ordinaire"),
              h.span
                .class("kpi-val", selected.ordinaryResultBn < 0 && "kpi-accent")
                .children(
                  `${selected.ordinaryResultBn > 0 ? "+" : ""}${selected.ordinaryResultBn.toFixed(1)} Md€`
                )
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Résultat net"),
              h.span
                .class("kpi-val", selected.netResultBn < 0 && "kpi-accent")
                .children(
                  `${selected.netResultBn > 0 ? "+" : ""}${selected.netResultBn.toFixed(1)} Md€`
                )
            ),
            selected.monetaryIncomeBn !== undefined &&
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Revenu monétaire net"),
                h.span.class("kpi-val", "kpi-accent").children(`${selected.monetaryIncomeBn.toFixed(1)} Md€`)
              )
          ),
          h.p.class("inspector-note").children(selected.note),
          SourceChipRow(h, selected.sourceIds, openSource)
        )
      ),

      // 4. Qui détient la dette négociable fin 2025 ?
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Agence France Trésor / Banque de France (2025)"),
          h.h2.children("Qui détient les 2 737 Md€ de dette négociable de l'État fin 2025 ?"),
          h.p.class("section-sub").children(
            "Avec le retrait progressif de la BCE (QT), la part des investisseurs non-résidents est remontée de 49,1 % (juin 2022) à 55,4 % au T2 2025 (55,1 % au T3 2025), et jusqu'à 80,8 % sur les bons à court terme (BTF)."
          )
        ),
        h.div.class("chart-card").children(
          DebtHoldersBarSvg(h, DEBT_HOLDERS_2025),
          h.div.class("audit-slice-list").children(
            ...DEBT_HOLDERS_2025.map((s) =>
              h.div.class("audit-slice").children(
                h.div.class("audit-slice-top").children(
                  h.span.class("audit-slice-name").children(
                    h.span
                      .class("swatch")
                      .attrs({ style: `background:${s.color}` })
                      .children(),
                    s.label
                  ),
                  h.span.class("mono").children(`${s.pct.toFixed(1)} %`)
                ),
                h.div.class("audit-slice-note").children(s.note)
              )
            )
          ),
          SourceChipRow(h, ["MOD-014", "MOD-015"], openSource)
        )
      )
    )
  }
})
