import { UiSchema, type View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  ART_MODERNE_ARCHIVES,
  ART_MODERNE_CLAIMS,
  ART_MODERNE_THESES
} from "../data/artModerneData.ts"
import {
  D6_ACT2_BRIDGE,
  D6_ACT2_SUBLINKS,
  D6_ALL_WORKFILES,
  D6_CIA_CALLOUT,
  D6_CSV_SERIES,
  D6_ENTRY_BRIDGE,
  D6_SECTION_1,
  D6_SECTION_2_BLOCKS,
  D6_SECTION_2_GAP,
  D6_SECTION_2_HEADER,
  D6_SECTION_2_WORKFILES,
  D6_SECTION_3,
  D6_SECTION_4,
  D6_SECTION_5,
  DOSSIER06_ENTRY,
  DOSSIER06_NAV_ITEMS,
  DOSSIER06_TIMELINE,
  type Dossier06PageId,
  type Dossier06SectionSpec
} from "../data/dossier06Content.ts"
import type {
  EpisodeCalloutSpec,
  EpisodeSubLink
} from "../framework/dossierTemplate.ts"
import { annotatePedagogicText } from "../framework/glossaire.ts"
import { BORDEREAU_ENTRIES } from "../generated/archiveMirrors.ts"
import {
  renderD6BudgetsFigure,
  renderD6ScullFigure,
  renderD6TaxLeverFigure
} from "./Dossier06Charts.ts"
import {
  renderAnnexHeader,
  renderDossierBridgeBanner,
  renderDossierShell,
  renderDossierTimeline,
  renderFiveStepSection,
  renderGapLine,
  renderSectionHeader,
  renderWorkfileLinks
} from "./DossierTemplate.ts"
import { EpistemicAuditSection } from "./EpistemicAuditSection.ts"
import {
  LayerBadge,
  SourceChipRow,
  StatusBadge,
  VerdictBadge
} from "./SourceChips.ts"

export const Dossier06PageSchema = Schema.Literals([
  "d6_entree",
  "d6_s1",
  "d6_s2",
  "d6_s3",
  "d6_s4",
  "d6_s5",
  "d6_a1",
  "d6_a2",
  "d6_a3"
])

export const ArtModerneMessage = UiSchema.TaggedEnum({
  ClickedNavigate: { page: Schema.String },
  ClickedBackHome: {},
  ClickedSource: { sourceId: Schema.String },
  SelectedBordereauStatus: { status: Schema.String },
  InspectedChartPoint: { key: Schema.String }
})

export const ArtModerneEvents = UiSchema.TaggedEnum({
  RequestedNavigate: { page: Schema.String },
  RequestedBackHome: {},
  RequestedOpenSource: { sourceId: Schema.String }
})

const ArtModerneDef = Html.component({
  name: "ArtModerneView",
  props: Schema.Struct({
    page: Dossier06PageSchema
  }),
  model: Schema.Struct({
    bordereauStatus: Schema.String,
    inspectedKey: Schema.String
  }),
  message: ArtModerneMessage,
  events: ArtModerneEvents
})

const DOSSIER06_BORDEREAU = BORDEREAU_ENTRIES.filter((e) =>
  e.dossier.startsWith("06-")
)

const renderD6FiveStepAct = <M>(
  h: Html.H<M>,
  spec: Dossier06SectionSpec,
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

export const ArtModerneView = ArtModerneDef.make({
  init: () => ({
    bordereauStatus: "all",
    inspectedKey: ""
  }),
  update: {
    ClickedNavigate: ($, { page }) =>
      $.emit(ArtModerneEvents.RequestedNavigate({ page })),
    ClickedBackHome: ($) => $.emit(ArtModerneEvents.RequestedBackHome()),
    ClickedSource: ($, { sourceId }) =>
      $.emit(ArtModerneEvents.RequestedOpenSource({ sourceId })),
    SelectedBordereauStatus: ($, { status }) =>
      $.evolve({ bordereauStatus: status }),
    InspectedChartPoint: ($, { key }) => $.evolve({ inspectedKey: key })
  },
  view: (h, model) => {
    const page: Dossier06PageId = h.props.page
    const onNavigate = (id: string): typeof ArtModerneMessage.Type =>
      ArtModerneMessage.ClickedNavigate({ page: id })
    const onOpenSource = (sourceId: string): typeof ArtModerneMessage.Type =>
      ArtModerneMessage.ClickedSource({ sourceId })
    const chartInteraction = {
      activeKey: model.inspectedKey,
      onInspect: (key: string) => ArtModerneMessage.InspectedChartPoint({ key }),
      onOpenSource
    }

    const body = ((): View.Content<typeof ArtModerneMessage.Type, never> => {
      switch (page) {
        case "d6_entree":
          return h.div.children(
            renderDossierBridgeBanner(h, D6_ENTRY_BRIDGE, onNavigate, onOpenSource),
            renderDossierTimeline(h, {
              entry: DOSSIER06_ENTRY,
              timeline: DOSSIER06_TIMELINE,
              onNavigate,
              onOpenSource
            })
          )

        case "d6_s1":
          return renderD6FiveStepAct(h, D6_SECTION_1, onNavigate, onOpenSource, {
            figureNode: renderD6BudgetsFigure(h, {
              figureId: "fig-d6-s1",
              kicker: "Figure 06.1",
              title: D6_SECTION_1.chartTitle!,
              caption: D6_SECTION_1.chartCaption!,
              sourceIds: D6_SECTION_1.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          })

        case "d6_s3":
          return h.div.children(
            renderDossierBridgeBanner(h, D6_ACT2_BRIDGE, onNavigate, onOpenSource),
            renderD6FiveStepAct(h, D6_SECTION_3, onNavigate, onOpenSource, {
              figureNode: renderD6BudgetsFigure(h, {
                figureId: "fig-d6-s3",
                kicker: "Figure 06.2",
                title: D6_SECTION_3.chartTitle!,
                caption: D6_SECTION_3.chartCaption!,
                sourceIds: D6_SECTION_3.chartSourceIds ?? [],
                interaction: chartInteraction
              }),
              callout: D6_CIA_CALLOUT,
              subLinks: D6_ACT2_SUBLINKS
            })
          )

        case "d6_s4":
          return renderD6FiveStepAct(h, D6_SECTION_4, onNavigate, onOpenSource, {
            figureNode: renderD6TaxLeverFigure(h, {
              title: D6_SECTION_4.chartTitle!,
              caption: D6_SECTION_4.chartCaption!,
              sourceIds: D6_SECTION_4.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          })

        case "d6_s5":
          return renderD6FiveStepAct(h, D6_SECTION_5, onNavigate, onOpenSource, {
            figureNode: renderD6ScullFigure(h, {
              title: D6_SECTION_5.chartTitle!,
              caption: D6_SECTION_5.chartCaption!,
              sourceIds: D6_SECTION_5.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          })

        case "d6_s2":
          return h.div.class("dossier-section-body").children(
            renderSectionHeader(h, {
              code: D6_SECTION_2_HEADER.code,
              kindLabel: "Volet transversal · Banc de confrontation",
              title: D6_SECTION_2_HEADER.title,
              question: D6_SECTION_2_HEADER.question,
              answer: D6_SECTION_2_HEADER.answer,
              onNavigate
            }),
            h.div.class("contested-section-stack").children(
              ...D6_SECTION_2_BLOCKS.map((b) =>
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
              "Le tableau complet des six thèses, des dix affirmations vérifiées et de l'audit formel CUE + Datalog figure en ",
              h.button
                .class("inline-nav-link")
                .attrs({ type: "button" })
                .on("click", onNavigate("d6_a1"))
                .children("annexe A1 (Thèses, Datalog et audit)"),
              "."
            ),
            renderGapLine(h, D6_SECTION_2_GAP, onOpenSource),
            renderWorkfileLinks(h, D6_SECTION_2_WORKFILES)
          )

        case "d6_a1":
          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A1",
              title: "Thèses, Datalog et audit",
              summary:
                "Confrontation des six thèses (y compris thèses contrariennes et conditions d'invalidation), audit des dix affirmations majeures et sortie vérifiée du moteur CUE v2 + Datalog stratifié."
            }),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Six thèses mises à l'épreuve de la falsification"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Thèse"),
                      h.th.children("Courant"),
                      h.th.children("Forces"),
                      h.th.children("Invalidation ou falsification"),
                      h.th.children("Verdict"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...ART_MODERNE_THESES.map((th) =>
                      h.tr.children(
                        h.td.children(
                          h.div.class("cell-title").children(`${th.id} · ${th.title}`)
                        ),
                        h.td.children(th.authors),
                        h.td.children(th.strengths),
                        h.td.children(th.invalidation),
                        h.td.children(VerdictBadge(h, th.verdict, th.verdictLabel)),
                        h.td.children(SourceChipRow(h, th.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Dix affirmations confrontées aux pièces"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Affirmation"),
                      h.th.children("Ce que disent les pièces"),
                      h.th.children("Écart constaté"),
                      h.th.children("Verdict"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...ART_MODERNE_CLAIMS.map((row) =>
                      h.tr.children(
                        h.td.children(
                          h.div.class("cell-title").children(`${row.id} · ${row.claim}`),
                          h.div.class("mono", "cell-cote").children(row.author)
                        ),
                        h.td.children(row.whatItSays),
                        h.td.children(row.gap),
                        h.td.children(VerdictBadge(h, row.verdict, row.verdictLabel)),
                        h.td.children(SourceChipRow(h, row.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            EpistemicAuditSection(h, "06-art-moderne", "A1", onOpenSource),
            renderWorkfileLinks(h, D6_ALL_WORKFILES)
          )

        case "d6_a2": {
          const filteredBordereau = DOSSIER06_BORDEREAU.filter(
            (e) =>
              model.bordereauStatus === "all" ||
              e.statut === model.bordereauStatus
          )
          const luCount = DOSSIER06_BORDEREAU.filter((e) => e.statut === "lu").length
          const localiseCount = DOSSIER06_BORDEREAU.filter(
            (e) => e.statut === "localise"
          ).length

          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A2",
              title: "Bordereau et séries CSV",
              summary:
                `Inventaire intégral des ${DOSSIER06_BORDEREAU.length} pièces du Dossier 06 (ART-001 à ART-024, dont 9 PDF miroirs locaux archivés en Git LFS) et des deux séries chiffrées CSV.`
            }),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children(
                  `Inventaire du bordereau Dossier 06 (${DOSSIER06_BORDEREAU.length} pièces)`
                ),
              h.div.class("filter-bar").children(
                ...[
                  { id: "all", label: `Toutes (${DOSSIER06_BORDEREAU.length})` },
                  { id: "lu", label: `Lu sur pièce (${luCount})` },
                  { id: "localise", label: `Localisé (${localiseCount})` }
                ].map((f) =>
                  h.button
                    .class("pill", model.bordereauStatus === f.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      ArtModerneMessage.SelectedBordereauStatus({ status: f.id })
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
                    ...D6_CSV_SERIES.map((s) =>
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
            renderWorkfileLinks(h, D6_ALL_WORKFILES)
          )
        }

        case "d6_a3":
          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A3",
              title: "Archives à ouvrir en salle",
              summary:
                "Trois fonds institutionnels américains localisés mais non ouverts sur place déterminent les deux zones comptables encore ouvertes du dossier, auxquels s'ajoute le chantier des livres de galeries privées (1943–1973)."
            }),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Plan de tir prioritaire en salle de lecture"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Dépôt"),
                      h.th.children("Cote"),
                      h.th.children("Ce que l'ouverture permettrait de trancher"),
                      h.th.children("Statut"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...ART_MODERNE_ARCHIVES.map((row) =>
                      h.tr.children(
                        h.td.children(h.strong.children(row.archive)),
                        h.td.class("mono").children(row.cote),
                        h.td.children(row.what),
                        h.td.children(StatusBadge(h, row.status)),
                        h.td.children(SourceChipRow(h, row.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Angle mort assumé : le marché privé 1943–1973"),
              h.p.class("annales-prose").children(
                "Le présent corpus établit l'antériorité européenne (ART-001, ART-002), le salariat civil du New Deal (ART-003), la percée chez Peggy Guggenheim (ART-004), la fracture américaine de guerre froide (ART-005 à ART-015) et le levier fiscal IRC § 170 (ART-016). Il ne dépouille pas encore les livres de comptes des galeries privées new-yorkaises (Betty Parsons, Sidney Janis, Leo Castelli) ni les archives critiques (Clement Greenberg, Harold Rosenberg) entre 1943 et 1973 : ce chantier permettra d'arbitrer plus finement la part du réseau marchand privé face aux trois leviers publics et parapublics."
              )
            ),
            renderWorkfileLinks(h, D6_ALL_WORKFILES)
          )
      }
    })()

    return renderDossierShell(h, {
      dossierCode: "06",
      dossierTitle: "Art moderne, État américain et fabrique du prix",
      spanLabel: "1870–2025",
      items: DOSSIER06_NAV_ITEMS,
      activeId: page,
      onNavigate,
      onBackHome: () => ArtModerneMessage.ClickedBackHome(),
      content: body
    })
  }
})
