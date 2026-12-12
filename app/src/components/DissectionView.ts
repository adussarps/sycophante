import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import { HISTORIOGRAPHICAL_SCHOOLS } from "../data/historiography.ts"
import { EpistemicAuditSection } from "./EpistemicAuditSection.ts"
import {
  LayerBadge,
  SourceChipRow,
  VerdictBadge
} from "./SourceChips.ts"

const TargetFilter = Schema.Literals([
  "all",
  "memoire",
  "guillemin",
  "lacroix_riz_1800",
  "lacroix_riz_1936"
])
type TargetFilter = typeof TargetFilter.Type

const VerdictFilter = Schema.Literals([
  "all",
  "confirme",
  "tronque",
  "erreur_factuelle",
  "refute"
])
type VerdictFilter = typeof VerdictFilter.Type

export const DissectionMessage = UiSchema.TaggedEnum({
  ClickedTarget: { target: TargetFilter },
  ClickedVerdict: { verdict: VerdictFilter },
  ClickedSource: { sourceId: Schema.String }
})

export const DissectionEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const DissectionDef = Html.component({
  name: "DissectionView",
  model: Schema.Struct({
    target: TargetFilter,
    verdict: VerdictFilter
  }),
  message: DissectionMessage,
  events: DissectionEvents
})

const TARGET_OPTIONS: ReadonlyArray<{ readonly id: TargetFilter; readonly label: string }> = [
  { id: "all", label: "Tous les cas" },
  { id: "memoire", label: "Mémoire institutionnelle (1806 / 2025)" },
  { id: "guillemin", label: "Pacte privé (Guillemin)" },
  { id: "lacroix_riz_1800", label: "Mur d'argent · 1800–1815" },
  { id: "lacroix_riz_1936", label: "Mur d'argent · 1936" }
]

const VERDICT_OPTIONS: ReadonlyArray<{ readonly id: VerdictFilter; readonly label: string }> = [
  { id: "all", label: "Tous verdicts" },
  { id: "confirme", label: "Confirmé" },
  { id: "tronque", label: "Tronqué / partiel" },
  { id: "erreur_factuelle", label: "Erreur factuelle" },
  { id: "refute", label: "Réfuté sur pièces" }
]

export const DissectionView = DissectionDef.make({
  init: () => ({
    target: "all" as TargetFilter,
    verdict: "all" as VerdictFilter
  }),
  update: {
    ClickedTarget: ($, { target }) => $.evolve({ target }),
    ClickedVerdict: ($, { verdict }) => $.evolve({ verdict }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(DissectionEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const claims = BANQUE_DE_FRANCE_INQUIRY.claims
    const filtered = claims.filter(
      (c) =>
        (model.target === "all" || c.targetGroup === model.target) &&
        (model.verdict === "all" || c.verdict === model.verdict)
    )
    const openSource = (sourceId: string) =>
      DissectionMessage.ClickedSource({ sourceId })

    return h.div.class("view-dissection").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Sept écoles historiographiques en concurrence"),
          h.h2.children("Quelles sont les grandes thèses sur la Banque de France — et ce que chacune explique vraiment"),
          h.p.class("section-sub").children(
            "Le débat ne se réduit pas à deux auteurs : sept grandes grilles de lecture s'affrontent depuis deux siècles — histoire officielle, école libérale du « free banking », histoire sociale du capitalisme, analyse marxiste structurelle (Marx, Jean Bouvier), thèse du « mur d'argent », politique discontinu (Jeanneney) et macro-économie internationale."
          )
        ),
        h.div.class("portrait-stack").children(
          ...HISTORIOGRAPHICAL_SCHOOLS.map((sc) =>
            h.article
              .class(
                "portrait-card",
                sc.verdictTone === "strong"
                  ? "portrait-tacticien"
                  : sc.verdictTone === "challenged"
                    ? "portrait-speculateur"
                    : "portrait-equilibriste"
              )
              .children(
                h.div.class("portrait-head").children(
                  h.div.children(
                    h.h3.class("portrait-name").children(sc.name),
                    h.div.class("portrait-seat").children(sc.authors)
                  ),
                  h.span.class("milestone-tag").children(sc.shortTag)
                ),
                h.p.class("essay-p").children(
                  h.strong.children("Thèse centrale : "),
                  sc.coreThesis
                ),
                h.div.class("tri-grid").children(
                  h.div.class("tri-col", "tri-ok").children(
                    h.div.class("tri-head").children("Ce que nos pièces confirment"),
                    h.p.children(sc.confirmedBySources)
                  ),
                  h.div.class("tri-col", "tri-warn").children(
                    h.div.class("tri-head").children("Ce que nos pièces nuancent ou réfutent"),
                    h.p.children(sc.challengedBySources)
                  )
                ),
                SourceChipRow(h, sc.sourceIds, openSource)
              )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Exemples précis testés sur archives"),
          h.h2.children("Neuf énoncés concrets confrontés aux pièces primaires"),
          h.p.class("section-sub").children(
            "Pour passer des grandes grilles théoriques aux textes exacts : quelques énoncés emblématiques (mémoire officielle, Guillemin, Lacroix-Riz) mis face aux lois, comptes et procès-verbaux."
          )
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Courant :"),
            ...TARGET_OPTIONS.map((opt) =>
              h.button
                .class("filter-pill", model.target === opt.id && "is-active")
                .attrs({ type: "button" })
                .on("click", DissectionMessage.ClickedTarget({ target: opt.id }))
                .children(opt.label)
            )
          ),
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Verdict :"),
            ...VERDICT_OPTIONS.map((opt) =>
              h.button
                .class("filter-pill", model.verdict === opt.id && "is-active")
                .attrs({ type: "button" })
                .on("click", DissectionMessage.ClickedVerdict({ verdict: opt.id }))
                .children(opt.label)
            )
          )
        ),
        h.div.class("result-count").children(
          `${filtered.length} énoncé${filtered.length > 1 ? "s" : ""} affiché${filtered.length > 1 ? "s" : ""} sur ${claims.length}`
        ),
        filtered.length === 0 &&
          h.div.class("empty-state").children(
            "Aucun énoncé ne correspond à cette combinaison de filtres."
          ),
        h.div.class("claim-stack").children(
          ...filtered.map((c) =>
            h.article.class("claim-card", `claim-verdict-${c.verdict}`).children(
              h.div.class("claim-head").children(
                h.div.class("claim-author-block").children(
                  h.strong.children(c.author),
                  h.span.class("claim-work").children(`${c.work} (${c.workDate}, ${c.locator})`)
                ),
                h.div.class("claim-badges").children(
                  LayerBadge(h, c.layer),
                  VerdictBadge(h, c.verdict, c.verdictLabel)
                )
              ),
              h.div.class("claim-columns").children(
                h.div.class("claim-col", "claim-quote-col").children(
                  h.div.class("col-kicker").children("Énoncé cité"),
                  h.blockquote.class("claim-quote").children(c.quote)
                ),
                h.div.class("claim-col", "claim-evidence-col").children(
                  h.div.class("col-kicker").children("Confrontation aux pièces brutes"),
                  h.p.class("claim-analysis").children(c.analysis),
                  SourceChipRow(h, c.sourceIds, openSource)
                )
              )
            )
          )
        )
      ),
      EpistemicAuditSection(h, "01-banque-de-france-1796-1945", "Audit", openSource)
    )
  }
})
