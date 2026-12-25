import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  chronology, citationPath, coverageOptions, lanes, periods, searchChronology, source, station, stationHeadings,
  type Coverage, type Entry
} from "../data/chronology.ts"
import { CERTAINTY_LABELS, RELATION_KIND_LABELS } from "../data/semantic-labels.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"
import { LAYER_LABELS, STATUS_LABELS } from "../framework/types.ts"
import "../styles/chronology.css"

const ChronologyProps = Schema.Struct({})
const Scope = Schema.Literals(coverageOptions)
const ChronologyModel = Schema.Struct({
  text: Schema.String,
  query: Schema.String,
  coverage: Scope,
  cell: Schema.String,
  selected: Schema.String
})
const ChronologyMessage = UiSchema.TaggedEnum({
  ChangedInput: { text: Schema.String },
  SubmittedSearch: {},
  PickedExample: { query: Schema.String },
  ChangedCoverage: { coverage: Scope },
  PickedCell: { key: Schema.String },
  PickedEntry: { key: Schema.String },
  ClearedSearch: {}
})
type ChronologyMessage = typeof ChronologyMessage.Type
type H = Html.H<ChronologyMessage>

const _initial = () => ({ text: "", query: "", coverage: "all" as const, cell: "", selected: "" })
const examples = ["Quel lien entre Dulles et Braden ?", "Qui finance Jackson Pollock ?", "Caluire en 1943", "Nationalisation en 1945", "Indemnisation des actionnaires", "Banque de France et Trésor entre 1945 et 1973"]
const filters: Readonly<Record<Coverage, string>> = {
  all: "Tout", trace: "Avec trace lue", missing: "Sans trace lue", shared: "Source commune"
}
const bySlug = new Map(lanes.map((lane) => [lane.slug, lane]))
const cells = new Map([...new Set(chronology.map(station))].map((key) =>
  [key, chronology.filter((record) => station(record) === key)]))
const _heading = (key: string, rows: readonly Entry[]) => {
  const only = rows.length === 1 && rows[0]
  if (only && only.relation) {
    const { fromLabel, toLabel, kind } = only.relation
    const verb = kind === "targets_for_arrest" ? "Cible pour arrestation" : RELATION_KIND_LABELS[kind]
    return `${fromLabel} · ${verb} → ${toLabel}`
  }
  if (only && only.event?.reading) return only.event.reading.title
  const [slug, year] = key.split(":")
  const title = stationHeadings.get(`${slug?.slice(0, 2)}:${year}`)
  if (!title) throw new Error(`Titre de période absent : ${key}`)
  return title
}
const _date = (value: string) => new Date(value).toLocaleDateString("fr-FR", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
})
const _dates = (entry: Entry) => entry.basis?.reading?.date ??
  (entry.start === entry.end ? _date(entry.start) : `${_date(entry.start)} – ${_date(entry.end)}`)
const _count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`

interface MapProps {
  readonly records: readonly Entry[]
  readonly active: string
}

const TimeMap = (h: H, { records, active }: MapProps) => {
  const matches = new Set(records)
  return h.div.class("ct-map").attrs({ role: "group", "aria-label": "Choisir un dossier et une période de début" }).children(
    h.div.class("ct-years").children(...periods.map(({ start, end }) =>
      h.span.children(String(start), h.small.children(`–${end}`)))),
    h.div.class("ct-names").children(...lanes.map((lane) =>
      h.a.attrs({ href: `#${lane.dossier.id}`, "aria-label": lane.dossier.title, title: lane.dossier.title })
        .children(h.span.children(lane.code), h.b.children(lane.label))
    )),
    h.div.class("ct-codes").attrs({ "aria-hidden": "true" }).children(...lanes.map((lane) => h.span.children(lane.code))),
    h.div.class("ct-grid").children(...lanes.map((lane) => {
      const row = periods.map(({ start, end }) => {
        const key = `${lane.slug}:${start}`
        const items = cells.get(key) ?? []
        const matching = items.filter((e) => matches.has(e))
        return { key, start, end, total: items.length, count: matching.length, matching }
      })
      const stops = row.flatMap((item, i) => item.total ? [i] : [])
      return h.div.class("ct-track", !row.some((item) => item.count) && "ct-muted").children(
        ...row.map(({ key, start, end, total, count, matching }, i) => {
          const title = total ? _heading(key, matching) : ""
          const period = `${start}–${end} · ${_count(count, "notice")}`
          return h.div.class("ct-slot", i > stops[0]! && i <= stops.at(-1)! && "ct-linked").children(
            total > 0 && h.button.class("ct-stop", count > 9 && "ct-large").attrs({
              type: "button", "aria-label": `${lane.label} · ${period} · ${title}`, "aria-pressed": active === key ? "true" : "false"
            }).disabled(!count).on("click", ChronologyMessage.PickedCell({ key })).children(
              h.span.children(count ? String(count) : ""),
              count > 0 && h.strong.class("ed-tip").attrs({ "aria-hidden": "true" }).children(h.small.children(period), title)
            )
          )
        })
      )
    }))
  )
}

const PathView = <M>(h: Html.H<M>, path: readonly string[]) => h.div.class("ct-path").children(
  ...path.flatMap((id, index) => [
    index > 0 && h.span.children("cite"),
    h.a.attrs({ href: buildPieceHash(id), title: source(id).title }).children(id)
  ])
)

export const Provenance = <M>(h: Html.H<M>, row: Entry) => h.aside.class("ct-proof").children(
  h.h3.children("Les pièces à l’appui"),
  h.p.children(row.traces.length
    ? `${_count(row.traces.length, "trace")} sur ${_count(row.evidence.length, "fiche")} : lecture ou confrontation attestée.`
    : "Aucune trace primaire lue n’est directement rattachée à cette entrée. Ce n’est pas une réfutation."),
  ...row.evidence.map((piece) => {
    const page = row.basis?.evidencePages?.[piece.id]
    const passage = row.basis?.reading?.passages[piece.id]
    return h.a.class("ct-source").attrs({ href: buildPieceHash(piece.id, page) }).children(
      h.span.children(piece.id, page ? ` · vue ${page}` : "", " · ", LAYER_LABELS[piece.layer], " · ", STATUS_LABELS[piece.status]),
      h.strong.children(piece.title, " ↗"),
      passage && h.blockquote.class("ct-quote").children("« ", passage, " »")
    )
  }),
  row.roots.length > 0 && h.section.class("ct-origins").children(
    h.h3.children("D’où vient le récit ?"),
    h.p.children("Ces fiches ont une source commune dans le modèle. Le lien porte sur les fiches, pas nécessairement sur le passage qui nous intéresse."),
    ...row.roots.map(({ left, right, root }) => h.div.class("ct-branch").children(
      PathView(h, citationPath(left, root)), PathView(h, citationPath(right, root)),
      h.a.attrs({ href: buildPieceHash(root) }).children(`${root} · ${source(root).title} ↗`)
    ))
  )
)

const EntryDetail = (h: H, row: Entry) => {
  const { event, relation, actors, dossierSlug } = row
  const lane = bySlug.get(dossierSlug)!
  const parallel = event && chronology.filter((other) =>
    other.event?.id === event.id && other.start === event.start && other.dossierSlug !== dossierSlug)
  return h.div.class("ct-document").children(
    h.article.children(
      h.div.class("ct-meta").children(`${lane.code} / ${lane.label} · ${_dates(row)}`),
      h.h2.class(event && !event.reading && "ct-event-title").children(event ? event.reading?.title ?? row.text
        : `Relation · ${RELATION_KIND_LABELS[relation!.kind]}`),
      event && h.div.class("ct-meta").children(`Événement · ${CERTAINTY_LABELS[event.certainty].toLowerCase()}`),
      relation && h.div.class("ct-link").children(
        h.strong.children(relation.fromLabel),
        h.span.children(relation.kind === "targets_for_arrest" ? "Cible pour arrestation" : RELATION_KIND_LABELS[relation.kind]),
        h.strong.children(relation.toLabel)
      ),
      (relation || event?.reading) && h.p.children(row.text),
      row.basis?.reading && h.p.class("ct-note").children(row.basis.reading.limit),
      relation?.eventKey && h.p.class("ct-note").children("Cette relation reprend la même pièce que la notice de nomination."),
      event?.id === "ev_oss_combat_deal" && h.a.attrs({ href: buildPieceHash("MOU-027") }).children("Piste à ouvrir · RG 226, Entry 123, Box 9, Folder 95 ↗"),
      event && !row.traces.length && h.p.class("ct-note").children("Le degré de certitude est celui du dossier. Aucune trace primaire lue n’est liée ici à cette notice."),
      event && h.div.class("ct-actors").children(
        h.h3.children("Acteurs indexés"),
        h.ul.children(...actors.map((actor) => h.li.children(actor.name)))
      ),
      parallel && parallel.length > 0 && h.p.class("ct-note").children(
        "Le même repère apparaît dans un autre dossier. Les deux notices ne comptent pas pour deux faits distincts."
      ),
      h.a.attrs({ href: `#${lane.dossier.id}` }).children("Lire l’enquête ↗"),
      row.basis?.reading && (lane.code === "02"
        ? h.a.attrs({ href: "#edition/indemnisation" }).children("Décomposer le prix de rachat →")
        : h.a.attrs({ href: "#edition/parcours" }).children("Croiser les parcours →")),
      lane.code === "01" && h.a.attrs({ href: "#edition/frise" }).children("Tester le retrait d’une pièce ↗")
    ),
    Provenance(h, row)
  )
}

interface ReaderProps {
  readonly rows: readonly Entry[]
  readonly selected: string
}
const Reader = (h: H, { rows, selected }: ReaderProps) => {
  const index = Math.max(0, rows.findIndex((r) => r.key === selected))
  const current = rows[index]
  if (!current) return h.div.class("ct-empty").children(
    h.h2.children("Aucune entrée ne correspond."),
    h.p.children("Essayez un nom, une cote ou une période plus large. Vous pouvez aussi consulter ", h.a.attrs({ href: "#sources" }).children("toutes les archives ↗"))
  )
  return h.section.class("ct-reader").children(
    h.nav.attrs({ "aria-label": "Parcourir la sélection" }).children(
      h.span.class("ct-meta").attrs({ role: "status" }).children(`Notice ${index + 1} / ${rows.length}`),
      h.select.attrs({ "aria-label": "Aller à une notice" }).value(current.key)
        .on("change", ({ value }) => ChronologyMessage.PickedEntry({ key: value }))
        .children(...rows.map((entry) => h.option.attrs({ value: entry.key })
          .children(`${entry.start.slice(0, 4)} · ${entry.text}`))),
      ...[-1, 1].map((delta) => {
        const next = rows[index + delta]
        return h.button.attrs({ type: "button", "aria-label": delta < 0 ? "Notice précédente" : "Notice suivante" })
          .disabled(!next).on("click", ChronologyMessage.PickedEntry({ key: next?.key ?? current.key }))
          .children(delta < 0 ? "←" : "→")
      })
    ),
    EntryDetail(h, current)
  )
}

export const Chronology = Html.component({
  name: "Chronology",
  props: ChronologyProps,
  model: ChronologyModel,
  message: ChronologyMessage
}).make({
  init: _initial,
  update: {
    ChangedInput: ($, { text }) => $.evolve({ text }),
    SubmittedSearch: ($) => $.evolve({ query: $.model.text.trim(), selected: "", cell: "" }),
    PickedExample: ($, { query }) => $.evolve({ text: query, query, selected: "", cell: "", coverage: "all" }),
    ChangedCoverage: ($, { coverage }) => $.evolve({ coverage, cell: "", selected: "" }),
    PickedCell: ($, { key }) => $.evolve({ cell: $.model.cell === key ? "" : key, selected: "" }),
    PickedEntry: ($, { key }) => $.evolve({ selected: key }),
    ClearedSearch: ($) => $.evolve(_initial())
  },
  view: (h, { text, query, coverage, cell, selected }) => {
    const { records, from, to, finance, direction, terms, refs, direct } = searchChronology(query, coverage)
    const rows = cell ? records.filter((entry) => station(entry) === cell) : records
    const eventCount = rows.filter((row) => row.event).length
    const sources = new Set(rows.flatMap((row) => row.evidence.map((p) => p.id)))
    const selectedRow = rows.find((r) => r.key === selected) ?? rows[0]
    const active = selectedRow ? station(selectedRow) : ""
    const heading = cell && selectedRow ? bySlug.get(selectedRow.dossierSlug)?.label : ""
    const fundingActors = direction && [...new Set(rows.map((row) =>
      direction === "to" ? row.relation!.fromLabel : row.relation!.toLabel))]
    return h.section.class("ct").children(
      h.div.class("ct-top").children(
        h.div.class("ed-kicker").children("Les enquêtes", h.i, `${periods[0]!.start} — ${periods.at(-1)!.end}`),
        h.nav.class("ct-tours").children(
          h.a.attrs({ href: "#edition/carte" }).children("Carte des relations →"),
          h.a.attrs({ href: "#edition/parcours" }).children("Dulles, Donovan et Braden →"),
          h.a.attrs({ href: "#edition/indemnisation" }).children("Indemnisation des actionnaires →"),
          h.a.attrs({ href: "#edition/lecture" }).children("Les deux cents familles →")
        )
      ),
      h.h1.children("Chronologie ", h.em.children("des enquêtes")),
      h.p.class("ed-intro").children("Chaque ligne suit une enquête. Le chiffre indique combien de notices commencent dans la période. Choisissez un point pour lire les événements, les relations et leurs sources."),
      h.form.on("submit", ChronologyMessage.SubmittedSearch()).children(
        h.input.attrs({
          type: "search", placeholder: "Nom, date ou référence…", "aria-label": "Filtrer les notices de la chronologie"
        }).value(text).on("input", ({ value }) => ChronologyMessage.ChangedInput({ text: value })),
        h.button.attrs({ type: "submit" }).children("Filtrer")
      ),
      h.div.class("ct-samples").children(...examples.map((q) =>
        h.button.attrs({ type: "button" }).on("click", ChronologyMessage.PickedExample({ query: q })).children(q))),
      h.div.class("ct-filters").children(...coverageOptions.map((option) =>
        h.button.attrs({ type: "button", "aria-pressed": option === coverage ? "true" : "false" })
          .on("click", ChronologyMessage.ChangedCoverage({ coverage: option })).children(filters[option])),
      (query || text || cell || coverage !== "all") && h.button.attrs({ type: "button" })
        .on("click", ChronologyMessage.ClearedSearch()).children("Réinitialiser ×")),
      query && h.div.class("ct-query").attrs({ role: "status" }).children(
        from > to ? "Période inversée : indiquez d’abord l’année la plus ancienne." :
          [direct ? "Relations directes" : finance ? "Financements" : "Recherche", ...terms, ...refs,
            from === to ? String(from) : (from || to !== Infinity) && `période recoupée : ${from || "…"}–${to === Infinity ? "…" : to}`
          ].filter(Boolean).join(" · "),
        direct && h.p.children(records.length
          ? "Seules les relations indexées entre ces deux acteurs sont retenues, dans les deux sens."
          : "Aucune relation directe indexée dans cette sélection. Cela ne prouve pas son inexistence. Une mention commune ne suffit pas."),
        fundingActors && fundingActors.length > 0 && h.p.children(
          direction === "to" ? "Financeurs indexés : " : "Destinataires indexés : ", fundingActors.join(" ; "))
      ),
      h.div.class("ed-stations").children(
        TimeMap(h, { records, active }),
        cell && h.div.class("ed-selection").attrs({ role: "status" }).children(
          h.small.children(heading ?? ""), _heading(cell, rows)
        )
      ),
      h.div.class("ct-key").children(
        h.span.children("Sélectionnez de nouveau le point pour élargir la recherche."),
        h.span.children("Les colonnes couvrent des durées différentes.")
      ),
      h.div.class("ct-summary").attrs({ "aria-live": "polite" }).children(
        heading && h.button.attrs({ type: "button" }).on("click", ChronologyMessage.PickedCell({ key: cell }))
          .children(`${heading} ×`),
        `${_count(eventCount, "notice")} d’événement · ${_count(rows.length - eventCount, "relation")} · ${_count(sources.size, "fiche")}`
      ),
      Reader(h, { rows, selected }),
      h.details.class("ct-method").children(
        h.summary.children("Ce que mesure la frise"),
        h.p.children("Les lignes regroupent les notices d’un dossier, sans lien de causalité. Les nombres portent sur les notices et non sur les faits distincts. Les dates sont celles des événements et relations, pas celles des publications."),
        h.p.children("La recherche croise tous les mots significatifs avec les textes et les libellés d’acteurs. Une année ou une période retient tout intervalle qui la recoupe, même s’il commence plus tôt. « Qui finance X ? » cherche X du côté destinataire ; « Qui est financé par X ? » du côté financeur. La catégorie financement ne signifie pas qu’un paiement précis a été vérifié."),
        h.p.children("Les filtres portent sur les fiches directement reliées. Une trace lue ne valide pas tous les détails d’une notice. « Source commune » suit les citations jusqu’à une fiche qui n’en cite pas d’autre dans le modèle. L’absence de lien connu ne prouve pas l’indépendance."),
        h.p.children(`${lanes.length} dossiers comportent des événements ou des relations datés. Le modèle d’Anzin porte sur un calcul ; le prix de la monnaie repose sur les séries de prix. `, h.a.attrs({ href: "#edition/sommaire" }).children("Voir toutes les enquêtes ↗"))
      )
    )
  }
})
