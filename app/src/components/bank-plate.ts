import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  analysis16, analysis17, bankPlates, dividends, exchange, founding, holders1808,
  paid1808, paris, redemptions, seats
} from "../data/bank-plates.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"
import "../styles/bank-plate.css"

const Message = UiSchema.TaggedEnum({ Selected: { year: Schema.Number } })
type H = Html.H<typeof Message.Type>
const _fr = (value: number) => value.toLocaleString("fr-FR", { maximumFractionDigits: 2 })
const _pct = (part: number, total: number) => `${_fr(100 * part / total)} %`
const _source = (h: H, [piece, label, page]: readonly [string, string, number?]) =>
  h.a.attrs({ href: buildPieceHash(piece, page) }).children(label, " ↗")
const _csv = (h: H, file: string) => h.a.attrs({ href: `./archives/series/${file}.csv`, download: "" }).children("Données CSV ↓")
const _bar = (h: H, [label, value, share]: readonly [string, string, number]) => h.div.class("bp-bar").children(
  h.div.children(label, h.strong.children(value)),
  h.svg.attrs({ width: "100%", height: "14", "aria-hidden": "true" }).children(
    h.rect.attrs({ width: `${100 * share}%`, height: "14", fill: "currentColor" })
  )
)

const _founding = (h: H) => h.div.class("bp-spread").children(
  h.div.children(
    h.p.children("En 1800, les banquiers qui fondent la Banque de France ne sont pas seuls à y mettre de l’argent. Le gouvernement impose aux receveurs généraux, chargés de collecter les impôts, de fournir une garantie. La moitié de cette somme sert à acheter des actions au nom de la Caisse d’amortissement."),
    h.p.class("bp-finding").children("Au premier partage des bénéfices, près de deux actions sur trois sont au nom de cette caisse publique."),
    h.p.children("Deux ans plus tard, elle n’en détient plus qu’une sur soixante. Sa part initiale ne dit pas comment elle a voté.")
  ),
  h.figure.children(
    h.figcaption.children("Part de la Caisse dans les actions qui donnent droit au dividende"),
    ...founding.map(({ year, publicShares, paidSharesS2 }) =>
      _bar(h, [`${year} · ${_fr(publicShares)} sur ${_fr(paidSharesS2)}`, _pct(publicShares, paidSharesS2), publicShares / paidSharesS2])),
    h.p.children(`Les statuts prévoient ${_fr(founding[0].capShares)} actions. Rapporter les ${_fr(founding[0].publicShares)} actions de la Caisse à ce plafond donnerait ${_pct(founding[0].publicShares, founding[0].capShares)}. Mais en 1800, seules ${_fr(founding[0].paidSharesS2)} actions participent au partage.`),
    h.div.class("bo-sources").children(
      _source(h, ["BF-001", "Arrêté du 18 janvier, art. 2", 1]),
      h.a.attrs({ href: `${analysis16}#L24-L26` }).children("Comptes des trois exercices ↗"), _csv(h, "1800-1808-capital-bdf"))
  )
)

const _owners = (h: H) => {
  const count = holders1808.reduce((total, row) => total + row.count, 0)
  const largest = Math.max(...holders1808.map((row) => row.count))
  return h.div.class("bp-spread").children(
    h.div.children(
      h.p.children("Au second semestre de 1808, Napoléon arrive troisième selon le classement que rapportent les historiens Louis Bergeron et Alain Plessis. Un fonds hollandais et Nicolas Clary le devancent."),
      h.p.class("bp-finding").children(`Ensemble, ces trois noms représentent ${_fr(count)} actions sur ${_fr(paid1808)}, soit ${_pct(count, paid1808)} des actions rémunérées.`),
      h.p.children("Un fonds peut réunir l’argent de plusieurs personnes. Il reste à lire le registre original pour savoir au nom de qui ces titres sont inscrits et qui touche l’argent.")
    ),
    h.figure.children(
      h.figcaption.children("Les trois premières inscriptions rapportées · nombre d’actions"),
      ...holders1808.map(({ name, count }) => _bar(h, [name, _fr(count), count / largest])),
      h.p.children("Le compte rendu du gouverneur donne le nombre total d’actions qui reçoivent un dividende. Il ne confirme pas à lui seul les trois noms."),
      h.div.class("bo-sources").children(
        _source(h, ["BF-029", "Classement rapporté"]), _source(h, ["BF-019", "Compte rendu, p. 538–541"]),
        _source(h, ["ARC-003", "Le fonds d’Amsterdam"]))
    )
  )
}

interface ChartOptions {
  readonly values: readonly { readonly year: number, readonly amount: number }[]
  readonly active: number
  readonly label: string
}

const _chart = (h: H, { values, active, label }: ChartOptions) => {
  const max = Math.max(...values.map((row) => row.amount))
  const start = values[0]!.year
  const end = values[values.length - 1]!.year
  return h.div.class("bp-chart").children(
    h.svg.attrs({ viewBox: `0 0 ${values.length} 100`, preserveAspectRatio: "none", "aria-hidden": "true" }).children(
      ...values.map(({ year, amount }, i) => {
        const height = amount / max * 100
        return h.rect.attrs({ x: String(i), y: String(100 - height), width: ".87", height: String(height),
          fill: year === active ? "var(--foil)" : "currentColor" })
      }),
      h.rect.attrs({ x: String(active - start), y: "0", width: ".87", height: "100", fill: "var(--foil)", opacity: ".22" })
    ),
    h.input.attrs({ type: "range", min: String(start), max: String(end), value: String(active),
      "aria-label": label }).on("input", ({ value }) => Message.Selected({ year: Number(value) })),
    h.div.children(String(start), `0 à ${_fr(max)} F`, String(end))
  )
}

const _dividends = (h: H, year: number) => {
  const row = dividends.find((d) => d.year === year)
  if (!row) throw new Error(`Distribution absente : ${year}`)
  return h.div.class("bp-spread").children(
    h.div.children(
      h.p.children("La part des bénéfices versée aux actionnaires s’appelle le dividende. Pour une action, les annuaires indiquent 360,81 F en 1873. Le sommet du graphique, en 1930, atteint 738,09 F. Pouvait-on acheter deux fois plus pour autant ?"),
      h.p.class("bp-finding").children("Un dividende élevé ne suffit pas à mesurer l’enrichissement d’une famille."),
      h.p.children("Les prix ont changé. Il faut aussi savoir combien d’actions la famille a gardées, à quel prix elle les a achetées et combien elle en a tiré à la revente."),
      h.details.children(h.summary.children("Deux désaccords avec les comptes"),
        h.p.children("1806 : 72 F dans l’annuaire, 92 F pour l’exercice de quinze mois. Les cent derniers jours rapportent 20 F ; reste à vérifier comment l’annuaire les traite. En 1812, les deux semestres donnent 33,75 + 36 = 69,75 F, contre 69 F dans l’annuaire."),
        h.a.attrs({ href: `${analysis16}#L30-L36` }).children("Comparer les relevés ↗"))
    ),
    h.figure.children(
      h.figcaption.children("Francs par action, sans correction de l’inflation · choisir une année"),
      h.div.class("bp-total").attrs({ role: "status" }).children(`${year} · ${_fr(row.amount)} F`),
      _chart(h, { values: dividends, active: year, label: "Année du dividende" }),
      h.p.children(row.entries.map(({ item, yearbook }) => `${item} · ${yearbook.replace(/^de la /, "Annuaire de la ")}`).join(" / "),
        row.entries.length > 1 && " — Une seule distribution, deux relevés.",
        row.account !== undefined && row.account !== row.amount && ` Le relevé du dossier indique ${_fr(row.account)} F.`),
      h.p.children("Les premiers exercices ont une durée variable. Les annuaires changent de rubrique en 1906 : le graphique ne suppose pas un traitement fiscal uniforme."),
      h.div.class("bo-sources").children(_source(h, ["BF-035", "Annuaires et méthode"]), _csv(h, "1800-1945-distributions-dfih"))
    )
  )
}

const _commune = (h: H) => {
  const total = paris.deposit + paris.advance
  return h.div.class("bp-spread").children(
    h.div.children(
      h.p.children("Au printemps 1871, la Commune gouverne Paris tandis que le gouvernement de Thiers siège à Versailles. Pour payer ses dépenses, Paris se tourne vers la Banque de France."),
      h.p.class("bp-finding").children("Sur les 16,69 millions de francs remis à Paris, plus de la moitié appartenait déjà à la Ville."),
      h.p.children("C’est le décompte de Prosper-Olivier Lissagaray, publié en 1896. Pour le vérifier, il faut retrouver les écritures des deux comptes.")
    ),
    h.figure.children(
      h.figcaption.children("Paris · origine des fonds selon Lissagaray"),
      h.svg.class("bp-split").attrs({ width: "100%", height: "38", "aria-hidden": "true" }).children(
        h.rect.attrs({ width: "100%", height: "38", fill: "var(--foil)" }),
        h.rect.attrs({ width: `${100 * paris.deposit / total}%`, height: "38", fill: "currentColor" })),
      h.div.class("bo-ledger").children(
        h.div.children("Fonds de la Ville", h.strong.children(`${_fr(paris.deposit)} F`)),
        h.div.children("Avances de la Banque", h.strong.children(`${_fr(paris.advance)} F`)),
        h.div.children("Total remis", h.strong.children(`${_fr(total)} F`))),
      h.figcaption.children("Versailles · deux chiffres à ne pas additionner"),
      h.p.children("Le dossier rapporte 257 millions d’avances directes au Trésor. Georges Beisson cite 315 millions via 74 succursales. Les dates et les opérations communes aux deux décomptes restent à vérifier."),
      h.div.class("bo-sources").children(
        _source(h, ["BF-036", "Lissagaray, chap. XVIII"]),
        h.a.attrs({ href: "https://www.commune1871.org/la-commune-de-paris/histoire-de-la-commune/dossier-thematique/les-services-publics/569-la-commune-et-la-banque-de-france" }).children("Beisson, note 7 ↗"),
        h.a.attrs({ href: `${analysis17}#L81-L86` }).children("Tableau de contrôle ↗"))
    )
  )
}

const _families = (h: H) => h.div.class("bp-spread").children(
  h.div.children(
    h.p.children("En 1800, les statuts nomment « MALLET (aîné) » parmi les premiers régents. En 1936, quand la réforme supprime cette fonction, un Mallet siège encore au Conseil."),
    h.p.class("bp-finding").children("Quatre Mallet occupent tour à tour le même siège. Chez les Hottinguer, le nom revient après une interruption, à un autre siège."),
      h.p.children("La loi de 1803 prévoit une élection. Pour savoir si une famille préparait la succession de l’un des siens, il faudrait retrouver ses lettres et les résultats du vote.")
  ),
  h.figure.children(
    h.figcaption.children("Mandats rapportés, de 1800 à 1936 · ouvrir une ligne pour lire les noms"),
    ...seats.map(({ family, seat, terms }) => h.details.class("bp-seat").children(
      h.summary.children(`${family} · siège ${seat}`,
        h.svg.attrs({ viewBox: "0 0 136 8", preserveAspectRatio: "none", "aria-hidden": "true" }).children(
          ...terms.map(({ start, end }, i) => h.rect.attrs({ x: String(start - 1800), y: "0",
            width: String(end - start), height: "8", fill: i % 2 ? "var(--foil)" : "currentColor" })))),
      h.div.class("bo-ledger").children(...terms.map(({ name, start, end }) =>
        h.div.children(name, h.strong.children(`${start}–${end}`))))
    )),
    h.p.children("Chaque changement de couleur marque un autre titulaire, pas une filiation. Dates d’après l’analyse 17, à vérifier dans les procès-verbaux."),
    h.div.class("bo-sources").children(_source(h, ["BF-001", "Statuts, art. 25", 5]), _source(h, ["BF-002", "Loi de 1803", 8]), _source(h, ["BF-037", "Les Mallet"]),
      h.a.attrs({ href: `${analysis17}#L234-L242` }).children("Tableau des mandats ↗"))
  )
)

const purchasingPower = redemptions.map(({ year, purchasingPower }) => ({ year, amount: purchasingPower }))
const _redemption = (h: H, year: number) => {
  const row = redemptions.find((r) => r.year === year)
  if (!row) throw new Error(`Indice absent : ${year}`)
  return h.div.class("bp-spread").children(
    h.div.children(
      h.p.children(`En 1946, en échange d’une action, la Banque remet quatre obligations de ${_fr(exchange.face)} F. Les dernières sont remboursées à partir du 1er janvier 1965.`),
      h.p.class("bp-finding").children("Pour une obligation remboursée en 1965, le capital rendu n’achète plus qu’environ un sixième de ce qu’il achetait en 1946."),
      h.p.children(`Ce calcul exclut les intérêts de ${exchange.rate} %. Le coût total de la nationalisation reste à établir : il faut connaître le nombre de titres remboursés chaque année et les intérêts versés.`),
      h.a.attrs({ href: "#edition/indemnisation" }).children("Revenir au prix du rachat ↗")
    ),
    h.figure.children(
      h.figcaption.children("Une obligation, hors intérêts · simuler l’année de remboursement"),
      h.div.class("bp-total").attrs({ role: "status" }).children(`${year} · ≈ ${_fr(Math.round(row.purchasingPower))} F de 1946`),
      _chart(h, { values: purchasingPower, active: year, label: "Année de remboursement simulée" }),
      h.p.children(`En ${year}, ${_fr(row.nominal)} ${year >= 1960 ? "nouveaux" : "anciens"} francs. En 1960, cent anciens francs deviennent un nouveau franc.`),
      h.p.children(`Calcul en anciens francs : ${_fr(exchange.face)} × ${_fr(redemptions[0]!.index)} ÷ ${_fr(row.index)}. Les indices de prix de l’Insee sont des moyennes annuelles.`),
      h.div.class("bo-sources").children(_source(h, ["MOD-029", "Échange"]), _source(h, ["MOD-018", "Derniers remboursements", 10]),
        _source(h, ["MOD-030", "Indice Insee"]), _csv(h, "1946-1965-indice-insee"))
    )
  )
}

export const BankPlate = Html.component({
  name: "BankPlate", props: Schema.Struct({ route: Schema.String }),
  model: Schema.Struct({ year: Schema.NullOr(Schema.Number) }), message: Message
}).make({
  init: () => ({ year: null }),
  update: { Selected: ($, { year }) => $.evolve({ year }) },
  view: (h, { year }) => {
    const index = bankPlates.findIndex((plate) => plate.route === h.props.route)
    const plate = bankPlates[index]
    if (!plate) throw new Error(`Planche inconnue : ${h.props.route}`)
    const previous = bankPlates[index - 1]
    const next = bankPlates[index + 1]
    const render = {
      V: _founding, VI: _owners, VII: () => _dividends(h, year ?? 1873),
      VIII: _commune, IX: _families, X: () => _redemption(h, year ?? 1965)
    }
    return h.article.class("bo", "bp").children(
      h.nav.class("bp-top").attrs({ "aria-label": "Collection des planches" }).children(
        h.a.attrs({ href: "#edition/lecture" }).children("← Les deux cents familles"),
        h.div.children(...bankPlates.map((item) => h.a.attrs({
          href: `#${item.route}`, title: item.title, "aria-label": `Planche ${item.number} : ${item.title}`,
          "aria-current": item === plate ? "page" : "false"
        }).children(item.number)))
      ),
      h.div.class("bo-index").children(`Planche ${plate.number}`, h.i, plate.period),
      h.h1.children(plate.title),
      render[plate.number](h),
      h.nav.class("bp-bottom").attrs({ "aria-label": "Suite de la lecture" }).children(
        h.a.attrs({ href: previous ? `#${previous.route}` : "#edition/lecture" }).children(previous ? `← Planche ${previous.number}` : "← L’enquête"),
        h.a.attrs({ href: next ? `#${next.route}` : "#edition/lecture" }).children(next ? `${next.number} · ${next.title} →` : "Retour à l’enquête →")
      )
    )
  }
})
