import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { LACROIX_RIZ_NOTES } from "../data/lacroixRizNotes.ts"
import type { DossierCardMeta } from "../framework/dossierTemplate.ts"
import {
  supportKindClass,
  supportKindShortLabel,
  supportKindTooltip
} from "../framework/supportBadge.ts"
import type { VerificationStatus } from "../framework/types.ts"
import { BORDEREAU_ENTRIES } from "../generated/archiveMirrors.ts"
import { PIECES_INDEX, type PieceSupportKind } from "../generated/piecesIndex.ts"
import { StatusBadge } from "./SourceChips.ts"

export const SourcesIndexMessage = UiSchema.TaggedEnum({
  ChangedQuery: { query: Schema.String },
  SelectedDossier: { dossier: Schema.String },
  SelectedStatus: { status: Schema.String },
  SelectedSupport: { support: Schema.String },
  ClickedOpenSource: { sourceId: Schema.String },
  ClickedOpenReader: {
    pieceId: Schema.String,
    page: Schema.NullOr(Schema.Number)
  }
})

export const SourcesIndexEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String },
  RequestedOpenReader: {
    pieceId: Schema.String,
    page: Schema.NullOr(Schema.Number)
  }
})

const SourcesIndexDef = Html.component({
  name: "SourcesIndexView",
  props: Schema.Struct({}),
  model: Schema.Struct({
    query: Schema.String,
    dossierFilter: Schema.String,
    statusFilter: Schema.String,
    supportFilter: Schema.String
  }),
  message: SourcesIndexMessage,
  events: SourcesIndexEvents
})

type DossierCode = DossierCardMeta["code"]

interface IndexedRow {
  readonly id: string
  readonly dossierCode: DossierCode
  readonly dossierLabel: string
  readonly title: string
  readonly cote: string
  readonly depot: string
  readonly date: string
  readonly status: VerificationStatus
  readonly supportKind: PieceSupportKind | "note"
  readonly defaultPage: number | null
  readonly ecart: string
  readonly kind: "bordereau" | "note_lr"
}

const dossierCodeFromSlug = (slug: string): DossierCode => {
  if (slug.startsWith("00-")) return "00"
  if (slug.startsWith("02-")) return "02"
  if (slug.startsWith("03-")) return "03"
  if (slug.startsWith("04-")) return "04"
  if (slug.startsWith("05-")) return "05"
  if (slug.startsWith("06-")) return "06"
  if (slug.startsWith("07-")) return "07"
  if (slug.startsWith("08-")) return "08"
  return "01"
}

const DOSSIER_SHORT_LABELS: Readonly<Record<DossierCode, string>> = {
  "00": "Dossier 00 (1716–1797)",
  "01": "Dossier 01 (1796–1945)",
  "02": "Dossier 02 (1945–2025)",
  "03": "Dossier 03 · Synarchie",
  "04": "Dossier 04 · Prix de la monnaie",
  "05": "Dossier 05 · Mystère Moulin",
  "06": "Dossier 06 · Art moderne",
  "07": "Dossier 07 · Architecture transatlantique",
  "08": "Dossier 08 · Le parti des fusillés"
}

const ALL_INDEXED_ROWS: ReadonlyArray<IndexedRow> = [
  ...BORDEREAU_ENTRIES.map((e): IndexedRow => {
    const code = dossierCodeFromSlug(e.dossier)
    const indexed = PIECES_INDEX[e.id]
    return {
      id: e.id,
      dossierCode: code,
      dossierLabel: DOSSIER_SHORT_LABELS[code],
      title: e.title,
      cote: e.cote,
      depot: e.depot,
      date: e.date,
      status: e.statut,
      supportKind: indexed?.supportKind ?? (e.statut === "localise" ? "salle" : "external"),
      defaultPage:
        indexed?.supportKind === "pdf" || indexed?.supportKind === "iiif"
          ? indexed.defaultPage
          : null,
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
    supportKind: "note",
    defaultPage: null,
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
  { id: "02", label: "Dossier 02" },
  { id: "03", label: "Dossier 03" },
  { id: "04", label: "Dossier 04" },
  { id: "05", label: "Dossier 05" },
  { id: "06", label: "Dossier 06" },
  { id: "07", label: "Dossier 07" },
  { id: "08", label: "Dossier 08" }
]

const SUPPORT_FILTERS: ReadonlyArray<{
  readonly id: string
  readonly label: string
}> = [
  { id: "all", label: "Tous les supports" },
  { id: "facsimile", label: "Scan" },
  { id: "pdf", label: "PDF" },
  { id: "iiif", label: "IIIF" },
  { id: "normatif", label: "Texte officiel" },
  { id: "external", label: "Portail" },
  { id: "salle", label: "Salle" }
]

export const SourcesIndexView = SourcesIndexDef.make({
  init: () => ({
    query: "",
    dossierFilter: "all",
    statusFilter: "all",
    supportFilter: "all"
  }),
  update: {
    ChangedQuery: ($, { query }) => $.evolve({ query }),
    SelectedDossier: ($, { dossier }) => $.evolve({ dossierFilter: dossier }),
    SelectedStatus: ($, { status }) => $.evolve({ statusFilter: status }),
    SelectedSupport: ($, { support }) => $.evolve({ supportFilter: support }),
    ClickedOpenSource: ($, { sourceId }) =>
      $.emit(SourcesIndexEvents.RequestedOpenSource({ sourceId })),
    ClickedOpenReader: ($, { pieceId, page }) =>
      $.emit(SourcesIndexEvents.RequestedOpenReader({ pieceId, page }))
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
      if (model.supportFilter !== "all" && row.supportKind !== model.supportFilter) {
        return false
      }
      if (q.length > 0) {
        const hay =
          `${row.id} ${row.title} ${row.cote} ${row.depot} ${row.date} ${row.ecart} ${supportKindShortLabel(row.supportKind)}`.toLowerCase()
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
              placeholder: "Rechercher par identifiant, cote, dépôt, support ou écart...",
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
              ),
            h.div
              .class("filter-bar", "sources-support-filters")
              .attrs({ role: "group", "aria-label": "Filtrer par support" })
              .children(
                ...SUPPORT_FILTERS.map((f) =>
                  h.button
                    .class("pill", model.supportFilter === f.id && "is-active")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      SourcesIndexMessage.SelectedSupport({ support: f.id })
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
                h.th.children("Support"),
                h.th.children("Dossier"),
                h.th.children("Cote et dépôt"),
                h.th.children("Écart constaté")
              )
            ),
            h.tbody.children(
              ...filtered.map((row) =>
                h.tr.class("clickable-row").children(
                  h.td
                    .class("mono")
                    .on(
                      "click",
                      SourcesIndexMessage.ClickedOpenSource({ sourceId: row.id })
                    )
                    .children(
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
                  h.td
                    .on(
                      "click",
                      SourcesIndexMessage.ClickedOpenSource({ sourceId: row.id })
                    )
                    .children(StatusBadge(h, row.status)),
                  h.td.children(
                    h.div.class("sources-support-cell").children(
                      h.span
                        .class(supportKindClass(row.supportKind))
                        .attrs({ title: supportKindTooltip(row.supportKind) })
                        .children(supportKindShortLabel(row.supportKind)),
                      row.kind === "bordereau" &&
                        h.button
                          .class("sources-reader-inline-btn")
                          .attrs({
                            type: "button",
                            title: `Ouvrir ${row.id} dans la liseuse`
                          })
                          .on(
                            "click",
                            SourcesIndexMessage.ClickedOpenReader({
                              pieceId: row.id,
                              page: row.defaultPage
                            })
                          )
                          .children("Liseuse →")
                    )
                  ),
                  h.td
                    .class("mono", "cell-dossier")
                    .on(
                      "click",
                      SourcesIndexMessage.ClickedOpenSource({ sourceId: row.id })
                    )
                    .children(row.dossierLabel),
                  h.td
                    .on(
                      "click",
                      SourcesIndexMessage.ClickedOpenSource({ sourceId: row.id })
                    )
                    .children(
                      h.div.class("cell-title").children(row.title),
                      h.div.class("mono", "cell-cote").children(
                        `${row.cote}${row.depot ? ` · ${row.depot}` : ""}`
                      )
                    ),
                  h.td
                    .class("cell-ecart")
                    .on(
                      "click",
                      SourcesIndexMessage.ClickedOpenSource({ sourceId: row.id })
                    )
                    .children(row.ecart)
                )
              )
            )
          )
        )
      )
    )
  }
})
