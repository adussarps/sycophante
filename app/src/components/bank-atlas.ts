import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { buildPieceHash } from "../framework/supportBadge.ts"
import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import { PieceChip } from "./SourceChips.ts"
import "../styles/atlas.css"

const report = EPISTEMIC_REPORTS["01-banque-de-france-1796-1945"]?.power
const _fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("œ", "oe")
const _date = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
})
const kinds = {
  nomination: "Nomination",
  correspondance: "Correspondance",
  association: "Bulletin de police",
  titres_rapportes: "Registre non consulté",
  audience: "Audience",
  vote: "Vote"
} as const

const Message = UiSchema.TaggedEnum({
  Searched: { query: Schema.String },
  Selected: { name: Schema.String },
  Opened: { sourceId: Schema.String }
})
const Events = UiSchema.TaggedEnum({ RequestedOpenSource: { sourceId: Schema.String } })

export const BankAtlas = Html.component({
  name: "BankAtlas",
  props: Schema.Struct({}),
  model: Schema.Struct({ query: Schema.String, name: Schema.String }),
  message: Message,
  events: Events
}).make({
  init: () => ({ query: "", name: "" }),
  update: {
    Searched: ($, { query }) => $.evolve({ query, name: "" }),
    Selected: ($, { name }) => $.evolve({ query: "", name }),
    Opened: ($, { sourceId }) => $.emit(Events.RequestedOpenSource({ sourceId }))
  },
  view: (h, { query, name }) => {
    if (!report) throw new Error("Atlas absent du rapport du dossier 01")
    const { atlas, founding } = report
    const term = _fold(query.trim())
    const participants = atlas.flatMap((e) => e.participants)
    const names = [...new Set(participants.map((p) => p.name))].sort((a, b) => a.localeCompare(b, "fr"))
    const matches = (label: string) => name ? name === label : _fold(label).includes(term)
    const visible = atlas.filter((entry) => entry.participants.some((p) => matches(p.name)))
    const select = (label: string, caption: string) => h.button
      .attrs({ type: "button", "aria-pressed": name === label && !term ? "true" : "false" })
      .on("click", Message.Selected({ name: label })).children(caption)
    return h.div.class("wrap", "atlas").children(
      h.a.attrs({ href: "#banque-de-france-1796-1945" }).children("Dossier 01 · Banque de France ↗"),
      h.h1.children("Atlas des acteurs"),
      h.p.class("atlas-intro").children(
        `En février 1800, les statuts désignent ${founding.bankers} des ${founding.regents} régents comme banquiers. Les ${founding.censors} censeurs figurent à part. `,
        "Une profession commune ne dit pas comment ces hommes ont voté."
      ),
      h.div.class("atlas-grid").children(
        h.aside.children(
          h.label.children("Suivre un nom", h.input.attrs({
            type: "search", placeholder: "Ex. Rothschild", value: query
          }).on("input", ({ value }) => Message.Searched({ query: value }))),
          h.div.class("atlas-names").children(
            select("", `Tous les actes (${atlas.length})`),
            ...names.filter((label) => _fold(label).includes(term)).map((label) =>
              select(label, `${label} · ${participants.filter((p) => p.name === label).length}`))
          ),
          h.p.children("Le numéro indique le nombre de passages. Les patronymes seuls ne suffisent pas à réunir deux personnes.")
        ),
        h.section.children(
          h.div.class("atlas-count").attrs({ "aria-live": "polite" }).children(
            `${name || query || "1800–1936"} · ${visible.length} passage${visible.length === 1 ? "" : "s"}`),
          !visible.length && h.p.children("Aucun nom dans cette sélection. Essayez un autre patronyme."),
          ...visible.map((entry) => h.article.class("atlas-act", !entry.readTrace && "reported").children(
            h.div.class("atlas-meta").children(
              entry.start === entry.end ? _date(entry.start) : `${_date(entry.start)} – ${_date(entry.end)}`,
              ` · ${kinds[entry.kind]}`
            ),
            h.h2.children(entry.title),
            h.ul.children(...entry.participants.map((p) =>
              h.li.class((name || term) && matches(p.name) && "highlight").children(
                h.strong.children(p.name),
                h.span.children(p.role, p.occupation && ` · ${p.occupation}`)
              )
            )),
            h.p.children(entry.limit),
            h.div.class("atlas-cite").children(
              PieceChip(h, entry.pieceId, (sourceId) => Message.Opened({ sourceId }), undefined, entry.page),
              h.a.attrs({ href: buildPieceHash(entry.pieceId, entry.page) }).children(entry.locator, " ↗")
            )
          ))
        )
      )
    )
  }
})
