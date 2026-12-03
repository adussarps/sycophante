import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { SOURCES } from "../data/banqueDeFrance.ts"
import { MODERN_SOURCES } from "../data/banqueDeFranceModern.ts"

export const DossiersMessage = UiSchema.TaggedEnum({
  SelectedDossier: { dossierId: Schema.String }
})

export const DossiersEvents = UiSchema.TaggedEnum({
  RequestedOpenDossier: { dossierId: Schema.String }
})

const DossiersDef = Html.component({
  name: "DossiersView",
  model: Schema.Struct({}),
  message: DossiersMessage,
  events: DossiersEvents
})

export const DossiersView = DossiersDef.make({
  init: () => ({}),
  update: {
    SelectedDossier: ($, { dossierId }) =>
      $.emit(DossiersEvents.RequestedOpenDossier({ dossierId }))
  },
  view: (h) =>
    h.div.class("view-dossiers").children(
      h.header.class("hero").children(
        h.div.class("wrap").children(
          h.div.class("kicker").children("συκοφάντης · Bibliothèque d'enquêtes sur pièces"),
          h.h1.class("hero-title").children("Les dossiers de sycophante"),
          h.p.class("hero-sub").children(
            "Chaque dossier suit la même discipline : une question falsifiable, des séries primaires, des fac-similés consultables, une séparation stricte entre traces primaires, interprétations et mémoire institutionnelle."
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("dossier-grid").children(
          h.article.class("dossier-card", "dossier-card-active").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("Dossier 01 · Clôturé"),
              h.span.class("badge", "badge-verdict-confirme").children("1796–1945")
            ),
            h.h2.class("dossier-title").children("Banque de France (1796–1945)"),
            h.p.class("essay-p").children(
              "Du comptoir privé de la Caisse des comptes courants à la nationalisation du 2 décembre 1945 : le balancier du pouvoir entre État, régents et contraintes de marché sur trois pôles (1800–1815, 1815–1914, 1911–1936)."
            ),
            h.div.class("kpi-grid").children(
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Dossiers d'analyse"),
                h.span.class("kpi-val").children("17")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Pièces & fac-similés"),
                h.span.class("kpi-val").children(`${SOURCES.length} (7 scans)`)
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Graphiques SVG"),
                h.span.class("kpi-val").children("16")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Écoles confrontées"),
                h.span.class("kpi-val").children("7")
              )
            ),
            h.div.class("cta-strip").children(
              h.button
                .class("btn-primary")
                .attrs({ type: "button" })
                .on("click", DossiersMessage.SelectedDossier({ dossierId: "banque-de-france-1796-1945" }))
                .children("Ouvrir le dossier « Banque de France 1796–1945 » →")
            )
          ),
          h.article.class("dossier-card", "dossier-card-active").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("Dossier 02 · Instruit"),
              h.span.class("badge", "badge-verdict-confirme").children("1945–2025")
            ),
            h.h2.class("dossier-title").children("Banque de France (1945–2025)"),
            h.p.class("essay-p").children(
              "Du Circuit du Trésor (planchers 1948, crédit dirigé) au procès verbatim de la « loi de 1973 », au Big Bang Bérégovoy (1984–87), à la censure constitutionnelle du 3 août 1993 et au paradoxe de l'Eurosystème (QE ~830 Md€ et pertes 2023–2025)."
            ),
            h.div.class("kpi-grid").children(
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Analyses sourcées"),
                h.span.class("kpi-val").children("5")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Pièces primaires"),
                h.span.class("kpi-val").children(`${MODERN_SOURCES.length} (lois, DC, BCE, BoE, Fed)`)
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Graphiques SVG"),
                h.span.class("kpi-val").children("7")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Écoles confrontées"),
                h.span.class("kpi-val").children("5")
              )
            ),
            h.div.class("cta-strip").children(
              h.button
                .class("btn-primary")
                .attrs({ type: "button" })
                .on("click", DossiersMessage.SelectedDossier({ dossierId: "banque-de-france-1945-2025" }))
                .children("Ouvrir le dossier « Banque de France 1945–2025 » →")
            )
          )
        )
      )
    )
})
