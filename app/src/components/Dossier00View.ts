import { UiSchema, type View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  BIENS_NATIONAUX,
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
  D0_SECTION_3,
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
import { annotatePedagogicText } from "../framework/glossaire.ts"
import {
  renderD0BiensNationauxFigure,
  renderD0Section1Figure,
  renderD0Section3Figure,
  renderD0Section4Figure,
  renderD0Section5Figure,
  renderD0Section6Figure
} from "./Dossier00Charts.ts"
import {
  renderAnnexHeader,
  renderDossierShell,
  renderDossierTimeline,
  renderEpisodeCallout,
  renderEpisodeSubLinks,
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

export const Dossier00PageSchema = Schema.Literals([
  "d0_entree",
  "d0_s1",
  "d0_s2",
  "d0_s3",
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
    inspectedKey: Schema.String
  }),
  message: Dossier00Message,
  events: Dossier00Events
})

const DOSSIER00_BORDEREAU = BORDEREAU_ENTRIES.filter((e) =>
  e.dossier.startsWith("00-")
)

const renderStandardSection = <M>(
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
  h.div.class("dossier-section-body").children(
    renderSectionHeader(h, {
      code: spec.code,
      dateLabel: spec.dateLabel,
      kindLabel: options?.kindLabel,
      title: spec.title,
      question: spec.question,
      answer: spec.answer,
      contestedTargetId: spec.contestedTargetId,
      contestedTag: spec.contestedTag,
      onNavigate
    }),
    ...(spec.introParagraphs ?? []).map((p) =>
      h.p.class("annales-prose", "episode-intro").children(...annotatePedagogicText(h, p))
    ),
    ...spec.blocks.map((block) =>
      renderPieceEvidenceBlock(h, block, onOpenSource)
    ),
    options?.callout !== undefined &&
      renderEpisodeCallout(h, options.callout, onOpenSource),
    options?.figureNode !== undefined && options.figureNode,
    options?.subLinks !== undefined &&
      renderEpisodeSubLinks(
        h,
        "Prolongements et comparaisons",
        options.subLinks,
        onNavigate
      ),
    renderGapLine(h, spec.gap, onOpenSource),
    renderWorkfileLinks(h, spec.workfiles)
  )

export const Dossier00View = Dossier00Def.make({
  init: () => ({
    bordereauStatus: "all",
    biensFilter: "all",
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
          return renderStandardSection(h, D0_SECTION_1, onNavigate, onOpenSource, {
            figureNode: renderD0Section1Figure(h, {
              title: D0_SECTION_1.chartTitle!,
              caption:
                "Panneau A : la Caisse d'Escompte fonctionne huit ans sur un escompte commercial couvert en espèces, hormis l'alerte d'août 1783 sur avance secrète de 6 millions de livres tournois. Panneau B : la Banque générale de Law contient son stock net de billets sous 45 millions de livres tournois tout en maintenant le change Paris–Londres au-dessus du pair métallique (45,3 pence sterling pour 1 écu de 3 livres).",
              sourceIds: D0_SECTION_1.chartSourceIds ?? [],
              interaction: chartInteraction
            })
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

        case "d0_s3":
          return renderStandardSection(h, D0_SECTION_3, onNavigate, onOpenSource, {
            figureNode: renderD0Section3Figure(h, {
              title: D0_SECTION_3.chartTitle!,
              caption: D0_SECTION_3.chartCaption!,
              sourceIds: D0_SECTION_3.chartSourceIds ?? [],
              interaction: chartInteraction
            }),
            callout: D0_LAW_CALLOUT,
            subLinks: D0_LAW_SUBLINKS
          })

        case "d0_s4":
          return renderStandardSection(h, D0_SECTION_4, onNavigate, onOpenSource, {
            figureNode: renderD0Section4Figure(h, {
              title: D0_SECTION_4.chartTitle!,
              caption: D0_SECTION_4.chartCaption!,
              sourceIds: D0_SECTION_4.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          })

        case "d0_s5":
          return renderStandardSection(h, D0_SECTION_5, onNavigate, onOpenSource, {
            figureNode: renderD0Section5Figure(h, {
              title: D0_SECTION_5.chartTitle!,
              caption: D0_SECTION_5.chartCaption!,
              sourceIds: D0_SECTION_5.chartSourceIds ?? [],
              interaction: chartInteraction
            })
          })

        case "d0_s6":
          return renderStandardSection(h, D0_SECTION_6, onNavigate, onOpenSource, {
            kindLabel: "Contre-champ transversal",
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
                "Ventes nominatives de biens nationaux (1791–1798) mesurant la part réellement payée en métal et le gain réel de l'acheteur (% du prix économisé grâce à la chute du papier), ainsi que les cotes prioritaires à consulter en salle de lecture."
            }),
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children(
                  `Biens nationaux : ${BIENS_NATIONAUX.length} ventes nominatives et gain réel de l'acheteur (1791–1798)`
                ),
              h.p.class("annales-prose").children(
                ...annotatePedagogicText(
                  h,
                  "Sur environ 4,725 millions d'hectares vendus entre 1790 et 1799 (près de 9 % du territoire français, Bodinier et Teyssier 2000), la bourgeoisie acquiert environ la moitié des surfaces et la paysannerie 35 à 40 %. La colonne « Gain réel » mesure la part du prix initial économisée par l'acheteur grâce au paiement en assignats ou en mandats territoriaux dépréciés : par exemple, sur le domaine du Cher adjugé 30 000 francs et soldé pour 5 903,80 francs en valeur métal (19,7 %), le gain réel de l'acheteur atteint 80,3 % du prix initial (bien payé 5 fois moins cher) ; sur le domaine de Las Brugues (2,97 % payés), le gain réel monte à 97,0 % (payé 34 fois moins cher) ; sous les mandats de 1796 (5 à 17 % payés), le gain réel se situe entre 83 % et 95 %."
                )
              ),
              renderD0BiensNationauxFigure(h, {
                title: "Biens nationaux : part payée en métal et gain réel de l'acheteur (1791–1798)",
                caption:
                  "Pour chaque vente, la barre additionne la part effectivement payée en valeur métal (bleu) et le gain réel économisé par l'acheteur (vert), soit 100 % du prix initial. Les quatre ventes étoilées proviennent d'un calcul direct sur quittances dans les sommiers des Domaines ; les autres sont calculées au cours officiel de la Seine à la date d'adjudication (gain minimal si l'acheteur a étalé ses annuités jusqu'en 1795).",
                sourceIds: ["PRE-009"],
                interaction: chartInteraction
              }),
              h.div.class("filter-bar").children(
                ...[
                  { id: "all", label: `Toutes (${BIENS_NATIONAUX.length})` },
                  { id: "primaire_lu", label: "Quittances lues" },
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
                      h.th.children("Bien et acquéreur"),
                      h.th.children("Régime"),
                      h.th.children("Prix nominal"),
                      h.th.children("Valeur métal payée"),
                      h.th.children("Gain réel (% du prix)"),
                      h.th.children("Contrôle")
                    )
                  ),
                  h.tbody.children(
                    ...filteredBiens.map((b) =>
                      h.tr.children(
                        h.td.class("mono").children(b.date),
                        h.td.children(
                          h.div.class("cell-title").children(b.bien),
                          h.div.class("cell-cote").children(`${b.acquereur} (${b.dept})`)
                        ),
                        h.td.children(...annotatePedagogicText(h, b.regime)),
                        h.td.class("mono").children(...annotatePedagogicText(h, b.prixNominal)),
                        h.td.class("mono").children(b.valeurReelle),
                        h.td.children(
                          h.div.class("mono", "cell-title").children(b.gainReelLabel),
                          h.div.class("cell-cote").children(b.multipleLabel)
                        ),
                        h.td.children(...annotatePedagogicText(h, b.note))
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
      items: DOSSIER00_NAV_ITEMS,
      activeId: page,
      onNavigate,
      onBackHome: () => Dossier00Message.ClickedBackHome(),
      content: body
    })
  }
})
