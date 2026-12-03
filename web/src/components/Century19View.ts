import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  CENTURY19_SERIES,
  CENTURY19_TURNINGS,
  CENTURY19_WEALTH
} from "../data/century19Data.ts"
import { Century19RentSvg } from "./Charts.ts"
import { GradeBadge, SourceChipRow } from "./SourceChips.ts"

export const Century19Message = UiSchema.TaggedEnum({
  SelectedYear: { year: Schema.String },
  ClickedSource: { sourceId: Schema.String }
})

export const Century19Events = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const Century19Def = Html.component({
  name: "Century19View",
  model: Schema.Struct({
    selectedYear: Schema.String
  }),
  message: Century19Message,
  events: Century19Events
})

export const Century19View = Century19Def.make({
  init: () => ({
    selectedYear: "1873"
  }),
  update: {
    SelectedYear: ($, { year }) => $.evolve({ selectedYear: year }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(Century19Events.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const openSource = (sourceId: string) =>
      Century19Message.ClickedSource({ sourceId })
    const selectYear = (year: string) => Century19Message.SelectedYear({ year })
    const selected =
      CENTURY19_SERIES.find((p) => p.year === model.selectedYear) ?? CENTURY19_SERIES[8]!

    return h.div.class("view-century19").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Pôle central · Le siècle du franc-or (1815–1914)"),
          h.h2.children("L'inversion de 1806 : l'État n'ordonne plus, il échange le privilège contre le crédit"),
          h.p.class("section-sub").children(
            "Entre 1815 et 1914, cinq régimes politiques défilent sans toucher à la définition métallique du franc germinal. L'action passe de 1 228 F à 6 880 F (oct. 1881) dans un siècle sans inflation — mais à partir de 1897, la IIIe République reprend jusqu'à un tiers du surplus par la redevance."
          )
        ),
        h.div.class("chart-card").children(
          h.div.class("chart-legend").children(
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-gold").children(),
              "Cours de l'action BdF en franc-or (axe gauche · pic 6 880 F en oct. 1881)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-green").children(),
              "Dividende net annuel / action (axe droit · record 350 F net en 1873)"
            )
          ),
          Century19RentSvg(h, CENTURY19_SERIES, selected.year, selectYear)
        ),
        h.div.class("inspector-card").children(
          h.div.class("inspector-head").children(
            h.div.children(
              h.span.class("inspector-kicker").children("Jalon inspecté · Série DFIH / JSFS (primaire lu)"),
              h.h3.class("inspector-title").children(`Année ${selected.year}`)
            ),
            GradeBadge(h, "primaire_lu")
          ),
          h.div.class("kpi-grid").children(
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Cours action (franc-or)"),
              h.span.class("kpi-val").children(`${selected.sharePriceF.toLocaleString("fr-FR")} F`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Dividende net / action"),
              h.span.class("kpi-val", "kpi-accent").children(`${selected.dividendNetF} F`)
            ),
            selected.holders !== undefined &&
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Actionnaires titulaires"),
                h.span.class("kpi-val").children(selected.holders)
              ),
            selected.goldBn !== undefined &&
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Encaisse-or"),
                h.span.class("kpi-val").children(`${selected.goldBn.toFixed(2)} Mds F`)
              )
          ),
          h.p.class("inspector-note").children(selected.event),
          SourceChipRow(h, selected.sourceIds, openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Quatre grands tournants (1848 · 1857 · 1870–74 · 1897)"),
          h.h2.children("Comment le privilège s'élargit à toute la France — puis comment l'État reprend sa part")
        ),
        h.div.class("two-col").children(
          ...CENTURY19_TURNINGS.map((tp) =>
            h.article.class("card", "card-memoire").children(
              h.div.class("rivalry-top").children(
                h.span.class("milestone-date").children(tp.year),
                h.span.class("rivalry-stat").children(tp.stat)
              ),
              h.h3.children(tp.title),
              h.p.class("essay-p").children(tp.body),
              h.p.class("doubt-next").children(
                h.strong.children("Qui gagne au troc : "),
                tp.whoGains
              ),
              SourceChipRow(h, tp.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.figure.class("pull-quote").children(
          h.blockquote.children(
            "« Située à la zone frontière des affaires des particuliers et de celles de la collectivité publique […] la contrainte de la convertibilité métallique sauve la monnaie, donc l'ordre social lui-même. »"
          ),
          h.figcaption.children("— Jean Bouvier (Annales ESC, 1988 & Vingtième Siècle, 1987) · L'autonomie relative de l'institution")
        ),
        h.div.class("essay-intro", "mt-16").children(
          h.p.children(
            "L'autonomie relative de la Banque de France entre 1815 et 1914 ne repose pas sur une magie abstraite, mais sur trois contraintes mesurables qui encadrent à la fois l'État et les régents : (1) la parité métallique du franc germinal (qui empêche d'imprimer sans encaisse) ; (2) les plafonds légaux d'émission votés par les Chambres (de 350 M en 1848 à 6,8 Mds en 1911) ; (3) les besoins d'avances exceptionnelles de l'État en crise (1848, 1870–71), qui offrent à la Banque le levier pour élargir son privilège."
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Richesse des participants (1815–1914) · Qui gave qui ?"),
          h.h2.children("Actionnaires, dynasties de régents et État républicain : le partage chiffré du siècle"),
          h.p.class("section-sub").children(
            "Le « gavage » se décompose en trois temps nets : rente tranquille (1815–1847), grand troc monopole/crédit culminant dans le jackpot de 1871–1874 (227,1 M de dividendes en 4 ans), puis reprise fiscale républicaine dès 1897 (18,13 M captés par l'État en 1913 ≈ 50 % des 36,50 M de dividendes nets)."
          )
        ),
        h.div.class("callout-plain", "mt-16").children(
          h.strong.children("Comment un levier de ×31 (1913) puis ×490 en nominal (1936) tient-il debout ? "),
          "Parce que le capital social des actionnaires (figé à 182,5 M F de 1857 à 1945) n'est pas ce qui couvre les billets : ce sont l'encaisse-or (3,52 Mds en 1913 ; 50–60 Mds en 1936) et les créances sur l'État qui les garantissent. Mais les profits du seigneuriage, eux, tombent dans la poche de ce capital fixe — jusqu'à rembourser 124 % du capital social en quatre ans de dividendes (1871–1874 : 227,1 M F en franc-or) avant que la IIIe République ne commence à reprendre sa part en 1897 puis ne nationalise en 1945."
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Participant / groupe"),
                h.th.children("Patrimoine ou gain documenté"),
                h.th.children("Statut"),
                h.th.children("Précision & limite")
              )
            ),
            h.tbody.children(
              ...CENTURY19_WEALTH.map((w) =>
                h.tr.on("click", openSource("BF-031")).children(
                  h.td.children(
                    h.strong.children(w.holder),
                    h.div.class("lr-note-loc").children(w.role)
                  ),
                  h.td.class("mono", "cell-accent").children(w.wealth),
                  h.td.children(GradeBadge(h, w.status)),
                  h.td.children(w.detail)
                )
              )
            )
          )
        ),
        SourceChipRow(h, ["BF-031", "BF-020", "P2-007"], openSource)
      )
    )
  }
})
