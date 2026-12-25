import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { bankMoments } from "../data/bank-moments.ts"
import { DOSSIER01_NAV_ITEMS } from "../data/dossier01Content.ts"
import { bankInquiry } from "../data/proof-timeline.ts"
import { exchangeTerms, pathways } from "../data/reading-paths.ts"
import { buildWorkfileUrl } from "../framework/dossierTemplate.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"
import "../styles/bank-opening.css"

const BankOpeningProps = Schema.Struct({})
const BankOpeningModel = Schema.Struct({ year: Schema.String, withdrawn: Schema.Boolean })
const BankOpeningMessage = UiSchema.TaggedEnum({ PickedYear: { year: Schema.String }, ToggledVoteRecord: {} })
type H = Html.H<typeof BankOpeningMessage.Type>

const _fr = (value: number) => value.toLocaleString("fr-FR")
const analysis17 = buildWorkfileUrl("enquetes/01-banque-de-france-1796-1945/analyses/17-pole-central-1815-1914-autonomie-relative-et-richesse.md")
const { holders, members, represented, shares, pieceId } = bankInquiry.estimate
const measures = [
  { name: "Parmi les actionnaires", count: members, total: holders, caption: `${members} places pour ${_fr(holders)} actionnaires en 1895`,
    note: "Ce rapport mesure l’accès à l’assemblée. Neymarck compte des actionnaires, pas des familles.", ref: pieceId, source: "Le tableau de 1895, § VII" },
  { name: "Dans le capital", count: represented, total: shares, caption: `Environ ${_fr(represented)} actions sur ${_fr(shares)}`,
    note: "Neymarck arrondit le nombre de titres représentés. Sans registre nominatif daté, on ne peut pas répartir ces actions entre les familles.", ref: pieceId, source: "L’estimation publiée en 1896, § VII" },
  { name: "À l’assemblée", count: members, total: members, caption: `${members} places sur ${members} réservées à ce groupe`,
    note: "Le classement détermine qui peut entrer. Une fois admis, chacun a une seule voix. Ce chiffre ne dit ni qui est venu ni comment les présents ont voté.", ref: "BF-002", page: 8, source: "Loi du 14 avril 1803, art. 11 à 15" }
]

const Capital = (h: H) => h.section.class("bo-capital").children(
  h.div.children(
    h.div.class("bo-index").children("Planche I", h.i, "1895–1896"),
    h.h2.children("Toute l’assemblée,", h.br, "une minorité du capital"),
    h.p.children("En 1896, le statisticien Alfred Neymarck estime le poids des deux cents plus gros porteurs. Il ne date pas précisément son estimation des actions représentées."),
    h.a.attrs({ href: buildPieceHash(pieceId) }).children("Lire Neymarck, § VII · fiche ", pieceId, " ↗")
  ),
  h.figure.children(
    h.figcaption.children("De 0 à 100 % · Ouvrir une ligne pour vérifier le calcul"),
    ...measures.map(({ name, count, total, caption, note, ref, page, source }) => {
      const percent = count / total * 100
      return h.details.class("bo-measure").children(
        h.summary.children(
          h.strong.children(name, h.b.children(percent === 100 ? "100 %" : `≈ ${_fr(Math.round(percent * 10) / 10)} %`)),
          h.svg.attrs({ width: "100%", height: "12", "aria-hidden": "true" }).children(
            h.rect.attrs({ width: `${percent}%`, height: "12", fill: "currentColor" })
          ),
          h.small.children(caption)
        ),
        h.p.children(`${_fr(count)} ÷ ${_fr(total)} × 100. `, note),
        h.a.attrs({ href: buildPieceHash(ref, page) }).children(source, " ↗")
      )
    })
  )
)

const seats = [
  { count: 2, label: "élus par l’assemblée" },
  { count: 9, label: "pour les intérêts économiques et sociaux" },
  { count: 9, label: "pour les intérêts collectifs de la Nation" }
]

const Council = (h: H) => h.figure.class("bo-council").children(
  h.figcaption.children("Les vingt conseillers de 1936"),
  ...seats.map(({ count, label }) => h.div.children(
    h.span.attrs({ "aria-hidden": "true" }).children(...Array.from({ length: count }, () => h.i)),
    h.strong.children(String(count)), label
  ))
)

const Moments = (h: H, year: string) => {
  const active = bankMoments.find((moment) => moment.year === year)!
  return h.section.class("bo-chronicle").children(
    h.div.class("bo-index").children("Planche II", h.i, "1800–1946"),
    h.h2.children("Ce qui change de mains"),
    h.p.children("Qui vote, qui décide du crédit, qui possède la Banque ? Choisissez une date pour distinguer ces pouvoirs."),
    h.div.class("bo-years").attrs({ role: "group", "aria-label": "Neuf moments de l’histoire de la Banque, par ordre chronologique" }).children(
      ...bankMoments.map((moment) => h.button.attrs({
        type: "button", "aria-pressed": moment === active ? "true" : "false", "aria-controls": "bo-moment"
      }).on("click", BankOpeningMessage.PickedYear({ year: moment.year })).children(
        h.strong.children(moment.year), h.i, h.span.children(moment.label)
      ))
    ),
    h.div.class("bo-moment").attrs({ id: "bo-moment", "aria-live": "polite" }).children(
      h.div.children(
        h.div.class("bo-index").children(active.date),
        h.h3.children(active.title),
        h.p.children(active.finding),
        year === "1936" && Council(h),
        h.div.class("bo-sources").children(
          ...active.sources.map(({ piece, page, label }) => h.a.attrs({ href: buildPieceHash(piece, page) }).children(label, " ↗")),
          active.analysis && h.a.attrs({
            href: `${analysis17}#L${active.analysis.from}-L${active.analysis.to}`
          }).children(active.analysis.label, " ↗")
        )
      ),
      h.aside.children(
        ...[["Ce qui demeure", active.continuity], ["Ce que la pièce ne prouve pas", active.limit], ["Pour vérifier", active.check]].map(([label, text]) =>
          h.div.children(h.strong.children(label), h.p.children(text))),
        h.a.attrs({ href: `#${active.chapter}` }).children(active.chapter === "edition/indemnisation"
          ? "Suivre le remboursement jusqu’en 1965 →" : "Lire le chapitre →")
      )
    )
  )
}

const treasury = bankInquiry.cases.find((item) => item.id === "tresor")
if (!treasury) throw new Error("Planche III : dossier des crédits au Trésor absent")
const vote = treasury.links.find((link) => link.role === "vote" && link.year === 1936)
if (!vote) throw new Error("Planche III : référence au vote de juin 1936 absente")

const Vote = (h: H, withdrawn: boolean) => {
  const gaps = new Set(treasury.gaps)
  if (withdrawn) {
    for (const loss of treasury.losses) if (loss.pieceId === vote.pieceId) gaps.add(loss.role)
  }
  return h.div.class("bo-vote").children(
    h.div.class("bo-index").children("Planche III", h.i, "15 juin 1936"),
    h.h3.children("750 millions votés. Combien versés ?"),
    h.p.children("Le ", h.a.attrs({ href: buildPieceHash(vote.pieceId) }).children("relevé du procès-verbal"),
      " mentionne deux régents, Duchemin et Rothschild. Ils votent le crédit de 750 millions de francs demandé par Vincent Auriol."),
    h.button.attrs({ type: "button" }).on("click", BankOpeningMessage.ToggledVoteRecord())
      .children(withdrawn ? "Rétablir la fiche " : "Retirer la fiche ", vote.pieceId),
    h.div.class("bo-ledger").attrs({ role: "status" }).children(
      h.div.children("Vote du Conseil", h.strong.children(gaps.has("vote") ? "Appui retiré" : "Documenté")),
      h.div.children("Versement effectif", h.strong.children(gaps.has("paiement") ? "Non établi" : "Documenté"))
    ),
    h.a.attrs({ href: "#edition/frise" }).children("Examiner toutes les pièces →")
  )
}

const Exchange = (h: H) => {
  const quote = pathways.bank.stops.find(({ event }) => event.id === "ev_indemnisation_juillet")?.reading.passages["MOD-029"]
  if (!quote) throw new Error("Planche IV : citation du compte rendu de 1946 absente")
  const { price, bonds, face, principal, difference } = exchangeTerms(quote)
  return h.div.children(
    h.div.class("bo-index").children("Planche IV", h.i, "1945–1965"),
    h.h3.children("Que reçoit un ancien actionnaire ?"),
    h.p.children("Dans le compte rendu de 1946 cité par ", h.a.attrs({ href: buildPieceHash("MOD-029") }).children("Arnaud Manas"),
      ", les obligations ne couvrent pas tout le prix annoncé. L’extrait ne dit pas comment la différence a été réglée."),
    h.div.class("bo-ledger").children(
      h.div.children("Prix d’une action", h.strong.children(`${_fr(price)} F`)),
      h.div.children(`${bonds} obligations de ${_fr(face)} F`, h.strong.children(`${_fr(principal)} F`)),
      h.div.children("Écart à expliquer", h.strong.children(`${_fr(difference)} F`))
    ),
    h.a.attrs({ href: "#edition/indemnisation" }).children("Suivre l’indemnisation →")
  )
}

const chapters = new Map([
  ["d1_s1", "Les fondateurs et leurs apports"],
  ["d1_s3", "La crise de 1805 aux guichets de la Banque"],
  ["d1_s4", "Napoléon et le pouvoir du gouverneur"],
  ["d1_s5", "Comment la Banque obtient le monopole national"],
  ["d1_s6", "Les comptes de Paris et de Versailles"],
  ["d1_s7", "Les faux bilans et la chute du gouvernement Herriot"],
  ["d1_s8", "Du Front populaire à la nationalisation"]
])

export const BankOpening = Html.component({
  name: "BankOpening", props: BankOpeningProps, model: BankOpeningModel, message: BankOpeningMessage
}).make({
  init: () => ({ year: "1936", withdrawn: false }),
  update: {
    PickedYear: ($, { year }) => $.evolve({ year }),
    ToggledVoteRecord: ($) => $.evolve({ withdrawn: !$.model.withdrawn })
  },
  view: (h, { year, withdrawn }) => h.article.class("bo").children(
    h.header.children(
      h.div.children(
        h.div.class("bo-index").children("Enquête 01", h.i, "Banque de France"),
        h.h1.children("Les deux cents ", h.em.children("familles")),
        h.p.class("bo-lead").children("Deux cents actionnaires élisaient les régents. Ces derniers pouvaient-ils décider seuls d’un crédit ?"),
        h.p.children("Dès 1806, pour avancer de l’argent contre un effet de commerce, il faut aussi l’accord du gouverneur nommé par Napoléon. En 1936, les deux cents perdent leur privilège de vote. La Banque reste pourtant privée jusqu’au 1er janvier 1946.")
      ),
      h.figure.children(
        h.a.attrs({ href: buildPieceHash("BF-031") }).children(
          h.img.attrs({ src: "./archives/facsimiles/ag-banque-1852.webp", alt: "Les actionnaires réunis face à la tribune, dans la galerie de la Banque de France." })),
        h.figcaption.children("Assemblée générale des actionnaires, 1852. ", h.a.attrs({ href: buildPieceHash("BF-031") }).children("Gravure · BF-031 ↗"))
      )
    ),
    Capital(h),
    h.p.class("bo-conclusion").children("Deux cents places ne font pas deux cents familles. Les liens de parenté demandent une enquête généalogique. Une entente de vote exige d’autres preuves, par exemple des consignes échangées avant l’assemblée."),
    Moments(h, year),
    h.section.class("bo-after").children(Vote(h, withdrawn), Exchange(h)),
    h.nav.class("bo-chapters").attrs({ "aria-label": "Chapitres de la Banque de France" }).children(
      h.h2.children("Lire l’enquête complète"),
      ...DOSSIER01_NAV_ITEMS.filter((item) => item.kind === "section").map((item) =>
        h.a.attrs({ href: `#${item.id}` }).children(h.span.children(item.dateLabel), chapters.get(item.id) ?? item.shortTitle, h.i.children("→"))),
      h.div.class("bo-sources").children(
        h.a.attrs({ href: "#d1_s2" }).children("Les interprétations en débat ↗"),
        h.a.attrs({ href: "#atlas" }).children("Les acteurs de la Banque ↗"),
        h.a.attrs({ href: "#banque-de-france-1796-1945" }).children("Synthèse et annexes ↗")
      )
    )
  )
})
