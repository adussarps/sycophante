import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import burials from "../../../enquetes/08-parti-des-fusilles/ivry-1941.tsv?raw"
import table from "../../../enquetes/08-parti-des-fusilles/ivry.tsv?raw"
import { buildWorkfileUrl } from "../framework/dossierTemplate.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"

const _normalize = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
const _download = (text: string) => `data:text/tab-separated-values;charset=utf-8,${encodeURIComponent(text)}`
const burialPages = new Map([
  ["2", buildPieceHash("FUS-034", 2)], ["3", buildPieceHash("FUS-034", 3)],
  ["4", buildPieceHash("FUS-045", 1)], ["5", buildPieceHash("FUS-045", 2)],
  ["28", buildPieceHash("FUS-045", 3)]
])
const inscriptions = burials.trimEnd().split(/\r?\n/).slice(1).map((line) => {
  const [view, rank, date, reading, position, candidate, status, note, extra] = line.split("\t")
  const href = view && burialPages.get(view)
  if (!href || !rank || !date || !reading || !position || !candidate || !status || !note || extra !== undefined) {
    throw new Error(`Répertoire d’Ivry : ligne invalide (${view}, ${rank})`)
  }
  return { view, rank, date, reading, position, candidate, status, note, href, search: _normalize(line) }
})
const IvryBurialsMessage = UiSchema.TaggedEnum({ ChangedSearch: { text: Schema.String } })

export const IvryBurials = Html.component({
  name: "IvryBurials",
  props: Schema.Struct({}),
  model: Schema.Struct({ text: Schema.String }),
  message: IvryBurialsMessage
}).make({
  init: () => ({ text: "" }),
  update: { ChangedSearch: ($, { text }) => $.evolve({ text }) },
  view: (h, { text }) => {
    const query = _normalize(text.trim())
    const rows = inscriptions.filter((row) => row.search.includes(query))
    return h.details.class("ivry-burials").children(
      h.summary.children(`Cimetière parisien d’Ivry · ${inscriptions.length} inscriptions de 1941`),
      h.div.class("ivry-register").children(
        h.p.children("Première lecture, à vérifier : 101 lignes suivies et un renvoi. Date d’inhumation, puis division / ligne / numéro. « ? » signale une lecture incertaine ou un prénom manquant. Les liens ouvrent le manuscrit."),
        h.input.attrs({ type: "search", "aria-label": "Chercher dans le manuscrit", placeholder: "Bonnand, 20/09, M749, litige, 39/4/34…" })
          .value(text).on("input", ({ value }) => IvryBurialsMessage.ChangedSearch({ text: value })),
        h.div.class("ivry-total").children(
          h.strong.attrs({ role: "status" }).children(`${rows.length} / ${inscriptions.length} inscriptions`),
          h.a.attrs({ href: buildPieceHash("FUS-037") }).children("Fichiers M et R"),
          h.a.attrs({ href: _download(burials), download: "ivry-1941.tsv" }).children("Transcription TSV ↓")
        ),
        rows.length === 0 ? h.p.children("Aucune inscription trouvée. Essayez une autre graphie.") :
          h.div.class("ivry-scroll").attrs({ tabindex: "0", role: "region", "aria-label": "Inscriptions du cimetière" }).children(
            ...rows.map((row) => h.div.class("ivry-row").children(
              h.div.children(h.small.children(`${row.date} · ${row.position}`), h.strong.children(row.reading),
                h.a.attrs({ href: row.href }).children(`Vue ${row.view} · rang ${row.rank}`)),
              h.div.children(h.strong.children(row.candidate === "-" ? "Sans candidat M" : `${row.status} · ${row.candidate}`), row.note)
            ))
          )
      )
    )
  }
})

const register = table.trimEnd().split(/\r?\n/).slice(1).map((line) => {
  const [id, name, inscription, outcome, link, sources, note, extra] = line.split("\t")
  if (!id || !name || !inscription || !outcome || !link || !sources || !note || extra !== undefined) {
    throw new Error(`Relevé d’Ivry : ligne invalide (${id})`)
  }
  const refs = sources.split(" ").map((number) => `FUS-${number}`)
  if (id.startsWith("F") || id.startsWith("C")) refs.unshift("FUS-035")
  return { id, name, inscription, outcome, link, refs, note, search: _normalize(line) }
})

type Entry = (typeof register)[number]
const groups = [
  { name: "Tout", matches: () => true },
  { name: "Plaque", matches: (row: Entry) => row.inscription !== "Hors plaque" },
  { name: "Élus", matches: (row: Entry) => row.id.startsWith("E") || ["F16", "F20", "C01"].includes(row.id) },
  { name: "Douze portraits", matches: (row: Entry) => row.id.startsWith("R") }
]
const IvryRegisterMessage = UiSchema.TaggedEnum({
  PickedGroup: { name: Schema.String },
  ChangedSearch: { text: Schema.String },
  ToggledOutcome: { value: Schema.String }
})

export const IvryRegister = Html.component({
  name: "IvryRegister",
  props: Schema.Struct({}),
  model: Schema.Struct({ group: Schema.String, text: Schema.String, outcome: Schema.String }),
  message: IvryRegisterMessage
}).make({
  init: () => ({ group: "Tout", text: "", outcome: "" }),
  update: {
    PickedGroup: ($, { name }) => $.evolve({ group: name, outcome: "" }),
    ChangedSearch: ($, { text }) => $.evolve({ text, outcome: "" }),
    ToggledOutcome: ($, { value }) => $.evolve({ outcome: $.model.outcome === value ? "" : value })
  },
  view: (h, { group, text, outcome }) => {
    const query = _normalize(text.trim())
    const matches = groups.find((item) => item.name === group)?.matches
    const rows = register.filter((row) => matches?.(row) && row.search.includes(query))
    const visible = rows.filter((row) => !outcome || row.outcome === outcome)
    const outcomes = [...new Set(rows.map((row) => row.outcome))]
    return h.section.class("ivry-register").attrs({ "aria-label": "Relevé nominatif d’Ivry" }).children(
      h.h3.children("Retrouver un parcours"),
      h.p.children("Le lien politique ou associatif est celui du passage cité. « À vérifier » ne signifie pas non-communiste. Aucun filtre ne vaut décompte des adhérents au jour du décès."),
      h.input.attrs({ type: "search", placeholder: "Nom, organisation, lieu, repère…", "aria-label": "Chercher dans le relevé" })
        .value(text).on("input", ({ value }) => IvryRegisterMessage.ChangedSearch({ text: value })),
      h.div.class("ivry-controls").attrs({ role: "group", "aria-label": "Ensemble étudié" }).children(
        ...groups.map(({ name }) => h.button.attrs({ type: "button", "aria-pressed": group === name ? "true" : "false" })
          .on("click", IvryRegisterMessage.PickedGroup({ name })).children(name))
      ),
      h.div.class("ivry-controls").attrs({ role: "group", "aria-label": "Filtrer par parcours" }).children(
        ...outcomes.map((value) => h.button.attrs({ type: "button", "aria-pressed": value === outcome ? "true" : "false" })
          .on("click", IvryRegisterMessage.ToggledOutcome({ value }))
          .children(`${value} · ${rows.filter((row) => row.outcome === value).length}`))
      ),
      h.div.class("ivry-total").children(
        h.strong.attrs({ role: "status" }).children(`${visible.length} / ${register.length} parcours`),
        h.a.attrs({ href: _download(table), download: "ivry.tsv" }).children("Relevé complet ↓"),
        h.a.attrs({ href: buildWorkfileUrl("scripts/ivry.py") }).children("Script de contrôle ↗"),
        h.a.attrs({ href: buildWorkfileUrl("enquetes/08-parti-des-fusilles/plan-de-recherche.md") }).children("Plan de recherche ↗")
      ),
      visible.length === 0 ? h.p.children("Aucun résultat dans ce groupe. Effacez la recherche ou choisissez « Tout ».") :
        h.div.class("ivry-scroll").attrs({ tabindex: "0", role: "region", "aria-label": "Parcours et pièces justificatives" }).children(
          ...visible.map((row) => h.div.class("ivry-row").children(
            h.div.children(h.small.children(`${row.id} · ${row.inscription}`), h.strong.children(row.name), h.div.children(row.link)),
            h.div.children(h.strong.children(row.outcome), h.div.children(row.note),
              ...row.refs.map((ref) => h.a.attrs({ href: buildPieceHash(ref) }).children(ref)))
          ))
        )
    )
  }
})
