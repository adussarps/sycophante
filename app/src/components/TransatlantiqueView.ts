import { UiSchema, type View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  D7_ACT2_CALLOUT,
  D7_ACT2_SUBLINKS,
  D7_ACT4_SUBLINKS,
  D7_ALL_WORKFILES,
  D7_CSV_SERIES,
  D7_ENTRY_BRIDGE,
  D7_SECTION_1,
  D7_SECTION_2_BLOCKS,
  D7_SECTION_2_GAP,
  D7_SECTION_2_HEADER,
  D7_SECTION_2_WORKFILES,
  D7_SECTION_3,
  D7_SECTION_4,
  D7_SECTION_5,
  DOSSIER07_ENTRY,
  DOSSIER07_NAV_ITEMS,
  DOSSIER07_TIMELINE,
  type Dossier07PageId,
  type Dossier07SectionSpec
} from "../data/dossier07Content.ts"
import {
  TRANSATLANTIQUE_ARCHIVES,
  TRANSATLANTIQUE_CLAIMS,
  TRANSATLANTIQUE_THESES,
  TRANSATLANTIQUE_TIERS,
  TRANSATLANTIQUE_TIMELINE
} from "../data/transatlantiqueData.ts"
import type {
  EpisodeCalloutSpec,
  EpisodeSubLink
} from "../framework/dossierTemplate.ts"
import { annotatePedagogicText } from "../framework/glossaire.ts"
import { BORDEREAU_ENTRIES } from "../generated/archiveMirrors.ts"
import { AcueEvidence } from "./AcueEvidence.ts"
import {
  renderD7AcueShareFigure,
  renderD7ChickenWarFigure,
  renderD7CinemaQuotaFigure,
  renderD7FundingScaleFigure
} from "./Dossier07Charts.ts"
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

export const Dossier07PageSchema = Schema.Literals([
  "d7_entree",
  "d7_s1",
  "d7_s2",
  "d7_s3",
  "d7_s4",
  "d7_s5",
  "d7_a1",
  "d7_a2",
  "d7_a3"
])

export const TransatlantiqueMessage = UiSchema.TaggedEnum({
  ClickedNavigate: { page: Schema.String },
  ClickedBackHome: {},
  ClickedSource: { sourceId: Schema.String },
  SelectedBordereauStatus: { status: Schema.String },
  InspectedChartPoint: { key: Schema.String }
})

export const TransatlantiqueEvents = UiSchema.TaggedEnum({
  RequestedNavigate: { page: Schema.String },
  RequestedBackHome: {},
  RequestedOpenSource: { sourceId: Schema.String }
})

const TransatlantiqueDef = Html.component({
  name: "TransatlantiqueView",
  props: Schema.Struct({
    page: Dossier07PageSchema
  }),
  model: Schema.Struct({
    bordereauStatus: Schema.String,
    inspectedKey: Schema.String
  }),
  message: TransatlantiqueMessage,
  events: TransatlantiqueEvents
})

const DOSSIER07_BORDEREAU = BORDEREAU_ENTRIES.filter((e) =>
  e.dossier.startsWith("07-")
)

const TIER_LABELS: Readonly<Record<(typeof TRANSATLANTIQUE_TIMELINE)[number]["tier"], string>> = {
  commercial: "Commercial",
  public: "Public",
  clandestin: "Clandestin",
  europe: "Europe",
  riposte: "Riposte"
}

const MODEL_STATUS_LABELS: Readonly<
  Record<(typeof TRANSATLANTIQUE_THESES)[number]["modelStatus"], string>
> = {
  refuted: "refuted",
  open_hypothesis: "open_hypothesis",
  consensus: "consensus"
}

const renderD7FiveStepAct = <M>(
  h: Html.H<M>,
  spec: Dossier07SectionSpec,
  onNavigate: (id: string) => M,
  onOpenSource: (sourceId: string) => M,
  options?: {
    readonly figureNode?: View.Content<M, never>
    readonly callout?: EpisodeCalloutSpec
    readonly subLinks?: ReadonlyArray<EpisodeSubLink>
  }
): View.Content<M, never> =>
  renderFiveStepSection(h, {
    code: spec.code,
    dateLabel: spec.dateLabel,
    kindLabel: "Acte",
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

export const TransatlantiqueView = TransatlantiqueDef.make({
  init: () => ({
    bordereauStatus: "all",
    inspectedKey: ""
  }),
  update: {
    ClickedNavigate: ($, { page }) =>
      $.emit(TransatlantiqueEvents.RequestedNavigate({ page })),
    ClickedBackHome: ($) => $.emit(TransatlantiqueEvents.RequestedBackHome()),
    ClickedSource: ($, { sourceId }) =>
      $.emit(TransatlantiqueEvents.RequestedOpenSource({ sourceId })),
    SelectedBordereauStatus: ($, { status }) =>
      $.evolve({ bordereauStatus: status }),
    InspectedChartPoint: ($, { key }) => $.evolve({ inspectedKey: key })
  },
  view: (h, model) => {
    const page: Dossier07PageId = h.props.page
    const onNavigate = (id: string): typeof TransatlantiqueMessage.Type =>
      TransatlantiqueMessage.ClickedNavigate({ page: id })
    const onOpenSource = (sourceId: string): typeof TransatlantiqueMessage.Type =>
      TransatlantiqueMessage.ClickedSource({ sourceId })
    const chartInteraction = {
      activeKey: model.inspectedKey,
      onInspect: (key: string) => TransatlantiqueMessage.InspectedChartPoint({ key }),
      onOpenSource
    }

    const body = ((): View.Content<typeof TransatlantiqueMessage.Type, never> => {
      switch (page) {
        case "d7_entree":
          return h.div.children(
            renderDossierBridgeBanner(h, D7_ENTRY_BRIDGE, onNavigate, onOpenSource),
            renderDossierTimeline(h, {
              entry: DOSSIER07_ENTRY,
              timeline: DOSSIER07_TIMELINE,
              onNavigate,
              onOpenSource
            })
          )

        case "d7_s1":
          return renderD7FiveStepAct(h, D7_SECTION_1, onNavigate, onOpenSource, {
            figureNode: renderD7CinemaQuotaFigure(h, {
              title: D7_SECTION_1.chartTitle!,
              caption: D7_SECTION_1.chartCaption!,
              sourceIds: D7_SECTION_1.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          })

        case "d7_s3":
          return renderD7FiveStepAct(h, D7_SECTION_3, onNavigate, onOpenSource, {
            figureNode: renderD7FundingScaleFigure(h, {
              title: D7_SECTION_3.chartTitle!,
              caption: D7_SECTION_3.chartCaption!,
              sourceIds: D7_SECTION_3.chartSourceIds ?? [],
              interaction: chartInteraction
            }),
            callout: D7_ACT2_CALLOUT,
            subLinks: D7_ACT2_SUBLINKS
          })

        case "d7_s4":
          return renderD7FiveStepAct(h, D7_SECTION_4, onNavigate, onOpenSource, {
            figureNode: h.div.children(
              renderD7AcueShareFigure(h, {
                title: D7_SECTION_4.chartTitle!,
                caption: D7_SECTION_4.chartCaption!,
                sourceIds: D7_SECTION_4.chartSourceIds ?? [],
                interaction: chartInteraction
              }),
              AcueEvidence(h, { onOpenSource })
            )
          })

        case "d7_s5":
          return renderD7FiveStepAct(h, D7_SECTION_5, onNavigate, onOpenSource, {
            figureNode: renderD7ChickenWarFigure(h, {
              title: D7_SECTION_5.chartTitle!,
              caption: D7_SECTION_5.chartCaption!,
              sourceIds: D7_SECTION_5.chartSourceIds ?? [],
              interaction: chartInteraction
            }),
            subLinks: D7_ACT4_SUBLINKS
          })

        case "d7_s2":
          return h.div.class("dossier-section-body").children(
            renderSectionHeader(h, {
              code: D7_SECTION_2_HEADER.code,
              kindLabel: "Volet transversal · Banc de confrontation",
              title: D7_SECTION_2_HEADER.title,
              question: D7_SECTION_2_HEADER.question,
              answer: D7_SECTION_2_HEADER.answer,
              onNavigate
            }),
            h.div.class("contested-section-stack").children(
              ...D7_SECTION_2_BLOCKS.map((b) =>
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
              "Les statuts formels des six thèses et la sortie du moteur CUE + Datalog figurent en ",
              h.button
                .class("inline-nav-link")
                .attrs({ type: "button" })
                .on("click", onNavigate("d7_a3"))
                .children("annexe A3 (Audit épistémique CUE et Datalog)"),
              ". Le volet élites artistiques du même dispositif est instruit dans le ",
              h.button
                .class("inline-nav-link")
                .attrs({ type: "button" })
                .on("click", onNavigate("art-moderne"))
                .children("Dossier 06 (Art moderne)"),
              "."
            ),
            renderGapLine(h, D7_SECTION_2_GAP, onOpenSource),
            AcueEvidence(h, { onOpenSource }),
            renderWorkfileLinks(h, D7_SECTION_2_WORKFILES)
          )

        case "d7_a1":
          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A1",
              title: "Chronologie et affirmations",
              summary:
                "Dix-sept jalons datés de 1940 à 1993 classés par étage, la carte des trois étages américains et les douze affirmations majeures confrontées aux pièces."
            }),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Chronologie détaillée 1940–1993"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Date"),
                      h.th.children("Étage"),
                      h.th.children("Jalon"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...TRANSATLANTIQUE_TIMELINE.map((item) =>
                      h.tr.children(
                        h.td.class("mono").children(item.date),
                        h.td.children(TIER_LABELS[item.tier]),
                        h.td.children(
                          h.div.class("cell-title").children(item.title),
                          h.div.children(item.detail)
                        ),
                        h.td.children(SourceChipRow(h, item.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Les trois étages américains"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Étage"),
                      h.th.children("Public visé"),
                      h.th.children("Instruments"),
                      h.th.children("Montants"),
                      h.th.children("Limite"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...TRANSATLANTIQUE_TIERS.map((tier) =>
                      h.tr.children(
                        h.td.children(
                          h.div.class("cell-title").children(tier.title),
                          h.div.class("mono", "cell-cote").children(tier.period)
                        ),
                        h.td.children(tier.audience),
                        h.td.children(tier.instruments),
                        h.td.children(tier.amount),
                        h.td.children(tier.limit),
                        h.td.children(SourceChipRow(h, tier.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Douze affirmations confrontées aux pièces"),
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
                    ...TRANSATLANTIQUE_CLAIMS.map((row) =>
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
            renderWorkfileLinks(h, D7_ALL_WORKFILES)
          )

        case "d7_a2": {
          const filteredBordereau = DOSSIER07_BORDEREAU.filter(
            (e) =>
              model.bordereauStatus === "all" ||
              e.statut === model.bordereauStatus
          )
          const luCount = DOSSIER07_BORDEREAU.filter((e) => e.statut === "lu").length
          const localiseCount = DOSSIER07_BORDEREAU.filter(
            (e) => e.statut === "localise"
          ).length

          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A2",
              title: "Bordereau et salle de lecture",
              summary:
                `Inventaire intégral des ${DOSSIER07_BORDEREAU.length} pièces du Dossier 07 (TRN-001 à TRN-025, dont 8 PDF miroirs locaux archivés en Git LFS), des deux séries chiffrées CSV et des trois fonds à ouvrir sur place.`
            }),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children(
                  `Inventaire du bordereau Dossier 07 (${DOSSIER07_BORDEREAU.length} pièces)`
                ),
              h.div.class("filter-bar").children(
                ...[
                  { id: "all", label: `Toutes (${DOSSIER07_BORDEREAU.length})` },
                  { id: "lu", label: `Lu sur pièce (${luCount})` },
                  { id: "localise", label: `Localisé (${localiseCount})` }
                ].map((f) =>
                  h.button
                    .class("pill", model.bordereauStatus === f.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      TransatlantiqueMessage.SelectedBordereauStatus({ status: f.id })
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
              h.h2.class("annales-h2").children("Plan de tir en salle de lecture"),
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
                    ...TRANSATLANTIQUE_ARCHIVES.map((row) =>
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
              ),
              h.p.class("annales-note").children(
                "Conformément aux règles du corpus, aucune citation verbatim n'est avancée pour ces trois fonds localisés tant que les cartons n'ont pas été ouverts sur place."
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
                    ...D7_CSV_SERIES.map((s) =>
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
            renderWorkfileLinks(h, D7_ALL_WORKFILES)
          )
        }

        case "d7_a3":
          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A3",
              title: "Audit épistémique CUE et Datalog",
              summary:
                "Confrontation des six thèses (y compris thèses contrariennes, Christophe Réveillard et conditions d'invalidation), statut formel dérivé du modèle CUE v2 et sortie vérifiée du moteur Datalog stratifié."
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
                    ...TRANSATLANTIQUE_THESES.map((th) =>
                      h.tr.children(
                        h.td.children(
                          h.div.class("cell-title").children(`${th.id} · ${th.title}`),
                          h.div.class("mono", "cell-cote").children(
                            `Modèle CUE : ${MODEL_STATUS_LABELS[th.modelStatus]}`
                          )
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
            EpistemicAuditSection(h, "07-architecture-transatlantique", "A3", onOpenSource),
            renderWorkfileLinks(h, D7_ALL_WORKFILES)
          )
      }
    })()

    return renderDossierShell(h, {
      dossierCode: "07",
      dossierTitle: "L'architecture transatlantique d'après-guerre",
      spanLabel: "1945–1995",
      items: DOSSIER07_NAV_ITEMS,
      activeId: page,
      onNavigate,
      onBackHome: () => TransatlantiqueMessage.ClickedBackHome(),
      content: body
    })
  }
})
