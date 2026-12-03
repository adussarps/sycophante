import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  MODERN_DOUBTS,
  MODERN_INQUIRY,
  MODERN_TIMELINE,
  MODERN_VERDICT_POINTS
} from "../data/banqueDeFranceModern.ts"
import { ModernTimelineSvg } from "./ModernCharts.ts"
import { SourceChipRow } from "./SourceChips.ts"

export const ModernSyntheseMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String },
  ClickedJumpTab: { tab: Schema.String },
  SelectedYear: { year: Schema.String },
  SteppedTimeline: { delta: Schema.Number }
})

export const ModernSyntheseEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String },
  RequestedJumpTab: { tab: Schema.String }
})

const ModernSyntheseDef = Html.component({
  name: "ModernSyntheseView",
  model: Schema.Struct({
    selectedYear: Schema.String
  }),
  message: ModernSyntheseMessage,
  events: ModernSyntheseEvents
})

export const ModernSyntheseView = ModernSyntheseDef.make({
  init: () => ({
    selectedYear: "1993"
  }),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(ModernSyntheseEvents.RequestedOpenSource({ sourceId })),
    ClickedJumpTab: ($, { tab }) =>
      $.emit(ModernSyntheseEvents.RequestedJumpTab({ tab })),
    SelectedYear: ($, { year }) => $.evolve({ selectedYear: year }),
    SteppedTimeline: ($, { delta }) => {
      const idx = Math.max(
        0,
        MODERN_TIMELINE.findIndex((n) => n.year === $.model.selectedYear)
      )
      const next = (idx + delta + MODERN_TIMELINE.length) % MODERN_TIMELINE.length
      return $.evolve({
        selectedYear: MODERN_TIMELINE[next]?.year ?? $.model.selectedYear
      })
    }
  },
  view: (h, model) => {
    const inq = MODERN_INQUIRY
    const openSource = (sourceId: string) =>
      ModernSyntheseMessage.ClickedSource({ sourceId })
    const activeNode =
      MODERN_TIMELINE.find((n) => n.year === model.selectedYear) ??
      MODERN_TIMELINE[8]!

    return h.div.class("view-synthese").children(
      h.header.class("hero").children(
        h.div.class("wrap").children(
          h.div.class("kicker").children(
            `Dossier 02 · Fiche d'enquête sur pièces · ${inq.periodLabel} · Mise à jour ${inq.updatedAt}`
          ),
          h.h1.class("hero-title").children(inq.title),
          h.p.class("hero-sub").children(inq.subtitle),
          h.div.class("question-box").children(
            h.div.class("question-box-label").children("Question falsifiable"),
            h.p.class("question-box-text").children(inq.question),
            h.div.class("question-meta-row").children(
              h.div.class("question-meta").children(
                h.span.class("meta-k").children("Indicateurs mesurés"),
                h.span.class("meta-v").children(inq.indicator)
              ),
              h.div.class("question-meta").children(
                h.span.class("meta-k").children("Critère de décidabilité"),
                h.span.class("meta-v").children(inq.decidabilityRule)
              )
            ),
            h.div.class("question-meta-full").children(
              h.span
                .class("meta-k")
                .children(
                  "Clause de commensurabilité (1945–1973 ≠ 1973–1998 ≠ 1999–2025)"
                ),
              h.span.class("meta-v").children(inq.commensurabilityNote)
            )
          ),
          h.div.class("epistemic-legend").children(
            h.span.class("legend-title").children("Règle du sycophante :"),
            h.span.class("badge", "badge-layer-trace").children("Trace primaire = preuve"),
            h.span
              .class("badge", "badge-layer-interpretation")
              .children("Interprétation = testable"),
            h.span.class("badge", "badge-layer-memoire").children("Mémoire = objet d'étude"),
            h.span
              .class("legend-hint")
              .children("Chaque puce [MOD-xxx] ouvre le texte brut verbatim.")
          )
        )
      ),

      // Ruban 4 chiffres primaires
      h.section.class("wrap", "section-block").children(
        h.div.class("kpi-grid").children(
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Concours maintenus en sept. 1973"),
            h.span.class("kpi-val").children("20,5 Md F"),
            h.span.class("kpi-sub").children("Dont 10,5 Md F gratuits (conv. 17 sept. 1973)")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Censure constitutionnelle"),
            h.span.class("kpi-val", "kpi-accent").children("3 août 1993"),
            h.span.class("kpi-sub").children("DC 93-324 : monnaie = art. 20–21 avant Maastricht")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Pic QE sur titres publics FR"),
            h.span.class("kpi-val").children("~830 Md€"),
            h.span.class("kpi-sub").children("PSPP + PEPP (2022) · Bilan BdF 2 043 Md€ (2021)")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Dette & intérêts fin 2025"),
            h.span.class("kpi-val", "kpi-accent").children("115,7 % · 64,7 Md€"),
            h.span.class("kpi-sub").children("3 460 Md€ (119,0 % T2 2026) · 55 % non-résidents")
          )
        )
      ),

      // Arc des 3 régimes
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. Trois régimes monétaires en 80 ans"),
          h.h2.children("Ni âge d'or sans contrainte, ni complot unique de 1973")
        ),
        h.div.class("arc-grid").children(
          h.article.class("arc-card", "arc-etat_vers_banque").children(
            h.div.class("arc-top").children(
              h.span.class("milestone-date").children("1945–1973"),
              h.span.class("badge", "badge-layer-trace").children("État → Circuit")
            ),
            h.h3.children("Circuit du Trésor & répression financière"),
            h.p.class("essay-p").children(
              "Banque 100 % nationalisée (2 déc. 1945), planchers de bons du Trésor à 25 % des dépôts (1948–1967), correspondants captifs (CDC, CCP) et crédit dirigé (CNC). Dette ramenée à 15 % du PIB — mais au prix de l'inflation et de 6 dévaluations."
            ),
            SourceChipRow(h, ["MOD-001", "MOD-003", "MOD-016"], openSource)
          ),
          h.article.class("arc-card", "arc-etat_vers_banque").children(
            h.div.class("arc-top").children(
              h.span.class("milestone-date").children("1973–1998"),
              h.span.class("badge", "badge-status-localise").children("Trésor → Marché")
            ),
            h.h3.children("Mythe de 1973, Big Bang Bérégovoy & Maastricht"),
            h.p.class("essay-p").children(
              "La loi de 1973 maintient les avances (art. 19 ; 20,5 Md F en sept. 1973). La vraie mise en marché vient de Bercy après 1983 (OAT 1985, MATIF 1986, SVT 1987) ; l'interdiction légale et l'indépendance datent de Maastricht et des lois de 1993."
            ),
            SourceChipRow(h, ["MOD-004", "MOD-006", "MOD-008", "MOD-009"], openSource)
          ),
          h.article.class("arc-card", "arc-banque_vers_etat").children(
            h.div.class("arc-top").children(
              h.span.class("milestone-date").children("1999–2025"),
              h.span.class("badge", "badge-verdict-refute").children("Eurosystème → État")
            ),
            h.h3.children("Monnaie supranationale, QE massif & choc des pertes"),
            h.p.class("essay-p").children(
              "L'art. 123 TFUE ferme le marché primaire mais la BCE rachète ~830 Md€ sur le marché secondaire (2015–2022). La remontée des taux plonge la BdF dans des pertes records en 2023–2024 (-7,7 Md€ net), apurées en 2025 grâce au stock d'or."
            ),
            SourceChipRow(h, ["MOD-010", "MOD-011", "MOD-015", "MOD-017"], openSource)
          )
        )
      ),

      // Frise horizontale interactive
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("2. Frise interactive sur pièces (1945–2025)"),
          h.h2.children("Douze jalons pour suivre le déplacement réel du pouvoir monétaire")
        ),
        h.div.class("chart-card").children(
          ModernTimelineSvg(h, MODERN_TIMELINE, activeNode.year, (year) =>
            ModernSyntheseMessage.SelectedYear({ year })
          ),
          h.div.class("inspector-card").children(
            h.div.class("inspector-head").children(
              h.div.children(
                h.span
                  .class("inspector-kicker")
                  .children(`${activeNode.regimeLabel} · ${activeNode.year}`),
                h.h3.class("inspector-title").children(activeNode.title)
              ),
              h.div.class("cta-strip").children(
                h.button
                  .class("btn-secondary")
                  .attrs({ type: "button" })
                  .on("click", ModernSyntheseMessage.SteppedTimeline({ delta: -1 }))
                  .children("← Précédent"),
                h.button
                  .class("btn-secondary")
                  .attrs({ type: "button" })
                  .on("click", ModernSyntheseMessage.SteppedTimeline({ delta: 1 }))
                  .children("Suivant →")
              )
            ),
            h.p.class("callout-stat").children(activeNode.metric),
            h.p.class("essay-p").children(activeNode.summary),
            h.p.class("doubt-next").children(
              h.strong.children("Ce qui bascule : "),
              activeNode.keyShift
            ),
            SourceChipRow(h, activeNode.sourceIds, openSource)
          )
        )
      ),

      // Verdict provisoire
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("3. Verdict provisoire sur pièces"),
          h.h2.children("Quatre résultats établis par les textes bruts et les bilans")
        ),
        h.div.class("two-col").children(
          ...MODERN_VERDICT_POINTS.map((vp) =>
            h.article.class("card").children(
              h.h3.children(vp.title),
              h.p.class("essay-p").children(h.strong.children(vp.statement)),
              h.p.class("inspector-note").children(vp.detail),
              SourceChipRow(h, vp.sourceIds, openSource)
            )
          )
        )
      ),

      // Doutes et lacunes consignées
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("4. Règle de corpus · Ce qui reste ouvert"),
          h.h2.children("Doutes et lacunes consignées"),
          h.p.class("section-sub").children(
            "« Une lacune consignée est un résultat ; une lacune passée sous silence est une erreur qui reviendra. » (methode.md)"
          )
        ),
        h.div.class("two-col").children(
          ...MODERN_DOUBTS.map((d) =>
            h.article.class("card").children(
              h.h3.children(d.title),
              h.p.class("essay-p").children(d.explanation),
              h.p.class("doubt-next").children(
                h.strong.children("Suite à instruire : "),
                d.nextStep
              ),
              SourceChipRow(h, d.sourceIds, openSource)
            )
          )
        )
      )
    )
  }
})
