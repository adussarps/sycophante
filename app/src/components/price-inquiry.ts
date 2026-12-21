import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BORDEREAU_ENTRIES } from "../generated/archiveMirrors.ts"
import { WHOLESALE_PRICES } from "../generated/series.generated.ts"
import { PieceChip } from "./SourceChips.ts"
import "../styles/price-inquiry.css"

const records = BORDEREAU_ENTRIES.filter((r) => r.dossier === "04-prix-de-la-monnaie")
const [baseline] = WHOLESALE_PRICES
const _amount = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 })
const Message = UiSchema.TaggedEnum({
  Selected: { year: Schema.Number },
  Opened: { sourceId: Schema.String }
})
const Events = UiSchema.TaggedEnum({ RequestedOpenSource: { sourceId: Schema.String } })

export const PriceInquiry = Html.component({
  name: "PriceInquiry",
  props: Schema.Struct({}),
  model: Schema.Struct({ year: Schema.Number }),
  message: Message,
  events: Events
}).make({
  init: () => ({ year: 1928 }),
  update: {
    Selected: ($, { year }) => $.evolve({ year }),
    Opened: ($, { sourceId }) => $.emit(Events.RequestedOpenSource({ sourceId }))
  },
  view: (h, { year }) => {
    const row = WHOLESALE_PRICES.find((r) => r.year === year)
    if (!row) throw new Error(`Indice de gros absent : ${year}`)
    const value = 100 * baseline.index / row.index
    const source = (sourceId: string) => Message.Opened({ sourceId })
    return h.article.class("wrap", "reading-wrap", "prices").children(
      h.div.class("kicker").children("Dossier 04 · Le prix de la monnaie · Étude de cas"),
      h.h1.children("Que valent encore cent francs de 1913\u00a0?"),
      h.p.children("Imaginez cent francs gardés sans intérêt. Choisissez une année pour comparer la quantité de marchandises que cette somme permet d’acheter aux prix de gros français."),
      h.section.children(
        h.div.class("prices-total").attrs({ "aria-live": "polite" }).children(
          h.strong.children(`${_amount(value)} F`),
          h.span.children(`de 1913 pour 100 F en ${year}`)
        ),
        h.div.class("prices-bars").attrs({ role: "group", "aria-label": "Choisir une année" }).children(
          ...WHOLESALE_PRICES.map((r) => h.button.attrs({
            type: "button", "aria-pressed": r.year === year ? "true" : "false",
            "aria-label": `${r.year} : ${_amount(100 * baseline.index / r.index)} francs de 1913`,
            title: `${r.year} · ${_amount(100 * baseline.index / r.index)} F`
          }).on("click", Message.Selected({ year: r.year })).children(
            h.span.style({ height: `${100 * baseline.index / r.index}%` }).children()
          ))
        ),
        h.div.class("prices-axis").children(h.span.children("1913"), h.span.children("1936")),
        h.label.children(`Année : ${year}`, h.input.attrs({
          type: "range", min: "1913", max: "1936", value: String(year)
        }).on("input", ({ value }) => Message.Selected({ year: Number(value) }))),
        h.p.children(`100 × ${_amount(baseline.index)} / ${_amount(row.index)} ≈ ${_amount(value)} F. Indices moyens annuels de la Statistique générale de la France, juillet 1914 = 100.`),
        ...[...new Set([...baseline.sourceIds, ...row.sourceIds])].map((id) => PieceChip(h, id, source)),
        h.a.attrs({ href: "./archives/series/1913-1936-prix-de-gros-sgf.csv", download: "" }).children("Série des prix (CSV) ↓")
      ),
      h.h2.children("Qui supporte la perte ?"),
      h.p.children("Le calcul porte sur une somme fixe, pas sur le budget d’un ménage. Il ne tient compte ni des intérêts ni des remboursements. Pour mesurer un transfert entre créanciers et débiteurs, il faut retrouver les encours et leur répartition."),
      PieceChip(h, "MON-021", source),
      h.h2.children("Comparer les trajectoires"),
      h.p.children("En 1935, la production industrielle atteint 67,4 en France et 105,7 au Royaume-Uni, chaque pays partant de 100 en 1929. Ces indices mesurent une évolution, pas la taille des économies. Ils ne suffisent pas à isoler l’effet de la sortie de l’or."),
      PieceChip(h, "MON-019", source),
      h.a.attrs({ href: "./archives/series/1929-1935-production-industrielle-sdn.csv", download: "" }).children("Production industrielle (CSV) ↓"),
      h.details.children(
        h.summary.children(`Consulter les ${records.length} fiches du dossier`),
        ...records.map((r) => h.div.children(PieceChip(h, r.id, source), r.title))
      )
    )
  }
})
