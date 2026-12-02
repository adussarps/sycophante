import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import {
  LACROIX_RIZ_NOTES,
  type LrCategory,
  type LrStatus
} from "../data/lacroixRizNotes.ts"
import { LrAuditDonutSvg } from "./Charts.ts"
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

const LrCatFilter = Schema.Literals(["all", "police", "abf", "seconde_main", "autre"])
type LrCatFilter = typeof LrCatFilter.Type

const LrStatusFilter = Schema.Literals(["all", "confronte", "localise", "cite"])
type LrStatusFilter = typeof LrStatusFilter.Type

export const DissectionMessage = UiSchema.TaggedEnum({
  ClickedTarget: { target: TargetFilter },
  ClickedVerdict: { verdict: VerdictFilter },
  ClickedSource: { sourceId: Schema.String },
  ToggledAnnex: {},
  ClickedLrCat: { cat: LrCatFilter },
  ClickedLrStatus: { status: LrStatusFilter }
})

export const DissectionEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const DissectionDef = Html.component({
  name: "DissectionView",
  model: Schema.Struct({
    target: TargetFilter,
    verdict: VerdictFilter,
    showAnnex: Schema.Boolean,
    lrCat: LrCatFilter,
    lrStatus: LrStatusFilter
  }),
  message: DissectionMessage,
  events: DissectionEvents
})

const TARGET_OPTIONS: ReadonlyArray<{ readonly id: TargetFilter; readonly label: string }> = [
  { id: "all", label: "Toutes les thèses (10)" },
  { id: "memoire", label: "Mémoire institutionnelle (1806 / 2025)" },
  { id: "guillemin", label: "Thèse du pacte privé (Guillemin)" },
  { id: "lacroix_riz_1800", label: "Thèse du mur d'argent · 1800–1815" },
  { id: "lacroix_riz_1936", label: "Thèse du mur d'argent · 1936" }
]

const VERDICT_OPTIONS: ReadonlyArray<{ readonly id: VerdictFilter; readonly label: string }> = [
  { id: "all", label: "Tous verdicts" },
  { id: "confirme", label: "Confirmé" },
  { id: "tronque", label: "Tronqué / partiel" },
  { id: "erreur_factuelle", label: "Erreur factuelle" },
  { id: "refute", label: "Réfuté sur pièces" }
]

const catMatches = (noteCat: LrCategory, filter: LrCatFilter): boolean => {
  if (filter === "all") return true
  if (filter === "autre") return noteCat === "autre" || noteCat === "autre_an"
  return noteCat === filter
}

const lrStatusLabel = (s: LrStatus): string =>
  s === "confronte" ? "Confronté PV" : s === "localise" ? "Localisé" : "Cité"

export const DissectionView = DissectionDef.make({
  init: () => ({
    target: "all" as TargetFilter,
    verdict: "all" as VerdictFilter,
    showAnnex: false,
    lrCat: "all" as LrCatFilter,
    lrStatus: "all" as LrStatusFilter
  }),
  update: {
    ClickedTarget: ($, { target }) => $.evolve({ target }),
    ClickedVerdict: ($, { verdict }) => $.evolve({ verdict }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(DissectionEvents.RequestedOpenSource({ sourceId })),
    ToggledAnnex: ($) => $.evolve({ showAnnex: !$.model.showAnnex }),
    ClickedLrCat: ($, { cat }) => $.evolve({ lrCat: cat }),
    ClickedLrStatus: ($, { status }) => $.evolve({ lrStatus: status })
  },
  view: (h, model) => {
    const inq = BANQUE_DE_FRANCE_INQUIRY
    const claims = inq.claims
    const filtered = claims.filter(
      (c) =>
        (model.target === "all" || c.targetGroup === model.target) &&
        (model.verdict === "all" || c.verdict === model.verdict)
    )
    const filteredNotes = LACROIX_RIZ_NOTES.filter(
      (n) =>
        catMatches(n.category, model.lrCat) &&
        (model.lrStatus === "all" || n.status === model.lrStatus)
    )
    const openSource = (sourceId: string) =>
      DissectionMessage.ClickedSource({ sourceId })

    return h.div.class("view-dissection").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Confrontation des thèses · Récits face aux pièces"),
          h.h2.children("Ce que valent les grandes interprétations face aux textes et aux procès-verbaux"),
          h.p.class("section-sub").children(
            "Le même test documentaire s'applique à la mémoire institutionnelle de la Banque (1806, 2025), à la lecture critique du pacte privé de 1800 (Guillemin) et à la thèse du « mur d'argent » continu (Lacroix-Riz). Les points confirmés figurent au même titre que les lacunes ou contresens."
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
          `${filtered.length} affirmation${filtered.length > 1 ? "s" : ""} affichée${filtered.length > 1 ? "s" : ""} sur ${claims.length}`
        ),
        filtered.length === 0 &&
          h.div.class("empty-state").children(
            "Aucune affirmation ne correspond à cette combinaison de filtres."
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
                  h.div.class("col-kicker").children("Thèse citée"),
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
      h.section.class("wrap", "section-block").children(
        h.div.class("callout-plain").children(
          h.div.class("inspector-head").children(
            h.div.children(
              h.span.class("inspector-kicker").children("Annexe méthodologique (repliée par défaut)"),
              h.h3.class("inspector-title").children("Comment transformer les notes d'un historien en pistes d'archives (69 notes extraites)")
            ),
            h.button
              .class("btn-secondary")
              .attrs({ type: "button" })
              .on("click", DissectionMessage.ToggledAnnex())
              .children(model.showAnnex ? "Masquer l'annexe ▲" : "Ouvrir l'annexe (69 notes) ▼")
          ),
          h.p.children(
            "Archivage technique du dépouillement complet des 69 notes Banque de France extraites en phase d'enquête (répartition par dépôt : police, ABF, seconde main, et 9 confrontations sur PV de 1936)."
          )
        ),
        model.showAnnex &&
          h.div.class("mt-16").children(
            h.div.class("audit-layout").children(
              h.div.class("chart-card", "audit-donut-card").children(
                LrAuditDonutSvg(h, inq.lrAuditSlices),
                h.div.class("audit-zeros").children(
                  h.div.class("zero-box").children(
                    h.span.class("zero-num").children("0"),
                    h.span.class("zero-label").children("cote CAEF")
                  ),
                  h.div.class("zero-box").children(
                    h.span.class("zero-num").children("0"),
                    h.span.class("zero-label").children("1069198802 / 9612")
                  ),
                  h.div.class("zero-box").children(
                    h.span.class("zero-num", "zero-num-green").children("9"),
                    h.span.class("zero-label").children("PV confrontés")
                  )
                )
              ),
              h.div.class("chart-card", "audit-bars-card").children(
                h.div.class("audit-slice-list").children(
                  ...inq.lrAuditSlices.map((sl) =>
                    h.div.class("audit-slice-row").children(
                      h.div.class("audit-slice-top").children(
                        h.span.class("audit-slice-name").children(
                          h.span.class("swatch").attrs({ style: `background: ${sl.color}` }).children(),
                          sl.label
                        ),
                        h.span.class("mono").children(`${sl.count} (${sl.pct.toFixed(1)} %)`)
                      ),
                      h.div.class("audit-bar-track").children(
                        h.div.class("audit-bar-fill").attrs({ style: `width: ${sl.pct}%; background: ${sl.color}` }).children()
                      )
                    )
                  )
                )
              )
            ),
            h.div.class("filter-bar", "mt-16").children(
              h.div.class("filter-group").children(
                h.span.class("filter-label").children("Fonds :"),
                ...([
                  ["all", "Tous (69)"],
                  ["police", "Police (27)"],
                  ["abf", "Archives BdF (30)"],
                  ["seconde_main", "Seconde main (10)"],
                  ["autre", "Autres (2)"]
                ] as const).map(([id, label]) =>
                  h.button
                    .class("filter-pill", model.lrCat === id && "is-active")
                    .attrs({ type: "button" })
                    .on("click", DissectionMessage.ClickedLrCat({ cat: id }))
                    .children(label)
                )
              ),
              h.div.class("filter-group").children(
                h.span.class("filter-label").children("Palier :"),
                ...([
                  ["all", "Tous"],
                  ["confronte", "Confronté PV (9)"],
                  ["localise", "Localisé (14)"],
                  ["cite", "Cité (46)"]
                ] as const).map(([id, label]) =>
                  h.button
                    .class("filter-pill", model.lrStatus === id && "is-active")
                    .attrs({ type: "button" })
                    .on("click", DissectionMessage.ClickedLrStatus({ status: id }))
                    .children(label)
                )
              )
            ),
            h.div.class("table-scroll").children(
              h.table.class("data-table", "lr-table").children(
                h.thead.children(
                  h.tr.children(
                    h.th.children("ID / Note"),
                    h.th.children("Dépôt & Cote"),
                    h.th.children("Usage"),
                    h.th.children("Statut"),
                    h.th.children("Vérification")
                  )
                ),
                h.tbody.children(
                  ...filteredNotes.map((n) =>
                    h.tr.class(n.status === "confronte" && "is-row-confronte").children(
                      h.td.class("mono").children(
                        h.strong.children(n.id),
                        h.div.class("lr-note-loc").children(`n. ${n.noteNum} · p. ${n.pagePdf}`)
                      ),
                      h.td.children(
                        h.span.class("badge", "badge-layer-trace").children(n.depot),
                        h.div.class("lr-cote").children(n.cote)
                      ),
                      h.td.children(n.inference),
                      h.td.children(
                        h.span.class("badge", `badge-status-${n.status === "cite" ? "localise" : n.status}`).children(lrStatusLabel(n.status))
                      ),
                      h.td.class(n.status === "confronte" && "lr-verif-strong").children(n.verif)
                    )
                  )
                )
              )
            )
          )
      )
    )
  }
})
