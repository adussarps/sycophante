import { UiSchema, type View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import {
  A1_CLAIMS,
  A1_SEVEN_SCHOOLS,
  A2_PRIMARY_CONTROL_1800_1815,
  A2_SESSION_COUNTS,
  A3_FORTUNES_SUMMARY,
  A3_READING_ROOM_PLAN,
  A3_WORKFILES,
  COMMENSURABILITY_CLAUSE,
  DOSSIER01_ENTRY,
  DOSSIER01_NAV_ITEMS,
  PRIVATE_ARCHIVE_LEADS,
  SECTION_1,
  SECTION_2_BLOCKS,
  SECTION_2_GAP,
  SECTION_2_HEADER,
  SECTION_2_WORKFILES,
  SECTION_3,
  SECTION_4,
  SECTION_5,
  SECTION_6,
  SECTION_7,
  SECTION_8,
  type Dossier01PageId,
  type Dossier01SectionSpec
} from "../data/dossier01Content.ts"
import { LACROIX_RIZ_NOTES } from "../data/lacroixRizNotes.ts"
import { buildWorkfileUrl } from "../framework/dossierTemplate.ts"
import { BORDEREAU_ENTRIES } from "../generated/archiveMirrors.ts"
import {
  Crisis1805ChartSvg,
  DiscountRateStep1934_1936ChartSvg,
  DividendAndRedevanceChartSvg,
  LrAuditDonutSvg,
  Monopoly1848_1865ChartSvg,
  NotesVsCeiling1924_1926ChartSvg,
  SharesIssuedVsPaidChartSvg,
  TutelleTwoPanelChartSvg
} from "./Dossier01Charts.ts"
import {
  renderAnnexHeader,
  renderChartFigure,
  renderDossierEntry,
  renderDossierShell,
  renderGapLine,
  renderPieceEvidenceBlock,
  renderSectionHeader,
  renderWorkfileLinks
} from "./DossierTemplate.ts"
import {
  LayerBadge,
  PieceChip,
  SourceChipRow,
  StatusBadge,
  VerdictBadge
} from "./SourceChips.ts"

export const Dossier01PageSchema = Schema.Literals([
  "d1_entree",
  "d1_s1",
  "d1_s2",
  "d1_s3",
  "d1_s4",
  "d1_s5",
  "d1_s6",
  "d1_s7",
  "d1_s8",
  "d1_a1",
  "d1_a2",
  "d1_a3"
])

export const Dossier01Message = UiSchema.TaggedEnum({
  ClickedNavigate: { page: Schema.String },
  ClickedBackHome: {},
  ClickedOpenSource: { sourceId: Schema.String },
  SelectedClaimGroup: { group: Schema.String },
  SelectedBordereauStatus: { status: Schema.String },
  SelectedLrStatus: { status: Schema.String },
  SelectedLrCategory: { category: Schema.String },
  ChangedLrQuery: { query: Schema.String },
  SelectedArchiveRegion: { region: Schema.String }
})

export const Dossier01Events = UiSchema.TaggedEnum({
  RequestedNavigate: { page: Schema.String },
  RequestedBackHome: {},
  RequestedOpenSource: { sourceId: Schema.String }
})

const Dossier01Def = Html.component({
  name: "Dossier01View",
  props: Schema.Struct({
    page: Dossier01PageSchema
  }),
  model: Schema.Struct({
    claimGroup: Schema.String,
    bordereauStatus: Schema.String,
    lrStatus: Schema.String,
    lrCategory: Schema.String,
    lrQuery: Schema.String,
    archiveRegion: Schema.String
  }),
  message: Dossier01Message,
  events: Dossier01Events
})

const DOSSIER01_BORDEREAU = BORDEREAU_ENTRIES.filter(
  (e) => e.dossier === "01-banque-de-france-1796-1945"
)

const renderStandardSection = <M>(
  h: Html.H<M>,
  spec: Dossier01SectionSpec,
  onOpenSource: (id: string) => M,
  extraMiddle?: View.Content<M, never>,
  chartBlock?: View.Content<M, never>
): View.Content<M, never> =>
  h.div.class("dossier-section-body").children(
    renderSectionHeader(h, {
      code: spec.code,
      title: spec.title,
      question: spec.question,
      answer: spec.answer
    }),
    ...(spec.introParagraphs ?? []).map((p) =>
      h.p.class("annales-prose").children(p)
    ),
    ...spec.evidenceBlocks.map((block) =>
      renderPieceEvidenceBlock(h, block, onOpenSource)
    ),
    extraMiddle !== undefined && extraMiddle,
    chartBlock !== undefined && chartBlock,
    ...(spec.closingParagraphs ?? []).map((p) =>
      h.p.class("annales-prose").children(p)
    ),
    renderGapLine(h, spec.gap, onOpenSource),
    renderWorkfileLinks(h, spec.workfiles)
  )

export const Dossier01View = Dossier01Def.make({
  init: () => ({
    claimGroup: "all",
    bordereauStatus: "all",
    lrStatus: "all",
    lrCategory: "all",
    lrQuery: "",
    archiveRegion: "all"
  }),
  update: {
    ClickedNavigate: ($, { page }) =>
      $.emit(Dossier01Events.RequestedNavigate({ page })),
    ClickedBackHome: ($) => $.emit(Dossier01Events.RequestedBackHome()),
    ClickedOpenSource: ($, { sourceId }) =>
      $.emit(Dossier01Events.RequestedOpenSource({ sourceId })),
    SelectedClaimGroup: ($, { group }) => $.evolve({ claimGroup: group }),
    SelectedBordereauStatus: ($, { status }) =>
      $.evolve({ bordereauStatus: status }),
    SelectedLrStatus: ($, { status }) => $.evolve({ lrStatus: status }),
    SelectedLrCategory: ($, { category }) => $.evolve({ lrCategory: category }),
    ChangedLrQuery: ($, { query }) => $.evolve({ lrQuery: query }),
    SelectedArchiveRegion: ($, { region }) => $.evolve({ archiveRegion: region })
  },
  view: (h, model) => {
    const page: Dossier01PageId = h.props.page
    const onOpenSource = (sourceId: string) =>
      Dossier01Message.ClickedOpenSource({ sourceId })
    const onNavigate = (nextPage: string) =>
      Dossier01Message.ClickedNavigate({ page: nextPage })

    const renderPageContent = (): View.Content<
      typeof Dossier01Message.Type,
      never
    > => {
      switch (page) {
        case "d1_entree":
          return renderDossierEntry(h, DOSSIER01_ENTRY, onNavigate, onOpenSource)

        case "d1_s1":
          return renderStandardSection(
            h,
            SECTION_1,
            onOpenSource,
            undefined,
            renderChartFigure(
              h,
              {
                title: "Actions libérées et rémunérées, 1800–1808",
                subtitle:
                  "Plafond statutaire comparé aux actions effectivement rémunérées au dividende (dont les 5 000 actions de la Caisse d'amortissement en 1800–1803).",
                chart: SharesIssuedVsPaidChartSvg(h),
                caption:
                  "Les comptes rendus annuels corrigent la lecture qui suppose le capital nominal intégralement libéré dès l'origine : en An VIII, seules 7 590 actions sont rémunérées, dont 5 000 souscrites avec les cautionnements publics ; en 1807, aucune des 45 000 actions nouvelles votées en avril 1806 n'est encore placée.",
                sourceIds: ["BF-001", "BF-002", "BF-019", "BF-030"]
              },
              onOpenSource
            )
          )

        case "d1_s2":
          return h.div.class("dossier-section-body").children(
            renderSectionHeader(h, SECTION_2_HEADER),
            ...SECTION_2_BLOCKS.map((item) =>
              h.section.class("contested-narrative-card").children(
                h.div.class("contested-narrative-head").children(
                  h.h2.class("annales-h2").children(item.heading),
                  LayerBadge(h, item.layer)
                ),
                h.div.class("contested-two-part").children(
                  h.div.class("contested-part", "contested-best").children(
                    h.span
                      .class("contested-part-label")
                      .children("Ce qui tient sur pièces"),
                    h.p.children(item.bestArgument)
                  ),
                  h.div.class("contested-part", "contested-limit").children(
                    h.span
                      .class("contested-part-label")
                      .children("Où la pièce limite le récit"),
                    h.p.children(item.pieceLimit)
                  )
                ),
                SourceChipRow(h, item.sourceIds, onOpenSource)
              )
            ),
            h.p.class("annales-prose", "muted-note").children(
              "Cette section historiographique ne comporte pas de courbe propre : la confrontation détaillée des neuf énoncés et le panorama des sept écoles figurent en Annexe A1."
            ),
            renderGapLine(h, SECTION_2_GAP, onOpenSource),
            renderWorkfileLinks(h, SECTION_2_WORKFILES)
          )

        case "d1_s3":
          return renderStandardSection(
            h,
            SECTION_3,
            onOpenSource,
            undefined,
            renderChartFigure(
              h,
              {
                title: "Encaisse métallique et escomptes, 1803–1806",
                subtitle:
                  "Volumes annuels d'escomptes et d'avances au Trésor face à la fourchette d'encaisse métallique et au plafond annuel des billets (millions de francs).",
                chart: Crisis1805ChartSvg(h),
                caption:
                  "L'encaisse métallique tombe à 1,2 million le 23 septembre 1805 alors que les avances au Trésor atteignent 274,3 millions sur l'exercice. La reprise des paiements à vue en janvier 1806 suit le reflux des contributions de guerre et la réorganisation du Trésor par Mollien.",
                sourceIds: ["BF-017", "BF-018", "BF-020", "BF-021"]
              },
              onOpenSource
            )
          )

        case "d1_s4":
          return renderStandardSection(
            h,
            SECTION_4,
            onOpenSource,
            h.figure.class("doc-photo-fig").children(
              h.img.class("doc-photo-img").attrs({
                src: "./archives/facsimiles/hotel-toulouse-entree.webp",
                alt: "Portail de l'hôtel de Toulouse, rue de La Vrillière à Paris, siège de la Banque de France acquis par décret du 6 mars 1808",
                loading: "lazy"
              }),
              h.figcaption.class("doc-photo-cap").children(
                "Hôtel de Toulouse, rue de La Vrillière (Paris). L'acquisition de l'ancien hôtel du comte de Toulouse est autorisée par le décret impérial du 6 mars 1808, deux mois après les statuts fondamentaux du 16 janvier 1808 ; la Banque y installe ses services en 1811–1812, marquant son ancrage dans l'architecture d'État. ",
                PieceChip(h, "BF-004", onOpenSource)
              )
            ),
            renderChartFigure(
              h,
              {
                title: "Avances au Trésor et escomptes commerciaux, 1800–1814",
                subtitle:
                  "Présentation en deux panneaux à échelles distinctes afin de représenter sans troncature le basculement de 1811–1814 (317,2 % en 1814).",
                chart: TutelleTwoPanelChartSvg(
                  h,
                  BANQUE_DE_FRANCE_INQUIRY.annualSeries
                ),
                caption:
                  "Panneau 1 (1800–1810, axe ratio 0 à 80 %) : la tutelle de 1806 et la Caisse de service ramènent le ratio de 71,8 % (1806) à 6,3 % (1808). Panneau 2 (1811–1814, axe ratio 0 à 350 %) : les dernières campagnes font remonter les avances à 343,3 millions en 1813 et à 317,2 % des escomptes commerciaux en 1814.",
                sourceIds: ["BF-003", "BF-019", "BF-020", "BF-030"]
              },
              onOpenSource
            )
          )

        case "d1_s5":
          return renderStandardSection(
            h,
            SECTION_5,
            onOpenSource,
            undefined,
            renderChartFigure(
              h,
              {
                title: "Capital social et émissions, 1848–1865",
                subtitle:
                  "Jalons primaires du capital social, des plafonds d'émission sous cours forcé (1848–1850) et des contreparties versées au Trésor en 1857 (millions de francs).",
                chart: Monopoly1848_1865ChartSvg(h),
                caption:
                  "Le capital passe de 67,90 M à 91,25 M par absorption des neuf banques départementales (avril–mai 1848, plafond unifié de 452 M puis 525 M, circulation moyenne de 356 M en 1848), puis double à 182,50 M en juin 1857 contre 100 M de rentes 3 % et 60 M d'avance permanente.",
                sourceIds: ["BF-031", "BF-020", "BF-005"]
              },
              onOpenSource
            )
          )

        case "d1_s6":
          return renderStandardSection(
            h,
            SECTION_6,
            onOpenSource,
            undefined,
            renderChartFigure(
              h,
              {
                title: "Dividende par action et redevance à l'État, 1815–1913",
                subtitle:
                  "Série des dividendes bruts annuels en franc-or (panneau A) et montée de la redevance instituée en 1897 jusqu'aux prélèvements totaux de 1913 (panneau B).",
                chart: DividendAndRedevanceChartSvg(h),
                caption:
                  "En franc-or constant, les dividendes bruts cumulés représentent 4 874,8 F par action sur 1815–1857 puis 18 219,84 F pour deux actions sur 1858–1913 (162,7 F par an et par action). La loi de 1897 instaure une redevance annuelle (50,13 M sur 1897–1907) ; en 1913 (*), impôts et redevance atteignent 18,13 M contre 36,50 M de dividendes nets.",
                sourceIds: ["BF-031", "BF-005", "BF-029"]
              },
              onOpenSource
            )
          )

        case "d1_s7":
          return renderStandardSection(
            h,
            SECTION_7,
            onOpenSource,
            h.aside.class("commensurability-box").children(
              h.h2
                .class("commensurability-title")
                .children("Clause de commensurabilité : 1805 et 1925"),
              h.p.class("commensurability-lead").children(
                "Rapprocher la crise de septembre 1805 (Section 3) et celle d'avril 1925 exige de fixer trois différences de régime qui bornent la comparaison :"
              ),
              h.ul.class("commensurability-list").children(
                ...COMMENSURABILITY_CLAUSE.map((row) =>
                  h.li.children(
                    h.strong.children(`${row.axis} : `),
                    row.text
                  )
                )
              )
            ),
            renderChartFigure(
              h,
              {
                title: "Billets en circulation et plafond légal, 1924–1926",
                subtitle:
                  "Évolution du plafond voté par le Parlement face aux billets en circulation (milliards de francs) ; période d'ajustement comptable de mars 1924 à avril 1925.",
                chart: NotesVsCeiling1924_1926ChartSvg(h),
                caption:
                  "Maintenu à 41 milliards depuis décembre 1920, le plafond est dépassé en fait dès 1924. La publication du chiffre réel (43,0 milliards) le 9 avril 1925 précède de vingt-quatre heures la chute d'Édouard Herriot au Sénat ; le Parlement relève le plafond à 45 milliards dès le 15 avril, puis à 51 et 58,5 milliards avant fin 1925.",
                sourceIds: ["P2-001", "P2-005", "P2-007"]
              },
              onOpenSource
            )
          )

        case "d1_s8":
          return renderStandardSection(
            h,
            SECTION_8,
            onOpenSource,
            undefined,
            renderChartFigure(
              h,
              {
                title: "Taux d'escompte officiel au jour près, 1934–1936",
                subtitle:
                  "Courbe en escalier des vingt-quatre variations du taux officiel (Webstat Banque de France, février 1934 à octobre 1936).",
                chart: DiscountRateStep1934_1936ChartSvg(h),
                caption:
                  "L'escalade de 2,5 % à 6 % en cinq jours (23–28 mai 1935) accompagne la chute du cabinet Flandin le 31 mai. Après le pic du 6 mai 1936 (6 %), le taux est ramené par paliers à 3 % dès le 9 juillet, avant de descendre à 2 % après la dévaluation du 1er octobre 1936.",
                sourceIds: ["P2-005", "P2-002", "P2-003"]
              },
              onOpenSource
            )
          )

        case "d1_a1": {
          const filteredClaims =
            model.claimGroup === "all"
              ? A1_CLAIMS
              : A1_CLAIMS.filter((c) => c.group === model.claimGroup)

          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A1",
              title: "Les récits et l'écart",
              summary:
                "Tableau des neuf énoncés confrontés aux pièces, synthèse des sept écoles historiographiques et règle de critique des archives policières."
            }),

            // 1. Tableau des 9 énoncés confrontés
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Tableau des écarts constatés"),
              h.div
                .class("filter-bar")
                .attrs({ role: "group", "aria-label": "Filtrer par récit" })
                .children(
                  ...[
                    { id: "all", label: "Tous (9)" },
                    { id: "memoire", label: "Mémoire officielle" },
                    { id: "guillemin", label: "Henri Guillemin" },
                    { id: "lacroix_riz_1800", label: "Lacroix-Riz (1800)" },
                    { id: "lacroix_riz_1936", label: "Lacroix-Riz (1936)" }
                  ].map((g) =>
                    h.button
                      .class("pill", model.claimGroup === g.id && "is-active")
                      .attrs({ type: "button" })
                      .on(
                        "click",
                        Dossier01Message.SelectedClaimGroup({ group: g.id })
                      )
                      .children(g.label)
                  )
                ),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Auteur et repère"),
                      h.th.children("Énoncé examiné"),
                      h.th.children("Verdict"),
                      h.th.children("Écart constaté sur pièces")
                    )
                  ),
                  h.tbody.children(
                    ...filteredClaims.map((c) =>
                      h.tr.children(
                        h.td.children(
                          h.strong.children(c.author),
                          h.div.class("mono", "cell-cote").children(c.locator)
                        ),
                        h.td.children(c.quote),
                        h.td.children(
                          VerdictBadge(h, c.verdict, c.verdictLabel)
                        ),
                        h.td.children(
                          h.p.class("cell-p").children(c.ecart),
                          SourceChipRow(h, c.sourceIds, onOpenSource)
                        )
                      )
                    )
                  )
                )
              )
            ),

            // 2. Les sept écoles historiographiques
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Les sept écoles historiographiques"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Courant"),
                      h.th.children("Thèse centrale"),
                      h.th.children("Ce que les pièces confirment"),
                      h.th.children("Ce que les pièces limitent")
                    )
                  ),
                  h.tbody.children(
                    ...A1_SEVEN_SCHOOLS.map((s) =>
                      h.tr.children(
                        h.td.children(
                          h.strong.children(s.name),
                          h.div.class("cell-cote").children(s.authors)
                        ),
                        h.td.children(s.thesis),
                        h.td.children(s.confirmed),
                        h.td.children(
                          h.p.class("cell-p").children(s.limited),
                          SourceChipRow(h, s.sourceIds, onOpenSource)
                        )
                      )
                    )
                  )
                )
              )
            ),

            // 3. Règle de critique policière
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Règle de critique des archives policières"),
              h.p.class("annales-prose").children(
                "Une archive policière — bulletin quotidien de Fouché en 1800–1806 (AN F/7) ou note des Renseignements généraux en 1925–1936 (AN F/7, Préfecture de police) — prouve ce que les agents surveillent, les rumeurs de place qu'ils collectent et l'état d'esprit qu'ils rapportent au pouvoir. Elle ne prouve pas, à elle seule, une décision comptable, un vote du Conseil général ou un accord bancaire : toute affirmation financière issue d'un rapport de police doit être recoupée par un procès-verbal, un bilan ou un texte normatif."
              ),
              SourceChipRow(h, ["POL-001", "POL-002", "BF-023"], onOpenSource)
            ),
            renderWorkfileLinks(h, [
              {
                label: "Confrontation Guillemin et Lacroix-Riz (04)",
                repoPath:
                  "enquetes/01-banque-de-france-1796-1945/analyses/04-confrontation-guillemin-lacroix-riz.md"
              },
              {
                label: "Bulletins de police 1800–1806 (08)",
                repoPath:
                  "enquetes/01-banque-de-france-1796-1945/analyses/08-bulletins-police-fouche-1800-1806.md"
              }
            ])
          )
        }

        case "d1_a2": {
          const filteredBordereau =
            model.bordereauStatus === "all"
              ? DOSSIER01_BORDEREAU
              : DOSSIER01_BORDEREAU.filter(
                  (e) => e.statut === model.bordereauStatus
                )

          const lrQ = model.lrQuery.trim().toLowerCase()
          const filteredLr = LACROIX_RIZ_NOTES.filter((n) => {
            if (model.lrStatus !== "all" && n.status !== model.lrStatus) {
              return false
            }
            if (model.lrCategory !== "all" && n.category !== model.lrCategory) {
              return false
            }
            if (lrQ.length > 0) {
              const hay =
                `${n.id} ${n.cote} ${n.depot} ${n.claim} ${n.verif}`.toLowerCase()
              if (!hay.includes(lrQ)) return false
            }
            return true
          })

          const lrTotal = LACROIX_RIZ_NOTES.length
          const lrConfronte = LACROIX_RIZ_NOTES.filter((n) => n.status === "confronte").length
          const lrLocalise = LACROIX_RIZ_NOTES.filter((n) => n.status === "localise").length
          const lrCite = LACROIX_RIZ_NOTES.filter((n) => n.status === "cite").length

          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A2",
              title: "Inventaire et contrôle",
              summary:
                `Bordereau intégral des ${DOSSIER01_BORDEREAU.length} pièces du Dossier 01, contrôle primaire des 10 exercices vérifiés sur 16 (1800–1815), recensement des séances et audit du bordereau Lacroix-Riz.`
            }),

            // 1. Contrôle primaire 10/16 exercices
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children("Contrôle primaire 1800–1815 (10 exercices sur 16)"),
              h.p.class("annales-prose").children(
                "Dix exercices sur seize ont été vérifiés directement sur Le Moniteur universel ou les comptes rendus de la collection Goldsmith, corrigeant quatre approximations d'Alphonse Courtois (1881), notamment sur les actions effectivement rémunérées en An VIII, An XII, 1807 et 1808. Six exercices restent à contrôler sur Gallica (cb327033321)."
              ),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Exercice"),
                      h.th.children("État"),
                      h.th.children("Source de contrôle"),
                      h.th.children("Résultat principal")
                    )
                  ),
                  h.tbody.children(
                    ...A2_PRIMARY_CONTROL_1800_1815.map((row) =>
                      h.tr.children(
                        h.td.class("mono").children(`${row.exercise} (${row.year})`),
                        h.td.children(
                          StatusBadge(h, row.checked ? "lu" : "localise")
                        ),
                        h.td.class("mono").children(row.source),
                        h.td.children(row.finding)
                      )
                    )
                  )
                )
              )
            ),

            // 2. Recensement des séances
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children("Recensement des séances numérisées"),
              h.div.class("session-counts-grid").children(
                ...A2_SESSION_COUNTS.map((s) =>
                  h.div.class("session-count-card").children(
                    h.div.class("session-count-top").children(
                      h.span.class("mono").children(s.period),
                      h.strong.class("session-count-num").children(
                        `${s.total} séances`
                      )
                    ),
                    h.p.children(s.detail),
                    SourceChipRow(h, s.sourceIds, onOpenSource)
                  )
                )
              )
            ),

            // 3. Audit Lacroix-Riz (complétude formelle et notes de police)
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children(`Audit du bordereau Annie Lacroix-Riz (${lrTotal} notes)`),
              h.p.class("annales-prose").children(
                `L'examen des ${lrTotal} notes d'archives de l'étude de 2016 distingue deux mesures qui ne doivent pas être confondues : la complétude formelle des références atteint 71,0 % (49 notes sur ${lrTotal} comportent dépôt, carton ou registre et date), mais 39,1 % de l'ensemble (27 notes) reposent sur des rapports de police (AN F/7 et Préfecture de police) à faible valeur probante financière, contre 30,4 % de notes complètes d'archives de la Banque de France (21 notes) et 0 % d'archives du Trésor au CAEF.`
              ),
              h.div.class("audit-chart-wrap").children(
                LrAuditDonutSvg(h, BANQUE_DE_FRANCE_INQUIRY.lrAuditSlices)
              ),
              h.div.class("index-controls").children(
                h.input
                  .class("search-input")
                  .attrs({
                    type: "search",
                    placeholder: `Filtrer les ${lrTotal} notes par cote, dépôt ou contenu...`,
                    value: model.lrQuery,
                    "aria-label": `Filtrer les ${lrTotal} notes Lacroix-Riz`
                  })
                  .on("input", ({ value }) =>
                    Dossier01Message.ChangedLrQuery({ query: value })
                  ),
                h.div.class("index-filter-groups").children(
                  h.div.class("filter-bar").children(
                    ...[
                      { id: "all", label: `Tous paliers (${lrTotal})` },
                      { id: "confronte", label: `Confronté (${lrConfronte})` },
                      { id: "localise", label: `Localisé (${lrLocalise})` },
                      { id: "cite", label: `Cité (${lrCite})` }
                    ].map((s) =>
                      h.button
                        .class("pill", model.lrStatus === s.id && "is-active")
                        .attrs({ type: "button" })
                        .on(
                          "click",
                          Dossier01Message.SelectedLrStatus({ status: s.id })
                        )
                        .children(s.label)
                    )
                  ),
                  h.div.class("filter-bar").children(
                    ...[
                      { id: "all", label: "Toutes catégories" },
                      { id: "abf", label: "Archives BdF" },
                      { id: "police", label: "Police (AN/APP)" },
                      { id: "autre_an", label: "Autres AN" },
                      { id: "seconde_main", label: "Seconde main" }
                    ].map((c) =>
                      h.button
                        .class("pill", model.lrCategory === c.id && "is-active")
                        .attrs({ type: "button" })
                        .on(
                          "click",
                          Dossier01Message.SelectedLrCategory({ category: c.id })
                        )
                        .children(c.label)
                    )
                  )
                )
              ),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Note"),
                      h.th.children("Palier"),
                      h.th.children("Dépôt et cote"),
                      h.th.children("Vérification et écart")
                    )
                  ),
                  h.tbody.children(
                    ...filteredLr.map((n) =>
                      h.tr
                        .class("clickable-row")
                        .on("click", onOpenSource(n.id))
                        .children(
                          h.td.class("mono").children(`${n.id} (n. ${n.noteNum})`),
                          h.td.children(StatusBadge(h, n.status)),
                          h.td.children(
                            h.div.class("mono", "cell-cote").children(
                              `${n.depot} · ${n.cote}`
                            ),
                            h.div.class("cell-title").children(n.claim)
                          ),
                          h.td.children(n.verif)
                        )
                    )
                  )
                )
              )
            ),

            // 4. Inventaire complet des pièces du bordereau Dossier 01
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children(
                  `Inventaire du bordereau Dossier 01 (${DOSSIER01_BORDEREAU.length} pièces)`
                ),
              h.div.class("filter-bar").children(
                ...[
                  { id: "all", label: `Toutes (${DOSSIER01_BORDEREAU.length})` },
                  { id: "confronte", label: "Confronté" },
                  { id: "lu", label: "Lu sur pièce" },
                  { id: "localise", label: "Localisé" }
                ].map((f) =>
                  h.button
                    .class("pill", model.bordereauStatus === f.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      Dossier01Message.SelectedBordereauStatus({ status: f.id })
                    )
                    .children(f.label)
                )
              ),
              h.div.class("table-scroll").children(
                h.table.class("data-table", "bordereau-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Identifiant"),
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
                          h.td.class("mono").children(
                            h.button
                              .class("table-id-btn")
                              .attrs({ type: "button" })
                              .on("click", onOpenSource(entry.id))
                              .children(entry.id)
                          ),
                          h.td.children(StatusBadge(h, entry.statut)),
                          h.td.children(
                            h.div.class("cell-title").children(entry.title),
                            h.div.class("mono", "cell-cote").children(
                              `${entry.cote}${entry.depot ? ` · ${entry.depot}` : ""}`
                            )
                          ),
                          h.td.children(entry.ecart)
                        )
                    )
                  )
                )
              )
            ),
            renderWorkfileLinks(h, [
              {
                label: "Contrôle primaire 1800–1815 (16)",
                repoPath:
                  "enquetes/01-banque-de-france-1796-1945/analyses/16-controle-primaire-comptes-rendus-1800-1815.md"
              },
              {
                label: "Bordereau Lacroix-Riz (05)",
                repoPath:
                  "enquetes/01-banque-de-france-1796-1945/analyses/05-pole2-1924-1936-et-bordereau-lacroix-riz.md"
              }
            ])
          )
        }

        case "d1_a3": {
          const filteredArchives =
            model.archiveRegion === "all"
              ? PRIVATE_ARCHIVE_LEADS
              : PRIVATE_ARCHIVE_LEADS.filter(
                  (a) => a.region === model.archiveRegion
                )

          return h.div.class("dossier-section-body").children(
            renderAnnexHeader(h, {
              code: "A3",
              title: "Archives et chantiers ouverts",
              summary:
                "Plan de tir en salle de lecture, recensement des vingt-quatre fonds privés et étrangers, fortunes et rivalités fondatrices, et question coloniale."
            }),

            // 1. Plan de tir en salle de lecture
            h.section.class("annex-block").children(
              h.h2.class("annales-h2").children("Plan de tir en salle de lecture"),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Dépôt"),
                      h.th.children("Cote"),
                      h.th.children("Palier"),
                      h.th.children("Question visée")
                    )
                  ),
                  h.tbody.children(
                    ...A3_READING_ROOM_PLAN.map((t) =>
                      h.tr.children(
                        h.td.children(h.strong.children(t.depot)),
                        h.td.class("mono").children(t.cote),
                        h.td.children(StatusBadge(h, t.status)),
                        h.td.children(t.objective)
                      )
                    )
                  )
                )
              )
            ),

            // 2. Fortunes et rivalités
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children("Fortunes et rivalités fondatrices"),
              h.div.class("fortunes-grid").children(
                ...A3_FORTUNES_SUMMARY.map((f) =>
                  h.div.class("fortune-card").children(
                    h.h3.children(f.name),
                    h.div.class("cell-cote").children(f.role),
                    h.p.children(f.verified),
                    SourceChipRow(h, f.sourceIds, onOpenSource)
                  )
                )
              )
            ),

            // 3. Question coloniale
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children("Question coloniale et hôtel Massiac"),
              h.p.class("annales-prose").children(
                "La Banque de France s'installe en 1800 dans l'hôtel Massiac, qui avait hébergé le club des colons propriétaires de Saint-Domingue. Plusieurs maisons fondatrices ou régentes — Journu-Auber (membre du Club Massiac), Le Couteulx (6,8 % de la traite havraise), Barrillon, Hottinguer — sont liées au commerce antillais et à la traite négrière avant que les guerres maritimes et le Blocus continental ne réorientent une partie de leurs capitaux vers l'escompte parisien et l'industrie continentale (sucre de betterave chez Delessert). Les pièces normatives de la Banque ne mentionnent pas la question coloniale, qui fait l'objet d'un dossier de travail dédié."
              ),
              h.p.class("annales-prose").children(
                h.a
                  .class("workfile-link")
                  .attrs({
                    href: buildWorkfileUrl(
                      "enquetes/01-banque-de-france-1796-1945/analyses/10-discours-1803-1806-et-question-coloniale.md"
                    ),
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children(
                    "Lire le dossier de travail : Discours 1803–1806 et question coloniale (analyses/10) ↗"
                  )
              ),
              SourceChipRow(h, ["CAP-001", "ARC-001", "ARC-003"], onOpenSource)
            ),

            // 4. Les 24 fonds privés et axes étrangers
            h.section.class("annex-block").children(
              h.h2
                .class("annales-h2")
                .children(
                  `Fonds privés et axes étrangers (${PRIVATE_ARCHIVE_LEADS.length} fonds)`
                ),
              h.div.class("filter-bar").children(
                ...[
                  { id: "all", label: `Tous (${PRIVATE_ARCHIVE_LEADS.length})` },
                  { id: "france_banques", label: "Banques (France)" },
                  { id: "france_politique", label: "Fonds politiques (France)" },
                  { id: "etranger", label: "Axes étrangers (Londres, Amsterdam, Madrid, Suisse)" }
                ].map((r) =>
                  h.button
                    .class("pill", model.archiveRegion === r.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      Dossier01Message.SelectedArchiveRegion({ region: r.id })
                    )
                    .children(r.label)
                )
              ),
              h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Fonds"),
                      h.th.children("Cote et dépôt"),
                      h.th.children("Dates"),
                      h.th.children("Intérêt pour l'enquête")
                    )
                  ),
                  h.tbody.children(
                    ...filteredArchives.map((lead) =>
                      h.tr.children(
                        h.td.children(h.strong.children(lead.fonds)),
                        h.td.children(
                          h.div.class("mono", "cell-cote").children(lead.cote),
                          h.div.class("cell-cote").children(lead.depot)
                        ),
                        h.td.class("mono").children(lead.dates),
                        h.td.children(lead.whyItMatters)
                      )
                    )
                  )
                )
              )
            ),
            renderWorkfileLinks(h, A3_WORKFILES)
          )
        }
      }
    }

    return renderDossierShell(h, {
      dossierCode: "01",
      dossierTitle: "Banque de France, 1796–1945",
      items: DOSSIER01_NAV_ITEMS,
      activeId: page,
      onNavigate,
      onBackHome: () => Dossier01Message.ClickedBackHome(),
      content: renderPageContent()
    })
  }
})
