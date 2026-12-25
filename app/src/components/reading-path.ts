import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { exchangeTerms, pathways, type ReadingStop } from "../data/reading-paths.ts"
import { CERTAINTY_LABELS, RELATION_KIND_LABELS } from "../data/semantic-labels.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"
import { LAYER_LABELS, STATUS_LABELS } from "../framework/types.ts"
import "../styles/reading-path.css"

const ReadingPathProps = Schema.Struct({ path: Schema.Literals(["people", "bank"]) })
const ReadingPathModel = Schema.Struct({ selected: Schema.String })
const ReadingPathMessage = UiSchema.TaggedEnum({ PickedStop: { id: Schema.String } })
type H = Html.H<typeof ReadingPathMessage.Type>
type Path = (typeof pathways)[keyof typeof pathways]

const _money = (n: number) => `${n.toLocaleString("fr-FR")} F`

const Ledger = (h: H, quote: string) => {
  const { price, principal, face, rate, bonds, difference, coupon } = exchangeTerms(quote)
  return h.div.class("rp-account").children(
    h.div.children("Prix de rachat", h.strong.children(_money(price))),
    h.div.children(`${bonds} obligations × ${_money(face)}`, h.strong.children(_money(principal))),
    h.div.children("Écart à expliquer", h.strong.children(_money(difference))),
    h.p.children(`Pour une année entière avant amortissement : ${_money(principal)} × ${rate} % = ${_money(coupon)} d’intérêt théorique. L’extrait ne dit pas comment les ${_money(difference)} sont réglés.`)
  )
}

interface DiagramProps {
  readonly path: Path
  readonly active: ReadingStop
}

const Diagram = (h: H, { path: { tracks, stops }, active }: DiagramProps) =>
  h.div.class("rp-map").attrs({ role: "group", "aria-label": "Choisir un repère daté" }).children(
    h.div.class("rp-names").children(...tracks.map((actor) => h.span.children(actor.label.split(" (")[0]!))),
    ...stops.map((stop) => {
      const { event, reading, participants, links } = stop
      return h.button.attrs({
        type: "button", "aria-pressed": active === stop ? "true" : "false",
        "aria-controls": "rp-reading",
        "aria-label": `${reading.date} · ${reading.title} · ${participants.map((p) => p.label).join(", ")}`
      }).on("click", ReadingPathMessage.PickedStop({ id: event.id })).children(
        h.span.class("rp-year").children(reading.date),
        h.span.class("rp-rails").attrs({ "aria-hidden": "true" }).children(
          ...tracks.map((actor) => h.span.class("rp-rail", participants.includes(actor) && "rp-mark").children(h.i)),
          ...links.map((link) => {
            const from = tracks.findIndex((a) => a.key === link.fromActor)
            const to = tracks.findIndex((a) => a.key === link.toActor)
            const y = to * 40 + 20
            const sign = Math.sign(from - to)
            return h.svg.attrs({ viewBox: `0 0 24 ${tracks.length * 40}`, fill: "none", stroke: "currentColor", "stroke-width": "2" })
              .children(h.path.attrs({ d: `M12 ${from * 40 + 20} V${y + sign * 9} m-5 ${sign * 6} l5 ${-sign * 6} l5 ${sign * 6}` }))
          })
        ),
        h.span.class("rp-label").children(reading.title)
      )
    })
  )

const Reading = (h: H, stop: ReadingStop) => {
  const { event, reading, links, passages, identical } = stop
  return h.div.class("rp-story").attrs({ id: "rp-reading", "aria-live": "polite" }).children(
    h.article.children(
      h.div.class("rp-eyebrow").children(reading.date, " · ", CERTAINTY_LABELS[event.certainty]),
      h.h2.children(reading.title),
      ...links.map((link) => h.p.class("rp-relation").children(
        link.fromLabel, " → ", RELATION_KIND_LABELS[link.kind], " → ", link.toLabel
      )),
      h.p.children(event.label),
      event.id === "ev_indemnisation_juillet" && Ledger(h, reading.passages["MOD-029"]!),
      h.p.class("rp-caution").children(reading.limit)
    ),
    h.aside.children(
      h.h3.class("rp-eyebrow").children(identical ? "Un passage · deux fiches" : "Le passage retenu"),
      ...passages.map(({ quote, piece, page }, i) => h.div.children(
        (!identical || i === 0) && h.blockquote.children("« ", quote, " »"),
        h.a.attrs({ href: buildPieceHash(piece.id, page) }).children(
          h.span.children(`${piece.id} · ${LAYER_LABELS[piece.layer]} · ${STATUS_LABELS[piece.status]}`, page ? ` · vue ${page}` : ""),
          piece.title, " ↗"
        )
      )),
      identical && h.p.children("Même extrait, même date, même adresse de publication. Deux dossiers reprennent ici un seul témoignage."),
      event.id === "ev_delegation_geneve" && h.a.attrs({ href: buildPieceHash("MOU-027") }).children("Correspondance à ouvrir · RG 226, Entry 123, Box 9, Folder 95 ↗"),
      event.id === "ev_indemnisation_juillet" && h.a.attrs({ href: buildPieceHash("MOD-002") }).children("À vérifier · Registres des transferts et remboursements ↗")
    )
  )
}

export const ReadingPath = Html.component({
  name: "ReadingPath",
  props: ReadingPathProps,
  model: ReadingPathModel,
  message: ReadingPathMessage
}).make({
  init: () => ({ selected: "" }),
  update: {
    PickedStop: ($, { id }) => $.evolve({ selected: id })
  },
  view: (h, { selected }) => {
    const bank = h.props.path === "bank"
    const path = pathways[h.props.path]
    const active = path.stops.find((stop) => stop.event.id === (selected || path.initial))!
    return h.section.class("rp", bank && "rp-bank").children(
      h.nav.children(
        h.a.attrs({ href: "#edition/chronologie" }).children("← Interroger la chronologie"),
        h.a.attrs({ href: bank ? "#edition/parcours" : "#edition/indemnisation" }).children(bank ? "Dulles, Donovan et Braden →" : "Indemnisation des actionnaires →")
      ),
      h.div.class("ed-kicker").children("Cahier de recherche", h.i, bank ? "II · 1945 — 1965" : "I · 1942 — 1967"),
      h.h1.children(bank ? "Banque de France : " : "Dulles, Donovan ", h.em.children(bank ? "le prix du rachat" : "et Braden")),
      h.p.class("rp-intro").children(bank
        ? "Que reçoit un actionnaire quand l’État devient propriétaire de la Banque de France ?"
        : "Des services de renseignement américains (OSS puis CIA) au Comité américain pour l’Europe unie (ACUE), quels liens les archives permettent-elles d’établir entre ces trois hommes ?"),
      Diagram(h, { path, active }),
      h.p.class("rp-key").children(bank
        ? "Sélectionnez une date pour distinguer les lois, l’échange rapporté et le remboursement."
        : "Un point signale une personne citée dans la notice. Seule la flèche représente une relation explicitement décrite. Les lignes servent à suivre les noms, pas la durée des fonctions."),
      Reading(h, active)
    )
  }
})
