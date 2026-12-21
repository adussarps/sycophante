import { UiSchema, type View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { EpistemicAuditSection } from "./EpistemicAuditSection.ts"
import {
  CENTRAL_BANK_COMPARISON,
  LAW_1973_COMPARISON,
  MODERN_ACTORS,
  MODERN_DOUBTS,
  PROOF_1973
} from "../data/banqueDeFranceModern.ts"
import {
  D2_A1_SCHOOLS,
  D2_ALL_WORKFILES,
  D2_COMMENSURABILITY,
  D2_FOREIGN_ARCHIVES_SUMMARY,
  D2_READING_ROOM_PLAN,
  D2_SECTION_1,
  D2_SECTION_2_BLOCKS,
  D2_SECTION_2_GAP,
  D2_SECTION_2_HEADER,
  D2_SECTION_2_WORKFILES,
  D2_SECTION_3,
  D2_SECTION_4,
  D2_SECTION_5,
  D2_SECTION_6,
  D2_SECTION_7,
  DOSSIER02_ENTRY,
  DOSSIER02_NAV_ITEMS,
  DOSSIER02_TIMELINE,
  type Dossier02PageId,
  type Dossier02SectionSpec
} from "../data/dossier02Content.ts"
import { BORDEREAU_ENTRIES } from "../generated/archiveMirrors.ts"
import { LegalEvidence } from "./LegalEvidence.ts"
import {
  renderD2Section1Figure,
  renderD2Section3Figure,
  renderD2Section4Figure,
  renderD2Section5Figure,
  renderD2Section7Figure
} from "./Dossier02Charts.ts"
import {
  renderAnnexHeader,
  renderDossierShell,
  renderDossierTimeline,
  renderGapLine,
  renderPieceEvidenceBlock,
  renderSectionHeader,
  renderWorkfileLinks
} from "./DossierTemplate.ts"
import {
  LayerBadge,
  SourceChipRow,
  StatusBadge,
  VerdictBadge
} from "./SourceChips.ts"
import { annotatePedagogicText } from "../framework/glossaire.ts"

export const Dossier02PageSchema = Schema.Literals([
  "d2_entree",
  "d2_s1",
  "d2_s2",
  "d2_s3",
  "d2_s4",
  "d2_s5",
  "d2_s6",
  "d2_s7",
  "d2_a1",
  "d2_a2",
  "d2_a3"
])

export const Dossier02Message = UiSchema.TaggedEnum({
  ClickedNavigate: { page: Schema.String },
  ClickedBackHome: {},
  ClickedOpenSource: { sourceId: Schema.String },
  SelectedBordereauStatus: { status: Schema.String },
  SelectedActorEra: { era: Schema.String },
  InspectedChartPoint: { key: Schema.String }
})

export const Dossier02Events = UiSchema.TaggedEnum({
  RequestedNavigate: { page: Schema.String },
  RequestedBackHome: {},
  RequestedOpenSource: { sourceId: Schema.String }
})

const Dossier02Def = Html.component({
  name: "Dossier02View",
  props: Schema.Struct({
    page: Dossier02PageSchema
  }),
  model: Schema.Struct({
    bordereauStatus: Schema.String,
    actorEra: Schema.String,
    inspectedKey: Schema.String
  }),
  message: Dossier02Message,
  events: Dossier02Events
})

const DOSSIER02_BORDEREAU = BORDEREAU_ENTRIES.filter((e) =>
  e.dossier.startsWith("02-")
)

const renderStandardSection = <M>(
  h: Html.H<M>,
  spec: Dossier02SectionSpec,
  onNavigate: (id: string) => M,
  onOpenSource: (sourceId: string) => M,
  figureNode?: View.Content<M, never>
): View.Content<M, never> =>
  h.div.class("dossier-section-body").children(
    renderSectionHeader(h, {
      code: spec.code,
      dateLabel: spec.dateLabel,
      title: spec.title,
      question: spec.question,
      answer: spec.answer,
      contestedTargetId: spec.contestedTargetId,
      contestedTag: spec.contestedTag,
      onNavigate
    }),
    spec.id === "d2_s4" && LegalEvidence(h, { proof: PROOF_1973, onOpenSource }),
    ...spec.blocks.map((block) =>
      renderPieceEvidenceBlock(h, block, onOpenSource)
    ),
    figureNode !== undefined && figureNode,
    spec.noChartNote !== undefined &&
      h.p.class("annales-note").children(spec.noChartNote),
    renderGapLine(h, spec.gap, onOpenSource),
    renderWorkfileLinks(h, spec.workfiles)
  )

export const Dossier02View = Dossier02Def.make({
  init: () => ({
    bordereauStatus: "all",
    actorEra: "all",
    inspectedKey: ""
  }),
  update: {
    ClickedNavigate: ($, { page }) =>
      $.emit(Dossier02Events.RequestedNavigate({ page })),
    ClickedBackHome: ($) => $.emit(Dossier02Events.RequestedBackHome()),
    ClickedOpenSource: ($, { sourceId }) =>
      $.emit(Dossier02Events.RequestedOpenSource({ sourceId })),
    SelectedBordereauStatus: ($, { status }) =>
      $.evolve({ bordereauStatus: status }),
    SelectedActorEra: ($, { era }) => $.evolve({ actorEra: era }),
    InspectedChartPoint: ($, { key }) => $.evolve({ inspectedKey: key })
  },
  view: (h, model) => {
    const page: Dossier02PageId = h.props.page
    const onNavigate = (id: string): typeof Dossier02Message.Type =>
      Dossier02Message.ClickedNavigate({ page: id })
    const onOpenSource = (sourceId: string): typeof Dossier02Message.Type =>
      Dossier02Message.ClickedOpenSource({ sourceId })
    const chartInteraction = {
      activeKey: model.inspectedKey,
      onInspect: (key: string) => Dossier02Message.InspectedChartPoint({ key }),
      onOpenSource
    }

    const body = ((): View.Content<typeof Dossier02Message.Type, never> => {
      switch (page) {
        case "d2_entree":
          return renderDossierTimeline(h, {
            entry: DOSSIER02_ENTRY,
            timeline: DOSSIER02_TIMELINE,
            onNavigate,
            onOpenSource
          })

        case "d2_s1":
          return renderStandardSection(
            h,
            D2_SECTION_1,
            onNavigate,
            onOpenSource,
            renderD2Section1Figure(h, {
              title: D2_SECTION_1.chartTitle!,
              caption: D2_SECTION_1.chartCaption!,
              sourceIds: D2_SECTION_1.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          )

        case "d2_s2":
          return h.div.class("dossier-section-body").children(
            renderSectionHeader(h, {
              code: D2_SECTION_2_HEADER.code,
              kindLabel: "Volet transversal · Banc de confrontation",
              title: D2_SECTION_2_HEADER.title,
              question: D2_SECTION_2_HEADER.question,
              answer: D2_SECTION_2_HEADER.answer,
              onNavigate
            }),
            h.div.class("contested-section-stack").children(
              ...D2_SECTION_2_BLOCKS.map((b) =>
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
              "Volet transversal sans courbe : la confrontation porte sur les textes normatifs et bilans détaillés dans les épisodes de la frise. L'examen des cinq écoles et le tableau article par article de la loi de 1973 figurent en ",
              h.button
                .class("inline-nav-link")
                .attrs({ type: "button" })
                .on("click", onNavigate("d2_a1"))
                .children("annexe A1 (Les récits et l'écart)"),
              "."
            ),
            renderGapLine(h, D2_SECTION_2_GAP, onOpenSource),
            renderWorkfileLinks(h, D2_SECTION_2_WORKFILES)
          )

        case "d2_s3":
          return renderStandardSection(
            h,
            D2_SECTION_3,
            onNavigate,
            onOpenSource,
            renderD2Section3Figure(h, {
              title: D2_SECTION_3.chartTitle!,
              caption: D2_SECTION_3.chartCaption!,
              sourceIds: D2_SECTION_3.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          )

        case "d2_s4":
          return renderStandardSection(
            h,
            D2_SECTION_4,
            onNavigate,
            onOpenSource,
            renderD2Section4Figure(h, {
              title: "Dette publique et charge d'intérêts sur axe temps linéaire, 1950–2025",
              caption:
                "Panneau A : dette publique (% PIB, série reconstruite en tireté 1950–1975 puis série homogène INSEE Maastricht en trait plein dès 1978, repère 1973 sans rupture immédiate). Panneau B : charge d'intérêts (% PIB à partir de 1975), pic à 3,6 % en 1996 puis reflux jusqu'en 2020 avant remontée en 2025.",
              sourceIds: D2_SECTION_4.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          )

        case "d2_s5":
          return renderStandardSection(
            h,
            D2_SECTION_5,
            onNavigate,
            onOpenSource,
            renderD2Section5Figure(h, {
              title: "Détenteurs de la dette (T2 2025) et apurement des concours BdF (1983–1993)",
              caption:
                "Panneau A : détenteurs au T2 2025 en barres horizontales triées sans troncature (55,4 % investisseurs non-résidents, 80,8 % sur BTF court terme ; total AFT arrondi à 100,3 % ; lacune d'archive 1985–1995 non extrapolée). Panneau B : concours directs en ordre chronologique (0 → 5,76 → 36,03 milliards de francs fin 1992) face au plafond initial de 1973 (20,5 milliards de francs).",
              sourceIds: D2_SECTION_5.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          )

        case "d2_s6":
          return renderStandardSection(h, D2_SECTION_6, onNavigate, onOpenSource)

        case "d2_s7":
          return renderStandardSection(
            h,
            D2_SECTION_7,
            onNavigate,
            onOpenSource,
            renderD2Section7Figure(h, {
              title: "Compte de résultat (2021–2025) et bilan de la Banque de France par régime",
              caption:
                "Panneau A : compte de résultat 2021–2025 (2019–2020 non inventés) avec couleur fixe par série quel que soit le signe et marque propre sur zéro exact (perte nette −7,7 milliards d'euros en 2024, redressement +8,1 milliards d'euros en 2025). Panneaux B1 et B2 : paliers de bilan en % du PIB (13,2 % / 27,6 % / 68,2 %) et contraction du bilan de 2 042,8 à 1 521 milliards d'euros.",
              sourceIds: D2_SECTION_7.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          )

        case "d2_a1":
          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A1",
              title: "Les récits et l'écart",
              summary:
                "Confrontation des cinq lectures contemporaines de la période 1945–2025 aux textes normatifs et aux bilans, suivie de la mise à plat article par article de la loi du 3 janvier 1973."
            }),
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Cinq lectures confrontées aux pièces"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("École et étage"),
                      h.th.children("Verdict"),
                      h.th.children("Ce qui tient"),
                      h.th.children("Angle mort ou écart"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...D2_A1_SCHOOLS.map((sc) =>
                      h.tr.children(
                        h.td.children(
                          h.div.class("cell-title").children(sc.school),
                          h.div.class("cell-cote").children(sc.authors),
                          LayerBadge(h, sc.layer)
                        ),
                        h.td.children(VerdictBadge(h, sc.verdict, sc.verdictLabel)),
                        h.td.children(...annotatePedagogicText(h, sc.holds)),
                        h.td.children(...annotatePedagogicText(h, sc.gap)),
                        h.td.children(SourceChipRow(h, sc.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children("La loi du 3 janvier 1973 : confrontation verbatim"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Affirmation courante"),
                      h.th.children("Texte officiel"),
                      h.th.children("Verdict"),
                      h.th.children("Écart constaté"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...LAW_1973_COMPARISON.map((row) =>
                      h.tr.children(
                        h.td.children(row.claim),
                        h.td.children(
                          h.div.class("mono", "cell-cote").children(row.articleRef),
                          h.div.children(row.textQuote)
                        ),
                        h.td.children(
                          VerdictBadge(
                            h,
                            row.verdict,
                            row.verdict === "confirme"
                              ? "Confirmé sur texte"
                              : "Réfuté sur texte"
                          )
                        ),
                        h.td.children(...annotatePedagogicText(h, row.gap)),
                        h.td.children(SourceChipRow(h, row.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            renderWorkfileLinks(h, D2_ALL_WORKFILES),
            EpistemicAuditSection(h, "02-banque-de-france-1945-2025", "Audit", onOpenSource)
          )

        case "d2_a2": {
          const filteredBordereau = DOSSIER02_BORDEREAU.filter(
            (e) =>
              model.bordereauStatus === "all" ||
              e.statut === model.bordereauStatus
          )
          const confronteCount = DOSSIER02_BORDEREAU.filter(
            (e) => e.statut === "confronte"
          ).length
          const luCount = DOSSIER02_BORDEREAU.filter(
            (e) => e.statut === "lu"
          ).length
          const localiseCount = DOSSIER02_BORDEREAU.filter(
            (e) => e.statut === "localise"
          ).length

          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A2",
              title: "Inventaire et contrôle",
              summary:
                `Clause de commensurabilité des trois régimes monétaires (1945–2025), bordereau intégral des ${DOSSIER02_BORDEREAU.length} pièces du Dossier 02 et limites statistiques consignées.`
            }),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children("Clause de commensurabilité (trois régimes monétaires)"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Régime et période"),
                      h.th.children("Instruments de financement"),
                      h.th.children("Contrainte dominante")
                    )
                  ),
                  h.tbody.children(
                    ...D2_COMMENSURABILITY.map((c) =>
                      h.tr.children(
                        h.td.children(
                          h.div.class("cell-title").children(c.regime),
                          h.div.class("mono", "cell-cote").children(c.period)
                        ),
                        h.td.children(...annotatePedagogicText(h, c.rules)),
                        h.td.children(...annotatePedagogicText(h, c.constraint))
                      )
                    )
                  )
                )
              )
            ),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children(
                  `Inventaire du bordereau Dossier 02 (${DOSSIER02_BORDEREAU.length} pièces)`
                ),
              h.div.class("filter-bar").children(
                ...[
                  { id: "all", label: `Toutes (${DOSSIER02_BORDEREAU.length})` },
                  { id: "confronte", label: `Confronté (${confronteCount})` },
                  { id: "lu", label: `Lu sur pièce (${luCount})` },
                  { id: "localise", label: `Localisé (${localiseCount})` }
                ].map((f) =>
                  h.button
                    .class("pill", model.bordereauStatus === f.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      Dossier02Message.SelectedBordereauStatus({ status: f.id })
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
              h.h2.class("annales-h2").children("Limites et périmètres statistiques"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Point ouvert"),
                      h.th.children("Précision de périmètre"),
                      h.th.children("Suite prévue"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...MODERN_DOUBTS.map((d) =>
                      h.tr.children(
                        h.td.class("cell-title").children(d.title),
                        h.td.children(...annotatePedagogicText(h, d.explanation)),
                        h.td.children(...annotatePedagogicText(h, d.nextStep)),
                        h.td.children(SourceChipRow(h, d.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            renderWorkfileLinks(h, D2_ALL_WORKFILES)
          )
        }

        case "d2_a3": {
          const visibleActors = MODERN_ACTORS.filter(
            (a) => model.actorEra === "all" || a.era === model.actorEra
          )

          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A3",
              title: "Archives et chantiers ouverts",
              summary:
                "Quarante-sept pièces étrangères déclassifiées (FRUS, CIA CREST, FOMC, Bundesbank), contre-champ Bank of England et Federal Reserve, prosopographie des dirigeants et cotes à ouvrir en salle."
            }),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children("Archives étrangères déclassifiées (47 pièces)"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Séquence"),
                      h.th.children("Corpus lu"),
                      h.th.children("Apports vérifiés"),
                      h.th.children("Pièce")
                    )
                  ),
                  h.tbody.children(
                    ...D2_FOREIGN_ARCHIVES_SUMMARY.map((f) =>
                      h.tr.children(
                        h.td.class("mono").children(f.period),
                        h.td.children(f.corpus),
                        h.td.children(...annotatePedagogicText(h, f.finding)),
                        h.td.children(SourceChipRow(h, [f.sourceId], onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children("Contre-champ : Eurosystème, Bank of England et Fed"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Dimension"),
                      h.th.children("Eurosystème et BdF"),
                      h.th.children("Bank of England"),
                      h.th.children("Federal Reserve"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...CENTRAL_BANK_COMPARISON.map((row) =>
                      h.tr.children(
                        h.td.class("cell-title").children(row.dimension),
                        h.td.children(...annotatePedagogicText(h, row.eurosystem)),
                        h.td.children(...annotatePedagogicText(h, row.boe)),
                        h.td.children(...annotatePedagogicText(h, row.fed)),
                        h.td.children(SourceChipRow(h, row.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
            ),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children(`Prosopographie des acteurs (${MODERN_ACTORS.length} profils)`),
              h.div.class("filter-bar").children(
                ...[
                  { id: "all", label: `Tous (${MODERN_ACTORS.length})` },
                  { id: "circuit", label: "Circuit du Trésor" },
                  { id: "marche", label: "Transition et marché" },
                  { id: "eurosysteme", label: "Eurosystème" }
                ].map((f) =>
                  h.button
                    .class("pill", model.actorEra === f.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      Dossier02Message.SelectedActorEra({ era: f.id })
                    )
                    .children(f.label)
                )
              ),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Dirigeant et mandat"),
                      h.th.children("Acte décisif"),
                      h.th.children("Tension institutionnelle"),
                      h.th.children("Pièces")
                    )
                  ),
                  h.tbody.children(
                    ...visibleActors.map((a) =>
                      h.tr.children(
                        h.td.children(
                          h.div.class("cell-title").children(a.name),
                          h.div.class("cell-cote").children(a.years)
                        ),
                        h.td.children(...annotatePedagogicText(h, a.decisiveAct)),
                        h.td.children(...annotatePedagogicText(h, a.tension)),
                        h.td.children(SourceChipRow(h, a.sourceIds, onOpenSource))
                      )
                    )
                  )
                )
              )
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
                    ...D2_READING_ROOM_PLAN.map((p) =>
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
            renderWorkfileLinks(h, D2_ALL_WORKFILES)
          )
        }
      }
    })()

    return renderDossierShell(h, {
      dossierCode: "02",
      dossierTitle: "Banque de France, 1945–2025",
      spanLabel: DOSSIER02_TIMELINE.spanLabel,
      items: DOSSIER02_NAV_ITEMS,
      activeId: page,
      onNavigate,
      onBackHome: () => Dossier02Message.ClickedBackHome(),
      content: body
    })
  }
})
