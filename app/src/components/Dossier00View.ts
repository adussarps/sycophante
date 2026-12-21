import { UiSchema, type View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  D0_A1_CLAIMS,
  D0_A3_WORKFILES,
  D0_COMPARATIVE_MATRIX,
  D0_CSV_SERIES,
  D0_LAW_CALLOUT,
  D0_LAW_SUBLINKS,
  D0_READING_ROOM_PLAN,
  D0_SECTION_1,
  D0_SECTION_2_BLOCKS,
  D0_SECTION_2_GAP,
  D0_SECTION_2_HEADER,
  D0_SECTION_2_WORKFILES,
  D0_SECTION_4,
  D0_SECTION_5,
  D0_SECTION_6,
  DOSSIER00_ENTRY,
  DOSSIER00_NAV_ITEMS,
  DOSSIER00_TIMELINE,
  type Dossier00PageId,
  type Dossier00SectionSpec
} from "../data/dossier00Content.ts"
import type {
  EpisodeCalloutSpec,
  EpisodeSubLink
} from "../framework/dossierTemplate.ts"
import { BORDEREAU_ENTRIES } from "../generated/archiveMirrors.ts"
import { BIENS_NATIONAUX } from "../generated/series.generated.ts"
import { OBSERVATION_GRADE_LABELS } from "../framework/charts/index.ts"
import {
  renderD0BiensNationauxFigure,
  renderD0Section3Figure,
  renderD0Section4Figure,
  renderD0Section5Figure,
  renderD0Section6Figure
} from "./Dossier00Charts.ts"
import { annotatePedagogicText } from "../framework/glossaire.ts"
import { AnzinCalculation } from "./AnzinCalculation.ts"
import {
  renderAnnexHeader,
  renderDossierShell,
  renderDossierTimeline,
  renderFiveStepSection,
  renderGapLine,
  renderSectionHeader,
  renderWorkfileLinks
} from "./DossierTemplate.ts"
import {
  LayerBadge,
  SourceChipRow,
  StatusBadge,
  VerdictBadge
} from "./SourceChips.ts"

export const Dossier00PageSchema = Schema.Literals([
  "d0_entree",
  "d0_s1",
  "d0_s2",
  "d0_s4",
  "d0_s5",
  "d0_s6",
  "d0_a1",
  "d0_a2",
  "d0_a3"
])

export const Dossier00Message = UiSchema.TaggedEnum({
  ClickedNavigate: { page: Schema.String },
  ClickedBackHome: {},
  ClickedOpenSource: { sourceId: Schema.String },
  SelectedBordereauStatus: { status: Schema.String },
  SelectedBiensFilter: { status: Schema.String },
  SelectedAnzinPeriod: { period: Schema.String },
  InspectedChartPoint: { key: Schema.String }
})

export const Dossier00Events = UiSchema.TaggedEnum({
  RequestedNavigate: { page: Schema.String },
  RequestedBackHome: {},
  RequestedOpenSource: { sourceId: Schema.String }
})

const Dossier00Def = Html.component({
  name: "Dossier00View",
  props: Schema.Struct({
    page: Dossier00PageSchema
  }),
  model: Schema.Struct({
    bordereauStatus: Schema.String,
    biensFilter: Schema.String,
    anzinPeriod: Schema.NullOr(Schema.String),
    inspectedKey: Schema.String
  }),
  message: Dossier00Message,
  events: Dossier00Events
})

const DOSSIER00_BORDEREAU = BORDEREAU_ENTRIES.filter((e) =>
  e.dossier.startsWith("00-")
)

const renderD0FiveStepAct = <M>(
  h: Html.H<M>,
  spec: Dossier00SectionSpec,
  onNavigate: (id: string) => M,
  onOpenSource: (sourceId: string) => M,
  options?: {
    readonly figureNode?: View.Content<M, never>
    readonly kindLabel?: string
    readonly callout?: EpisodeCalloutSpec
    readonly subLinks?: ReadonlyArray<EpisodeSubLink>
  }
): View.Content<M, never> =>
  renderFiveStepSection(h, {
    code: spec.code,
    dateLabel: spec.dateLabel,
    kindLabel: options?.kindLabel ?? "Acte",
    title: spec.title,
    question: spec.question,
    answer: spec.answer,
    contestedTargetId: spec.contestedTargetId,
    contestedTag: spec.contestedTag,
    fiveSteps: spec.fiveSteps,
    figureNode: options?.figureNode,
    blocks: spec.blocks,
    callout: options?.callout,
    subLinks: options?.subLinks,
    gap: spec.gap,
    workfiles: spec.workfiles,
    onNavigate,
    onOpenSource
  })

export const Dossier00View = Dossier00Def.make({
  init: () => ({
    bordereauStatus: "all",
    biensFilter: "all",
    anzinPeriod: null,
    inspectedKey: ""
  }),
  update: {
    ClickedNavigate: ($, { page }) =>
      $.emit(Dossier00Events.RequestedNavigate({ page })),
    ClickedBackHome: ($) => $.emit(Dossier00Events.RequestedBackHome()),
    ClickedOpenSource: ($, { sourceId }) =>
      $.emit(Dossier00Events.RequestedOpenSource({ sourceId })),
    SelectedBordereauStatus: ($, { status }) =>
      $.evolve({ bordereauStatus: status }),
    SelectedBiensFilter: ($, { status }) => $.evolve({ biensFilter: status }),
    SelectedAnzinPeriod: ($, { period }) => $.evolve({ anzinPeriod: period }),
    InspectedChartPoint: ($, { key }) => $.evolve({ inspectedKey: key })
  },
  view: (h, model) => {
    const page: Dossier00PageId = h.props.page
    const onNavigate = (id: string): typeof Dossier00Message.Type =>
      Dossier00Message.ClickedNavigate({ page: id })
    const onOpenSource = (sourceId: string): typeof Dossier00Message.Type =>
      Dossier00Message.ClickedOpenSource({ sourceId })
    const chartInteraction = {
      activeKey: model.inspectedKey,
      onInspect: (key: string) => Dossier00Message.InspectedChartPoint({ key }),
      onOpenSource
    }

    const body = ((): View.Content<typeof Dossier00Message.Type, never> => {
      switch (page) {
        case "d0_entree":
          return renderDossierTimeline(h, {
            entry: DOSSIER00_ENTRY,
            timeline: DOSSIER00_TIMELINE,
            onNavigate,
            onOpenSource
          })

        case "d0_s1":
          return renderD0FiveStepAct(h, D0_SECTION_1, onNavigate, onOpenSource, {
            figureNode: renderD0Section3Figure(h, {
              title: D0_SECTION_1.chartTitle!,
              caption: D0_SECTION_1.chartCaption!,
              sourceIds: D0_SECTION_1.chartSourceIds ?? [],
              interaction: chartInteraction
            }),
            callout: D0_LAW_CALLOUT,
            subLinks: D0_LAW_SUBLINKS
          })

        case "d0_s2":
          return h.div.class("dossier-section-body").children(
            renderSectionHeader(h, {
              code: D0_SECTION_2_HEADER.code,
              kindLabel: "Volet transversal · Banc de confrontation",
              title: D0_SECTION_2_HEADER.title,
              question: D0_SECTION_2_HEADER.question,
              answer: D0_SECTION_2_HEADER.answer,
              onNavigate
            }),
            h.div.class("contested-section-stack").children(
              ...D0_SECTION_2_BLOCKS.map((b) =>
                h.section.class("contested-section-block").children(
                  h.div.class("contested-block-head").children(
                    h.h2.class("contested-block-title").children(b.heading),
                    LayerBadge(h, b.layer)
                  ),
                  h.p.class("annales-prose").children(
                    h.strong.children("Ce qui tient : "),
                    ...annotatePedagogicText(h, b.holds)
                  ),
                  h.p.class("annales-prose").children(
                    h.strong.children("Ce qui cède devant les pièces : "),
                    ...annotatePedagogicText(h, b.breaks)
                  ),
                  SourceChipRow(h, b.sourceIds, onOpenSource)
                )
              )
            ),
            h.p.class("annales-note").children(
              "Volet transversal sans courbe : la confrontation porte sur les séries et statuts établis dans les épisodes de la frise. Le tableau détaillé des cinq écarts vérifiés figure en ",
              h.button
                .class("inline-nav-link")
                .attrs({ type: "button" })
                .on("click", onNavigate("d0_a1"))
                .children("annexe A1 (Les récits et l'écart)"),
              "."
            ),
            renderGapLine(h, D0_SECTION_2_GAP, onOpenSource),
            renderWorkfileLinks(h, D0_SECTION_2_WORKFILES)
          )

        case "d0_s4":
          return renderD0FiveStepAct(h, D0_SECTION_4, onNavigate, onOpenSource, {
            figureNode: renderD0Section4Figure(h, {
              title: D0_SECTION_4.chartTitle!,
              caption: D0_SECTION_4.chartCaption!,
              sourceIds: D0_SECTION_4.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          })

        case "d0_s5":
          return renderD0FiveStepAct(h, D0_SECTION_5, onNavigate, onOpenSource, {
            figureNode: renderD0Section5Figure(h, {
              title: D0_SECTION_5.chartTitle!,
              caption: D0_SECTION_5.chartCaption!,
              sourceIds: D0_SECTION_5.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          })

        case "d0_s6":
          return renderD0FiveStepAct(h, D0_SECTION_6, onNavigate, onOpenSource, {
            kindLabel: "Contrepoint · Acte",
            figureNode: renderD0Section6Figure(h, {
              title: D0_SECTION_6.chartTitle!,
              caption: D0_SECTION_6.chartCaption!,
              sourceIds: D0_SECTION_6.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          })

        case "d0_a1":
          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A1",
              title: "Les récits et l'écart",
              summary:
                "Confrontation des cinq récits courants du XVIIIe siècle monétaire aux pièces lues, suivie du tableau comparatif des trois faillites françaises et du contre-champ anglais."
            }),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Cinq récits confrontés aux pièces"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Récit et étage"),
                      h.th.children("Thèse courante"),
                      h.th.children("Verdict"),
                      h.th.children("Écart constaté sur pièce"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...D0_A1_CLAIMS.map((c) =>
                      h.tr.children(
                        h.td.children(
                          h.div.class("cell-title").children(c.narrative),
                          LayerBadge(h, c.layer)
                        ),
                        h.td.children(...annotatePedagogicText(h, c.claim)),
                        h.td.children(VerdictBadge(h, c.verdict, c.verdictLabel)),
                        h.td.children(...annotatePedagogicText(h, c.evidenceGap)),
                        h.td.children(SourceChipRow(h, c.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Trois faillites françaises et Londres"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Expérience"),
                      h.th.children("Phase viable"),
                      h.th.children("Point de rupture"),
                      h.th.children("Issue mesurée"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...D0_COMPARATIVE_MATRIX.map((row) =>
                      h.tr.children(
                        h.td.children(
                          h.div.class("cell-title").children(row.institution),
                          h.div.class("mono", "cell-cote").children(row.dates)
                        ),
                        h.td.children(...annotatePedagogicText(h, row.whyItWorked)),
                        h.td.children(...annotatePedagogicText(h, row.trigger)),
                        h.td.children(...annotatePedagogicText(h, row.outcome)),
                        h.td.children(SourceChipRow(h, row.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            renderWorkfileLinks(h, D0_A3_WORKFILES)
          )

        case "d0_a2": {
          const filteredBordereau = DOSSIER00_BORDEREAU.filter(
            (e) =>
              model.bordereauStatus === "all" ||
              e.statut === model.bordereauStatus
          )
          const luCount = DOSSIER00_BORDEREAU.filter((e) => e.statut === "lu").length
          const confronteCount = DOSSIER00_BORDEREAU.filter(
            (e) => e.statut === "confronte"
          ).length
          const localiseCount = DOSSIER00_BORDEREAU.filter(
            (e) => e.statut === "localise"
          ).length

          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A2",
              title: "Inventaire et contrôle",
              summary:
                `Bordereau intégral des ${DOSSIER00_BORDEREAU.length} pièces du Dossier 00 (incluant le contre-champ britannique BF-027) et trois séries chiffrées archivées au format CSV.`
            }),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children(
                  `Inventaire du bordereau Dossier 00 (${DOSSIER00_BORDEREAU.length} pièces)`
                ),
              h.div.class("filter-bar").children(
                ...[
                  { id: "all", label: `Toutes (${DOSSIER00_BORDEREAU.length})` },
                  ...(confronteCount > 0
                    ? [{ id: "confronte", label: `Confronté (${confronteCount})` }]
                    : []),
                  ...(luCount > 0
                    ? [{ id: "lu", label: `Lu sur pièce (${luCount})` }]
                    : []),
                  ...(localiseCount > 0
                    ? [{ id: "localise", label: `Localisé (${localiseCount})` }]
                    : [])
                ].map((f) =>
                  h.button
                    .class("pill", model.bordereauStatus === f.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      Dossier00Message.SelectedBordereauStatus({ status: f.id })
                    )
                    .children(f.label)
                )
              ),
              h.div.class("table-scroll").children(
                h.table.class("data-table", "bordereau-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Pièce"),
                      h.th.children("Palier"),
                      h.th.children("Cote et dépôt"),
                      h.th.children("Écart constaté")
                    )
                  ),
                  h.tbody.children(
                    ...filteredBordereau.map((entry) =>
                      h.tr
                        .class("clickable-row")
                        .on("click", onOpenSource(entry.id))
                        .children(
                          h.td.class("mono").children(entry.id),
                          h.td.children(StatusBadge(h, entry.statut)),
                          h.td.children(
                            h.div.class("cell-title").children(entry.title),
                            h.div.class("mono", "cell-cote").children(
                              `${entry.cote}${entry.depot ? ` · ${entry.depot}` : ""}`
                            )
                          ),
                          h.td.class("cell-ecart").children(entry.ecart)
                        )
                    )
                  )
                )
              )
            ),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Séries chiffrées archivées (CSV)"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Fichier"),
                      h.th.children("Contenu"),
                      h.th.children("Couverture"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...D0_CSV_SERIES.map((s) =>
                      h.tr.children(
                        h.td.class("mono").children(s.file),
                        h.td.children(s.scope),
                        h.td.children(s.rows),
                        h.td.children(SourceChipRow(h, s.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            renderWorkfileLinks(h, D0_A3_WORKFILES)
          )
        }

        case "d0_a3": {
          const filteredBiens = BIENS_NATIONAUX.filter(
            (b) => model.biensFilter === "all" || b.status === model.biensFilter
          )
          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A3",
              title: "Archives et chantiers ouverts",
              summary:
                "Comment passer du chiffre inscrit dans l’acte à la valeur des versements ? Dix-huit cas et les pièces qui manquent pour les vérifier."
            }),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children(
                  `Biens nationaux : ${BIENS_NATIONAUX.length} cas de conversion en métal (1791–1798)`
                ),
              h.p.class("annales-prose").children(
                ...annotatePedagogicText(
                  h,
                  "Dans le Cher, Marcel Marion évalue les versements à 5 903,80 francs en valeur métal pour une adjudication de 30 000 francs. Le rapport est de 19,7 % du nominal. Les 80,3 % restants mesurent un écart avec ce chiffre, pas un bénéfice. Que valait la ferme sur le marché local ? Quels travaux, quelles dettes attendaient le nouveau propriétaire ? Le registre des versements ne le dit pas."
                )
              ),
              renderD0BiensNationauxFigure(h, {
                title: "Du papier au métal : dix exemples",
                caption:
                  "À Chaumousey et rue Tolosane, la référence est une estimation du bien ; ailleurs, c’est un montant nominal. Les calculs de Marion, Martin et Schwab sont rapportés d’après leurs publications. Pour Anzin, appliquer le barème de la Seine au nominal donne une hypothèse, pas une quittance du Nord.",
                sourceIds: ["PRE-009"],
                interaction: chartInteraction
              }),
              AnzinCalculation(h, {
                period: model.anzinPeriod,
                onSelect: (period) => Dossier00Message.SelectedAnzinPeriod({ period }),
                onOpenSource
              }),
              h.p.class("annales-prose").children(
                "Rapport = équivalent métal estimé ÷ référence × 100. Écart = 100 % − rapport. Le statut indique la source consultée pour le cas, sans certifier chaque paiement. Les filtres portent sur le tableau."
              ),
              h.div.class("filter-bar").children(
                ...[
                  { id: "all", label: `Toutes (${BIENS_NATIONAUX.length})` },
                  { id: "primaire_lu", label: "Source primaire lue" },
                  { id: "localise", label: "Cotes localisées" },
                  { id: "secondaire_a_verifier", label: "Secondaire à vérifier" }
                ].map((f) =>
                  h.button
                    .class("pill", model.biensFilter === f.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      Dossier00Message.SelectedBiensFilter({ status: f.id })
                    )
                    .children(f.label)
                )
              ),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Date"),
                      h.th.children("Bien et personnes citées"),
                      h.th.children("Régime"),
                      h.th.children("Référence"),
                      h.th.children("Équivalent métal estimé"),
                      h.th.children("Rapport"),
                      h.th.children("Écart à la référence")
                    )
                  ),
                  h.tbody.children(
                    ...filteredBiens.map((b) =>
                      h.tr.children(
                        h.td.class("mono").children(b.date),
                        h.td.children(
                          h.div.class("cell-title").children(b.bien),
                          h.div.class("cell-cote").children(`${b.acquereur} (${b.dept}) · ${b.note} · ${OBSERVATION_GRADE_LABELS[b.status]}`)
                        ),
                        h.td.children(b.regime),
                        h.td.children(b.reference, h.div.class("mono").children(b.montant)),
                        h.td.class("mono").children(b.equivalent),
                        h.td.class("mono").children(b.ratio.label),
                        h.td.class("mono").children(b.ecart)
                      )
                    )
                  )
                )
              ),
              SourceChipRow(h, ["PRE-009"], onOpenSource)
            ),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Cotes à ouvrir en salle de lecture"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Priorité"),
                      h.th.children("Dépôt"),
                      h.th.children("Cote"),
                      h.th.children("Question visée")
                    )
                  ),
                  h.tbody.children(
                    ...D0_READING_ROOM_PLAN.map((p) =>
                      h.tr.children(
                        h.td.class("mono").children(p.priority),
                        h.td.children(p.depot),
                        h.td.class("mono").children(p.cote),
                        h.td.children(p.question)
                      )
                    )
                  )
                )
              )
            ),
            renderWorkfileLinks(h, D0_A3_WORKFILES)
          )
        }
      }
    })()

    return renderDossierShell(h, {
      dossierCode: "00",
      dossierTitle: "Law, Escompte et Assignats, 1716–1797",
      spanLabel: DOSSIER00_TIMELINE.spanLabel,
      items: DOSSIER00_NAV_ITEMS,
      activeId: page,
      onNavigate,
      onBackHome: () => Dossier00Message.ClickedBackHome(),
      content: body
    })
  }
})
