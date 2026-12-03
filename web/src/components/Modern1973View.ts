import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  LAW_1973_COMPARISON,
  MODERN_DEBT_SERIES
} from "../data/banqueDeFranceModern.ts"
import { ModernDebtAndInterestSvg } from "./ModernCharts.ts"
import { GradeBadge, SourceChipRow, VerdictBadge } from "./SourceChips.ts"

export const Modern1973Message = UiSchema.TaggedEnum({
  SelectedYear: { year: Schema.String },
  ClickedSource: { sourceId: Schema.String }
})

export const Modern1973Events = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const Modern1973Def = Html.component({
  name: "Modern1973View",
  model: Schema.Struct({
    selectedYear: Schema.String
  }),
  message: Modern1973Message,
  events: Modern1973Events
})

export const Modern1973View = Modern1973Def.make({
  init: () => ({
    selectedYear: "1996"
  }),
  update: {
    SelectedYear: ($, { year }) => $.evolve({ selectedYear: year }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(Modern1973Events.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const openSource = (sourceId: string) =>
      Modern1973Message.ClickedSource({ sourceId })
    const selected =
      MODERN_DEBT_SERIES.find((p) => p.year === model.selectedYear) ??
      MODERN_DEBT_SERIES[10]!

    return h.div.class("view-series").children(
      // Section 1 : Autopsie sur texte verbatim de la loi du 3 janvier 1973
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Autopsie sur pièces · Loi n° 73-7 & Convention du 17 sept. 1973"),
          h.h2.children("Le procès de « la loi Pompidou-Giscard » du 3 janvier 1973"),
          h.p.class("section-sub").children(
            "Le récit le plus répandu sur Internet attribue la dette française à l'article 25 de la loi du 3 janvier 1973. Il suffit d'ouvrir le texte intégral sur Légifrance (art. 19, 24 et 25) et le Rapport Sénat n° 90 (convention du 17 septembre 1973) pour mesurer l'écart exact."
          )
        ),
        h.div.class("callout-rothschild").children(
          h.div.class("callout-head").children(
            h.span.class("badge", "badge-verdict-refute").children("Écart verbatim établi"),
            h.strong.children("Pourquoi citer l'art. 25 sans l'art. 19 inverse le texte")
          ),
          h.p.children(
            "L'article 25 interdit seulement au Trésor d'être « présentateur de ses propres effets à l'escompte » (règle déjà en vigueur depuis 1936). Mais six articles plus haut, l'article 19 maintient explicitement les avances et prêts directs de la Banque à l'État — et la convention du 17 septembre 1973 fixe immédiatement un plafond de 20,5 milliards de francs dont 10,5 milliards à taux zéro, majoré automatiquement par les pertes de change du FSC."
          ),
          SourceChipRow(h, ["MOD-004", "MOD-005", "MOD-018"], openSource)
        ),
        h.div.class("two-col").children(
          ...LAW_1973_COMPARISON.map((row) =>
            h.article.class("card").children(
              h.div.class("milestone-head").children(
                h.span.class("milestone-date").children(row.articleRef),
                VerdictBadge(h, row.verdict)
              ),
              h.h3.children(row.claim),
              h.blockquote.class("raw-excerpt-text").children(row.textQuote),
              h.p.class("inspector-note").children(row.gap),
              SourceChipRow(h, row.sourceIds, openSource)
            )
          )
        )
      ),

      // Section 2 : Graphique Dette & Charge d'intérêts 1950–2025
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Séries longues INSEE / Eurostat / FIPECO (1950–2025)"),
          h.h2.children("Quand la dette et la charge d'intérêts décollent-elles vraiment ?"),
          h.p.class("section-sub").children(
            "Cinq à sept ans après 1973, la dette stagne encore à 21,1–21,4 % du PIB. Le vrai décrochage débute dans les années 1980 (choc de taux réels Volcker, déficits primaires, mise en marché) ; puis l'euro et le QE divisent la charge d'intérêts par deux entre 1996 et 2020 avant le rebond brutal de 2023–2025."
          )
        ),
        h.div.class("chart-card").children(
          h.div.class("chart-legend").children(
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-gold").children(),
              "Dette publique au sens de Maastricht (% PIB, axe gauche · 21,4 % en 1978 → 115,7 % fin 2025)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-red").children(),
              "Charge d'intérêts APU (% PIB, axe droit · pic 3,8 % en 1996 → creux 1,4 % en 2020 → 2,2 % en 2025)"
            )
          ),
          ModernDebtAndInterestSvg(h, MODERN_DEBT_SERIES, selected.year, (year) =>
            Modern1973Message.SelectedYear({ year })
          )
        ),
        h.div.class("inspector-card").children(
          h.div.class("inspector-head").children(
            h.div.children(
              h.span.class("inspector-kicker").children("Point inspecté · Cliquer une année sur la courbe"),
              h.h3.class("inspector-title").children(`Année ${selected.year}`)
            ),
            GradeBadge(h, selected.grade)
          ),
          h.div.class("kpi-grid").children(
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Dette publique / PIB"),
              h.span.class("kpi-val").children(`${selected.debtPctGdp.toFixed(1)} %`)
            ),
            selected.debtBnEur !== undefined &&
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Encours Maastricht"),
                h.span.class("kpi-val").children(`${selected.debtBnEur.toLocaleString("fr-FR")} Md€`)
              ),
            selected.interestPctGdp !== undefined &&
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Charge d'intérêts / PIB"),
                h.span.class("kpi-val", "kpi-accent").children(`${selected.interestPctGdp.toFixed(1)} %`)
              )
          ),
          h.p.class("inspector-note").children(selected.event),
          SourceChipRow(h, selected.sourceIds, openSource)
        )
      ),

      // Section 3 : Le Big Bang Bérégovoy (1984–1990)
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("La vraie bascule financière · Bercy (1984–1990)"),
          h.h2.children("Comment le Trésor français a lui-même construit l'ordre de la dette de marché")
        ),
        h.div.class("rivalry-grid").children(
          h.article.class("card").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("24 janv. 1984"),
              h.span.class("rivalry-stat").children("Loi bancaire")
            ),
            h.h3.children("Abrogation du cadre de 1945"),
            h.p.class("essay-p").children(
              "L'article 94 de la loi n° 84-46 abroge l'essentiel de la loi du 2 décembre 1945 (hormis la propriété publique) et consacre la banque universelle, préparant le décloisonnement complet du crédit."
            ),
            SourceChipRow(h, ["MOD-006"], openSource)
          ),
          h.article.class("card").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("1985–1986"),
              h.span.class("rivalry-stat").children("OAT · MATIF")
            ),
            h.h3.children("Standardisation & liquidité internationale"),
            h.p.class("essay-p").children(
              "Sous Pierre Bérégovoy (avec Jean-Charles Naouri et Jean-Claude Trichet), le Trésor crée les Obligations Assimilables du Trésor (1985), ouvre le marché monétaire à tous les opérateurs et lance le MATIF (fév. 1986) autour de l'emprunt d'État 10 ans."
            ),
            SourceChipRow(h, ["MOD-006", "MOD-018"], openSource)
          ),
          h.article.class("card").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("1987–1990"),
              h.span.class("rivalry-stat").children("SVT · Changes libres")
            ),
            h.h3.children("Spécialistes en Valeurs du Trésor & fin des contrôles"),
            h.p.class("essay-p").children(
              "Création du club des banques primaires SVT (1987) inspiré des primary dealers américains, suppression définitive de l'encadrement du crédit (1er janv. 1987), puis levée totale du contrôle des changes (1er janv. 1990). La dette publique française devient un produit financier mondialisé."
            ),
            SourceChipRow(h, ["MOD-006", "MOD-014", "MOD-018"], openSource)
          )
        )
      ),

      // Section 4 : Coulisses étrangères déclassifiées (1979–1992)
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Coulisses étrangères déclassifiées (1979–1992) · FOMC, CIA CREST, FRUS & Bundesbank"),
          h.h2.children("Choc Volcker (20 %), réserves épuisées en mars 1983 et troc constitutionnel de Maastricht"),
          h.p.class("section-sub").children(
            "17 pièces primaires déclassifiées (verbatim FOMC sur FRASER, rapports CIA CREST, NSArchive, déclaration officielle de la Bundesbank du 19 sept. 1990) montrent comment les contraintes externes ont dicté le calendrier français."
          )
        ),
        h.div.class("rivalry-grid").children(
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("1979–1981 · Verbatim FOMC"),
              h.span.class("rivalry-stat").children("Fed Funds 19,93 %")
            ),
            h.h3.children("Le choc Volcker aspire les capitaux hors de France"),
            h.p.class("essay-p").children(
              "Huit jours après l'élection de Mitterrand (18 mai 1981), le FOMC porte sa bande de taux à 16–22 % (taux effectif 19,75–20 % en juillet, pic hebdo 19,93 %). Selon la CIA (EUR M 82-10038), ce mur de taux aspire -$11,4 Mds de capitaux hors de France dès 1981."
            ),
            SourceChipRow(h, ["MOD-028"], openSource)
          ),
          h.article.class("card", "card-memoire").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("Mars 1983 · CIA & Comité gouverneurs"),
              h.span.class("rivalry-stat").children("~$14 Mds sortis")
            ),
            h.h3.children("Réserves nettes propres à zéro : le prix du maintien dans le SME"),
            h.p.class("essay-p").children(
              "Entre août 1982 et mars 1983, ~$14 Mds sortent (réserves début 1983 « constituées en totalité par des ressources empruntées », AN AG/5(4)/EG/241). Bonn accorde DM +5,5 % / FRF -2,5 % et 4 Mds d'Écus contre le plafond de 3 % de déficit et la désindexation."
            ),
            SourceChipRow(h, ["MOD-028", "MOD-006"], openSource)
          ),
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("1989–1992 · NSArchive & Bundesbank"),
              h.span.class("rivalry-stat").children("Modèle Bundesbank")
            ),
            h.h3.children("Maastricht : accélération après le Mur, mais au prix de l'art. 104"),
            h.p.class("essay-p").children(
              "L'UEM était relancée avant la chute du Mur (Hanovre 1988, Delors avr. 1989), mais la réunification allemande précipite le calendrier (Strasbourg déc. 1989). En échange de l'abandon du DM, la Bundesbank (19 sept. 1990) impose son modèle : indépendance absolue, stabilité des prix et interdiction du financement monétaire (art. 104 → loi 1993)."
            ),
            SourceChipRow(h, ["MOD-028", "MOD-007", "MOD-008"], openSource)
          )
        )
      )
    )
  }
})
