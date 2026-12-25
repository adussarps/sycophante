import { Mount, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Queue, Schema, Stream } from "effect"
import { type Edge, edges, matchingEdges, places } from "../data/relation-map.ts"
import { Provenance } from "./chronology.ts"
import "../styles/relation-map.css"

const RelationMapProps = Schema.Struct({})
const RelationMapModel = Schema.Struct({
  text: Schema.String, query: Schema.String, actor: Schema.String, selected: Schema.String,
  width: Schema.Number, height: Schema.Number, x: Schema.Number, y: Schema.Number, zoom: Schema.Number
})
type RelationMapModel = typeof RelationMapModel.Type
const RelationMapMessage = UiSchema.TaggedEnum({
  ChangedInput: { text: Schema.String },
  SubmittedSearch: {},
  PickedActor: { id: Schema.String },
  PickedArea: { index: Schema.Number },
  PickedLink: { key: Schema.String },
  ClearedFilters: {},
  ResizedMap: { width: Schema.Number, height: Schema.Number },
  MovedMap: { dx: Schema.Number, dy: Schema.Number },
  ZoomedMap: { factor: Schema.Number, x: Schema.Number, y: Schema.Number },
  RequestedOverview: {},
  RequestedCenter: {}
})
type RelationMapMessage = typeof RelationMapMessage.Type
type H = Html.H<RelationMapMessage>

const start = edges.find(({ from }) => from.id === "morgan_wall_street")!
const actors = [...places.values()].sort((a, b) => a.label.localeCompare(b.label, "fr"))
const areas = ["Art moderne", "Banque de France", "Monnaies européennes", "Synarchie", "Jean Moulin", "Transatlantique"]
  .map((label, i) => ({ label, x: 450 + i % 3 * 900, y: 300 + Math.floor(i / 3) * 600 }))
const _area = ({ from }: Edge) => Math.floor(from.x / 900) + 3 * Math.floor(from.y / 600)
const _home = (width: number, height: number) => width < 640
  ? { x: start.x, y: start.y, zoom: Math.min(.9, width / 440) }
  : { x: 1350, y: 300, zoom: Math.min(width / 900, height / 600) }
const _fit = (model: RelationMapModel) => Math.min(model.width / 2700, model.height / 1200)
const _focus = (model: RelationMapModel, edge: Edge | undefined) => {
  if (!edge) return { selected: "" }
  const { row, from, to } = edge
  const margin = Math.min(300, Math.max(from.label.length, to.label.length) * 10 + 25)
  const zoom = Math.max(.52, Math.min(Math.max(model.zoom, 1), model.width / (Math.abs(from.x - to.x) + margin),
    model.height / (Math.abs(from.y - to.y) + 130)))
  return { selected: row.key, x: (from.x + to.x) / 2, y: (from.y + to.y) / 2, zoom }
}
const _selection = (model: RelationMapModel, rows: readonly Edge[]) => {
  const first = rows[0]
  if (!first || rows.length === 1 || rows.some((edge) => _area(edge) !== _area(first))) return _focus(model, first)
  const points = rows.flatMap(({ from, to }) => [from, to])
  const xs = points.map((point) => point.x)
  const ys = points.map((point) => point.y)
  const zoom = Math.min(1.35, model.width / (Math.max(...xs) - Math.min(...xs) + 215),
    model.height / (Math.max(...ys) - Math.min(...ys) + 190))
  return zoom < .58 ? _focus(model, first) : {
    selected: first.row.key, zoom, x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2
  }
}

// Pointer capture and the current gesture belong to the element. The camera
// belongs to the kept model, including while a reader is consulting a source.
const TrackMap = Mount.makeStream("TrackMap", {}, (node: HTMLElement) =>
  Stream.callback<RelationMapMessage>((queue) => Effect.acquireRelease(Effect.sync(() => {
    const listener = new AbortController()
    const { signal } = listener
    const emit = (message: RelationMapMessage) => Queue.offerUnsafe(queue, message)
    const observer = new ResizeObserver(() => {
      if (node.clientWidth && node.clientHeight) emit(RelationMapMessage.ResizedMap({
        width: node.clientWidth, height: node.clientHeight
      }))
    })
    observer.observe(node)
    const pointers = new Map<number, PointerEvent>()
    let dragged = false
    const zoom = (factor: number, x: number, y: number) => {
      const rect = node.getBoundingClientRect()
      emit(RelationMapMessage.ZoomedMap({ factor, x: x - rect.left - rect.width / 2, y: y - rect.top - rect.height / 2 }))
    }
    node.addEventListener("wheel", (event) => {
      if (event.ctrlKey || event.metaKey || !event.deltaY) return
      event.preventDefault()
      const delta = event.deltaMode ? event.deltaY * 20 : event.deltaY
      zoom(Math.exp(-Math.max(-100, Math.min(100, delta)) / 480), event.clientX, event.clientY)
    }, { signal, passive: false })
    node.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return
      if (!pointers.size) dragged = false
      pointers.set(event.pointerId, event)
      if (event.target instanceof Element) event.target.setPointerCapture(event.pointerId)
    }, { signal })
    node.addEventListener("pointermove", (event) => {
      const previous = pointers.get(event.pointerId)
      if (!previous) return
      const dx = event.clientX - previous.clientX
      const dy = event.clientY - previous.clientY
      if (!dragged && Math.hypot(dx, dy) < 4) return
      dragged = true
      pointers.set(event.pointerId, event)
      const other = [...pointers.values()].find((p) => p.pointerId !== event.pointerId)
      if (other) {
        const distance = (p: PointerEvent) => Math.max(1, Math.hypot(p.clientX - other.clientX, p.clientY - other.clientY))
        zoom(distance(event) / distance(previous), (previous.clientX + other.clientX) / 2, (previous.clientY + other.clientY) / 2)
      }
      emit(RelationMapMessage.MovedMap({ dx: other ? dx / 2 : dx, dy: other ? dy / 2 : dy }))
    }, { signal })
    const release = (event: PointerEvent) => pointers.delete(event.pointerId)
    node.addEventListener("pointerup", release, { signal })
    node.addEventListener("pointercancel", release, { signal })
    node.addEventListener("lostpointercapture", release, { signal })
    node.addEventListener("click", (event) => {
      if (dragged && event.detail) event.stopPropagation()
    }, { signal, capture: true })
    node.addEventListener("keydown", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const dx = event.key === "ArrowLeft" ? 75 : event.key === "ArrowRight" ? -75 : 0
      const dy = event.key === "ArrowUp" ? 75 : event.key === "ArrowDown" ? -75 : 0
      if (!dx && !dy) return
      event.preventDefault()
      emit(RelationMapMessage.MovedMap({ dx, dy }))
    }, { signal })
    return () => { listener.abort(); observer.disconnect() }
  }), (cleanup) => Effect.sync(cleanup)))
)

interface SheetProps {
  readonly model: RelationMapModel
  readonly rows: readonly Edge[]
  readonly current: Edge
}

const Sheet = (h: H, { model, rows, current }: SheetProps) => {
  const { x, y, width, height, zoom } = model
  const visible = new Set(rows.flatMap(({ from, to }) => [from, to]))
  const compact = zoom < .52
  const shown = new Set(rows.map(_area))
  return h.div.class("rm-window").attrs({
    tabindex: "0", role: "group", "aria-label": "Carte des relations. Déplacement avec les flèches du clavier."
  }).onMount(TrackMap()).children(
    h.svg.attrs({
      viewBox: `${x - width / zoom / 2} ${y - height / zoom / 2} ${width / zoom} ${height / zoom}`,
      "aria-hidden": "true"
    }).children(
      ...areas.map((area, i) => shown.has(i) && h.g.attrs({ transform: `translate(${area.x} ${area.y})` }).children(
        h.rect.class("rm-region").attrs({ x: "-447", y: "-297", width: "894", height: "594" }),
        ...Array.from({ length: 22 }, (_, n) => h.ellipse.class("rm-etch")
          .attrs({ rx: "265", ry: "194", transform: `rotate(${n * 180 / 22})` })),
        !compact && h.svgText.class("rm-region-name").attrs({ y: "-264" }).children(area.label)
      )),
      ...rows.map((edge) => {
        const { row, path, year, angle } = edge
        const selected = current === edge
        return h.g.class("rm-link", `rm-${row.relation!.kind}`, !row.traces.length && "rm-dashed", selected && "rm-active")
          .on("click", RelationMapMessage.PickedLink({ key: row.key })).children(
            h.path.class("rm-target").attrs({ d: path }),
            h.path.class("rm-line").attrs({ d: path }),
            !compact && h.g.attrs({ transform: `translate(${edge.x} ${edge.y})` }).children(
              h.path.attrs({ d: "M-7 -5 L6 0 L-7 5 L-4 0Z", transform: `rotate(${angle})` }),
              h.svgText.attrs({ x: Math.abs(Math.sin(angle * Math.PI / 180)) > .6 ? "22" : "0", y: "-9" }).children(year)
            )
          )
      }),
      ...[...visible].map((place) => {
        const selected = place === current.from || place === current.to
        return h.g.class("rm-node", selected && "rm-active").attrs({ transform: `translate(${place.x} ${place.y})` })
          .on("click", RelationMapMessage.PickedActor({ id: place.id })).children(
            h.circle.class("rm-target").attrs({ r: "21" }),
            h.circle.class("rm-ring").attrs({ r: selected ? "14" : "9" }),
            h.circle.attrs({ r: selected ? "9" : "5" }),
            !compact && h.svgText.attrs({ y: selected ? "35" : "29" }).children(place.label)
          )
      }),
      compact && areas.map((area, i) => shown.has(i) && h.g.class("rm-area")
        .attrs({ transform: `translate(${area.x} ${area.y})` })
        .on("click", RelationMapMessage.PickedArea({ index: i })).children(
          h.rect.attrs({ x: "-448", y: "-298", width: "896", height: "596" }),
          h.svgText.class("rm-overview-name").attrs({ y: "-220" }).children(area.label)
        ))
    )
  )
}

const _label = ({ date, from, verb, to }: Edge) => `${date} · ${from.label} · ${verb} → ${to.label}`

export const RelationMap = Html.component({
  name: "RelationMap", props: RelationMapProps, model: RelationMapModel, message: RelationMapMessage
}).make({
  init: () => ({ text: "", query: "", actor: "", selected: start.row.key, width: 900, height: 600, ..._home(900, 600) }),
  update: {
    ChangedInput: ($, { text }) => $.evolve({ text }),
    SubmittedSearch: ($) => {
      const query = $.model.text.trim()
      return $.evolve({ query, actor: "", ..._selection($.model, matchingEdges(query, "")) })
    },
    PickedActor: ($, { id }) => {
      const rows = matchingEdges("", id)
      return $.evolve({ text: "", query: "", actor: id, ..._selection($.model, rows) })
    },
    PickedArea: ($, { index }) => {
      const rows = matchingEdges($.model.query, $.model.actor).filter((edge) => _area(edge) === index)
      return $.evolve(_selection($.model, rows))
    },
    PickedLink: ($, { key }) => $.evolve(_focus($.model, edges.find(({ row }) => row.key === key))),
    ClearedFilters: ($) => $.evolve({
      text: "", query: "", actor: "", selected: start.row.key, ..._home($.model.width, $.model.height)
    }),
    ResizedMap: ($, { width, height }) => {
      const { x, y, zoom } = $.model
      const home = _home($.model.width, $.model.height)
      return $.evolve({ width, height, ...(x === home.x && y === home.y && zoom === home.zoom ? _home(width, height) : {}) })
    },
    MovedMap: ($, { dx, dy }) => $.evolve({
      x: Math.max(0, Math.min(2700, $.model.x - dx / $.model.zoom)),
      y: Math.max(0, Math.min(1200, $.model.y - dy / $.model.zoom))
    }),
    ZoomedMap: ($, { factor, x, y }) => {
      const zoom = Math.max(_fit($.model), Math.min(2.5, $.model.zoom * factor))
      if (zoom === _fit($.model)) return $.evolve({ zoom, x: 1350, y: 600 })
      const delta = 1 / $.model.zoom - 1 / zoom
      return $.evolve({ zoom, x: $.model.x + x * delta, y: $.model.y + y * delta })
    },
    RequestedOverview: ($) => $.evolve({ x: 1350, y: 600, zoom: _fit($.model), text: "", query: "", actor: "" }),
    RequestedCenter: ($) => $.evolve(_focus($.model, edges.find(({ row }) => row.key === $.model.selected)))
  },
  view: (h, model) => {
    const rows = matchingEdges(model.query, model.actor)
    const index = rows.findIndex(({ row }) => row.key === model.selected)
    const current = rows[index]
    return h.section.class("ct", "rm").children(
      h.div.class("ct-top").children(
        h.h1.children("La carte ", h.em.children("des relations")),
        h.form.on("submit", RelationMapMessage.SubmittedSearch()).children(
          h.input.attrs({ type: "search", placeholder: "Acteur, année, cote…", "aria-label": "Rechercher une relation" })
            .value(model.text).on("input", ({ value }) => RelationMapMessage.ChangedInput({ text: value })),
          h.button.attrs({ type: "submit" }).children("Chercher →")
        )
      ),
      h.div.class("rm-bar").children(
        h.select.attrs({ "aria-label": "Voir toutes les relations d’un acteur" }).value(model.actor)
          .on("change", ({ value }) => RelationMapMessage.PickedActor({ id: value })).children(
            h.option.attrs({ value: "" }).children(`Tous les acteurs (${places.size})`),
            ...actors.map(({ id, label }) => h.option.attrs({ value: id }).children(label))
          ),
        ...["banque_de_france", "moulin", "jackson_pollock", "allen_dulles"].map((id) =>
          h.button.attrs({ type: "button", "aria-pressed": model.actor === id ? "true" : "false" })
            .on("click", RelationMapMessage.PickedActor({ id })).children(places.get(id)!.label)),
        h.button.class("rm-reset").attrs({ type: "button" }).on("click", RelationMapMessage.ClearedFilters()).children("Réinitialiser ↺")
      ),
      model.query && h.div.class("ct-meta").children("Recherche : ", model.query),
      current ? h.div.class("rm-layout").children(
        h.div.class("rm-plate").children(
          Sheet(h, { model, rows, current }),
          h.div.class("rm-tools").children(
            h.button.attrs({ type: "button", "aria-label": "Réduire" }).disabled(model.zoom <= _fit(model))
              .on("click", RelationMapMessage.ZoomedMap({ factor: .8, x: 0, y: 0 })).children("−"),
            h.span.children(`${Math.round(model.zoom * 100)} %`),
            h.button.attrs({ type: "button", "aria-label": "Agrandir" }).disabled(model.zoom >= 2.5)
              .on("click", RelationMapMessage.ZoomedMap({ factor: 1.25, x: 0, y: 0 })).children("+"),
            h.button.attrs({ type: "button" }).on("click", RelationMapMessage.RequestedOverview()).children("Ensemble"),
            h.button.attrs({ type: "button" }).on("click", RelationMapMessage.RequestedCenter()).children("Recentrer")
          ),
          h.div.class("rm-legend").children(
            h.span.class("rm-finances").children("Financement"),
            h.span.class("rm-opposes").children("Opposition"),
            h.span.children("Autre lien"),
            h.span.class("rm-dashed").children("Sans trace primaire lue")
          )
        ),
        h.section.class("rm-aside").children(
          h.div.class("rm-step").children(
            h.span.class("ct-meta").attrs({ role: "status" }).children(`Relation ${index + 1} / ${rows.length}`),
            ...[-1, 1].map((delta) => h.button.attrs({ type: "button", "aria-label": delta < 0 ? "Relation précédente" : "Relation suivante" })
              .disabled(!rows[index + delta]).on("click", RelationMapMessage.PickedLink({ key: rows[index + delta]?.row.key ?? current.row.key }))
              .children(delta < 0 ? "←" : "→"))
          ),
          h.select.attrs({ "aria-label": "Choisir une relation" }).value(current.row.key)
            .on("change", ({ value }) => RelationMapMessage.PickedLink({ key: value }))
            .children(...rows.map((edge) => h.option.attrs({ value: edge.row.key }).children(_label(edge)))),
          h.article.key(current.row.key).children(
            h.div.class("ct-meta").children(current.date),
            h.h2.children(current.from.label, h.em.children(`${current.verb.toLowerCase()} →`), current.to.label),
            h.p.children(current.row.text),
            current.row.basis?.reading && h.p.class("ct-note").children(current.row.basis.reading.limit),
            h.details.children(
              h.summary.children("Acteurs tels qu’indexés"),
              h.p.children(current.row.relation!.fromLabel, " → ", current.row.relation!.toLabel)
            ),
            Provenance(h, current.row)
          )
        )
      ) : h.div.class("ct-empty").children(
        h.h2.children("Aucune relation indexée pour « ", model.query, " »."),
        h.p.children("Une mention commune ne suffit pas pour tracer un lien. Consulter ", h.a.attrs({ href: "#edition/chronologie" }).children("les événements de la frise →"))
      ),
      h.p.class("rm-caption").children("Faites glisser la carte et zoomez à la molette ou à deux doigts. Sélectionnez un nom pour isoler ses relations, une flèche pour lire sa fiche. Les dates indiquent le début des relations. La carte reprend les attributions des dossiers, y compris celles qui restent discutées. La proximité des noms n’indique ni influence ni rencontre.")
    )
  }
})
