import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  CENTRAL_BANK_COMPARISON,
  MODERN_ACTORS,
  MODERN_CRISES
} from "../data/banqueDeFranceModern.ts"
import {
  CentralBankComparisonSvg,
  TreasuryClearance1993Svg
} from "./ModernCharts.ts"
import { SourceChipRow } from "./SourceChips.ts"

const ActorEraFilter = Schema.Literals(["all", "circuit", "marche", "eurosysteme"])
type ActorEraFilter = typeof ActorEraFilter.Type

export const ModernActorsCrisesMessage = UiSchema.TaggedEnum({
  SetEra: { era: ActorEraFilter },
  ClickedSource: { sourceId: Schema.String }
})

export const ModernActorsCrisesEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const ModernActorsCrisesDef = Html.component({
  name: "ModernActorsCrisesView",
  model: Schema.Struct({
    era: ActorEraFilter
  }),
  message: ModernActorsCrisesMessage,
  events: ModernActorsCrisesEvents
})

export const ModernActorsCrisesView = ModernActorsCrisesDef.make({
  init: () => ({
    era: "all" as ActorEraFilter
  }),
  update: {
    SetEra: ($, { era }) => $.evolve({ era }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(ModernActorsCrisesEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const openSource = (sourceId: string) =>
      ModernActorsCrisesMessage.ClickedSource({ sourceId })
    const actors = MODERN_ACTORS.filter(
      (a) => model.era === "all" || a.era === model.era
    )

    return h.div.class("view-capital").children(
      // 1. Les 4 passes d'armes qui mesurent le vrai pouvoir (1952–2015)
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Coulisses & passes d'armes (1952 · 1974 · 2011 · 2015)"),
          h.h2.children("Quatre épreuves de force qui révèlent qui détient vraiment le levier"),
          h.p.class("section-sub").children(
            "Le pouvoir monétaire ne se mesure pas aux discours solennels, mais aux moments de crise : quand un gouverneur écrit au chef du gouvernement (1952), quand un président le limoge (1974), quand la BCE pose ses conditions par lettre secrète (2011) ou gèle la liquidité d'un pays entier (2015)."
          )
        ),
        h.div.class("two-col").children(
          ...MODERN_CRISES.map((cr) =>
            h.article.class("card").children(
              h.div.class("milestone-head").children(
                h.span.class("milestone-date").children(cr.date),
                h.span.class("rivalry-stat").children(cr.verdictTag)
              ),
              h.h3.children(cr.title),
              h.div.class("source-card-meta").children(cr.arena),
              h.p.class("essay-p").children(cr.mechanism),
              h.p.class("doubt-next").children(
                h.strong.children("Ce que l'épisode établit : "),
                cr.outcome
              ),
              SourceChipRow(h, cr.sourceIds, openSource)
            )
          )
        )
      ),

      // 2. Prosopographie filtrable des 7 hommes du basculement
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Prosopographie · Des banquiers privés (1800) aux grands commis de l'État-Trésor (1945–2025)"),
          h.h2.children("Sept trajectoires qui incarnent la bascule du Circuit vers Francfort"),
          h.p.class("section-sub").children(
            "Après la nationalisation de 1945, la frontière entre État, marchés et banque centrale est redessinée par une lignée continue d'inspecteurs des Finances, directeurs du Trésor, gouverneurs et présidents de la BCE."
          )
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Régime :"),
            ...(
              [
                ["all", `Tous (${MODERN_ACTORS.length})`],
                ["circuit", "Circuit du Trésor"],
                ["marche", "Transition & Bercy"],
                ["eurosysteme", "Eurosystème / BCE"]
              ] as const
            ).map(([id, label]) =>
              h.button
                .class("filter-pill", model.era === id && "is-active")
                .attrs({ type: "button" })
                .on("click", ModernActorsCrisesMessage.SetEra({ era: id }))
                .children(label)
            )
          )
        ),
        h.div.class("two-col").children(
          ...actors.map((a) =>
            h.article.class("card").children(
              h.div.class("milestone-head").children(
                h.span.class("milestone-date").children(a.eraLabel),
                h.span.class("badge", "badge-layer-trace").children(a.name)
              ),
              h.div.class("source-card-meta").children(a.years),
              h.p.class("inspector-note").children(
                h.strong.children("Parcours : "),
                a.trajectory
              ),
              h.p.class("essay-p").children(
                h.strong.children("Acte décisif : "),
                a.decisiveAct
              ),
              h.p.class("police-caution").children(
                h.strong.children("Tension révélatrice : "),
                a.tension
              ),
              SourceChipRow(h, a.sourceIds, openSource)
            )
          )
        )
      ),

      // 3. L'apurement des 36,03 Md F en 1993 et le fil rouge caché de l'or
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Rapport Sénat n° 404 (Jean Arthuis, 6 juil. 1993) ↔ Comptes BdF 2025"),
          h.h2.children("L'apurement des 36,03 Md F d'avances en 1993 — et le fil rouge caché de l'or"),
          h.p.class("section-sub").children(
            "Contrairement au mythe d'une suppression dès 1973, les concours de la Banque de France au Trésor atteignaient encore 36,03 Md F fin 1992 (alors qu'ils étaient à zéro au 1er sem. 1983). En 1993 comme en 2025, la réserve de réévaluation de l'or sert d'amortisseur comptable ultime."
          )
        ),
        h.div.class("chart-card").children(
          TreasuryClearance1993Svg(h, openSource),
          SourceChipRow(h, ["MOD-005", "MOD-017", "MOD-021"], openSource)
        )
      ),

      // 4. Contre-champ international : Eurosystème vs Bank of England vs Federal Reserve
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Contre-champ international (2020–2025) · En miroir de la BoE 1797–1821 du Dossier 01"),
          h.h2.children("Zone euro vs Bank of England vs Federal Reserve face au Covid et aux pertes post-QE"),
          h.p.class("section-sub").children(
            "L'interdiction absolue du découvert direct (art. 123 TFUE) est une règle propre à la zone euro — Londres a officiellement étendu son découvert Ways and Means le 9 avril 2020. En revanche, le choc comptable des pertes 2022–2025 frappe les trois banques centrales, mais selon trois architectures politiques distinctes."
          )
        ),
        h.div.class("chart-card").children(
          CentralBankComparisonSvg(h, openSource)
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Dimension"),
                h.th.children("France / Eurosystème"),
                h.th.children("Royaume-Uni / Bank of England"),
                h.th.children("États-Unis / Federal Reserve")
              )
            ),
            h.tbody.children(
              ...CENTRAL_BANK_COMPARISON.map((row) =>
                h.tr
                  .on("click", openSource(row.sourceIds[0] ?? "MOD-024"))
                  .children(
                    h.td.children(h.strong.children(row.dimension)),
                    h.td.children(row.eurosystem),
                    h.td.children(row.boe),
                    h.td.children(row.fed)
                  )
              )
            )
          )
        ),
        SourceChipRow(h, ["MOD-010", "MOD-017", "MOD-022", "MOD-023", "MOD-024", "MOD-025", "MOD-026"], openSource)
      )
    )
  }
})
