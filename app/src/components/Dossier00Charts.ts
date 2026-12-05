import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  ASSIGNATS_SERIES,
  BOE_RESTRICTION_SERIES,
  LAW_SERIES
} from "../data/dossier00Content.ts"

/**
 * Graphiques SVG dédiés aux sections du Dossier 00 (1716–1797).
 * Une courbe par section de preuve, calibrée sur les séries vérifiées.
 */

const fmt = (n: number): string => n.toFixed(1)

const C = {
  ink: "#efece4",
  soft: "#c5cbd6",
  muted: "#8b96a8",
  grid: "#232d3f",
  axis: "#3b4a63",
  surface: "#131821",
  surface2: "#1b2230",
  red: "#d95344",
  redSoft: "rgba(217, 83, 68, 0.16)",
  redBright: "#f47b6c",
  gold: "#d8a64d",
  goldSoft: "rgba(216, 166, 77, 0.18)",
  green: "#3db37d",
  greenSoft: "rgba(61, 179, 125, 0.15)",
  blue: "#5c9be0",
  blueSoft: "rgba(92, 155, 224, 0.16)"
} as const

/**
 * Section 1 — Deux banques qui marchaient avant capture fiscale (1716–1718 et 1776–1783)
 */
export const TwoBanksBeforeCaptureSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 820
  const H = 260
  const padT = 46
  const padB = 46
  const plotH = H - padT - padB

  // Panneau A : Banque générale (change Paris–Londres au-dessus du pair 45,3 d.)
  const ax0 = 56
  const aw = 325
  const ayOf = (d: number): number => padT + plotH - ((d - 42) / 8) * plotH
  const fxPts: ReadonlyArray<{ readonly label: string; readonly val: number }> = [
    { label: "Mai 1716", val: 48.0 },
    { label: "Oct. 1716", val: 47.6 },
    { label: "Avr. 1717", val: 47.1 },
    { label: "Déc. 1717", val: 47.4 },
    { label: "Nov. 1718", val: 46.8 }
  ]
  const axOf = (i: number): number => ax0 + (i / (fxPts.length - 1)) * aw

  // Panneau B : Caisse d'Escompte (circulation commerciale à 4 %, 1778–1783)
  const bx0 = 458
  const bw = 325
  const byOf = (m: number): number => padT + plotH - (m / 50) * plotH
  const caisseBars: ReadonlyArray<{ readonly label: string; readonly val: number }> = [
    { label: "1778", val: 1 },
    { label: "1779", val: 7 },
    { label: "1780", val: 15 },
    { label: "1781", val: 24 },
    { label: "1782", val: 33 },
    { label: "1783", val: 42 }
  ]

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Stabilité du change sous la Banque générale (1716–1718) et essor des billets de la Caisse d'Escompte (1778–1783)"
    })
    .children(
      // Titres de panneaux
      h.svgText
        .attrs({
          x: fmt(ax0),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("Banque générale (1716–1718) : change Paris–Londres"),
      h.svgText
        .attrs({
          x: fmt(bx0),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("Caisse d'Escompte (1778–1783) : billets à 4 %"),

      // Grille A
      ...[42, 44, 46, 48, 50].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(ax0),
            y1: fmt(ayOf(v)),
            x2: fmt(ax0 + aw),
            y2: fmt(ayOf(v)),
            stroke: C.grid,
            "stroke-dasharray": "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(ax0 - 8),
              y: fmt(ayOf(v) + 3.5),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${v} d.`)
        )
      ),
      // Ligne du pair (45,33 d.)
      h.line.attrs({
        x1: fmt(ax0),
        y1: fmt(ayOf(45.33)),
        x2: fmt(ax0 + aw),
        y2: fmt(ayOf(45.33)),
        stroke: C.gold,
        "stroke-dasharray": "4 3",
        "stroke-width": "1.2"
      }),
      h.svgText
        .attrs({
          x: fmt(ax0 + aw),
          y: fmt(ayOf(45.33) - 5),
          "text-anchor": "end",
          fill: C.gold,
          "font-size": "9",
          "font-family": "var(--mono)"
        })
        .children("Pair métallique : 45,3 d."),
      h.polyline.attrs({
        points: fxPts.map((p, i) => `${fmt(axOf(i))},${fmt(ayOf(p.val))}`).join(" "),
        fill: "none",
        stroke: C.green,
        "stroke-width": "2.4"
      }),
      ...fxPts.map((p, i) =>
        h.g
          .class("svg-year-group")
          .on("click", onOpenSource("PRE-002"))
          .children(
            h.circle.attrs({
              cx: fmt(axOf(i)),
              cy: fmt(ayOf(p.val)),
              r: "4",
              fill: C.green,
              stroke: C.surface,
              "stroke-width": "1.2"
            }),
            h.svgText
              .attrs({
                x: fmt(axOf(i)),
                y: fmt(ayOf(p.val) - 9),
                "text-anchor": "middle",
                fill: C.green,
                "font-size": "9",
                "font-family": "var(--mono)"
              })
              .children(p.val.toFixed(1)),
            h.svgText
              .attrs({
                x: fmt(axOf(i)),
                y: fmt(padT + plotH + 18),
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9",
                "font-family": "var(--mono)"
              })
              .children(p.label)
          )
      ),
      h.svgText
        .attrs({
          x: fmt(ax0),
          y: fmt(H - 10),
          fill: C.soft,
          "font-size": "9.5",
          "font-family": "var(--sans)"
        })
        .children("Circulation nette contenue à 39,5 M L fin 1718 (encaisse 50 %)."),

      // Grille B
      ...[0, 10, 20, 30, 40, 50].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(bx0),
            y1: fmt(byOf(v)),
            x2: fmt(bx0 + bw),
            y2: fmt(byOf(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(bx0 - 8),
              y: fmt(byOf(v) + 3.5),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${v} M`)
        )
      ),
      ...caisseBars.map((b, i) => {
        const slot = bw / caisseBars.length
        const x = bx0 + i * slot + slot * 0.2
        const barW = slot * 0.6
        const y = byOf(b.val)
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("PRE-005"))
          .children(
            h.rect.attrs({
              x: fmt(x),
              y: fmt(y),
              width: fmt(barW),
              height: fmt(Math.max(2, padT + plotH - y)),
              rx: "2",
              fill: C.blue
            }),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(y - 6),
                "text-anchor": "middle",
                fill: C.blue,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(b.label === "1783" ? ">40 M" : `${b.val} M`),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(padT + plotH + 18),
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(b.label)
          )
      }),
      h.svgText
        .attrs({
          x: fmt(bx0),
          y: fmt(H - 10),
          fill: C.soft,
          "font-size": "9.5",
          "font-family": "var(--sans)"
        })
        .children("Escompte commercial convertible à vue avant l'avance secrète d'août 1783.")
    )
}

/**
 * Section 3 — Le plancher : billets de la Banque royale et cours de l'action (1716–1721)
 */
export const LawPlancherChartSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 820
  const H = 370
  const padL = 64
  const padR = 26
  const plotW = W - padL - padR

  const topT = 34
  const topH = 128
  const botT = 204
  const botH = 120

  const n = LAW_SERIES.length
  const xOf = (i: number): number => padL + (i / (n - 1)) * plotW
  const yNotes = (m: number): number => topT + topH - (m / 2500) * topH
  const yShare = (l: number): number => botT + botH - (l / 11000) * botH

  const idxMarch = LAW_SERIES.findIndex((p) => p.date === "1720-03")
  const idxMay = LAW_SERIES.findIndex((p) => p.date === "1720-05")

  const notesLine = LAW_SERIES.map((p, i) => `${fmt(xOf(i))},${fmt(yNotes(p.notesM))}`).join(" ")
  const sharePts = LAW_SERIES.map((p, i) => ({ p, i })).filter((x) => x.p.shareL !== undefined)
  const shareLine = sharePts
    .map((x) => `${fmt(xOf(x.i))},${fmt(yShare(x.p.shareL!))}`)
    .join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Stock net de billets de la Banque royale et cours de l'action Compagnie des Indes de 1716 à 1721"
    })
    .children(
      // Titre panneau haut
      h.svgText
        .attrs({
          x: fmt(padL),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("A. Stock net de billets en circulation (millions de livres)"),

      ...[0, 500, 1000, 1500, 2000, 2500].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yNotes(v)),
            x2: fmt(W - padR),
            y2: fmt(yNotes(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yNotes(v) + 3.5),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${v}`)
        )
      ),

      // Repères verticaux 5 mars et 21 mai 1720
      idxMarch >= 0 &&
        h.line.attrs({
          x1: fmt(xOf(idxMarch)),
          y1: fmt(topT),
          x2: fmt(xOf(idxMarch)),
          y2: fmt(botT + botH),
          stroke: C.gold,
          "stroke-dasharray": "4 3",
          "stroke-width": "1.2"
        }),
      idxMay >= 0 &&
        h.line.attrs({
          x1: fmt(xOf(idxMay)),
          y1: fmt(topT),
          x2: fmt(xOf(idxMay)),
          y2: fmt(botT + botH),
          stroke: C.redBright,
          "stroke-dasharray": "4 3",
          "stroke-width": "1.2"
        }),
      idxMarch >= 0 &&
        h.svgText
          .attrs({
            x: fmt(xOf(idxMarch) - 5),
            y: fmt(topT + 12),
            "text-anchor": "end",
            fill: C.gold,
            "font-size": "9.5",
            "font-family": "var(--sans)"
          })
          .children("5 mars : plancher 9 000 L"),
      idxMay >= 0 &&
        h.svgText
          .attrs({
            x: fmt(xOf(idxMay) + 5),
            y: fmt(topT + 12),
            "text-anchor": "start",
            fill: C.redBright,
            "font-size": "9.5",
            "font-family": "var(--sans)"
          })
          .children("21 mai : arrêt (-50 %)"),

      // Courbe billets
      h.polyline.attrs({
        points: notesLine,
        fill: "none",
        stroke: C.red,
        "stroke-width": "2.4"
      }),
      ...LAW_SERIES.map((p, i) => {
        const showVal =
          p.date === "1718-12" ||
          p.date === "1720-03" ||
          p.date === "1720-04" ||
          p.date === "1720-06"
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("PRE-002"))
          .children(
            h.circle.attrs({
              cx: fmt(xOf(i)),
              cy: fmt(yNotes(p.notesM)),
              r: showVal ? "4" : "2.8",
              fill: C.red
            }),
            showVal &&
              h.svgText
                .attrs({
                  x: fmt(xOf(i)),
                  y: fmt(yNotes(p.notesM) - 8),
                  "text-anchor": "middle",
                  fill: C.redBright,
                  "font-size": "9",
                  "font-family": "var(--mono)"
                })
                .children(p.notesM >= 1000 ? `${Math.round(p.notesM)}` : `${p.notesM}`)
          )
      }),

      // Titre panneau bas
      h.svgText
        .attrs({
          x: fmt(padL),
          y: fmt(botT - 12),
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("B. Cours de l'action Compagnie des Indes (livres tournois, pic attesté 10 100 L)"),

      ...[0, 3000, 6000, 9000, 11000].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yShare(v)),
            x2: fmt(W - padR),
            y2: fmt(yShare(v)),
            stroke: v === 0 ? C.axis : v === 9000 ? C.gold : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4",
            opacity: v === 9000 ? "0.8" : "1"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yShare(v) + 3.5),
              "text-anchor": "end",
              fill: v === 9000 ? C.gold : C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${v}`)
        )
      ),
      h.polyline.attrs({
        points: shareLine,
        fill: "none",
        stroke: C.gold,
        "stroke-width": "2.4"
      }),
      ...sharePts.map(({ p, i }) => {
        const showVal = p.date === "1719-12" || p.date === "1720-05" || p.date === "1721-01"
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("PRE-003"))
          .children(
            h.circle.attrs({
              cx: fmt(xOf(i)),
              cy: fmt(yShare(p.shareL!)),
              r: showVal ? "4" : "2.8",
              fill: C.gold
            }),
            showVal &&
              h.svgText
                .attrs({
                  x: fmt(xOf(i)),
                  y: fmt(yShare(p.shareL!) - 8),
                  "text-anchor": p.date === "1721-01" ? "end" : "middle",
                  fill: C.gold,
                  "font-size": "9",
                  "font-family": "var(--mono)"
                })
                .children(`${p.shareL} L`)
          )
      }),

      // Axe X
      ...LAW_SERIES.filter((_, i) => i === 0 || i === 2 || i === 5 || i === 7 || i === 9 || i === 11 || i === 14 || i === 17).map(
        (p) => {
          const i = LAW_SERIES.indexOf(p)
          return h.svgText
            .attrs({
              x: fmt(xOf(i)),
              y: fmt(botT + botH + 22),
              "text-anchor": i === 0 ? "start" : i === n - 1 ? "end" : "middle",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(p.label)
        }
      )
    )
}

/**
 * Section 4 — La saignée : engagements cumulés de la Caisse d'Escompte sur l'État (1783–1793)
 */
export const CaisseEscompteCaptureSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 820
  const H = 265
  const padL = 62
  const padR = 30
  const padT = 36
  const padB = 56
  const plotW = W - padL - padR
  const plotH = H - padT - padB

  const steps: ReadonlyArray<{
    readonly date: string
    readonly totalM: number
    readonly addedLabel: string
    readonly detail: string
    readonly color: string
  }> = [
    { date: "Août 1783", totalM: 6, addedLabel: "6 M", detail: "Avance secrète", color: C.gold },
    { date: "Fév. 1787", totalM: 70, addedLabel: "70 M", detail: "Dépôt du capital", color: C.gold },
    { date: "Août 1788", totalM: 95, addedLabel: "+25 M", detail: "Cours forcé", color: C.red },
    { date: "Avr. 1789", totalM: 185, addedLabel: "+90 M", detail: "Secours au Trésor", color: C.red },
    { date: "Fin 1789", totalM: 265, addedLabel: "+80 M (265 M)", detail: "Bilan d'Allarde", color: C.redBright }
  ]

  const yOf = (v: number): number => padT + plotH - (v / 280) * plotH
  const slot = plotW / steps.length

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Progression des engagements cumulés de la Caisse d'Escompte sur le Trésor royal entre 1783 et 1789"
    })
    .children(
      ...[0, 70, 140, 210, 280].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yOf(v)),
            x2: fmt(W - padR),
            y2: fmt(yOf(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yOf(v) + 3.5),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${v} M`)
        )
      ),
      ...steps.map((s, i) => {
        const x = padL + i * slot + slot * 0.22
        const barW = slot * 0.56
        const y = yOf(s.totalM)
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("PRE-005"))
          .children(
            h.rect.attrs({
              x: fmt(x),
              y: fmt(y),
              width: fmt(barW),
              height: fmt(Math.max(4, padT + plotH - y)),
              rx: "3",
              fill: s.color
            }),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(y - 8),
                "text-anchor": "middle",
                fill: C.ink,
                "font-size": "10",
                "font-weight": "600",
                "font-family": "var(--mono)"
              })
              .children(s.addedLabel),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(padT + plotH + 18),
                "text-anchor": "middle",
                fill: C.ink,
                "font-size": "10",
                "font-family": "var(--mono)"
              })
              .children(s.date),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(padT + plotH + 34),
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9.5",
                "font-family": "var(--sans)"
              })
              .children(s.detail)
          )
      }),
      h.svgText
        .attrs({
          x: fmt(padL),
          y: fmt(H - 6),
          fill: C.soft,
          "font-size": "9.5",
          "font-family": "var(--sans)"
        })
        .children(
          "Suppression définitive par décret du 24 août 1793 (Archives parlementaires t. LXXII, p. 701)."
        )
    )
}

/**
 * Section 5 — Les assignats : valeur métallique dans la Seine et émissions cumulées (1789–1796)
 */
export const AssignatsDepreciationChartSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 820
  const H = 365
  const padL = 62
  const padR = 26
  const plotW = W - padL - padR

  const active = ASSIGNATS_SERIES.filter((p) => p.date <= "1796-02")
  const n = active.length
  const xOf = (i: number): number => padL + (i / (n - 1)) * plotW

  const topT = 34
  const topH = 128
  const botT = 204
  const botH = 114

  const yVal = (v: number): number => topT + topH - (v / 100) * topH
  const yIss = (bn: number): number => botT + botH - (bn / 50) * botH

  const idxMax = active.findIndex((p) => p.date === "1793-12")
  const idxEndMax = active.findIndex((p) => p.date === "1794-12")

  const valLine = active.map((p, i) => `${fmt(xOf(i))},${fmt(yVal(p.seineValue))}`).join(" ")
  const issLine = active.map((p, i) => `${fmt(xOf(i))},${fmt(yIss(p.issuedBn))}`).join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Valeur métallique de 100 livres d'assignats dans la Seine et émissions cumulées en milliards de francs (1789–1796)"
    })
    .children(
      // Bande Maximum (oct. 1793 – déc. 1794)
      idxMax >= 0 &&
        idxEndMax >= 0 &&
        h.rect.attrs({
          x: fmt(xOf(idxMax - 1)),
          y: fmt(topT),
          width: fmt(xOf(idxEndMax) - xOf(idxMax - 1)),
          height: fmt(topH),
          fill: C.goldSoft
        }),
      idxMax >= 0 &&
        h.svgText
          .attrs({
            x: fmt(xOf(idxMax)),
            y: fmt(topT + 14),
            "text-anchor": "middle",
            fill: C.gold,
            "font-size": "9.5",
            "font-family": "var(--sans)"
          })
          .children("Maximum : rebond 51,5 l."),

      // Panneau A
      h.svgText
        .attrs({
          x: fmt(padL),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("A. Valeur métallique de 100 livres d'assignats (tableau de la Seine)"),

      ...[0, 25, 50, 75, 100].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yVal(v)),
            x2: fmt(W - padR),
            y2: fmt(yVal(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yVal(v) + 3.5),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${v} l.`)
        )
      ),
      h.polyline.attrs({
        points: valLine,
        fill: "none",
        stroke: C.blue,
        "stroke-width": "2.4"
      }),
      ...active.map((p, i) => {
        const show =
          p.date === "1789-12" ||
          p.date === "1791-12" ||
          p.date === "1793-12" ||
          p.date === "1796-02"
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("PRE-007"))
          .children(
            h.circle.attrs({
              cx: fmt(xOf(i)),
              cy: fmt(yVal(p.seineValue)),
              r: show ? "4" : "2.6",
              fill: p.date === "1796-02" ? C.redBright : C.blue
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(p.date === "1796-02" ? xOf(i) - 4 : xOf(i)),
                  y: fmt(
                    p.date === "1796-02"
                      ? yVal(p.seineValue) - 10
                      : yVal(p.seineValue) - 8
                  ),
                  "text-anchor": p.date === "1796-02" ? "end" : "middle",
                  fill: p.date === "1796-02" ? C.redBright : C.blue,
                  "font-size": "9.5",
                  "font-family": "var(--mono)"
                })
                .children(
                  p.date === "1796-02" ? "0,36 l. (-99,6 %)" : `${p.seineValue} l.`
                )
          )
      }),

      // Panneau B
      h.svgText
        .attrs({
          x: fmt(padL),
          y: fmt(botT - 12),
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("B. Émissions cumulées d'assignats (milliards de francs)"),

      ...[0, 10, 20, 30, 40, 50].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yIss(v)),
            x2: fmt(W - padR),
            y2: fmt(yIss(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yIss(v) + 3.5),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${v} Md`)
        )
      ),
      h.polyline.attrs({
        points: issLine,
        fill: "none",
        stroke: C.red,
        "stroke-width": "2.4"
      }),
      ...active.map((p, i) => {
        const show = p.date === "1790-09" || p.date === "1794-12" || p.date === "1796-02"
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("PRE-007"))
          .children(
            h.circle.attrs({
              cx: fmt(xOf(i)),
              cy: fmt(yIss(p.issuedBn)),
              r: show ? "4" : "2.6",
              fill: C.red
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(p.date === "1796-02" ? xOf(i) - 4 : xOf(i)),
                  y: fmt(yIss(p.issuedBn) - 8),
                  "text-anchor": p.date === "1796-02" ? "end" : "middle",
                  fill: C.redBright,
                  "font-size": "9.5",
                  "font-family": "var(--mono)"
                })
                .children(`${p.issuedBn} Mds`)
          )
      }),

      // Axe X
      ...active
        .filter((_, i) => i === 0 || i === 2 || i === 4 || i === 6 || i === 8 || i === 10 || i === 12 || i === n - 1)
        .map((p) => {
          const i = active.indexOf(p)
          return h.svgText
            .attrs({
              x: fmt(xOf(i)),
              y: fmt(botT + botH + 22),
              "text-anchor": i === 0 ? "start" : i === n - 1 ? "end" : "middle",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(p.label)
        })
    )
}

/**
 * Section 6 — Contre-champ Banque d'Angleterre (1793–1821)
 */
export const BoeRestrictionChartSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 820
  const H = 370
  const padL = 62
  const padR = 54
  const plotW = W - padL - padR

  const xOf = (yr: number): number => padL + ((yr - 1793) / (1821 - 1793)) * plotW

  const topT = 36
  const topH = 124
  const botT = 206
  const botH = 114

  const yNotes = (m: number): number => topT + topH - (m / 30) * topH
  const yDebt = (m: number): number => botT + botH - (m / 950) * botH
  const yConsols = (pct: number): number => botT + botH - ((pct - 3) / 4) * botH

  const notesLine = BOE_RESTRICTION_SERIES.map(
    (p) => `${fmt(xOf(p.year))},${fmt(yNotes(p.notesM))}`
  ).join(" ")
  const bullionLine = BOE_RESTRICTION_SERIES.map(
    (p) => `${fmt(xOf(p.year))},${fmt(yNotes(p.bullionM))}`
  ).join(" ")
  const debtLine = BOE_RESTRICTION_SERIES.map(
    (p) => `${fmt(xOf(p.year))},${fmt(yDebt(p.debtM))}`
  ).join(" ")
  const consolsLine = BOE_RESTRICTION_SERIES.map(
    (p) => `${fmt(xOf(p.year))},${fmt(yConsols(p.consolsPct))}`
  ).join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Billets et encaisse or de la Banque d'Angleterre, dette publique britannique et rendement des Consols 3 % de 1793 à 1821"
    })
    .children(
      // Zone d'inconvertibilité 1797–1821
      h.rect.attrs({
        x: fmt(xOf(1797)),
        y: fmt(topT),
        width: fmt(xOf(1821) - xOf(1797)),
        height: fmt(topH),
        fill: C.blueSoft,
        opacity: "0.35"
      }),
      h.svgText
        .attrs({
          x: fmt(xOf(1809)),
          y: fmt(topT + 14),
          "text-anchor": "middle",
          fill: C.soft,
          "font-size": "9.5",
          "font-family": "var(--sans)"
        })
        .children("Bank Restriction Act : 24 ans d'inconvertibilité (1797–1821)"),

      // Panneau A
      h.svgText
        .attrs({
          x: fmt(padL),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("A. Billets BoE en circulation (bleu) et encaisse or (or), en millions £"),

      ...[0, 10, 20, 30].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yNotes(v)),
            x2: fmt(W - padR),
            y2: fmt(yNotes(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yNotes(v) + 3.5),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`£${v} M`)
        )
      ),
      h.polyline.attrs({
        points: notesLine,
        fill: "none",
        stroke: C.blue,
        "stroke-width": "2.4"
      }),
      h.polyline.attrs({
        points: bullionLine,
        fill: "none",
        stroke: C.gold,
        "stroke-width": "2.2"
      }),
      ...BOE_RESTRICTION_SERIES.map((p) => {
        const show = p.year === 1797 || p.year === 1815 || p.year === 1821
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("BF-027"))
          .children(
            h.circle.attrs({
              cx: fmt(xOf(p.year)),
              cy: fmt(yNotes(p.notesM)),
              r: show ? "4" : "2.6",
              fill: C.blue
            }),
            h.circle.attrs({
              cx: fmt(xOf(p.year)),
              cy: fmt(yNotes(p.bullionM)),
              r: show ? "4" : "2.6",
              fill: C.gold
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(xOf(p.year)),
                  y: fmt(yNotes(p.notesM) - 8),
                  "text-anchor": p.year === 1821 ? "end" : "middle",
                  fill: C.blue,
                  "font-size": "9",
                  "font-family": "var(--mono)"
                })
                .children(`£${p.notesM} M`),
            show &&
              h.svgText
                .attrs({
                  x: fmt(xOf(p.year)),
                  y: fmt(yNotes(p.bullionM) + 14),
                  "text-anchor": p.year === 1821 ? "end" : "middle",
                  fill: C.gold,
                  "font-size": "9",
                  "font-family": "var(--mono)"
                })
                .children(`${p.coverPct} % or`)
          )
      }),

      // Panneau B
      h.svgText
        .attrs({
          x: fmt(padL),
          y: fmt(botT - 12),
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("B. Dette publique UK (£M, vert) et rendement des Consols 3 % (rouge, droite)"),

      ...[0, 300, 600, 900].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yDebt(v)),
            x2: fmt(W - padR),
            y2: fmt(yDebt(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yDebt(v) + 3.5),
              "text-anchor": "end",
              fill: C.green,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`£${v} M`)
        )
      ),
      ...[3, 4, 5, 6, 7].map((r) =>
        h.svgText
          .attrs({
            x: fmt(W - padR + 8),
            y: fmt(yConsols(r) + 3.5),
            "text-anchor": "start",
            fill: C.redBright,
            "font-size": "9.5",
            "font-family": "var(--mono)"
          })
          .children(`${r} %`)
      ),
      h.polyline.attrs({
        points: debtLine,
        fill: "none",
        stroke: C.green,
        "stroke-width": "2.4"
      }),
      h.polyline.attrs({
        points: consolsLine,
        fill: "none",
        stroke: C.redBright,
        "stroke-width": "2.0",
        "stroke-dasharray": "5 3"
      }),
      ...BOE_RESTRICTION_SERIES.filter(
        (p) => p.year === 1797 || p.year === 1815 || p.year === 1821
      ).map((p) =>
        h.g
          .class("svg-year-group")
          .on("click", onOpenSource("BF-027"))
          .children(
            h.circle.attrs({
              cx: fmt(xOf(p.year)),
              cy: fmt(yDebt(p.debtM)),
              r: "4",
              fill: C.green
            }),
            h.svgText
              .attrs({
                x: fmt(xOf(p.year)),
                y: fmt(yDebt(p.debtM) - 8),
                "text-anchor": p.year === 1821 ? "end" : "middle",
                fill: C.green,
                "font-size": "9",
                "font-family": "var(--mono)"
              })
              .children(`£${Math.round(p.debtM)} M`)
          )
      ),

      // Axe X
      ...[1793, 1797, 1800, 1805, 1810, 1815, 1819, 1821].map((yr) =>
        h.svgText
          .attrs({
            x: fmt(xOf(yr)),
            y: fmt(botT + botH + 22),
            "text-anchor": "middle",
            fill: C.muted,
            "font-size": "9.5",
            "font-family": "var(--mono)"
          })
          .children(String(yr))
      )
    )
}
