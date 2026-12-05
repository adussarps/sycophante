import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { LACROIX_RIZ_NOTES } from "../data/lacroixRizNotes.ts"
import { BORDEREAU_ENTRIES } from "../generated/archiveMirrors.ts"
import type { VerificationStatus } from "../framework/types.ts"
import { StatusBadge } from "./SourceChips.ts"

export const SourcesIndexMessage = UiSchema.TaggedEnum({
  ChangedQuery: { query: Schema.String },
  SelectedDossier: { dossier: Schema.String },
  SelectedStatus: { status: Schema.String },
  ClickedOpenSource: { sourceId: Schema.String }
})

export const SourcesIndexEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const SourcesIndexDef = Html.component({
  name: "SourcesIndexView",
  props: Schema.Struct({}),
  model: Schema.Struct({
    query: Schema.String,
    dossierFilter: Schema.String,
    statusFilter: Schema.String
  }),
  message: SourcesIndexMessage,
  events: SourcesIndexEvents
})

interface IndexedRow {
  readonly id: string
  readonly dossierCode: "00" | "01" | "02"
  readonly dossierLabel: string
  readonly title: string
  readonly cote: string
  readonly depot: string
  readonly date: string
  readonly status: VerificationStatus
  readonly ecart: string
  readonly kind: "bordereau" | "note_lr"
}

const dossierCodeFromSlug = (slug: string): "00" | "01" | "02" => {
  if (slug.startsWith("00-")) return "00"
  if (slug.startsWith("02-")) return "02"
  return "01"
}

const DOSSIER_SHORT_LABELS: Readonly<Record<"00" | "01" | "02", string>> = {
  "00": "Dossier 00 (1716–1797)",
  "01": "Dossier 01 (1796–1945)",
  "02": "Dossier 02 (1945–2025)"
}

const ALL_INDEXED_ROWS: ReadonlyArray<IndexedRow> = [
  ...BORDEREAU_ENTRIES.map((e): IndexedRow => {
    const code = dossierCodeFromSlug(e.dossier)
    return {
      id: e.id,
      dossierCode: code,
      dossierLabel: DOSSIER_SHORT_LABELS[code],
      title: e.title,
      cote: e.cote,
      depot: e.depot,
      date: e.date,
      status: e.statut,
      ecart: e.ecart,
      kind: "bordereau"
    }
  }),
  ...LACROIX_RIZ_NOTES.map((n): IndexedRow => ({
    id: n.id,
    dossierCode: "01",
    dossierLabel: "Dossier 01 · Bordereau Lacroix-Riz",
    title: `Note ${n.noteNum} (p. ${n.pagePdf}) : ${n.claim}`,
    cote: n.cote,
    depot: n.depot,
    date: n.dateDoc || "1924–1952",
    status: n.status,
    ecart: n.verif,
    kind: "note_lr"
  }))
]

const STATUS_FILTERS: ReadonlyArray<{
  readonly id: string
  readonly label: string
}> = [
  { id: "all", label: "Tous les paliers" },
  { id: "confronte", label: "Confronté" },
  { id: "lu", label: "Lu sur pièce" },
  { id: "localise", label: "Localisé" },
  { id: "cite", label: "Cité" }
]

const DOSSIER_FILTERS: ReadonlyArray<{
  readonly id: string
  readonly label: string
}> = [
  { id: "all", label: "Tous les dossiers" },
  { id: "01", label: "Dossier 01" },
  { id: "00", label: "Dossier 00" },
  { id: "02", label: "Dossier 02" }
]

export const SourcesIndexView = SourcesIndexDef.make({
  init: () => ({
    query: "",
    dossierFilter: "all",
    statusFilter: "all"
  }),
  update: {
    ChangedQuery: ($, { query }) => $.evolve({ query }),
    SelectedDossier: ($, { dossier }) => $.evolve({ dossierFilter: dossier }),
    SelectedStatus: ($, { status }) => $.evolve({ statusFilter: status }),
    ClickedOpenSource: ($, { sourceId }) =>
      $.emit(SourcesIndexEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const q = model.query.trim().toLowerCase()
    const filtered = ALL_INDEXED_ROWS.filter((row) => {
      if (model.dossierFilter !== "all" && row.dossierCode !== model.dossierFilter) {
        return false
      }
      if (model.statusFilter !== "all" && row.status !== model.statusFilter) {
        return false
      }
      if (q.length > 0) {
        const hay =
          `${row.id} ${row.title} ${row.cote} ${row.depot} ${row.date} ${row.ecart}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return h.div.class("sources-index-page").children(
      h.div.class("wrap").children(
        h.header.class("index-head").children(
          h.h1.class("index-title").children("Index des sources"),
          h.span.class("mono", "muted-text").children(
            `${filtered.length} / ${ALL_INDEXED_ROWS.length}`
          )
        ),
        h.div.class("index-controls").children(
          h.input
            .class("search-input")
            .attrs({
              type: "search",
              placeholder: "Rechercher par identifiant, cote, dépôt ou écart...",
              value: model.query,
              "aria-label": "Rechercher dans l'index des sources"
            })
            .on("input", ({ value }) =>
              SourcesIndexMessage.ChangedQuery({ query: value })
            ),
          h.div.class("index-filter-groups").children(
            h.div
              .class("filter-bar")
              .attrs({ role: "group", "aria-label": "Filtrer par dossier" })
              .children(
                ...DOSSIER_FILTERS.map((f) =>
                  h.button
                    .class("pill", model.dossierFilter === f.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      SourcesIndexMessage.SelectedDossier({ dossier: f.id })
                    )
                    .children(f.label)
                )
              ),
            h.div
              .class("filter-bar")
              .attrs({ role: "group", "aria-label": "Filtrer par palier" })
              .children(
                ...STATUS_FILTERS.map((f) =>
                  h.button
                    .class("pill", model.statusFilter === f.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      SourcesIndexMessage.SelectedStatus({ status: f.id })
                    )
                    .children(f.label)
                )
              )
          )
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table", "bordereau-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Pièce"),
                h.th.children("Palier"),
                h.th.children("Dossier"),
                h.th.children("Cote et dépôt"),
                h.th.children("Écart constaté")
              )
            ),
            h.tbody.children(
              ...filtered.map((row) =>
                h.tr
                  .class("clickable-row")
                  .on(
                    "click",
                    SourcesIndexMessage.ClickedOpenSource({ sourceId: row.id })
                  )
                  .children(
                    h.td.class("mono").children(
                      h.button
                        .class("table-id-btn")
                        .attrs({ type: "button" })
                        .on(
                          "click",
                          SourcesIndexMessage.ClickedOpenSource({
                            sourceId: row.id
                          })
                        )
                        .children(row.id)
                    ),
                    h.td.children(StatusBadge(h, row.status)),
                    h.td.class("mono", "cell-dossier").children(row.dossierLabel),
                    h.td.children(
                      h.div.class("cell-title").children(row.title),
                      h.div.class("mono", "cell-cote").children(
                        `${row.cote}${row.depot ? ` · ${row.depot}` : ""}`
                      )
                    ),
                    h.td.class("cell-ecart").children(row.ecart)
                  )
              )
            )
          )
        )
      )
    )
  }
})
