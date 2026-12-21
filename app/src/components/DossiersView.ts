import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { AVAILABLE_CYCLES, DOSSIERS_CATALOG } from "../data/dossiersCatalog.ts"
import { PROOF_STATUS_LABELS } from "../framework/dossierTemplate.ts"
import { annotatePedagogicText } from "../framework/glossaire.ts"
import { CORPUS_STATS } from "../generated/archiveMirrors.ts"
import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import "../styles/front-page.css"

const route = [
  ["1716", "Les billets de Law", "#law-escompte-assignats-1716-1797/episode/john-law"],
  ["1790", "Les assignats", "#law-escompte-assignats-1716-1797/episode/assignats"],
  ["1800", "La Banque de France", "#banque-de-france-1796-1945"],
  ["1928", "Le franc stabilisé", "#prix-de-la-monnaie"],
  ["1973", "Les avances au Trésor", "#banque-de-france-1945-2025/episode/mythe-1973"],
  ["1999", "L’Eurosystème", "#banque-de-france-1945-2025/episode/bilan-central"]
] as const

const { totals } = CORPUS_STATS
const power = EPISTEMIC_REPORTS["01-banque-de-france-1796-1945"]?.power

export const DossiersMessage = UiSchema.TaggedEnum({
  ClickedOpenDossier: { dossierId: Schema.String },
  ClickedCycleFilter: { cycle: Schema.String }
})

export const DossiersEvents = UiSchema.TaggedEnum({
  RequestedOpenDossier: { dossierId: Schema.String }
})

const DossiersDef = Html.component({
  name: "DossiersView",
  props: Schema.Struct({}),
  model: Schema.Struct({
    cycleFilter: Schema.String
  }),
  message: DossiersMessage,
  events: DossiersEvents
})

export const DossiersView = DossiersDef.make({
  init: () => ({ cycleFilter: "all" }),
  update: {
    ClickedOpenDossier: ($, { dossierId }) =>
      $.emit(DossiersEvents.RequestedOpenDossier({ dossierId })),
    ClickedCycleFilter: ($, { cycle }) => $.evolve({ cycleFilter: cycle })
  },
  view: (h, model) => {
    const showCycleFilter = AVAILABLE_CYCLES.length > 1
    const visible =
      !showCycleFilter || model.cycleFilter === "all"
        ? DOSSIERS_CATALOG
        : DOSSIERS_CATALOG.filter((d) => d.cycle === model.cycleFilter)

    if (!power) throw new Error("Dossier 01 absent du rapport")
    const { bankers, regents } = power.founding
    return h.div.class("home-root", "front").children(
      h.header.class("home-header").children(
        h.div.class("wrap", "home-wrap").children(
          h.div.class("front-mast").children(
            h.span.children("Cahiers d’histoire monétaire"),
            h.span.children(`${totals.dossiers} dossiers · ${totals.piecesMd} fiches · ${totals.series} séries`)
          ),
          h.div.class("front-lead").children(
            h.div.children(
              h.div.class("home-kicker").children("France · De 1716 à nos jours"),
              h.h1.children("Qui gouverne ", h.em.children("la monnaie\u00a0?")),
              h.p.children("Les actionnaires élisent les régents. L’Empereur nomme le gouverneur. Quand le Trésor réclame de l’argent, qui peut dire non\u00a0?"),
              h.div.class("front-actions").children(
                h.a.attrs({ href: "#banque-de-france-1796-1945" }).children("Enquêter sur les « 200 familles » →"),
                h.a.attrs({ href: "#atlas" }).children("Atlas des acteurs ↗")
              )
            ),
            h.figure.children(
              h.div.class("front-print").children(
                h.a.attrs({ href: "#piece/BF-031" }).children(h.img.attrs({
                  src: "./archives/facsimiles/ag-banque-1852.webp", alt: "Assemblée des actionnaires de 1852, voir la gravure"
                })),
                h.a.attrs({ href: "#piece/BF-002" }).children(h.img.attrs({
                  src: "./archives/facsimiles/billet-1000f-germinal.webp", alt: "Billet Germinal de mille francs, voir la fiche"
                }))
              ),
              h.figcaption.children("Assemblée de 1852 et billet de 1 000 francs Germinal · Montage")
            )
          ),
          h.nav.class("front-route").attrs({ "aria-label": "De John Law à l’Eurosystème" }).children(
            ...route.map(([year, label, href]) => h.a.attrs({ href }).children(h.strong.children(year), label))
          ),
          h.section.class("front-disputes").children(
            h.h2.children("Trois questions disputées"),
            h.div.children(
              h.article.children(
                h.span.children("1800 · La régence"),
                h.h3.children("Une banque de banquiers\u00a0?"),
                h.p.children(`L’imprimé qualifie ${bankers} des ${regents} premiers régents de banquiers. Ont-ils voté ensemble\u00a0? Les listes ne le disent pas.`),
                h.a.attrs({ href: "#atlas" }).children("Examiner les nominations →")
              ),
              h.article.children(
                h.span.children("1941 · La synarchie"),
                h.h3.children("Neuf sources ou un seul récit\u00a0?"),
                h.p.children("Plusieurs publications reprennent le rapport Chavin. Retirez ses passages et voyez quels témoignages restent à vérifier."),
                h.a.attrs({ href: "#synarchie" }).children("Refaire la comparaison →")
              ),
              h.article.children(
                h.span.children("1949–1960 · L’Europe"),
                h.h3.children("Financer, est-ce décider\u00a0?"),
                h.p.children("Le comité américain ACUE soutient le Mouvement européen. Les comptes ne suffisent pas à expliquer les choix politiques."),
                h.a.attrs({ href: "#transatlantique/episode/acue-monnet" }).children("Reprendre le calcul →")
              )
            )
          ),
          h.section.class("front-research").children(
            h.h2.children("Salle de recherche"),
            h.a.attrs({ href: "#sources" }).children(`${totals.piecesMd} fiches d’archives ↗`),
            h.a.attrs({ href: "#explorateur" }).children("Acteurs et événements ↗"),
            h.a.attrs({ href: "#methode" }).children("Méthode et contrôles ↗")
          ),
          h.h2.class("front-index").children("Tous les dossiers"),
          showCycleFilter &&
            h.div
              .class("cycle-filter-bar")
              .attrs({ role: "group", "aria-label": "Filtrer par cycle" })
              .children(
                h.span.class("cycle-filter-label").children("Cycle :"),
                h.button
                  .class("cycle-pill", model.cycleFilter === "all" && "is-active")
                  .attrs({ type: "button", "aria-pressed": model.cycleFilter === "all" ? "true" : "false" })
                  .on("click", DossiersMessage.ClickedCycleFilter({ cycle: "all" }))
                  .children("Tous"),
                ...AVAILABLE_CYCLES.map((cycle) =>
                  h.button
                    .class(
                      "cycle-pill",
                      model.cycleFilter === cycle && "is-active"
                    )
                    .attrs({ type: "button", "aria-pressed": model.cycleFilter === cycle ? "true" : "false" })
                    .on(
                      "click",
                      DossiersMessage.ClickedCycleFilter({ cycle })
                    )
                    .children(cycle)
                )
              )
        )
      ),
      h.section.class("home-list-section").children(
        h.div.class("wrap", "home-wrap").children(
          h.div.class("home-dossier-list").children(
            ...visible.map((dossier) =>
              h.article
                .class("home-dossier-card")
                .children(
                  h.div.class("home-card-top").children(
                    h.span.class("home-card-num").children(
                      `Dossier ${dossier.code}`
                    ),
                    h.span.class("home-card-cycle").children(dossier.cycle),
                    h.span
                      .class("proof-mark", `proof-mark-${dossier.proofStatus}`)
                      .children(PROOF_STATUS_LABELS[dossier.proofStatus])
                  ),
                  h.h2.class("home-card-title").children(
                    h.button
                      .class("home-card-title-btn")
                      .attrs({ type: "button" })
                      .on(
                        "click",
                        DossiersMessage.ClickedOpenDossier({
                          dossierId: dossier.id
                        })
                      )
                      .children(dossier.title)
                  ),
                  h.p.class("home-card-question").children(...annotatePedagogicText(h, dossier.question)),
                  h.details.children(
                    h.summary.children("Résultat et limites"),
                    h.p.class("home-card-result").children(...annotatePedagogicText(h, dossier.result)),
                    h.p.class("home-card-gap").children(
                      h.span.class("home-card-gap-label").children("À vérifier : "),
                      ...annotatePedagogicText(h, dossier.proofGap)
                    )
                  ),
                  h.div.class("home-card-foot").children(
                    h.button
                      .class("home-card-open")
                      .attrs({ type: "button" })
                      .on(
                        "click",
                        DossiersMessage.ClickedOpenDossier({
                          dossierId: dossier.id
                        })
                      )
                      .children("Ouvrir le dossier →")
                  )
                )
            )
          )
        )
      )
    )
  }
})
