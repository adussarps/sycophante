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
import { SourceChipRow } from "./SourceChips.ts"

const LrCatFilter = Schema.Literals(["all", "police", "abf", "seconde_main", "autre"])
type LrCatFilter = typeof LrCatFilter.Type

const LrStatusFilter = Schema.Literals(["all", "confronte", "localise", "cite"])
type LrStatusFilter = typeof LrStatusFilter.Type

export const Pole2Message = UiSchema.TaggedEnum({
  ClickedCat: { cat: LrCatFilter },
  ClickedStatus: { status: LrStatusFilter },
  UpdatedQuery: { query: Schema.String },
  ClickedSource: { sourceId: Schema.String }
})

export const Pole2Events = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const Pole2Def = Html.component({
  name: "Pole2View",
  model: Schema.Struct({
    cat: LrCatFilter,
    status: LrStatusFilter,
    query: Schema.String
  }),
  message: Pole2Message,
  events: Pole2Events
})

const catMatches = (noteCat: LrCategory, filter: LrCatFilter): boolean => {
  if (filter === "all") return true
  if (filter === "autre") return noteCat === "autre" || noteCat === "autre_an"
  return noteCat === filter
}

const lrStatusLabel = (s: LrStatus): string =>
  s === "confronte" ? "Confronté PV" : s === "localise" ? "Localisé" : "Cité"

export const Pole2View = Pole2Def.make({
  init: () => ({
    cat: "all" as LrCatFilter,
    status: "all" as LrStatusFilter,
    query: ""
  }),
  update: {
    ClickedCat: ($, { cat }) => $.evolve({ cat }),
    ClickedStatus: ($, { status }) => $.evolve({ status }),
    UpdatedQuery: ($, { query }) => $.evolve({ query }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(Pole2Events.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const inq = BANQUE_DE_FRANCE_INQUIRY
    const openSource = (sourceId: string) =>
      Pole2Message.ClickedSource({ sourceId })
    const q = model.query.trim().toLowerCase()
    const filteredNotes = LACROIX_RIZ_NOTES.filter((n) => {
      if (!catMatches(n.category, model.cat)) return false
      if (model.status !== "all" && n.status !== model.status) return false
      if (q.length > 0) {
        const hay = `${n.id} ${n.cote} ${n.depot} ${n.claim} ${n.verif} n.${n.noteNum}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return h.div.class("view-pole2").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Pôle 2 · Entre-deux-guerres (1924–1936)"),
          h.h2.children("Deux crises face à face sur procès-verbaux originaux (`primaire_lu`)"),
          h.p.class("section-sub").children(
            "Le Pôle 2 est le symétrique contrôlé du Pôle 1 : il démontre que le sens de la contrainte entre l'État et la Banque n'est ni figé, ni linéaire."
          )
        ),
        h.div.class("two-col").children(
          ...inq.pole2Episodes.map((ep) =>
            h.article
              .class(
                "card",
                ep.id === "p2-1925" ? "card-banque-power" : "card-state-power"
              )
              .children(
                h.div.class("milestone-head").children(
                  h.span.class("milestone-date").children(ep.period),
                  h.span.class("badge", "badge-status-confronte").children(ep.verdictTag)
                ),
                h.h3.children(ep.title),
                h.p.children(ep.summary),
                h.ul.class("fact-list").children(
                  ...ep.keyFacts.map((f) => h.li.children(f))
                ),
                SourceChipRow(h, ep.sourceIds, openSource)
              )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Audit quantitatif · Appareil critique d'Annie Lacroix-Riz"),
          h.h2.children("Radiographie des 69 notes Banque de France de « Léon Blum haïssait-il la finance ? »"),
          h.p.class("section-sub").children(
            "Mesure objective, sans polémique, sur l'intégralité des 235 notes de partie2finance.pdf (39 p.) : 69 notes concernent la Banque de France. Elle cite bien des archives primaires (71 % cotes complètes) — mais avec une prépondérance policière et zéro carton CAEF / Finances."
          )
        ),
        h.div.class("audit-layout").children(
          h.div.class("chart-card", "audit-donut-card").children(
            LrAuditDonutSvg(h, inq.lrAuditSlices),
            h.div.class("audit-zeros").children(
              h.div.class("zero-box").children(
                h.span.class("zero-num").children("0"),
                h.span.class("zero-label").children("cote CAEF (Finances)")
              ),
              h.div.class("zero-box").children(
                h.span.class("zero-num").children("0"),
                h.span.class("zero-label").children("carton 1069198802 / 9612")
              ),
              h.div.class("zero-box").children(
                h.span.class("zero-num", "zero-num-green").children("9"),
                h.span.class("zero-label").children("PV 1936 confrontés")
              )
            )
          ),
          h.div.class("chart-card", "audit-bars-card").children(
            h.div.class("audit-slice-list").children(
              ...inq.lrAuditSlices.map((sl) =>
                h.div.class("audit-slice-row").children(
                  h.div.class("audit-slice-top").children(
                    h.span.class("audit-slice-name").children(
                      h.span
                        .class("swatch")
                        .attrs({ style: `background: ${sl.color}` })
                        .children(),
                      sl.label
                    ),
                    h.span.class("mono").children(`${sl.count} (${sl.pct.toFixed(1)} %)`)
                  ),
                  h.div.class("audit-bar-track").children(
                    h.div
                      .class("audit-bar-fill")
                      .attrs({ style: `width: ${sl.pct}%; background: ${sl.color}` })
                      .children()
                  ),
                  h.div.class("audit-slice-note").children(sl.note)
                )
              )
            ),
            SourceChipRow(h, ["BF-023", "P2-002", "P2-003"], openSource)
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Bordereau complet · 69 notes extraites (LR-001 à LR-069)"),
          h.h2.children("Explorer et filtrer chaque note de bas de page"),
          h.p.class("section-sub").children(
            "Cliquez sur « Confronté PV (9) » pour isoler immédiatement les neuf pièces vérifiées directement sur les PDF originaux du Conseil général de 1936."
          )
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Fonds :"),
            ...([
              ["all", "Tous (69)"],
              ["police", "Police AN F/7 & APP (27)"],
              ["abf", "Archives BdF (30)"],
              ["seconde_main", "Seconde main / presse (10)"],
              ["autre", "Autres (2)"]
            ] as const).map(([id, label]) =>
              h.button
                .class("filter-pill", model.cat === id && "is-active")
                .attrs({ type: "button" })
                .on("click", Pole2Message.ClickedCat({ cat: id }))
                .children(label)
            )
          ),
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Palier :"),
            ...([
              ["all", "Tous statuts"],
              ["confronte", "Confronté PV (9)"],
              ["localise", "Localisé (14)"],
              ["cite", "Cité seulement (46)"]
            ] as const).map(([id, label]) =>
              h.button
                .class("filter-pill", model.status === id && "is-active")
                .attrs({ type: "button" })
                .on("click", Pole2Message.ClickedStatus({ status: id }))
                .children(label)
            )
          ),
          h.div.class("filter-search").children(
            h.input
              .class("search-input")
              .attrs({
                type: "search",
                placeholder: "Filtrer les 69 notes (ex. 22 mai, Rothschild, PV 127, F7, 1926…)",
                value: model.query,
                "aria-label": "Filtrer le bordereau Lacroix-Riz"
              })
              .on("input", ({ value }) =>
                Pole2Message.UpdatedQuery({ query: value })
              )
          )
        ),
        h.div.class("result-count").children(
          `${filteredNotes.length} note${filteredNotes.length > 1 ? "s" : ""} affichée${filteredNotes.length > 1 ? "s" : ""} sur 69`
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table", "lr-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("ID / Note"),
                h.th.children("Dépôt & Cote citée"),
                h.th.children("Ce qu'elle en tire"),
                h.th.children("Statut"),
                h.th.children("Vérification / écart constaté")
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
                    h.span
                      .class(
                        "badge",
                        n.category === "police"
                          ? "badge-verdict-refute"
                          : n.category === "abf"
                            ? "badge-layer-trace"
                            : "badge-layer-interpretation"
                      )
                      .children(n.depot),
                    h.div.class("lr-cote").children(n.cote)
                  ),
                  h.td.children(n.inference),
                  h.td.children(
                    h.span
                      .class("badge", `badge-status-${n.status === "cite" ? "localise" : n.status}`)
                      .children(lrStatusLabel(n.status))
                  ),
                  h.td.class(n.status === "confronte" && "lr-verif-strong").children(n.verif)
                )
              )
            )
          )
        )
      )
    )
  }
})
