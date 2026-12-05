import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  ASSIGNATS_SERIES,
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
        h.h1.class("hero-title").children("Pourquoi la première banque (Law), la Caisse d'Escompte et les Assignats ont tous failli"),
        h.p.class("hero-lead").children(
          "Avant la Banque de France de 1800, la France fait trois fois naufrage avec le papier-monnaie en quatre-vingts ans. En ouvrant les textes primaires (lettres patentes de 1716, Dutot 1738, Archives parlementaires 1790, Tableau de la Seine 1797, Courtois 1877), un même mécanisme saute aux yeux : les deux premières banques ont brillamment fonctionné tant qu'elles sont restées séparées du déficit de l'État — et toutes trois sont mortes dès que la création monétaire est devenue le budget de dernier recours d'un État privé d'impôt et de crédit."
        ),
        h.div.class("kpi-strip", "mt-16").children(
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Law · Pic réel action / billets"),
            h.span.class("kpi-val").children("10 025 L / 2,36 Mds"),
            h.span.class("kpi-sub").children("511 000 déposants au Visa (1721) · 80 ans de tabou sur « banque »")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Caisse d'Escompte (1776–93)"),
            h.span.class("kpi-val").children("265 M prêtés à l'État"),
            h.span.class("kpi-sub").children("Succès à 4 % jusqu'en 1783, vidée par le Trésor puis dissoute en 1793")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Assignats · Planche 1792–95"),
            h.span.class("kpi-val").children("~82 % des dépenses"),
            h.span.class("kpi-sub").children("45,58 Mds émis au 19 fév. 1796 · 100 l. = 0,3625 l. (-99,64 %)")
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Épilogue (30 sept. 1797 – 1799)"),
            h.span.class("kpi-val").children("Rente 5 % à 7 F"),
            h.span.class("kpi-sub").children("Deux-Tiers + déflation métallique : matrice directe de 1800")
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. John Law (1716–1720) — Pourquoi la première banque a réussi, puis explosé"),
          h.h2.children("De la Banque générale prudente (39,5 M L) au piège du prix plancher à 9 000 L"),
          h.p.class("section-sub").children(
            "Correction sur pièces (Yale ICF / Velde / Murphy) : l'action de la Compagnie des Indes a culminé à 10 025–10 100 L (déc. 1719–janv. 1720), pas 18 000 L. Le vrai déclencheur de l'explosion des billets est l'arrêt du 5 mars 1720 garantissant un rachat illimité de l'action à 9 000 L en billets neufs (+792 M L en un seul mois d'avril), suivi de l'arrêt suicidaire du 21 mai (-50 %) et des 16 étouffés de la rue Vivienne (17 juillet)."
          )
        ),
        LawChartSvg(h),
        SourceChipRow(h, ["PRE-001", "PRE-002", "PRE-003", "PRE-004"], openSource)
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("2. Caisse d'Escompte (1776–1793) & Assignats (1789–1799)"),
          h.h2.children("D'un bon hypothécaire à 5 % à la première hyperinflation moderne (-99,64 %)"),
          h.p.class("section-sub").children(
            "Notez sur la courbe officielle du Département de la Seine le « rebond terroriste » du Maximum fin 1793 (30 l. → 51,50 l.) puis la chute verticale dès l'abolition du Maximum le 24 décembre 1794 — jusqu'au bris des planches place Vendôme le 19 février 1796, suivi des mandats territoriaux (~1 %) et de la banqueroute des Deux-Tiers (30 sept. 1797)."
          )
        ),
        AssignatsChartSvg(h),
        SourceChipRow(h, ["PRE-005", "PRE-006", "PRE-007", "PRE-008"], openSource)
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("3. Mécanisme comparé des trois naufrages (1716–1797)"),
          h.h2.children("Trois expériences distinctes, une seule cause structurelle — et sa trace dans les statuts de 1800")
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
          h.div.class("kicker").children("4. Pièces primaires & miroirs locaux du Dossier 00"),
          h.h2.children("8 pièces vérifiées (PRE-001 à PRE-008) — cliquables avec miroirs archivés")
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
