import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { bankInquiry, findObservations, observations, proofHeadings, roles, tracks, type Observation } from "../data/proof-timeline.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"
import { STATUS_LABELS } from "../framework/types.ts"
import { CORPUS_STATS } from "../generated/archiveMirrors.ts"
import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import { SEMANTIC_INDEX } from "../generated/semanticIndex.ts"
import "../styles/proof-timeline.css"

const years = [...new Set(observations.map((o) => o.year))]
const _period = (o: Observation) => o.through ? `${o.year}–${o.through}` : String(o.year)
const periods = years.map((year) => _period(observations.find((o) => o.year === year)!))
const labels = new Map<string, string>(tracks.map((track) => [track.id, track.name]))
const _station = (o: Observation) => `${o.track}/${o.year}`
const stations = new Map([...new Set(observations.map(_station))].map((key) =>
  [key, observations.filter((o) => _station(o) === key)]))
const _isTrace = ({ piece }: Observation) => piece.layer === "trace" && ["lu", "confronte"].includes(piece.status)
const examples = ["Qui pouvait voter en 1803 ?", "Perregaux a-t-il été arrêté ?", "Les 750 millions ont-ils été versés ?", "Les 200 familles agissaient-elles ensemble ?"]
const ProofTimelineMessage = UiSchema.TaggedEnum({
  ChangedQuestion: { text: Schema.String },
  SubmittedQuestion: {},
  PickedQuestion: { query: Schema.String },
  SelectedStation: { station: Schema.String },
  ToggledExclusion: { piece: Schema.String }
})
type ProofTimelineMessage = typeof ProofTimelineMessage.Type
type H = Html.H<ProofTimelineMessage>
const ProofTimelineModel = Schema.Struct({
  text: Schema.String,
  query: Schema.String,
  selected: Schema.String,
  excluded: Schema.String
})

// Axes are ordinal. A curve only joins readings of the very same document.
const bridges = years.flatMap((year, i) => {
  const items = observations.filter((o) => o.year === year)
  return [...new Set(items.map((o) => o.piece.id))].flatMap((piece) => {
    const rows = tracks.flatMap((track, row) => items.some((o) => o.track === track.id && o.piece.id === piece) ? [row] : [])
    const x = (i + .5) * 1000 / years.length
    return rows.slice(1).map((row, k) => {
      const start = (rows[k]! + .5) * 1000 / tracks.length
      const end = (row + .5) * 1000 / tracks.length
      const bend = x + (rows.length > 2 ? -34 : 34)
      return { piece, path: `M${x} ${start} C${bend} ${start + 32} ${bend} ${end - 32} ${x} ${end}` }
    })
  })
})

interface ChartProps {
  readonly active: string
  readonly matches: readonly Observation[]
}

const Chart = (h: H, { active, matches }: ChartProps) => {
  const highlighted = new Set(matches.map(_station))
  const activePieces = new Set(stations.get(active)?.map((o) => o.piece.id))
  return h.div.class("pt-chart").attrs({ role: "group", "aria-label": "Frise par thème et année. Choisir un point." }).children(
    h.div.class("pt-axis").children(...periods.map((period) => h.span.children(period))),
    h.div.class("pt-labels").children(...tracks.map((track, i) =>
      h.div.class(active.startsWith(`${track.id}/`) && "selected").children(
        h.small.attrs({ "aria-hidden": "true" }).children(String(i + 1)), h.span.children(track.name)
      )
    )),
    h.div.class("pt-codes").attrs({ "aria-hidden": "true" }).children(...tracks.map((track, i) =>
      h.span.class(active.startsWith(`${track.id}/`) && "selected").children(String(i + 1)))),
    h.div.class("pt-rails").children(
      h.svg.attrs({ viewBox: "0 0 1000 1000", preserveAspectRatio: "none", "aria-hidden": "true" }).children(
        h.g.children(...bridges.map((bridge) =>
          h.path.class(activePieces.has(bridge.piece) && "selected").attrs({
            d: bridge.path, "vector-effect": "non-scaling-stroke"
          })
        ))
      ),
      ...tracks.map(({ id, name }) => h.div.class("pt-line", active.startsWith(`${id}/`) && "selected").children(
        ...years.map((year) => {
          const key = `${id}/${year}`
          const items = stations.get(key)
          const first = items?.at(0)
          if (!items || !first) return h.span.class("pt-empty")
          const heading = proofHeadings.get(key)
          if (!heading) throw new Error(`Titre de repère absent : ${key}`)
          const label = `${name}, ${_period(first)} · ${heading}`
          return h.button.class("pt-node", !_isTrace(first) && "secondary",
            highlighted.has(key) && "matched").attrs({
            type: "button", "aria-label": label, "aria-pressed": key === active ? "true" : "false"
          }).on("click", ProofTimelineMessage.SelectedStation({ station: key })).children(
            h.span.children(items.length > 1 ? String(items.length) : ""),
            h.strong.class("ed-tip").attrs({ "aria-hidden": "true" }).children(h.small.children(_period(first)), heading)
          )
        })
      ))
    )
  )
}

const RecordView = (h: H, o: Observation) => h.article.class("pt-record").children(
  h.div.class("pt-ref").children(o.title, " · ", o.role === "estimation" ? "Texte indexé, sans copie locale" : STATUS_LABELS[o.piece.status]),
  o.entry && h.ul.children(...o.entry.participants.map(({ name, role, occupation }) =>
    h.li.children(h.strong.children(name), ` · ${role}`, occupation && `, ${occupation}`))),
  h.p.children(o.text),
  o.quote && h.blockquote.children(`« ${o.quote} »`),
  h.a.attrs({ href: buildPieceHash(o.piece.id, o.page) }).children(`${o.piece.id} · ${o.locator} ↗`)
)

interface TestProps {
  readonly question: (typeof bankInquiry.cases)[number]
  readonly excluded: string
}
const ProofTest = (h: H, { question, excluded }: TestProps) => {
  const removed = question.losses.filter((loss) => loss.pieceId === excluded).map((loss) => loss.role)
  const ids = [...new Set(question.links.map((link) => link.pieceId))]
  return h.aside.class("pt-check").children(
    h.h3.children("Que manque-t-il\u00a0?"),
    h.ul.children(...question.needs.map((role) => {
      const missing = question.gaps.includes(role)
      const lost = removed.includes(role)
      return h.li.class(missing && "missing", lost && "lost").children(
        h.span.children(roles.get(role) ?? role),
        h.strong.children(lost ? "Appui retiré" : missing ? "À trouver" : "Documenté")
      )
    })),
    h.p.children(question.next),
    h.div.class("pt-ref").children("Test · Retirer une fiche"),
    h.div.class("pt-exclude").children(...ids.map((piece) => h.button.attrs({
      type: "button", "aria-pressed": excluded === piece ? "true" : "false"
    }).on("click", ProofTimelineMessage.ToggledExclusion({ piece })).children(piece))),
    h.p.attrs({ role: "status" }).children(excluded
      ? `Sans ${excluded}, ${removed.length ? `le dossier perd son seul appui direct pour : ${removed.map((r) => roles.get(r)).join(", ")}.` : "aucun rôle requis supplémentaire ne reste sans appui direct."} Cliquer à nouveau pour rétablir.`
      : "Le test porte sur toutes les dates de cette question. Il écarte les passages d’une fiche sans modifier les archives.")
  )
}

const Method = (h: H) => h.details.class("pt-method").children(
  h.summary.children("Comment lire la frise et vérifier la méthode ?"),
  h.p.children("Les points suivent l’ordre des documents, sans échelle de durée. Le nombre indique plusieurs relevés. Les courbes relient des lectures d’une même fiche, pas une relation de cause à effet. Pour Lacroix-Riz, 2012–2018 est la période de la fiche, pas la date exacte du passage."),
  h.p.children("La recherche locale classe les passages par mots, noms, dates et quelques synonymes. Elle ne produit pas de verdict. CUE contrôle les références et les rôles. Datalog signale un manque quand aucune trace primaire lue ou confrontée ne remplit le rôle exigé pour cette question."),
  h.p.children("Retirer une fiche teste uniquement la couverture des rôles. Deux autres fiches peuvent provenir du même original. Un manque dans notre corpus ne démontre pas l’absence d’un fait."),
  h.p.children(`Ensemble du site : ${CORPUS_STATS.totals.piecesMd} fiches, dont ${Object.keys(SEMANTIC_INDEX.pieces).length} dans ${Object.keys(EPISTEMIC_REPORTS).length} modèles. Cette frise porte sur ${observations.length} relevés de la Banque de France, dont certains décrivent le même passage. `),
  h.a.attrs({ href: "#methode" }).children("Lire la méthode ↗"), " · ",
  h.a.attrs({ href: "#explorateur" }).children("Explorer les événements et les rectifications ↗")
)

export const ProofTimeline = Html.component({
  name: "ProofTimeline",
  props: Schema.Struct({}),
  model: ProofTimelineModel,
  message: ProofTimelineMessage
}).make({
  init: () => ({ text: "", query: "", selected: "tresor/1936", excluded: "" }),
  update: {
    ChangedQuestion: ($, { text }) => $.evolve({ text }),
    SubmittedQuestion: ($) => $.evolve({ query: $.model.text.trim(), selected: "", excluded: "" }),
    PickedQuestion: ($, { query }) => $.evolve({ query, text: query, selected: "", excluded: "" }),
    SelectedStation: ($, { station }) => $.evolve({ selected: station, excluded: "", query: "", text: "" }),
    ToggledExclusion: ($, { piece }) => $.evolve({ excluded: $.model.excluded === piece ? "" : piece })
  },
  view: (h, { query, text, selected, excluded }) => {
    const matches = query ? findObservations(query) : []
    const first = matches.at(0)
    const active = first ? _station(first) : query ? "" : selected || "tresor/1936"
    const current = query ? matches.filter((item) => _station(item) === active) : stations.get(active) ?? []
    const entry = first ?? current.at(0)
    const other = [...new Set(matches.map(_station))].filter((key) => key !== active)
    return h.section.class("pt").children(
      h.div.class("ed-kicker").children(h.a.attrs({ href: "#edition/lecture" }).children("← Les deux cents familles"), h.i, "Planche III"),
      h.h1.children("Que prouve ", h.em.children("une pièce ?")),
      h.p.class("ed-intro").children("Le vote du 15 juin 1936 est documenté. Le versement des 750 millions de francs ne l’est pas ici. Retirez la fiche P2-002 pour distinguer les deux, ou choisissez un autre cas sur la frise."),
      h.details.class("pt-filter").children(
        h.summary.children(`Rechercher dans les ${observations.length} relevés de la Banque`),
        h.form.on("submit", ProofTimelineMessage.SubmittedQuestion()).children(
          h.input.attrs({
            type: "search", "aria-label": "Filtrer les relevés", placeholder: "Nom, année, mot-clé…"
          }).value(text).on("input", ({ value }) => ProofTimelineMessage.ChangedQuestion({ text: value })),
          h.button.attrs({ type: "submit" }).children("Filtrer")
        ),
        h.div.class("pt-examples").children(...examples.map((q) =>
          h.button.attrs({ type: "button" }).on("click", ProofTimelineMessage.PickedQuestion({ query: q })).children(q)
        ))
      ),
      query && h.div.class("pt-feedback").attrs({ role: "status" }).children(
        entry ? `${matches.length} relevé${matches.length === 1 ? "" : "s"} par mots-clés · ${labels.get(entry.track)} · ${_period(entry)}`
          : `Aucun résultat parmi les ${observations.length} relevés de cette frise.`,
        h.button.attrs({ type: "button" }).on("click", ProofTimelineMessage.PickedQuestion({ query: "" })).children("Effacer ×")
      ),
      h.div.class("ed-stations").children(
        Chart(h, { active, matches }),
        selected && entry && h.div.class("ed-selection", "pt-selection").attrs({ "aria-hidden": "true" }).children(
          h.small.children(`${labels.get(entry.track)} · ${_period(entry)}`), proofHeadings.get(active)
        )
      ),
      h.div.class("pt-key").children(
        h.span.children("● Trace lue"), h.span.children("◇ Interprétation ou piste"),
        h.span.children("⌒ Même fiche"), h.span.children("Chiffre : nombre de relevés · Intervalles de durée variable")
      ),
      h.div.class("pt-result").children(
        h.div.children(
          entry && h.div.class("pt-ref").children(`${labels.get(entry.track)} · ${_period(entry)}`),
          entry ? h.h2.attrs({ "aria-live": "polite" }).children(proofHeadings.get(active)!.replace(/ \?$/, "\u00a0?"))
            : h.h2.children("Aucun passage correspondant dans cette frise."),
          !entry && h.p.children("Ce résultat concerne seulement les relevés sélectionnés. Essayez la ", h.a.attrs({ href: "#edition/chronologie" }).children("frise générale"), " ou ", h.a.attrs({ href: "#sources" }).children("l’index complet ↗")),
          entry && entry.entry?.kind === "nomination" && h.p.children(`Les deux listes de février réunissent ${bankInquiry.founding.regents} régents, dont ${bankInquiry.founding.bankers} qualifiés de banquiers. Les ${bankInquiry.founding.censors} censeurs sont comptés séparément.`),
          ...current.map((fact) => RecordView(h, fact)),
          other.length > 0 && h.div.class("pt-related").children("Autres repères trouvés : ",
            ...other.map((station) => {
              const item = stations.get(station)!.at(0)!
              return h.button.attrs({ type: "button" }).on("click", ProofTimelineMessage.SelectedStation({ station }))
                .children(`${labels.get(item.track)} · ${_period(item)}`)
            })
          )
        ),
        entry?.question ? ProofTest(h, { question: entry.question, excluded }) : entry?.role === "estimation" ?
          h.aside.class("pt-check").children(
            h.h3.children("Deux dénominateurs"),
            h.p.children("Le premier rapport compare des places et des personnes. Le second compare des actions. Aucun ne mesure les votes exprimés."),
            h.a.attrs({ href: "#edition/lecture" }).children("Retrouver le calcul et ses limites ↗")
          ) : entry &&
          h.aside.class("pt-check").children(h.h3.children("Suivre les acteurs"),
            h.p.children("Un nom dans une pièce ne suffit pas à établir une alliance. Comparez la fonction de chacun dans les actes datés."),
            h.a.attrs({ href: "#atlas" }).children("Ouvrir l’atlas ↗"))
      ),
      Method(h),
      h.a.attrs({ href: "#edition/lecture" }).children("← Lire le dossier illustré")
    )
  }
})
