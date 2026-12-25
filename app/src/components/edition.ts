import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import { DOSSIERS_CATALOG } from "../data/dossiersCatalog.ts"
import { DOSSIER01_NAV_ITEMS } from "../data/dossier01Content.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"
import { CORPUS_STATS } from "../generated/archiveMirrors.ts"
import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import "../styles/edition.css"

const covers = [
  {
    page: "edition",
    period: "1796 — 1945",
    title: "Les deux cents",
    italic: "familles",
    lead: "Deux cents actionnaires élisaient les régents de la Banque de France. Jusqu’où allait leur pouvoir\u00a0?",
    href: "#edition/lecture",
    image: "ag-banque-1852",
    legend: "Assemblée générale des actionnaires, 1852",
    piece: "BF-031"
  },
  {
    page: "edition/assignats",
    period: "1789 — 1797",
    title: "La fortune",
    italic: "de papier",
    lead: "La Révolution promet aux porteurs d’assignats la valeur des biens nationaux. Qui profite de la chute du papier\u00a0?",
    href: "#law-escompte-assignats-1716-1797/episode/assignats",
    image: "assignat-original",
    legend: "Assignat de quatre cents livres, 1792",
    piece: "PRE-006"
  },
  {
    page: "edition/franc",
    period: "1913 — 1936",
    title: "Ce que vaut",
    italic: "un franc",
    lead: "Cent francs mis de côté à la veille de la Grande Guerre. Que permettent-ils encore d’acheter quinze ans plus tard\u00a0?",
    href: "#prix-de-la-monnaie",
    image: "hotel-toulouse-entree",
    legend: "Hôtel de Toulouse, rue de La Vrillière, Paris",
    piece: "BF-004"
  }
] as const

export const editionPages = [...covers.map(({ page }) => page), "edition/sommaire", "edition/lecture", "edition/frise", "edition/chronologie", "edition/parcours", "edition/indemnisation", "edition/carte"] as const
type EditionPage = (typeof editionPages)[number]
type Cover = (typeof covers)[number]
const _number = (n: number) => n.toLocaleString("fr-FR")
const _folio = (n: number) => String(n).padStart(2, "0")

const Arrow = <M>(h: Html.H<M>) => h.svg.attrs({ viewBox: "0 0 32 18", "aria-hidden": "true" })
  .children(h.path.attrs({ d: "M1 9H30 M22 1L30 9L22 17", fill: "none", stroke: "currentColor", "stroke-width": "1.45" }))

const Rosette = <M>(h: Html.H<M>) => h.svg.class("ed-rose").attrs({
  viewBox: "-25 -25 50 50", "aria-hidden": "true", fill: "none", stroke: "currentColor", "stroke-width": "1"
}).children(
  ...Array.from({ length: 12 }, (_, i) => h.path.attrs({
    transform: `rotate(${i * 15})`,
    d: "M0 -23C11 -13 -11 13 0 23C-11 13 11 -13 0 -23Z"
  })),
  h.circle.attrs({ r: "18.4", "stroke-width": "0.6" })
)

// Repeat one engraved loop around the plate, like the guilloche border of a banknote.
const Plate = <M>(h: Html.H<M>, cover: Cover) => h.a.class("ed-plate").attrs({
  href: buildPieceHash(cover.piece), "aria-label": `Ouvrir la pièce : ${cover.legend}`
}).children(
  h.span.class("ed-print").children(h.img.attrs({
    src: `./archives/facsimiles/${cover.image}.webp`, alt: cover.legend
  })),
  h.svg.class("ed-rim").attrs({
    viewBox: "-300 -300 600 600", "aria-hidden": "true", fill: "none", stroke: "currentColor"
  }).children(
    ...[242, 246, 251, 278, 282].map((r) => h.circle.attrs({ r: String(r), "stroke-width": r === 246 ? "1.8" : "0.65" })),
    h.circle.attrs({ r: "286", "stroke-dasharray": "1 5", "stroke-width": "2" }),
    ...Array.from({ length: 120 }, (_, i) => h.path.attrs({
      d: "M0 -251C-16 -251 -38 -277 -17 -277S34 -251 0 -251 M0 -251C16 -251 38 -277 17 -277S-34 -251 0 -251",
      transform: `rotate(${i * 3})`, "stroke-width": "0.58"
    })),
    ...[0, 90, 180, 270].map((angle) => h.path.attrs({
      d: "M0 -300Q1 -281 13 -280Q1 -279 0 -260Q-1 -279 -13 -280Q-1 -281 0 -300",
      transform: `rotate(${angle})`, fill: "currentColor", stroke: "none"
    }))
  )
)

const CoverPage = <M>(h: Html.H<M>, cover: Cover) => {
  const index = covers.indexOf(cover)
  const next = covers[(index + 1) % covers.length]!
  const previous = covers.at(index - 1)!
  return h.section.class("ed-cover").attrs({ "aria-label": "Enquête à la une" }).children(
    h.div.class("ed-copy").children(
      h.div.class("ed-kicker").children("À la une", h.i, cover.period),
      h.h1.children(cover.title, h.em.children(cover.italic)),
      h.p.children(cover.lead),
      h.a.class("ed-read").attrs({ href: cover.href }).children("Lire l’enquête", Arrow(h))
    ),
    h.figure.children(Plate(h, cover)),
    h.nav.class("ed-pager").attrs({ "aria-label": "Feuilleter les couvertures" }).children(
      h.a.attrs({ href: `#${previous.page}`, "aria-label": `Précédente : ${previous.title} ${previous.italic}` }).children(Arrow(h)),
      h.a.attrs({ href: `#${next.page}`, "aria-label": `Suivante : ${next.title} ${next.italic}` }).children(Arrow(h)),
      h.span.children(_folio(index + 1)),
      h.div.children(...covers.map((c, i) => h.a.attrs({
        href: `#${c.page}`, "aria-label": `${c.title} ${c.italic}`, "aria-current": i === index ? "page" : "false"
      }))),
      h.span.children(_folio(covers.length))
    ),
    h.a.class("ed-caption").attrs({ href: buildPieceHash(cover.piece) }).children(
      h.span.children(`Fig. ${_folio(index + 1)}`), cover.legend, Arrow(h)
    )
  )
}

const Contents = <M>(h: Html.H<M>) => h.section.class("ed-index").children(
  h.div.class("ed-kicker").children("La collection", h.i, `${_folio(DOSSIERS_CATALOG.length)} dossiers`),
  h.h1.children("Les ", h.em.children("enquêtes")),
  ...DOSSIERS_CATALOG.map((d) => {
    const [title, dates] = d.title.split(/, (?=\d{4})/)
    return h.a.attrs({ href: `#${d.id}` }).children(
      h.span.children(d.code), h.strong.children(title), h.span.children(dates), Arrow(h)
    )
  })
)

const Reading = <M>(h: Html.H<M>) => {
  const inquiry = EPISTEMIC_REPORTS["01-banque-de-france-1796-1945"]?.power
  if (!inquiry) throw new Error("Rapport sur le pouvoir à la Banque absent")
  const { members, holders, represented, shares, memberTenths, shareTenths, pieceId } = inquiry.estimate
  return h.article.class("ed-essay").children(
    h.header.children(
      h.div.class("ed-kicker").children("Banque de France", h.i, "1895 — 1896"),
      h.h1.children("Deux cents voix,", h.em.children("combien d’actions\u00a0?")),
      h.p.children("On les appelle les « deux cents familles ». Dans la loi, il n’est pourtant question que d’actionnaires.")
    ),
    h.section.children(
      h.a.attrs({ href: "#piece/BF-031" }).children(h.img.attrs({
        src: "./archives/facsimiles/ag-banque-1852.webp", alt: "L’assemblée des actionnaires en 1852. Ouvrir la pièce."
      })),
      h.div.children(
        h.h2.children("Entrer dans la salle"),
        h.p.children("Le 14 avril 1803, la loi réserve l’assemblée aux deux cents plus forts actionnaires remplissant les conditions requises. Une fois dans la salle, chacun n’a qu’une voix, quelle que soit sa fortune."),
        h.a.attrs({ href: "#piece/BF-002/p/8" }).children("Loi du 14 avril 1803, art. 11 à 15 ↗"),
        h.p.children("Presque un siècle plus tard, le statisticien Alfred Neymarck donne deux indices pour mesurer ce privilège : le nombre d’actionnaires en 1895 et une estimation des titres représentés à l’assemblée.")
      )
    ),
    h.div.class("ed-figures").children(
      h.div.children(h.strong.children(`≈ ${_number(memberTenths / 10)} %`), `${_number(members)} places pour ${_number(holders)} actionnaires`),
      h.div.children(h.strong.children(`≈ ${_number(shareTenths / 10)} %`), `Environ ${_number(represented)} actions sur ${_number(shares)}`)
    ),
    h.a.attrs({ href: buildPieceHash(pieceId) }).children("Alfred Neymarck, Le morcellement des valeurs mobilières, 1896, § VII ↗"),
    h.p.children("Neymarck ne date pas précisément son estimation. Elle suggère qu’une minorité du capital pouvait occuper toute l’assemblée. Rien dans ce calcul ne dit si ces actionnaires étaient parents ou votaient ensemble."),
    h.a.class("ed-read").attrs({ href: "#edition/frise" }).children("Interroger les preuves", Arrow(h)),
    h.nav.class("ed-chapters").attrs({ "aria-label": "Chapitres de la Banque de France" }).children(
      h.h2.children("Le dossier complet"),
      ...DOSSIER01_NAV_ITEMS.filter((item) => item.kind === "section").map((item) =>
        h.a.attrs({ href: `#${item.id}` }).children(h.span.children(item.dateLabel), item.shortTitle, Arrow(h))
      ),
      h.a.attrs({ href: "#banque-de-france-1796-1945" }).children("Synthèse, débats et inventaire des sources ↗")
    )
  )
}

interface EditionProps<M> {
  readonly page: EditionPage
  readonly timeline: View.Content<M, never> | false
}

export const Edition = <M>(h: Html.H<M>, { page, timeline }: EditionProps<M>) => {
  const cover = covers.find((c) => c.page === page)
  const reading = page === "edition/lecture"
  return h.div.class("edition", reading && "ed-paper").attrs({ "data-folio": page }).children(
    !reading && h.svg.class("ed-lines").attrs({
      viewBox: "0 0 1500 900", preserveAspectRatio: "none", "aria-hidden": "true",
      fill: "none", stroke: "currentColor", "stroke-width": "0.8"
    }).children(...Array.from({ length: 72 }, (_, i) => h.path.attrs({
      d: `M-10 ${690 + i * 5} C470 ${990 - i * 6} 740 ${680 + i * 7} 1090 ${590 - i * 2} S1340 ${180 + i * 6} 1510 ${130 + i * 4}`
    }))),
    h.header.class("ed-mast").children(
      h.a.class("ed-name").attrs({ href: "#edition" }).children(Rosette(h), "Sycophante"),
      h.nav.attrs({ "aria-label": "Édition illustrée" }).children(
        h.a.attrs({ href: "#edition", "aria-current": cover ? "page" : "false" }).children("À la une"),
        h.a.attrs({ href: "#edition/sommaire", "aria-current": page === "edition/sommaire" ? "page" : "false" }).children("Enquêtes"),
        h.a.attrs({ href: "#edition/chronologie", "aria-current": timeline && page !== "edition/carte" ? "page" : "false" }).children("Frises"),
        h.a.attrs({ href: "#edition/carte", "aria-current": page === "edition/carte" ? "page" : "false" }).children("Carte"),
        h.a.attrs({ href: "#atlas" }).children("Atlas"),
        h.a.attrs({ href: "#methode" }).children("Méthode")
      ),
      h.a.class("ed-archives").attrs({ href: "#sources" }).children(
        h.svg.attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.5", "aria-hidden": "true" }).children(
          h.circle.attrs({ cx: "10", cy: "10", r: "7.25" }), h.path.attrs({ d: "M15 15L22 22" })
        ),
        "Archives", h.sup.children(CORPUS_STATS.totals.piecesMd.toString())
      )
    ),
    h.main.attrs({ id: "contenu" }).children(
      timeline || (cover ? CoverPage(h, cover) : reading ? Reading(h) : Contents(h))
    ),
    h.footer.children(
      h.a.attrs({ href: "#dossiers" }).children("Édition classique"),
      h.span.children("Histoire monétaire et politique"),
      h.a.attrs({ href: "#explorateur" }).children("Explorateur ↗")
    )
  )
}
