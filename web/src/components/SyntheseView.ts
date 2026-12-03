import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import { PARALLEL_TIMELINE } from "../data/principeAndFounders.ts"
import { HorizontalTimelineSvg } from "./Charts.ts"
import { SourceChipRow } from "./SourceChips.ts"

const EraFilter = Schema.Literals(["all", "empire", "entre_deux_guerres"])
type EraFilter = typeof EraFilter.Type

export const SyntheseMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String },
  ClickedJumpTab: { tab: Schema.String },
  ClickedEra: { era: EraFilter },
  SelectedTimelineYear: { year: Schema.String },
  SteppedTimeline: { delta: Schema.Number }
})

export const SyntheseEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String },
  RequestedJumpTab: { tab: Schema.String }
})

const SyntheseDef = Html.component({
  name: "SyntheseView",
  model: Schema.Struct({
    era: EraFilter,
    selectedYear: Schema.String
  }),
  message: SyntheseMessage,
  events: SyntheseEvents
})

export const SyntheseView = SyntheseDef.make({
  init: () => ({
    era: "all" as EraFilter,
    selectedYear: "1805"
  }),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(SyntheseEvents.RequestedOpenSource({ sourceId })),
    ClickedJumpTab: ($, { tab }) =>
      $.emit(SyntheseEvents.RequestedJumpTab({ tab })),
    ClickedEra: ($, { era }) => $.evolve({ era }),
    SelectedTimelineYear: ($, { year }) => $.evolve({ selectedYear: year }),
    SteppedTimeline: ($, { delta }) => {
      const list = PARALLEL_TIMELINE.filter(
        (t) => $.model.era === "all" || t.era === $.model.era
      )
      const idx = Math.max(0, list.findIndex((t) => t.year === $.model.selectedYear))
      const nextIdx = (idx + delta + list.length) % list.length
      return $.evolve({ selectedYear: list[nextIdx]?.year ?? $.model.selectedYear })
    }
  },
  view: (h, model) => {
    const inq = BANQUE_DE_FRANCE_INQUIRY
    const openSource = (sourceId: string) =>
      SyntheseMessage.ClickedSource({ sourceId })
    const timeline = PARALLEL_TIMELINE.filter(
      (t) => model.era === "all" || t.era === model.era
    )
    const activeIdx = Math.max(0, timeline.findIndex((t) => t.year === model.selectedYear))
    const activeMilestone = timeline[activeIdx] ?? timeline[0]!

    return h.div.class("view-synthese").children(
      h.header.class("hero").children(
        h.div.class("wrap").children(
          h.div.class("kicker").children(
            `Fiche d'enquête comparative · ${inq.periodLabel} · Mise à jour ${inq.updatedAt}`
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
              h.span.class("meta-k").children("Clause de commensurabilité (1800–1815 ≠ 1911–1936)"),
              h.span.class("meta-v").children(inq.commensurabilityNote)
            )
          ),
          h.div.class("epistemic-legend").children(
            h.span.class("legend-title").children("Règle du sycophante :"),
            h.span.class("badge", "badge-layer-trace").children("Trace primaire = preuve"),
            h.span.class("badge", "badge-layer-interpretation").children("Interprétation = testable"),
            h.span.class("badge", "badge-layer-memoire").children("Mémoire = objet d'étude"),
            h.span.class("legend-hint").children(
              "Chaque puce [BF-xxx] / [POL-xxx] / [P2-xxx] ouvre la source brute verbatim."
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. L'arc de la contrainte · Trois moments comparés sur pièces"),
          h.h2.children("Le pouvoir de la Banque change de signe selon les époques")
        ),
        h.div.class("arc-grid").children(
          ...inq.arc.map((item) =>
            h.article.class("arc-card", `arc-${item.direction}`).children(
              h.div.class("arc-top").children(
                h.span.class("milestone-date").children(item.period),
                h.span
                  .class(
                    "badge",
                    item.direction === "banque_vers_etat"
                      ? "badge-verdict-refute"
                      : "badge-layer-trace"
                  )
                  .children(item.directionLabel)
              ),
              h.h3.children(item.headline),
              h.p.children(item.proof),
              SourceChipRow(h, item.sourceIds, openSource)
            )
          )
        ),
        h.div.class("cta-strip").children(
          h.button
            .class("btn-primary")
            .attrs({ type: "button" })
            .on("click", SyntheseMessage.ClickedJumpTab({ tab: "principe" }))
            .children("Le principe : Law, levier sur l'or & monopole par la force →"),
          h.button
            .class("btn-secondary")
            .attrs({ type: "button" })
            .on("click", SyntheseMessage.ClickedJumpTab({ tab: "chiffres" }))
            .children("Graphiques Pôle 1 (1800–1815) →"),
          h.button
            .class("btn-secondary")
            .attrs({ type: "button" })
            .on("click", SyntheseMessage.ClickedJumpTab({ tab: "capital" }))
            .children("Fondateurs, intrigues & archives privées →"),
          h.button
            .class("btn-secondary")
            .attrs({ type: "button" })
            .on("click", SyntheseMessage.ClickedJumpTab({ tab: "pole2" }))
            .children("Pôle 2 : 1911–1936 & finance internationale →")
        )
      ),
      h.section.class("feature-bleed", "stat-ribbon-wrap").children(
        h.div.class("wrap", "stat-ribbon").children(
          h.button.class("stat-tile").attrs({ type: "button" }).on("click", openSource("BF-001")).children(
            h.span.class("stat-num").children("65,9 %"),
            h.span.class("stat-lbl").children("des actions libérées en 1800 payées par l'État (Caisse d'amortissement)")
          ),
          h.button.class("stat-tile").attrs({ type: "button" }).on("click", openSource("BF-017")).children(
            h.span.class("stat-num").children("66×"),
            h.span.class("stat-lbl").children("billets papier pour 1 F de métal en caisse le 23 sept. 1805 (79 M / 1,2 M)")
          ),
          h.button.class("stat-tile").attrs({ type: "button" }).on("click", openSource("CAP-001")).children(
            h.span.class("stat-num").children("136 ans"),
            h.span.class("stat-lbl").children("la famille Mallet au 3e fauteuil de régent, de Bonaparte à Léon Blum")
          ),
          h.button.class("stat-tile").attrs({ type: "button" }).on("click", openSource("P2-005")).children(
            h.span.class("stat-num").children("2 / 3"),
            h.span.class("stat-lbl").children("des fuites d'or de 1935–36 ont lieu avant les élections de mai 1936")
          )
        )
      ),
      h.section.class("feature-bleed", "timeline-bleed").children(
        h.div.class("wrap").children(
          h.div.class("section-head").children(
            h.div.class("kicker").children("Frise interactive · 1720–1945 (double voie)"),
            h.h2.children("Histoire politique & guerres en miroir de l'histoire de la Banque"),
            h.p.class("section-sub").children(
              "Parcourez 225 ans de crises et de rapports de force avec les flèches ou cliquez sur n'importe quel jalon pour ouvrir la pièce primaire associée."
            )
          ),
          h.div.class("filter-bar", "timeline-toolbar").children(
            h.div.class("filter-group").children(
              h.span.class("filter-label").children("Séquence :"),
              ...([
                ["all", `Frise complète (${PARALLEL_TIMELINE.length} jalons)`],
                ["empire", "1720–1814 (De Law à Waterloo)"],
                ["entre_deux_guerres", "1914–1945 (Guerre, Cartel, Front populaire)"]
              ] as const).map(([id, label]) =>
                h.button
                  .class("filter-pill", model.era === id && "is-active")
                  .attrs({ type: "button" })
                  .on("click", SyntheseMessage.ClickedEra({ era: id }))
                  .children(label)
              )
            ),
            h.div.class("tl-stepper").children(
              h.button
                .class("btn-secondary", "btn-step")
                .attrs({ type: "button" })
                .on("click", SyntheseMessage.SteppedTimeline({ delta: -1 }))
                .children("← Précédent"),
              h.span.class("mono", "tl-counter").children(`${activeIdx + 1} / ${timeline.length}`),
              h.button
                .class("btn-secondary", "btn-step")
                .attrs({ type: "button" })
                .on("click", SyntheseMessage.SteppedTimeline({ delta: 1 }))
                .children("Suivant →")
            )
          )
        ),
        h.div.class("timeline-bleed-track").children(
          HorizontalTimelineSvg(
            h,
            timeline,
            activeMilestone.year,
            (year) => SyntheseMessage.SelectedTimelineYear({ year })
          )
        ),
        h.div.class("wrap").children(
          h.div.class("inspector-card", "timeline-detail").children(
            h.div.class("inspector-head").children(
              h.div.children(
                h.span.class("inspector-kicker").children(`Jalon ${activeIdx + 1} sur ${timeline.length} · Flèche du temps`),
                h.h3.class("inspector-title").children(activeMilestone.year)
              ),
              h.button
                .class("source-chip")
                .attrs({ type: "button" })
                .on("click", openSource(activeMilestone.sourceId))
                .children(`Ouvrir la pièce ${activeMilestone.sourceId} →`)
            ),
            h.div.class("two-col").children(
              h.div.class("tl-box", "tl-box-macro").children(
                h.div.class("col-kicker").children("▲ Histoire politique, guerres & ruptures"),
                h.p.children(activeMilestone.macroEvent)
              ),
              h.div.class("tl-box", "tl-box-bank").children(
                h.div.class("col-kicker").children("▼ Impact direct sur la Banque & la monnaie"),
                h.p.children(activeMilestone.bankEvent)
              )
            )
          )
        )
      ),
      h.section.class("feature-bleed", "thesis-banner").children(
        h.div.class("wrap", "thesis-banner-inner").children(
          h.div.class("kicker").children("Conclusion de fond · Ce que les bilans prouvent sur 145 ans (1800–1945)"),
          h.h2.class("thesis-banner-title").children(
            "Parti d'une nécessité — sortir des assignats et financer un État en guerre —, le monopole d'émission livre un siècle et demi de seigneuriage à un capital privé minuscule et figé."
          ),
          h.p.class("thesis-banner-lead").children(
            "Les actionnaires ne remettent plus un franc au capital après 1857 (182,5 M F figés pendant 88 ans jusqu'en 1945). Ce capital ne garantit pas les billets — c'est l'encaisse-or et la créance sur l'État qui les couvrent — mais il capte les bénéfices d'une masse monétaire qui passe à 5,7 Mds en 1913 (×31 en franc-or pur) puis 89,3 Mds en 1936 (×490 en nominal ; ~×100 corrigé de la dévaluation de 1928). En 1871–1874, quatre années d'avances à l'État sous cours forcé suffisent à reverser 227,1 M F de dividendes — soit 124 % de tout le capital social en cash."
          ),
          h.div.class("thesis-banner-stats").children(
            h.div.class("tb-stat").children(
              h.span.class("tb-num").children("88 ans"),
              h.span.class("tb-txt").children("capital privé figé à 182,5 M F (1857 → 1945), zéro apport neuf")
            ),
            h.div.class("tb-stat").children(
              h.span.class("tb-num").children("×31 → ×490"),
              h.span.class("tb-txt").children("billets / capital social (×31 en franc-or 1913 ; ×490 nominal / ~×100 réel en 1936)")
            ),
            h.div.class("tb-stat").children(
              h.span.class("tb-num").children("124 %"),
              h.span.class("tb-txt").children("du capital remboursé en 4 ans de dividendes (1871–1874 : 227,1 M F en or)")
            )
          ),
          SourceChipRow(h, ["BF-030", "BF-031", "P2-005", "P2-003"], openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.figure.class("pull-quote").children(
          h.blockquote.children(
            "« L'admirable, dans le gold (et silver) standard des temps passés, c'est que les logiques technico-économiques de l'émission coïncident avec les intérêts des propriétaires. »"
          ),
          h.figcaption.children("— Jean Bouvier, Sur la Banque de France au XIXe siècle, Annales ESC, 1988")
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Les lieux du pouvoir · De l'Hôtel Massiac à l'Hôtel de Toulouse"),
          h.h2.children("Un siège princier acheté par décret impérial (6 mars 1808)"),
          h.p.class("section-sub").children(
            "Installée de 1800 à 1811 dans l'hôtel Massiac (place des Victoires, ex-siège du Club Massiac repris en 1796), la Banque rachète par décret impérial l'Hôtel de Toulouse (François Mansart, 1 rue La Vrillière). Cliquer sur chaque image pour l'ouvrir en pleine taille."
          )
        ),
        h.div.class("arch-gallery").children(
          h.figure.class("arch-fig").children(
            h.a.attrs({ href: "./images/hotel-toulouse-entree.jpg", target: "_blank", rel: "noopener noreferrer" }).children(
              h.img
                .class("arch-img")
                .attrs({
                  src: "./images/hotel-toulouse-entree.jpg",
                  alt: "Porte d'entrée de la cour d'honneur de la Banque de France, 1 rue La Vrillière",
                  loading: "lazy"
                })
            ),
            h.figcaption.class("arch-cap").children(
              h.strong.children("Hôtel de Toulouse · 1 rue La Vrillière ↗"),
              " — Porte de la cour d'honneur. Acheté par décret impérial du 6 mars 1808. Photo d'archive Musée Carnavalet (CC0)."
            )
          ),
          h.figure.class("arch-fig").children(
            h.a.attrs({ href: "./images/plan-turgot-toulouse.png", target: "_blank", rel: "noopener noreferrer" }).children(
              h.img
                .class("arch-img", "arch-img-contain")
                .attrs({
                  src: "./images/plan-turgot-toulouse.png",
                  alt: "Plan de Turgot (~1737) montrant la place des Victoires et l'Hôtel de Toulouse en entier",
                  loading: "lazy"
                })
            ),
            h.figcaption.class("arch-cap").children(
              h.strong.children("Plan de Turgot (~1737, non rogné) ↗"),
              " — À gauche la Place des Victoires (Hôtel Massiac, 1er siège 1800–1811) ; juste à côté, l'Hôtel de Toulouse (siège depuis 1808). Wikimedia Commons."
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Architecture juridique lue sur pièces (1796–1936)"),
          h.h2.children("De la Caisse des comptes courants à la fin des « 200 familles »"),
          h.p.class("section-sub").children(
            "Sept étapes lues directement sur les textes normatifs et actes constitutifs. Cliquez sur « Lire le texte brut » pour ouvrir les articles verbatim."
          )
        ),
        h.div.class("milestone-grid").children(
          ...inq.milestones.map((m) =>
            h.article.class("milestone-card").children(
              h.div.class("milestone-head").children(
                h.span.class("milestone-date").children(m.date),
                h.span.class("milestone-tag").children(m.verdictTag)
              ),
              h.h3.class("milestone-title").children(m.title),
              h.div.class("milestone-nature").children(m.legalNature),
              h.dl.class("milestone-dl").children(
                h.dt.children("Portée"),
                h.dd.children(m.createsBank),
                h.dt.children("Gouvernance"),
                h.dd.children(m.governance),
                h.dt.children("Lien avec l'État"),
                h.dd.children(m.stateLink)
              ),
              h.div.class("milestone-foot").children(
                h.button
                  .class("btn-inline-source")
                  .attrs({ type: "button" })
                  .on("click", openSource(m.sourceId))
                  .children(`Lire la pièce brute (${m.sourceId}) →`)
              )
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("3. Verdict de l'enquête (état actuel du dossier)"),
          h.h2.children("Cinq conclusions étayées sur pièces")
        ),
        h.div.class("verdict-list").children(
          ...inq.verdictPoints.map((v) =>
            h.article.class("verdict-card").children(
              h.h3.children(v.title),
              h.p.class("verdict-statement").children(v.statement),
              h.p.class("verdict-detail").children(v.detail),
              SourceChipRow(h, v.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("4. Doute, lacunes et salle de lecture"),
          h.h2.children("Ce que le dossier ne prouve pas encore"),
          h.p.class("section-sub").children(
            "Une lacune consignée est un résultat méthodologique ; une lacune cachée contamine toute l'enquête."
          )
        ),
        h.div.class("doubt-grid").children(
          ...inq.doubts.map((d) =>
            h.article.class("doubt-card").children(
              h.h3.children(d.title),
              h.p.children(d.explanation),
              h.p.class("doubt-next").children(
                h.strong.children("Vérification prévue : "),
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
