import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  ASSIGNATS_SERIES,
  BIENS_NATIONAUX,
  CRISIS_WINNERS_LOSERS,
  LAW_SERIES,
  PROLOGUE_SOURCES,
  THREE_FAILURES
} from "../data/prologueData.ts"
import { SourceChipRow, StatusBadge } from "./SourceChips.ts"

export const PrologueMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String }
})

export const PrologueEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const PrologueDef = Html.component({
  name: "PrologueView",
  model: Schema.Struct({}),
  message: PrologueMessage,
  events: PrologueEvents
})

type PrologueHtml = Parameters<Parameters<typeof PrologueDef.make>[0]["view"]>[0]

interface BraudelCard {
  readonly tag: string
  readonly title: string
  readonly technical: string
  readonly streetImpact: string
  readonly sourceIds: ReadonlyArray<string>
}

const BRAUDEL_LAW_CARDS: ReadonlyArray<BraudelCard> = [
  {
    tag: "Mécanisme 1 · Pourquoi ça marche (1716–1718)",
    title: "Un bout de papier plus solide que les pièces du roi",
    technical: "Billets de la Banque générale payables « en écus de banque de poids et titre invariables » (LP 2 mai 1716).",
    streetImpact:
      "Sous l'Ancien Régime, le roi rogne ou manipule sans cesse les pièces : un matin, votre écu d'argent vaut 5 livres, le lendemain 6, puis 4. En promettant un billet figé en poids d'argent pur, Law invente quelque chose d'inouï : un papier à l'abri des caprices du Trésor. Le drapier de Lyon, le négociant de Bordeaux et le banquier d'Amsterdam le préfèrent vite aux espèces qui pèsent lourd et changent de prix. Le crédit tombe de l'usure à 4–6 %, et le change de Paris remonte à Londres (48 d.).",
    sourceIds: ["PRE-001", "PRE-002"]
  },
  {
    tag: "Mécanisme 2 · Le piège mortel (5 mars 1720)",
    title: "Le guichet qui transforme la peur en planche à billets",
    technical: "Garantie d'un prix plancher de l'action Compagnie des Indes à 9 000 L, rachetable à guichet ouvert en billets neufs.",
    streetImpact:
      "Tant que tout le monde croit aux richesses du Mississipi, l'action monte (jusqu'à 10 025 L). Mais vient l'heure où les plus malins — les princes du sang, les banquiers avertis — veulent transformer leur fortune de papier en terres, en hôtels particuliers et en or sonnant. Pour empêcher le cours de s'écrouler, Law jure d'acheter toutes les actions à 9 000 L en billets neufs. Effet immédiat : chaque prudent qui vend fait tourner la presse ! En un seul mois d'avril 1720, +792 millions de papier se déversent sur Paris. Il y a bientôt deux fois plus de papier que d'or et d'argent dans tout le royaume.",
    sourceIds: ["PRE-002", "PRE-003"]
  },
  {
    tag: "Mécanisme 3 · L'étincelle et la rue (mai–juil. 1720)",
    title: "De l'arrêt de cabinet aux seize morts de la rue Vivienne",
    technical: "Arrêt du 21 mai 1720 (-50 % programmé sur billets et actions), révoqué le 27 mai ; Visa de 1721.",
    streetImpact:
      "Annoncer par décret que le billet de 1 000 livres n'en vaudra plus que 500 demain, c'est jeter toute une ville devant les grilles de la Banque dès l'aube pour sauver sa peau en métal. À Londres, la livre française s'effondre de 48 pence à 6 pence : pour le changeur étranger, le papier parisien a perdu quatre cinquièmes de son poids. Le 17 juillet 1720, seize personnes meurent étouffées rue Vivienne. Quand les frères Pâris ferment les comptes au Visa de 1721, un demi-million de foyers ne récupèrent en réalité que 17 à 20 % — pendant que Conti a déjà vidé la caisse avec trois fourgons d'argent et acheté un duché. Pour quatre-vingts ans, le seul mot « banque » fait horreur aux Français.",
    sourceIds: ["PRE-003", "PRE-004"]
  }
]

const BRAUDEL_ASSIGNAT_CARDS: ReadonlyArray<BraudelCard> = [
  {
    tag: "Mécanisme 4 · Caisse d'Escompte (1776–1793)",
    title: "Une boutique honnête vidée par le seul client qui ne rembourse pas",
    technical: "Escompte plafonné à 4 %, puis avances secrètes (6 M en 1783) et capture fiscale (265 M prêtés au Trésor fin 1789).",
    streetImpact:
      "On n'ose même plus prononcer le mot « banque » : on l'appelle Caisse d'Escompte. Tant qu'elle n'avance de l'argent qu'aux marchands qui remboursent à 90 jours, elle prospère. Mais l'État royal, ruiné par la guerre d'Amérique et incapable de taxer la noblesse, vient puiser dans sa caisse. Dès que le bruit court en août 1783 que le Trésor a pris 6 millions en secret, les porteurs accourent : il ne reste plus que 138 000 livres en cave ! L'État lui impose le cours forcé, absorbe 265 millions, puis la Convention la supprime le 24 août 1793.",
    sourceIds: ["PRE-005"]
  },
  {
    tag: "Mécanisme 5 · Bon hypothécaire → Cours forcé (1789–1792)",
    title: "Pourquoi une loi ne commande jamais au boulanger",
    technical: "Passage de 400 M de bons à 5 % gagés sur les biens du clergé (déc. 1789) au papier-monnaie forcé à 0 % (29 sept. 1790).",
    streetImpact:
      "Au départ, l'assignat ressemble à un acte notarié : un bon d'achat sur les terres de l'Église, qui rapporte 5 % et doit être brûlé une fois la terre vendue. Mais dès septembre 1790, on en fait une monnaie obligatoire sans intérêt. Talleyrand voit juste à la tribune : la loi peut forcer un propriétaire à accepter du papier pour un vieux loyer, elle n'empêchera jamais le boulanger ni le paysan de doubler le prix du sac de farine. Et quand la guerre éclate en avril 1792 sans impôts pour la payer, 8 livres sur 10 dépensées par la République sortent de l'imprimerie. Les pièces d'or et d'argent disparaissent aussitôt sous les matelas : personne ne paie avec du bon métal quand on peut payer avec du papier qui fond.",
    sourceIds: ["PRE-006", "PRE-007"]
  },
  {
    tag: "Mécanisme 6 · Maximum, famine et Deux-Tiers (1793–1799)",
    title: "La guillotine retient les prix un an — puis tout cède d'un coup",
    technical: "Rebond coercitif fin 1793 (30 l. → 51,50 l.), puis 45,58 Mds émis (-99,64 % au 19 fév. 1796) et banqueroute des Deux-Tiers (30 sept. 1797).",
    streetImpact:
      "Ce ressaut étrange sur la courbe fin 1793, ce n'est pas le retour de la confiance : c'est le Maximum et la Terreur — la peine de mort pour qui refuse l'assignat ou vend au-dessus du tarif. Dès que la Convention lève le couvercle le 24 décembre 1794, toute l'eau accumulée derrière le barrage s'abat sur la vie quotidienne : l'hiver 1795 affame les faubourgs de Paris, tandis que les débiteurs malins et les acquéreurs de biens nationaux paient châteaux et domaines avec des liasses qui ne valent plus le prix du papier. Enfin, en septembre 1797, l'État raye les deux tiers de ses dettes. La rente tombe à 7 francs pour 100 : plus personne ne prête à la France, le métal manque partout, l'argent coûte 24 à 36 % l'an. C'est dans ce désert de défiance que Bonaparte et les banquiers écrivent, deux ans plus tard, les statuts de la Banque de France.",
    sourceIds: ["PRE-007", "PRE-008", "BF-025"]
  }
]

const LawChartSvg = (h: PrologueHtml) => {
  const W = 900
  const H = 320
  const padL = 62
  const padR = 62
  const padT = 26
  const padB = 46
  const innerW = W - padL - padR
  const innerH = H - padT - padB
  const n = LAW_SERIES.length
  const xAt = (i: number) => padL + (i / (n - 1)) * innerW
  const yNotes = (m: number) => padT + innerH - (m / 2500) * innerH
  const yShare = (l: number) => padT + innerH - (l / 10500) * innerH

  const notesPath = LAW_SERIES.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yNotes(p.notesM).toFixed(1)}`).join(" ")
  const sharePts = LAW_SERIES.map((p, i) => (p.shareL !== undefined ? { x: xAt(i), y: yShare(p.shareL), p } : null)).filter(
    (v): v is { x: number; y: number; p: (typeof LAW_SERIES)[number] } => v !== null
  )
  const sharePath = sharePts.map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ")

  const idxPlancher = LAW_SERIES.findIndex((p) => p.date === "1720-03")
  const idx21Mai = LAW_SERIES.findIndex((p) => p.date === "1720-05")

  return h.div.class("chart-wrap").children(
    h.div.class("chart-legend").children(
      h.span.class("legend-item").children(h.span.class("legend-dot dot-crimson"), "Billets nets en circulation (M L, axe gauche)"),
      h.span.class("legend-item").children(h.span.class("legend-dot dot-gold"), "Action Compagnie des Indes (L, axe droit — pic réel 10 025–10 100 L)")
    ),
    h.svg.class("chart-svg").attrs({ viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Système de John Law 1716-1720" }).children(
      ...[0, 500, 1000, 1500, 2000, 2500].map((tick) =>
        h.g.children(
          h.line.attrs({ x1: `${padL}`, y1: `${yNotes(tick)}`, x2: `${W - padR}`, y2: `${yNotes(tick)}`, stroke: "rgba(255,255,255,0.08)", "stroke-dasharray": "3 4" }),
          h.svgText.attrs({ x: `${padL - 8}`, y: `${yNotes(tick) + 4}`, "text-anchor": "end", fill: "#b89090", "font-size": "10" }).children(`${tick} M`)
        )
      ),
      ...[0, 2500, 5000, 7500, 10000].map((tick) =>
        h.svgText.attrs({ x: `${W - padR + 8}`, y: `${yShare(tick) + 4}`, "text-anchor": "start", fill: "#d4b06a", "font-size": "10" }).children(`${tick} L`)
      ),
      h.line.attrs({ x1: `${xAt(idxPlancher)}`, y1: `${padT}`, x2: `${xAt(idxPlancher)}`, y2: `${H - padB}`, stroke: "rgba(212,176,106,0.45)", "stroke-dasharray": "4 3" }),
      h.svgText.attrs({ x: `${xAt(idxPlancher) - 4}`, y: `${padT + 12}`, "text-anchor": "end", fill: "#d4b06a", "font-size": "10" }).children("5 mars 1720 : plancher 9 000 L"),
      h.line.attrs({ x1: `${xAt(idx21Mai)}`, y1: `${padT}`, x2: `${xAt(idx21Mai)}`, y2: `${H - padB}`, stroke: "rgba(209,91,91,0.55)", "stroke-dasharray": "4 3" }),
      h.svgText.attrs({ x: `${xAt(idx21Mai) + 4}`, y: `${padT + 12}`, "text-anchor": "start", fill: "#e07b7b", "font-size": "10" }).children("21 mai : arrêt -50 %"),
      h.path.attrs({ d: notesPath, fill: "none", stroke: "#d95b5b", "stroke-width": "2.6" }),
      h.path.attrs({ d: sharePath, fill: "none", stroke: "#d4b06a", "stroke-width": "2.4" }),
      ...LAW_SERIES.map((p, i) =>
        h.g.children(
          h.circle.attrs({ cx: `${xAt(i)}`, cy: `${yNotes(p.notesM)}`, r: "3.2", fill: "#d95b5b" }),
          i % 2 === 0 &&
            h.svgText.attrs({ x: `${xAt(i)}`, y: `${H - 14}`, "text-anchor": "middle", fill: "#9aa0a8", "font-size": "9.5" }).children(p.label)
        )
      ),
      ...sharePts.map((pt) =>
        h.circle.attrs({ cx: `${pt.x}`, cy: `${pt.y}`, r: "3.2", fill: "#d4b06a" })
      )
    )
  )
}

const AssignatsChartSvg = (h: PrologueHtml) => {
  const W = 900
  const H = 320
  const padL = 58
  const padR = 64
  const padT = 26
  const padB = 46
  const innerW = W - padL - padR
  const innerH = H - padT - padB
  const n = ASSIGNATS_SERIES.length
  const xAt = (i: number) => padL + (i / (n - 1)) * innerW
  const yVal = (v: number) => padT + innerH - (v / 100) * innerH
  const yLogIssued = (bn: number) => {
    const logMin = Math.log10(0.3)
    const logMax = Math.log10(55)
    const ratio = (Math.log10(Math.max(bn, 0.3)) - logMin) / (logMax - logMin)
    return padT + innerH - ratio * innerH
  }

  const valPath = ASSIGNATS_SERIES.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yVal(p.seineValue).toFixed(1)}`).join(" ")
  const issuedPath = ASSIGNATS_SERIES.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yLogIssued(p.issuedBn).toFixed(1)}`).join(" ")
  const idxMax = ASSIGNATS_SERIES.findIndex((p) => p.date === "1793-12")
  const idxBris = ASSIGNATS_SERIES.findIndex((p) => p.date === "1796-02")

  return h.div.class("chart-wrap").children(
    h.div.class("chart-legend").children(
      h.span.class("legend-item").children(h.span.class("legend-dot dot-gold"), "Valeur en métal de 100 l. d'assignats (Seine, 0–100 l.)"),
      h.span.class("legend-item").children(h.span.class("legend-dot dot-crimson"), "Émissions cumulées (Mds F, échelle log : 0,4 → 45,58 Mds)")
    ),
    h.svg.class("chart-svg").attrs({ viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Assignats 1789-1799" }).children(
      ...[0, 25, 50, 75, 100].map((tick) =>
        h.g.children(
          h.line.attrs({ x1: `${padL}`, y1: `${yVal(tick)}`, x2: `${W - padR}`, y2: `${yVal(tick)}`, stroke: "rgba(255,255,255,0.08)", "stroke-dasharray": "3 4" }),
          h.svgText.attrs({ x: `${padL - 8}`, y: `${yVal(tick) + 4}`, "text-anchor": "end", fill: "#d4b06a", "font-size": "10" }).children(`${tick} l.`)
        )
      ),
      ...[0.5, 2, 10, 45].map((tick) =>
        h.svgText.attrs({ x: `${W - padR + 8}`, y: `${yLogIssued(tick) + 4}`, "text-anchor": "start", fill: "#b89090", "font-size": "10" }).children(`${tick} Md`)
      ),
      h.line.attrs({ x1: `${xAt(idxMax)}`, y1: `${padT}`, x2: `${xAt(idxMax)}`, y2: `${H - padB}`, stroke: "rgba(212,176,106,0.45)", "stroke-dasharray": "4 3" }),
      h.svgText.attrs({ x: `${xAt(idxMax)}`, y: `${padT + 12}`, "text-anchor": "middle", fill: "#d4b06a", "font-size": "10" }).children("Maximum (rebond 51,50 l.)"),
      h.line.attrs({ x1: `${xAt(idxBris)}`, y1: `${padT}`, x2: `${xAt(idxBris)}`, y2: `${H - padB}`, stroke: "rgba(209,91,91,0.55)", "stroke-dasharray": "4 3" }),
      h.svgText.attrs({ x: `${xAt(idxBris) - 4}`, y: `${padT + 26}`, "text-anchor": "end", fill: "#e07b7b", "font-size": "10" }).children("19 fév. 1796 : 45,58 Mds / 0,36 l."),
      h.path.attrs({ d: issuedPath, fill: "none", stroke: "#d95b5b", "stroke-width": "2.4", "stroke-dasharray": "5 3" }),
      h.path.attrs({ d: valPath, fill: "none", stroke: "#d4b06a", "stroke-width": "2.8" }),
      ...ASSIGNATS_SERIES.map((p, i) =>
        h.g.children(
          h.circle.attrs({ cx: `${xAt(i)}`, cy: `${yVal(p.seineValue)}`, r: "3.3", fill: "#d4b06a" }),
          i % 2 === 0 &&
            h.svgText.attrs({ x: `${xAt(i)}`, y: `${H - 14}`, "text-anchor": "middle", fill: "#9aa0a8", "font-size": "9.5" }).children(p.label)
        )
      )
    )
  )
}

const renderBraudelCards = (
  h: PrologueHtml,
  cards: ReadonlyArray<BraudelCard>,
  openSource: (id: string) => typeof PrologueMessage.Type
) =>
  h.div.class("rivalry-grid", "mt-16").children(
    ...cards.map((c) =>
      h.article.class("rivalry-card").children(
        h.div.class("rivalry-top").children(
          h.span.class("milestone-date").children(c.tag),
          h.span.class("rivalry-stat").children("Au ras du quotidien")
        ),
        h.h3.children(c.title),
        h.p.class("essay-p").children(h.strong.children("Le dispositif sur le papier : "), c.technical),
        h.p.class("essay-p").children(h.strong.children("Ce que cela change dans la rue, la boutique et les coffres : "), c.streetImpact),
        SourceChipRow(h, c.sourceIds, openSource)
      )
    )
  )

export const PrologueView = PrologueDef.make({
  init: () => ({}),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(PrologueEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h) => {
    const openSource = (sourceId: string) => PrologueMessage.ClickedSource({ sourceId })
    return h.div.class("page-section").children(
      h.section.class("wrap", "hero").children(
        h.div.class("hero-kicker").children("Dossier 00 · Prologue sur pièces primaires (1716–1797)"),
        h.h1.class("hero-title").children("Avant 1800 : trois naufrages du papier, de la rue Quincampoix à la place Vendôme"),
        h.p.class("hero-lead").children(
          "On ne comprend rien à la Banque de France de 1800 si l'on oublie la mémoire physique des Français du XVIIIe siècle : des pièces d'argent lourdes dans la bourse, des billets qui fondent en une saison, des queues devant des guichets fermés et des rentiers ruinés trois fois en quatre-vingts ans. À chaque fois, pourtant, l'aventure commence bien — puis bascule au moment exact où un État sans impôt et sans crédit met la main sur l'imprimerie."
        ),
        h.div.class("kpi-strip", "mt-16").children(
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Law · Pic réel action / billets"),
            h.span.class("kpi-val").children("10 025 L / 2,36 Mds"),
            h.span.class("kpi-sub").children("511 000 foyers au Visa (1721) · 80 ans de tabou sur le mot « banque »")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Caisse d'Escompte (1776–93)"),
            h.span.class("kpi-val").children("265 M pris par l'État"),
            h.span.class("kpi-sub").children("Prospère à 4 % jusqu'en 1783, vidée par le Trésor puis dissoute")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Assignats · Planche 1792–95"),
            h.span.class("kpi-val").children("8 livres sur 10"),
            h.span.class("kpi-sub").children("~82 % des dépenses imprimées · 45,58 Mds émis · -99,64 % au 19 fév. 1796")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Désert de crédit (1797–1799)"),
            h.span.class("kpi-val").children("Rente 5 % à 7 F"),
            h.span.class("kpi-sub").children("Après les Deux-Tiers : plus personne ne prête à la France")
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. John Law (1716–1720) — Le miracle de deux ans, puis l'avalanche"),
          h.h2.children("Comment un billet plus fiable que les pièces du roi finit en émeute rue Vivienne"),
          h.p.class("section-sub").children(
            "Le trait rouge (les billets) reste sage pendant trente mois (39,5 M L), puis jaillit à la verticale au printemps 1720 : c'est l'instant où Law promet d'échanger n'importe quelle action contre 9 000 livres de papier neuf. Au même moment, les initiés remplissent leurs coffres d'espèces et le change sur Londres s'effondre de 48 à 6 pence."
          )
        ),
        LawChartSvg(h),
        renderBraudelCards(h, BRAUDEL_LAW_CARDS, openSource)
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("2. Caisse d'Escompte (1776–1793) & Assignats (1789–1799)"),
          h.h2.children("Du bon sur les terres du clergé à la famine de 1795 et à la rente à 7 francs"),
          h.p.class("section-sub").children(
            "Sur la courbe dorée du Département de la Seine, on lit toute la vie matérielle de la Révolution : la défiance lente de 1791, la guerre de 1792, le sursaut forcé sous la guillotine fin 1793 (30 l. → 51,50 l.), puis la chute libre dès la fin du Maximum en décembre 1794 — jusqu'au grand feu de la place Vendôme le 19 février 1796."
          )
        ),
        AssignatsChartSvg(h),
        renderBraudelCards(h, BRAUDEL_ASSIGNAT_CARDS, openSource)
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("3. Trois temps longs, une même leçon matérielle"),
          h.h2.children("Ce que ces trois naufrages ont gravé dans le marbre des statuts de 1800")
        ),
        h.div.class("rivalry-grid").children(
          ...THREE_FAILURES.map((row) =>
            h.article.class("rivalry-card").children(
              h.div.class("rivalry-top").children(
                h.span.class("milestone-date").children(row.dates),
                h.span.class("rivalry-stat").children("Faillite du papier")
              ),
              h.h3.children(row.institution),
              h.p.class("essay-p").children(h.strong.children("Pourquoi ça marchait d'abord : "), row.whyItWorked),
              h.p.class("essay-p").children(h.strong.children("Le déclencheur fatal : "), row.fatalTrigger),
              h.p.class("essay-p").children(h.strong.children("Bilan chiffré : "), row.collapseMetric),
              h.p.class("essay-p").children(h.strong.children("Empreinte sur 1800 : "), row.legacy1800),
              SourceChipRow(h, row.sourceIds, openSource)
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("4. Biens nationaux (1790–1799) : la grande bascule foncière au prix réel du métal"),
          h.h2.children("4,7 millions d'hectares changent de mains — 18 ventes passées au crible des quittances"),
          h.p.class("section-sub").children(
            "Tout dépend du calendrier de paiement. En 1790–1791 (12 annuités à 5 %), l'enchère est encore proche du vrai prix — sauf pour qui laisse courir ses annuités et solde en papier fondu de 1795 (19,7 % réel dans le Cher, 2,97 % à Toulouse). En 1796, la loi du 28 ventôse an IV ouvre le vrai jackpot : ventes sans enchères en mandats territoriaux payés entre 4 % et 17 % de leur valeur réelle. Sur ~1,1 million de lots (~8,5 à <10 % du territoire français, Bodinier & Teyssier 2000), la bourgeoisie (8,4 % de la population) rafle ~50 % des surfaces et augmente son patrimoine foncier de moitié ; la paysannerie en prend 35–40 %."
          )
        ),
        h.div.class("kpi-strip").children(
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Terres transférées"),
            h.span.class("kpi-val").children("~4,725 M ha"),
            h.span.class("kpi-sub").children("~1,1 M lots · ~600 000 acquéreurs (~8,5 à <10 % du territoire)")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Part de la bourgeoisie"),
            h.span.class("kpi-val").children("~50 % des surfaces"),
            h.span.class("kpi-sub").children("Pour 8,4 % de la population (+50 % de patrimoine foncier)")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Rabais réel 1795–1796"),
            h.span.class("kpi-val").children("3 % à 20 % du prix"),
            h.span.class("kpi-sub").children("Quittances Cher (19,7 %), Toulouse (2,97 %), Vosges (11,8 %)")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Mises au point critiques"),
            h.span.class("kpi-val").children("Vizille ≠ bien national"),
            h.span.class("kpi-sub").children("Acheté en 1780 (solde purgé en assignats 1793) ; Cluny payé en bons Deux-Tiers")
          )
        ),
        h.div.class("table-scroll", "mt-16").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Date"),
                h.th.children("Bien & département"),
                h.th.children("Acquéreur"),
                h.th.children("Prix nominal"),
                h.th.children("Valeur réelle métal"),
                h.th.children("Régime & note de calcul")
              )
            ),
            h.tbody.children(
              ...BIENS_NATIONAUX.map((r) =>
                h.tr.children(
                  h.td.class("mono").children(r.date),
                  h.td.children(h.strong.children(r.bien), h.br, h.span.class("muted").children(r.dept)),
                  h.td.children(r.acquereur),
                  h.td.class("mono").children(r.prixNominal),
                  h.td.class("mono").children(h.strong.children(r.valeurReelle)),
                  h.td.children(r.regime, " — ", h.span.class("muted").children(r.note))
                )
              )
            )
          )
        ),
        h.p.class("section-sub", "mt-16").children(
          "Mises au point anti-mythe (Analyse 03) : le château de Vizille n'est pas un bien national (Claude Périer l'achète en 1780 pour 1,024 M l., mais purge les 430 000 l. de solde en assignats en 1793) ; le château de Neuilly est une vente privée de panique en assignats (230 000 F papier = ~84 000 F métal en mai 1794, revendu 230 000 F or à Murat en 1804 — presque ×3 réel !) ; le Raincy est loué puis acheté privément par Ouvrard en 1806. Les 18 ventes complètes sont téléchargeables en CSV brut dans archives/series/biens-nationaux-1791-1798.csv."
        ),
        SourceChipRow(h, ["PRE-009", "PRE-007", "PRE-008"], openSource)
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("5. Étude transversale braudélienne (1720–1928)"),
          h.h2.children("Qui gagne et qui perd dans chaque grande crise monétaire ?"),
          h.p.class("section-sub").children(
            "La monnaie n'est jamais neutre : selon que la crise détruit le billet (inflation : 1720, 1795, 1914–1928) ou défend farouchement le métal (déflation / rationnement : 1805, 1871), le même transfert de richesse bascule d'un camp à l'autre — des rentiers et ouvriers vers les débiteurs et propriétaires d'actifs réels, ou inversement."
          )
        ),
        h.div.class("rivalry-grid").children(
          ...CRISIS_WINNERS_LOSERS.map((c) =>
            h.article.class("rivalry-card").children(
              h.div.class("rivalry-top").children(
                h.span.class("milestone-date").children(c.dates),
                h.span.class("rivalry-stat").children("Transfert de richesse")
              ),
              h.h3.children(c.crisis),
              h.p.class("essay-p").children(h.strong.children("Qui gagne : "), c.winners),
              h.p.class("essay-p").children(h.strong.children("Qui perd : "), c.losers),
              h.p.class("essay-p").children(h.strong.children("Au ras du quotidien : "), c.mechanism),
              SourceChipRow(h, c.sourceIds, openSource)
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("6. Pièces primaires & miroirs locaux du Dossier 00"),
          h.h2.children("9 pièces vérifiées (PRE-001 à PRE-009) — cliquables avec miroirs archivés")
        ),
        h.div.class("sources-grid").children(
          ...PROLOGUE_SOURCES.map((s) =>
            h.article
              .class("source-card")
              .on("click", openSource(s.id))
              .children(
                h.div.class("source-card-head").children(
                  h.span.class("source-id").children(s.id),
                  StatusBadge(h, s.status)
                ),
                h.h3.class("source-card-title").children(s.title),
                h.p.class("source-card-cote").children(`${s.date} · ${s.cote}`),
                h.p.class("source-card-summary").children(s.summary)
              )
          )
        )
      )
    )
  }
})
