import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { AnnualPoint, LrAuditSlice } from "../framework/types.ts"

/**
 * Graphiques SVG dédiés aux sections du Dossier 01 (1796–1945).
 * Une courbe par section, calibrée sur les séries primaires vérifiées.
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
 * Section 1 — Actions libérées et rémunérées contre plafond statutaire (1800–1808)
 * Sources : BF-001, BF-002, BF-003, BF-019, BF-030 (contrôle primaire analyses/16).
 */
export const SharesIssuedVsPaidChartSvg = <M>(
  h: Html.H<M>
): View.Content<M, never> => {
  const rows = [
    { label: "An VIII", year: "1800", cap: 30000, paid: 7590, publicPart: 5000 },
    { label: "An IX", year: "1801", cap: 30000, paid: 15000, publicPart: 5000 },
    { label: "An X", year: "1802", cap: 30000, paid: 30000, publicPart: 5000 },
    { label: "An XI", year: "1803", cap: 30000, paid: 30000, publicPart: 5000 },
    { label: "An XII", year: "1804", cap: 45000, paid: 34839, publicPart: 0 },
    { label: "An XIII", year: "1805", cap: 45000, paid: 44841, publicPart: 0 },
    { label: "1806", year: "1806", cap: 90000, paid: 45000, publicPart: 0 },
    { label: "1807", year: "1807", cap: 90000, paid: 45000, publicPart: 0 },
    { label: "1808", year: "1808", cap: 90000, paid: 67965, publicPart: 0 }
  ]

  const W = 820
  const H = 300
  const padL = 62
  const padR = 26
  const padT = 34
  const padB = 54
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const maxY = 95000
  const step = plotW / rows.length
  const yOf = (v: number): number => padT + plotH - (v / maxY) * plotH

  const capPath = rows
    .map((r, i) => {
      const x1 = padL + i * step + 6
      const x2 = padL + (i + 1) * step - 6
      const y = yOf(r.cap)
      return i === 0
        ? `M ${fmt(x1)} ${fmt(y)} L ${fmt(x2)} ${fmt(y)}`
        : `L ${fmt(x1)} ${fmt(y)} L ${fmt(x2)} ${fmt(y)}`
    })
    .join(" ")

  const ticks = [0, 30000, 45000, 60000, 90000]

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Nombre d'actions rémunérées au dividende comparé au plafond statutaire de 1800 à 1808"
    })
    .children(
      ...ticks.map((t) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yOf(t)),
            x2: fmt(W - padR),
            y2: fmt(yOf(t)),
            stroke: t === 0 ? C.axis : C.grid,
            "stroke-dasharray": t === 0 ? "" : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yOf(t) + 4),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "10.5",
              "font-family": "var(--mono)"
            })
            .children(t === 0 ? "0" : `${t / 1000} k`)
        )
      ),
      h.path.attrs({
        d: capPath,
        fill: "none",
        stroke: C.muted,
        "stroke-width": "2",
        "stroke-dasharray": "6 4"
      }),
      ...rows.map((r, i) => {
        const cx = padL + i * step + step / 2
        const barW = Math.min(36, step * 0.52)
        const totalH = (r.paid / maxY) * plotH
        const totalY = yOf(r.paid)
        const pubH = r.publicPart > 0 ? (r.publicPart / maxY) * plotH : 0
        return h.g.children(
          h.rect.attrs({
            x: fmt(cx - barW / 2),
            y: fmt(totalY),
            width: fmt(barW),
            height: fmt(totalH),
            rx: "2",
            fill: C.blue
          }),
          r.publicPart > 0 &&
            h.rect.attrs({
              x: fmt(cx - barW / 2),
              y: fmt(padT + plotH - pubH),
              width: fmt(barW),
              height: fmt(pubH),
              rx: "2",
              fill: C.gold
            }),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(totalY - 6),
              "text-anchor": "middle",
              fill: C.ink,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(
              r.paid >= 10000
                ? `${(r.paid / 1000).toFixed(1).replace(".", ",")}k`
                : "7 590"
            ),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 17),
              "text-anchor": "middle",
              fill: C.soft,
              "font-size": "10.5",
              "font-family": "var(--sans)"
            })
            .children(r.label),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 31),
              "text-anchor": "middle",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(r.year)
        )
      }),
      // Légende haute
      h.g.children(
        h.line.attrs({
          x1: fmt(padL),
          y1: "14",
          x2: fmt(padL + 22),
          y2: "14",
          stroke: C.muted,
          "stroke-width": "2",
          "stroke-dasharray": "5 3"
        }),
        h.svgText
          .attrs({
            x: fmt(padL + 28),
            y: "18",
            fill: C.soft,
            "font-size": "10.5",
            "font-family": "var(--sans)"
          })
          .children("Plafond statutaire"),
        h.rect.attrs({
          x: fmt(padL + 150),
          y: "9",
          width: "12",
          height: "10",
          rx: "2",
          fill: C.blue
        }),
        h.svgText
          .attrs({
            x: fmt(padL + 168),
            y: "18",
            fill: C.soft,
            "font-size": "10.5",
            "font-family": "var(--sans)"
          })
          .children("Actions rémunérées au dividende"),
        h.rect.attrs({
          x: fmt(padL + 370),
          y: "9",
          width: "12",
          height: "10",
          rx: "2",
          fill: C.gold
        }),
        h.svgText
          .attrs({
            x: fmt(padL + 388),
            y: "18",
            fill: C.gold,
            "font-size": "10.5",
            "font-family": "var(--sans)"
          })
          .children("Dont 5 000 actions Caisse d'amortissement (1800–1803)")
      )
    )
}

/**
 * Section 3 — Encaisse métallique et escomptes (1803–1806)
 * Deux panneaux côte à côte : volumes annuels (M F) et plancher d'encaisse (M F).
 * Aucun ratio « 66x » erroné.
 */
export const Crisis1805ChartSvg = <M>(
  h: Html.H<M>
): View.Content<M, never> => {
  const rows = [
    {
      label: "An XI",
      year: "1803",
      discounts: 510.9,
      treasury: 132.0,
      specieMin: 6.0,
      specieMax: 18.0,
      notesMax: 58.0
    },
    {
      label: "An XII",
      year: "1804",
      discounts: 503.3,
      treasury: 175.7,
      specieMin: 5.0,
      specieMax: 25.0,
      notesMax: 70.0
    },
    {
      label: "An XIII",
      year: "1805",
      discounts: 630.9,
      treasury: 274.3,
      specieMin: 1.2,
      specieMax: 24.0,
      notesMax: 79.0
    },
    {
      label: "An XIV–06",
      year: "1806",
      discounts: 320.4,
      treasury: 230.2,
      specieMin: 1.0,
      specieMax: 68.0,
      notesMax: 80.0
    }
  ]

  const W = 820
  const H = 305
  const padT = 40
  const padB = 52
  const plotH = H - padT - padB

  // Panneau gauche : Escomptes & avances (0..700 M)
  const Lx0 = 56
  const Lw = 340
  const Lstep = Lw / rows.length
  const yLeft = (v: number): number => padT + plotH - (v / 700) * plotH

  // Panneau droit : Encaisse (min..max) et billets max (0..90 M)
  const Rx0 = 466
  const Rw = 330
  const Rstep = Rw / rows.length
  const yRight = (v: number): number => padT + plotH - (v / 90) * plotH

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Escomptes commerciaux, avances au Trésor, encaisse métallique et billets de 1803 à 1806"
    })
    .children(
      // Titres des panneaux
      h.svgText
        .attrs({
          x: fmt(Lx0),
          y: "18",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("A. Volumes annuels d'escomptes et d'avances (M F)"),
      h.svgText
        .attrs({
          x: fmt(Rx0),
          y: "18",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("B. Fourchette d'encaisse métallique et billets (M F)"),

      // Grille gauche
      ...[0, 200, 400, 600].map((t) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(Lx0),
            y1: fmt(yLeft(t)),
            x2: fmt(Lx0 + Lw),
            y2: fmt(yLeft(t)),
            stroke: t === 0 ? C.axis : C.grid,
            "stroke-dasharray": t === 0 ? "" : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(Lx0 - 8),
              y: fmt(yLeft(t) + 4),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${t}`)
        )
      ),
      // Barres gauche
      ...rows.map((r, i) => {
        const cx = Lx0 + i * Lstep + Lstep / 2
        const bw = 22
        return h.g.children(
          h.rect.attrs({
            x: fmt(cx - bw - 2),
            y: fmt(yLeft(r.discounts)),
            width: fmt(bw),
            height: fmt((r.discounts / 700) * plotH),
            rx: "2",
            fill: C.blue
          }),
          h.rect.attrs({
            x: fmt(cx + 2),
            y: fmt(yLeft(r.treasury)),
            width: fmt(bw),
            height: fmt((r.treasury / 700) * plotH),
            rx: "2",
            fill: C.red
          }),
          h.svgText
            .attrs({
              x: fmt(cx - bw / 2 - 2),
              y: fmt(yLeft(r.discounts) - 5),
              "text-anchor": "middle",
              fill: C.blue,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${Math.round(r.discounts)}`),
          h.svgText
            .attrs({
              x: fmt(cx + bw / 2 + 2),
              y: fmt(yLeft(r.treasury) - 5),
              "text-anchor": "middle",
              fill: C.redBright,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${Math.round(r.treasury)}`),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 17),
              "text-anchor": "middle",
              fill: C.soft,
              "font-size": "10.5",
              "font-family": "var(--sans)"
            })
            .children(r.label),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 30),
              "text-anchor": "middle",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(r.year)
        )
      }),

      // Séparateur central
      h.line.attrs({
        x1: "422",
        y1: "26",
        x2: "422",
        y2: fmt(H - 16),
        stroke: C.grid
      }),

      // Grille droite
      ...[0, 20, 40, 60, 80].map((t) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(Rx0),
            y1: fmt(yRight(t)),
            x2: fmt(Rx0 + Rw),
            y2: fmt(yRight(t)),
            stroke: t === 0 ? C.axis : C.grid,
            "stroke-dasharray": t === 0 ? "" : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(Rx0 - 8),
              y: fmt(yRight(t) + 4),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${t}`)
        )
      ),
      // Courbe billets max (pointillés or)
      h.polyline.attrs({
        points: rows
          .map(
            (r, i) =>
              `${fmt(Rx0 + i * Rstep + Rstep / 2)},${fmt(yRight(r.notesMax))}`
          )
          .join(" "),
        fill: "none",
        stroke: C.gold,
        "stroke-width": "2"
      }),
      // Barres d'amplitude encaisse min..max + point plancher
      ...rows.map((r, i) => {
        const cx = Rx0 + i * Rstep + Rstep / 2
        const yMax = yRight(r.specieMax)
        const yMin = yRight(r.specieMin)
        const isTrough = r.year === "1805" || r.year === "1806"
        return h.g.children(
          h.rect.attrs({
            x: fmt(cx - 10),
            y: fmt(yMax),
            width: "20",
            height: fmt(Math.max(3, yMin - yMax)),
            rx: "3",
            fill: C.greenSoft,
            stroke: C.green,
            "stroke-width": "1.4"
          }),
          h.circle.attrs({
            cx: fmt(cx),
            cy: fmt(yMin),
            r: isTrough ? "4.5" : "3.5",
            fill: isTrough ? C.redBright : C.green
          }),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(yMin - 7),
              "text-anchor": "middle",
              fill: isTrough ? C.redBright : C.green,
              "font-size": "9.5",
              "font-weight": isTrough ? "700" : "400",
              "font-family": "var(--mono)"
            })
            .children(`${r.specieMin.toFixed(1).replace(".", ",")} M`),
          h.circle.attrs({
            cx: fmt(cx),
            cy: fmt(yRight(r.notesMax)),
            r: "3.5",
            fill: C.gold
          }),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(yRight(r.notesMax) - 7),
              "text-anchor": "middle",
              fill: C.gold,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${r.notesMax} M`),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 17),
              "text-anchor": "middle",
              fill: C.soft,
              "font-size": "10.5",
              "font-family": "var(--sans)"
            })
            .children(r.label),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 30),
              "text-anchor": "middle",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(r.year)
        )
      }),

      // Légende basse
      h.g.children(
        h.rect.attrs({ x: fmt(Lx0), y: fmt(H - 14), width: "10", height: "8", fill: C.blue }),
        h.svgText.attrs({ x: fmt(Lx0 + 14), y: fmt(H - 7), fill: C.muted, "font-size": "9.5", "font-family": "var(--sans)" }).children("Escomptes commerciaux"),
        h.rect.attrs({ x: fmt(Lx0 + 148), y: fmt(H - 14), width: "10", height: "8", fill: C.red }),
        h.svgText.attrs({ x: fmt(Lx0 + 162), y: fmt(H - 7), fill: C.muted, "font-size": "9.5", "font-family": "var(--sans)" }).children("Avances au Trésor"),
        h.rect.attrs({ x: fmt(Rx0), y: fmt(H - 14), width: "10", height: "8", fill: C.greenSoft, stroke: C.green }),
        h.svgText.attrs({ x: fmt(Rx0 + 14), y: fmt(H - 7), fill: C.muted, "font-size": "9.5", "font-family": "var(--sans)" }).children("Encaisse (min–max)"),
        h.line.attrs({ x1: fmt(Rx0 + 135), y1: fmt(H - 10), x2: fmt(Rx0 + 150), y2: fmt(H - 10), stroke: C.gold, "stroke-width": "2" }),
        h.svgText.attrs({ x: fmt(Rx0 + 155), y: fmt(H - 7), fill: C.muted, "font-size": "9.5", "font-family": "var(--sans)" }).children("Billets max (M F)")
      )
    )
}

/**
 * Section 4 — Avances au Trésor contre escomptes commerciaux (1800–1814)
 * Correction du bug yRatio (qui plafonnait 317 % à 100 %) par deux panneaux :
 * Panneau 1 : 1800–1810 (échelle ratio 0–80 %)
 * Panneau 2 : 1811–1814 (échelle ratio 0–350 %, affichant 317,2 % sans troncature)
 */
export const TutelleTwoPanelChartSvg = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<AnnualPoint>
): View.Content<M, never> => {
  const panelA = series.filter((p) => Number(p.yearLabel) <= 1810)
  const panelB = series.filter(
    (p) => Number(p.yearLabel) >= 1811 && Number(p.yearLabel) <= 1814
  )

  const W = 860
  const H = 330
  const padT = 44
  const padB = 56
  const plotH = H - padT - padB
  const maxBar = 760

  const Ax0 = 50
  const Aw = 500
  const Astep = Aw / Math.max(1, panelA.length)
  const yBar = (v: number): number => padT + plotH - (v / maxBar) * plotH
  const yRatioA = (r: number): number => padT + plotH - (r / 80) * plotH

  const Bx0 = 602
  const Bw = 212
  const Bstep = Bw / Math.max(1, panelB.length)
  const yRatioB = (r: number): number => padT + plotH - (r / 350) * plotH

  const ratioPointsA = panelA
    .map((p, i) => `${fmt(Ax0 + i * Astep + Astep / 2)},${fmt(yRatioA(p.ratioPct))}`)
    .join(" ")
  const ratioPointsB = panelB
    .map((p, i) => `${fmt(Bx0 + i * Bstep + Bstep / 2)},${fmt(yRatioB(p.ratioPct))}`)
    .join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Avances au Trésor contre escomptes commerciaux en deux panneaux : 1800–1810 (ratio 0 à 80 %) et 1811–1814 (ratio 0 à 350 %)"
    })
    .children(
      // Titres des deux panneaux
      h.svgText
        .attrs({
          x: fmt(Ax0),
          y: "18",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("Panneau 1 · 1800–1810 (ratio avances / escomptes : 0 à 80 %)"),
      h.svgText
        .attrs({
          x: fmt(Bx0),
          y: "18",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("Panneau 2 · 1811–1814 (0 à 350 %)"),

      // Grille horizontale M F (commune aux barres)
      ...[0, 200, 400, 600].map((t) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(Ax0),
            y1: fmt(yBar(t)),
            x2: fmt(Ax0 + Aw),
            y2: fmt(yBar(t)),
            stroke: t === 0 ? C.axis : C.grid,
            "stroke-dasharray": t === 0 ? "" : "3 4"
          }),
          h.line.attrs({
            x1: fmt(Bx0),
            y1: fmt(yBar(t)),
            x2: fmt(Bx0 + Bw),
            y2: fmt(yBar(t)),
            stroke: t === 0 ? C.axis : C.grid,
            "stroke-dasharray": t === 0 ? "" : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(Ax0 - 7),
              y: fmt(yBar(t) + 4),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${t}`)
        )
      ),

      // Échelle ratio droite du panneau A (0..80 %)
      ...[0, 40, 80].map((r) =>
        h.svgText
          .attrs({
            x: fmt(Ax0 + Aw + 6),
            y: fmt(yRatioA(r) + 4),
            fill: C.gold,
            "font-size": "9",
            "font-family": "var(--mono)"
          })
          .children(`${r}%`)
      ),

      // Échelle ratio droite du panneau B (0..350 %)
      ...[0, 100, 200, 300].map((r) =>
        h.svgText
          .attrs({
            x: fmt(Bx0 + Bw + 6),
            y: fmt(yRatioB(r) + 4),
            fill: C.gold,
            "font-size": "9",
            "font-family": "var(--mono)"
          })
          .children(`${r}%`)
      ),

      // Marqueur loi du 22 avril 1806
      (() => {
        const x1806 = Ax0 + 6 * Astep + Astep / 2
        return h.g.children(
          h.line.attrs({
            x1: fmt(x1806),
            y1: fmt(padT - 8),
            x2: fmt(x1806),
            y2: fmt(padT + plotH),
            stroke: C.redBright,
            "stroke-dasharray": "3 3",
            "stroke-width": "1.2"
          }),
          h.svgText
            .attrs({
              x: fmt(x1806),
              y: fmt(padT - 12),
              "text-anchor": "middle",
              fill: C.redBright,
              "font-size": "9.5",
              "font-family": "var(--sans)"
            })
            .children("Loi d'avril 1806")
        )
      })(),

      // Barres Panneau A
      ...panelA.map((p, i) => {
        const cx = Ax0 + i * Astep + Astep / 2
        const bw = Math.min(13, Astep * 0.32)
        return h.g.children(
          h.rect.attrs({
            x: fmt(cx - bw - 1),
            y: fmt(yBar(p.commercialDiscountsM)),
            width: fmt(bw),
            height: fmt((p.commercialDiscountsM / maxBar) * plotH),
            rx: "1.5",
            fill: C.blue,
            opacity: "0.85"
          }),
          h.rect.attrs({
            x: fmt(cx + 1),
            y: fmt(yBar(p.treasuryAdvancesM)),
            width: fmt(bw),
            height: fmt((p.treasuryAdvancesM / maxBar) * plotH),
            rx: "1.5",
            fill: C.red,
            opacity: "0.9"
          }),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 16),
              "text-anchor": "middle",
              fill: C.soft,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(p.yearLabel.slice(2))
        )
      }),

      // Courbe ratio Panneau A
      h.polyline.attrs({
        points: ratioPointsA,
        fill: "none",
        stroke: C.gold,
        "stroke-width": "2"
      }),
      ...panelA.map((p, i) => {
        const cx = Ax0 + i * Astep + Astep / 2
        const cy = yRatioA(p.ratioPct)
        const showVal = p.yearLabel === "1806" || p.yearLabel === "1808"
        return h.g.children(
          h.circle.attrs({ cx: fmt(cx), cy: fmt(cy), r: "3", fill: C.gold }),
          showVal &&
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(cy - 8),
                "text-anchor": "middle",
                fill: C.gold,
                "font-size": "9.5",
                "font-weight": "700",
                "font-family": "var(--mono)"
              })
              .children(`${p.ratioPct.toFixed(1).replace(".", ",")}%`)
        )
      }),

      // Séparateur d'échelle entre panneaux A et B
      h.line.attrs({
        x1: "580",
        y1: "26",
        x2: "580",
        y2: fmt(H - 22),
        stroke: C.axis,
        "stroke-dasharray": "4 4"
      }),

      // Barres Panneau B
      ...panelB.map((p, i) => {
        const cx = Bx0 + i * Bstep + Bstep / 2
        const bw = 14
        return h.g.children(
          h.rect.attrs({
            x: fmt(cx - bw - 1),
            y: fmt(yBar(p.commercialDiscountsM)),
            width: fmt(bw),
            height: fmt((p.commercialDiscountsM / maxBar) * plotH),
            rx: "1.5",
            fill: C.blue,
            opacity: "0.85"
          }),
          h.rect.attrs({
            x: fmt(cx + 1),
            y: fmt(yBar(p.treasuryAdvancesM)),
            width: fmt(bw),
            height: fmt((p.treasuryAdvancesM / maxBar) * plotH),
            rx: "1.5",
            fill: C.red,
            opacity: "0.9"
          }),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 16),
              "text-anchor": "middle",
              fill: C.soft,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(p.yearLabel)
        )
      }),

      // Courbe ratio Panneau B (sans aucun plafonnement)
      h.polyline.attrs({
        points: ratioPointsB,
        fill: "none",
        stroke: C.gold,
        "stroke-width": "2.2"
      }),
      ...panelB.map((p, i) => {
        const cx = Bx0 + i * Bstep + Bstep / 2
        const cy = yRatioB(p.ratioPct)
        return h.g.children(
          h.circle.attrs({
            cx: fmt(cx),
            cy: fmt(cy),
            r: p.yearLabel === "1814" ? "4.5" : "3",
            fill: p.yearLabel === "1814" ? C.redBright : C.gold
          }),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(cy - 8),
              "text-anchor": "middle",
              fill: p.yearLabel === "1814" ? C.redBright : C.gold,
              "font-size": "9.5",
              "font-weight": p.yearLabel === "1814" ? "700" : "500",
              "font-family": "var(--mono)"
            })
            .children(`${p.ratioPct.toFixed(1).replace(".", ",")}%`)
        )
      }),

      // Légende basse
      h.g.children(
        h.rect.attrs({ x: fmt(Ax0), y: fmt(H - 16), width: "10", height: "8", fill: C.blue }),
        h.svgText.attrs({ x: fmt(Ax0 + 14), y: fmt(H - 9), fill: C.muted, "font-size": "9.5", "font-family": "var(--sans)" }).children("Escomptes commerciaux (M F)"),
        h.rect.attrs({ x: fmt(Ax0 + 185), y: fmt(H - 16), width: "10", height: "8", fill: C.red }),
        h.svgText.attrs({ x: fmt(Ax0 + 199), y: fmt(H - 9), fill: C.muted, "font-size": "9.5", "font-family": "var(--sans)" }).children("Avances au Trésor (M F)"),
        h.line.attrs({ x1: fmt(Ax0 + 340), y1: fmt(H - 12), x2: fmt(Ax0 + 358), y2: fmt(H - 12), stroke: C.gold, "stroke-width": "2" }),
        h.svgText.attrs({ x: fmt(Ax0 + 364), y: fmt(H - 9), fill: C.gold, "font-size": "9.5", "font-family": "var(--sans)" }).children("Ratio avances / escomptes (axes de droite distincts par panneau)")
      )
    )
}

/**
 * Section 5 — Capital social et émissions (plafonds et circulation), 1848–1865
 * Jalons primaires vérifiés (DFIH, Annuaire CAC 1880/1888, Fournier de Flaix 1880).
 */
export const Monopoly1848_1865ChartSvg = <M>(
  h: Html.H<M>
): View.Content<M, never> => {
  const milestones = [
    {
      label: "Av. avr. 1848",
      sub: "Banque de Paris",
      capitalM: 67.9,
      emissionM: 350,
      emissionNote: "Plafond 350 M (mars 48)"
    },
    {
      label: "Mai 1848",
      sub: "9 banques absorbées",
      capitalM: 91.25,
      emissionM: 452,
      emissionNote: "Plafond 452 M (moy. 356 M)"
    },
    {
      label: "Déc. 1849",
      sub: "Loi du 22 déc.",
      capitalM: 91.25,
      emissionM: 525,
      emissionNote: "Plafond 525 M (levé 1850)"
    },
    {
      label: "Juin 1857",
      sub: "Loi du 9 juin",
      capitalM: 182.5,
      emissionM: 160,
      emissionNote: "100 M rentes + 60 M avance"
    },
    {
      label: "Avril 1865",
      sub: "Banque de Savoie",
      capitalM: 182.5,
      emissionM: 0,
      emissionNote: "Monopole national achevé"
    }
  ]

  const W = 820
  const H = 295
  const padL = 56
  const padR = 24
  const padT = 36
  const padB = 64
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const maxY = 560
  const step = plotW / milestones.length
  const yOf = (v: number): number => padT + plotH - (v / maxY) * plotH

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Évolution du capital social, des plafonds d'émission et des contreparties versées à l'État entre 1848 et 1865"
    })
    .children(
      ...[0, 150, 300, 450, 550].map((t) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yOf(t)),
            x2: fmt(W - padR),
            y2: fmt(yOf(t)),
            stroke: t === 0 ? C.axis : C.grid,
            "stroke-dasharray": t === 0 ? "" : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yOf(t) + 4),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${t} M`)
        )
      ),
      ...milestones.map((m, i) => {
        const cx = padL + i * step + step / 2
        const bw = 28
        const isCounterpart = m.label === "Juin 1857"
        return h.g.children(
          h.rect.attrs({
            x: fmt(m.emissionM > 0 ? cx - bw - 3 : cx - bw / 2),
            y: fmt(yOf(m.capitalM)),
            width: fmt(bw),
            height: fmt((m.capitalM / maxY) * plotH),
            rx: "2",
            fill: C.blue
          }),
          h.svgText
            .attrs({
              x: fmt(m.emissionM > 0 ? cx - bw / 2 - 3 : cx),
              y: fmt(yOf(m.capitalM) - 6),
              "text-anchor": "middle",
              fill: C.blue,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${m.capitalM.toFixed(1).replace(".", ",")}`),
          m.emissionM > 0 &&
            h.rect.attrs({
              x: fmt(cx + 3),
              y: fmt(yOf(m.emissionM)),
              width: fmt(bw),
              height: fmt((m.emissionM / maxY) * plotH),
              rx: "2",
              fill: isCounterpart ? C.red : C.gold
            }),
          m.emissionM > 0 &&
            h.svgText
              .attrs({
                x: fmt(cx + bw / 2 + 3),
                y: fmt(yOf(m.emissionM) - 6),
                "text-anchor": "middle",
                fill: isCounterpart ? C.redBright : C.gold,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(`${m.emissionM}`),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 17),
              "text-anchor": "middle",
              fill: C.ink,
              "font-size": "10.5",
              "font-weight": "600",
              "font-family": "var(--sans)"
            })
            .children(m.label),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 31),
              "text-anchor": "middle",
              fill: C.muted,
              "font-size": "9.2",
              "font-family": "var(--sans)"
            })
            .children(m.sub),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(padT + plotH + 44),
              "text-anchor": "middle",
              fill: isCounterpart ? C.redBright : C.gold,
              "font-size": "8.6",
              "font-family": "var(--mono)"
            })
            .children(m.emissionNote)
        )
      }),
      // Légende haute
      h.g.children(
        h.rect.attrs({ x: fmt(padL), y: "10", width: "11", height: "9", rx: "2", fill: C.blue }),
        h.svgText.attrs({ x: fmt(padL + 16), y: "18", fill: C.soft, "font-size": "10", "font-family": "var(--sans)" }).children("Capital social (M F)"),
        h.rect.attrs({ x: fmt(padL + 150), y: "10", width: "11", height: "9", rx: "2", fill: C.gold }),
        h.svgText.attrs({ x: fmt(padL + 166), y: "18", fill: C.soft, "font-size": "10", "font-family": "var(--sans)" }).children("Plafond d'émission sous cours forcé (1848–1850)"),
        h.rect.attrs({ x: fmt(padL + 445), y: "10", width: "11", height: "9", rx: "2", fill: C.red }),
        h.svgText.attrs({ x: fmt(padL + 461), y: "18", fill: C.soft, "font-size": "10", "font-family": "var(--sans)" }).children("Contrepartie Trésor 1857 (rentes + avance)")
      )
    )
}

/**
 * Section 6 — Dividende brut par action (1815–1913) et redevance versée à l'État (1897–1913)
 * Série primaire DFIH + tableau officiel redevance 1897–1907 & total 1913 (analyses/17).
 */
export const DividendAndRedevanceChartSvg = <M>(
  h: Html.H<M>
): View.Content<M, never> => {
  const divPoints: ReadonlyArray<{ readonly y: number; readonly v: number }> = [
    { y: 1815, v: 64 },
    { y: 1820, v: 64.5 },
    { y: 1825, v: 98 },
    { y: 1830, v: 85 },
    { y: 1835, v: 98 },
    { y: 1840, v: 139 },
    { y: 1845, v: 133 },
    { y: 1848, v: 75 },
    { y: 1850, v: 101 },
    { y: 1855, v: 200 },
    { y: 1856, v: 272 },
    { y: 1857, v: 247 },
    { y: 1858, v: 114 },
    { y: 1860, v: 140 },
    { y: 1865, v: 154 },
    { y: 1870, v: 114 },
    { y: 1871, v: 270 },
    { y: 1872, v: 320 },
    { y: 1873, v: 360.81 },
    { y: 1874, v: 293.8 },
    { y: 1878, v: 97.93 },
    { y: 1881, v: 257.72 },
    { y: 1882, v: 298.96 },
    { y: 1885, v: 190.71 },
    { y: 1890, v: 161.85 },
    { y: 1895, v: 107.29 },
    { y: 1897, v: 113.54 },
    { y: 1900, v: 151.04 },
    { y: 1905, v: 135.41 },
    { y: 1907, v: 182.29 },
    { y: 1910, v: 145.83 },
    { y: 1913, v: 208.33 }
  ]

  const redevanceBars = [
    { y: "1897", v: 2.74, total: false },
    { y: "1899", v: 4.86, total: false },
    { y: "1900", v: 5.66, total: false },
    { y: "1902", v: 3.78, total: false },
    { y: "1904", v: 4.52, total: false },
    { y: "1906", v: 5.33, total: false },
    { y: "1907", v: 7.36, total: false },
    { y: "1913*", v: 18.13, total: true }
  ]

  const W = 840
  const H = 360
  const padL = 56
  const padR = 24

  // Panneau haut : Dividende 1815–1913
  const topY0 = 32
  const topH = 165
  const plotW = W - padL - padR
  const xYear = (y: number): number => padL + ((y - 1815) / (1913 - 1815)) * plotW
  const yDiv = (v: number): number => topY0 + topH - (v / 390) * topH

  // Panneau bas : Redevance 1897–1913 (M F)
  const botY0 = 248
  const botH = 74
  const yRed = (v: number): number => botY0 + botH - (v / 20) * botH
  const redStep = plotW / redevanceBars.length

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Dividende brut annuel par action en franc-or de 1815 à 1913 et prélèvements de l'État à partir de 1897"
    })
    .children(
      h.svgText
        .attrs({
          x: fmt(padL),
          y: "17",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("A. Dividende brut annuel par action, 1815–1913 (francs-or)"),
      ...[0, 100, 200, 300].map((t) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yDiv(t)),
            x2: fmt(W - padR),
            y2: fmt(yDiv(t)),
            stroke: t === 0 ? C.axis : C.grid,
            "stroke-dasharray": t === 0 ? "" : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yDiv(t) + 4),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${t} F`)
        )
      ),
      // Repère 1857 (doublement du capital)
      h.line.attrs({
        x1: fmt(xYear(1857)),
        y1: fmt(topY0),
        x2: fmt(xYear(1857)),
        y2: fmt(topY0 + topH),
        stroke: C.blue,
        "stroke-dasharray": "3 3"
      }),
      h.svgText
        .attrs({
          x: fmt(xYear(1857) + 4),
          y: fmt(topY0 + 12),
          fill: C.blue,
          "font-size": "9",
          "font-family": "var(--sans)"
        })
        .children("1857 : capital ×2"),
      // Repère 1897 (redevance)
      h.line.attrs({
        x1: fmt(xYear(1897)),
        y1: fmt(topY0),
        x2: fmt(xYear(1897)),
        y2: fmt(topY0 + topH),
        stroke: C.green,
        "stroke-dasharray": "3 3"
      }),
      h.svgText
        .attrs({
          x: fmt(xYear(1897) + 4),
          y: fmt(topY0 + 12),
          fill: C.green,
          "font-size": "9",
          "font-family": "var(--sans)"
        })
        .children("Loi de 1897"),

      h.polyline.attrs({
        points: divPoints.map((p) => `${fmt(xYear(p.y))},${fmt(yDiv(p.v))}`).join(" "),
        fill: "none",
        stroke: C.gold,
        "stroke-width": "2.2"
      }),
      ...divPoints
        .filter((p) => [1815, 1848, 1856, 1873, 1882, 1895, 1913].includes(p.y))
        .map((p) =>
          h.g.children(
            h.circle.attrs({
              cx: fmt(xYear(p.y)),
              cy: fmt(yDiv(p.v)),
              r: p.y === 1873 ? "4.2" : "3.2",
              fill: p.y === 1873 ? C.redBright : C.gold
            }),
            h.svgText
              .attrs({
                x: fmt(xYear(p.y)),
                y: fmt(yDiv(p.v) - 7),
                "text-anchor": "middle",
                fill: p.y === 1873 ? C.redBright : C.gold,
                "font-size": "9.2",
                "font-family": "var(--mono)"
              })
              .children(`${Math.round(p.v)} F`)
          )
        ),
      ...[1815, 1830, 1848, 1857, 1873, 1897, 1913].map((y) =>
        h.svgText
          .attrs({
            x: fmt(xYear(y)),
            y: fmt(topY0 + topH + 15),
            "text-anchor": "middle",
            fill: C.muted,
            "font-size": "9.5",
            "font-family": "var(--mono)"
          })
          .children(`${y}`)
      ),

      // Panneau bas : Redevance à l'État 1897–1913
      h.svgText
        .attrs({
          x: fmt(padL),
          y: fmt(botY0 - 10),
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children(
          "B. Redevance sur la circulation productive (1897–1907) et total redevance + impôts en 1913* (M F)"
        ),
      ...[0, 10, 20].map((t) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yRed(t)),
            x2: fmt(W - padR),
            y2: fmt(yRed(t)),
            stroke: t === 0 ? C.axis : C.grid,
            "stroke-dasharray": t === 0 ? "" : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yRed(t) + 4),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${t} M`)
        )
      ),
      ...redevanceBars.map((b, i) => {
        const cx = padL + i * redStep + redStep / 2
        const bw = 34
        return h.g.children(
          h.rect.attrs({
            x: fmt(cx - bw / 2),
            y: fmt(yRed(b.v)),
            width: fmt(bw),
            height: fmt((b.v / 20) * botH),
            rx: "2",
            fill: b.total ? C.green : C.blue
          }),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(yRed(b.v) - 5),
              "text-anchor": "middle",
              fill: b.total ? C.green : C.soft,
              "font-size": "9.5",
              "font-weight": b.total ? "700" : "400",
              "font-family": "var(--mono)"
            })
            .children(`${b.v.toFixed(2).replace(".", ",")} M`),
          h.svgText
            .attrs({
              x: fmt(cx),
              y: fmt(botY0 + botH + 15),
              "text-anchor": "middle",
              fill: C.soft,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(b.y)
        )
      })
    )
}

/**
 * Section 7 — Billets en circulation contre plafond légal (1924–1926)
 * Sources : P2-001, P2-005, P2-007.
 */
export const NotesVsCeiling1924_1926ChartSvg = <M>(
  h: Html.H<M>
): View.Content<M, never> => {
  // Position temporelle continue en mois depuis janvier 1924 (0 .. 36 = déc. 1926)
  const ceilingSteps: ReadonlyArray<{ readonly m: number; readonly v: number }> = [
    { m: 0, v: 41.0 },
    { m: 15.5, v: 41.0 },
    { m: 15.5, v: 45.0 },
    { m: 17.9, v: 45.0 },
    { m: 17.9, v: 51.0 },
    { m: 23.1, v: 51.0 },
    { m: 23.1, v: 58.5 },
    { m: 36, v: 58.5 }
  ]

  const notesSeries: ReadonlyArray<{
    readonly m: number
    readonly v: number
    readonly label: string
    readonly highlight?: boolean
  }> = [
    { m: 11.8, v: 40.6, label: "Fin 1924 : 40,6 Mds" },
    { m: 15.3, v: 43.0, label: "9 avr. 1925 : 43,0 Mds", highlight: true },
    { m: 23.8, v: 51.09, label: "Fin 1925 : 51,1 Mds" },
    { m: 35.8, v: 52.91, label: "Fin 1926 : 52,9 Mds" }
  ]

  const W = 820
  const H = 295
  const padL = 62
  const padR = 30
  const padT = 36
  const padB = 48
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const minY = 36
  const maxY = 62
  const xOf = (m: number): number => padL + (m / 36) * plotW
  const yOf = (v: number): number =>
    padT + plotH - ((v - minY) / (maxY - minY)) * plotH

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Billets en circulation comparés au plafond légal d'émission entre 1924 et 1926"
    })
    .children(
      ...[38, 41, 45, 51, 58.5].map((t) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yOf(t)),
            x2: fmt(W - padR),
            y2: fmt(yOf(t)),
            stroke: C.grid,
            "stroke-dasharray": "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yOf(t) + 4),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${t} Mds`)
        )
      ),
      // Zone masquée mars 1924 – avril 1925
      h.rect.attrs({
        x: fmt(xOf(2.4)),
        y: fmt(padT),
        width: fmt(xOf(15.3) - xOf(2.4)),
        height: fmt(plotH),
        fill: C.redSoft
      }),
      h.svgText
        .attrs({
          x: fmt((xOf(2.4) + xOf(15.3)) / 2),
          y: fmt(padT + 15),
          "text-anchor": "middle",
          fill: C.redBright,
          "font-size": "9.5",
          "font-family": "var(--sans)"
        })
        .children("Bilans ajustés (13 mars 1924 – 8 avril 1925)"),

      // Escalier du plafond légal
      h.polyline.attrs({
        points: ceilingSteps.map((p) => `${fmt(xOf(p.m))},${fmt(yOf(p.v))}`).join(" "),
        fill: "none",
        stroke: C.gold,
        "stroke-width": "2.2",
        "stroke-dasharray": "6 4"
      }),

      // Courbe billets en circulation
      h.polyline.attrs({
        points: notesSeries.map((p) => `${fmt(xOf(p.m))},${fmt(yOf(p.v))}`).join(" "),
        fill: "none",
        stroke: C.blue,
        "stroke-width": "2.4"
      }),

      // Points clés
      ...notesSeries.map((p) =>
        h.g.children(
          h.circle.attrs({
            cx: fmt(xOf(p.m)),
            cy: fmt(yOf(p.v)),
            r: p.highlight ? "5.5" : "4",
            fill: p.highlight ? C.redBright : C.blue
          }),
          h.svgText
            .attrs({
              x: fmt(
                p.m > 30
                  ? xOf(p.m) - 8
                  : p.highlight
                    ? xOf(p.m) + 10
                    : xOf(p.m) + 8
              ),
              y: fmt(
                p.highlight
                  ? yOf(p.v) - 18
                  : yOf(p.v) + 16
              ),
              "text-anchor": p.m > 30 ? "end" : "start",
              fill: p.highlight ? C.redBright : C.ink,
              "font-size": "10",
              "font-weight": p.highlight ? "700" : "500",
              "font-family": "var(--mono)"
            })
            .children(p.label)
        )
      ),

      // Repère vertical 9–10 avril 1925
      h.line.attrs({
        x1: fmt(xOf(15.3)),
        y1: fmt(yOf(43.0)),
        x2: fmt(xOf(15.3)),
        y2: fmt(padT + plotH),
        stroke: C.redBright,
        "stroke-width": "1.3",
        "stroke-dasharray": "2 2"
      }),

      // Axe X
      ...[
        { m: 0, label: "Janv. 1924" },
        { m: 12, label: "Janv. 1925" },
        { m: 15.3, label: "Avr. 1925" },
        { m: 24, label: "Janv. 1926" },
        { m: 36, label: "Déc. 1926" }
      ].map((t) =>
        h.svgText
          .attrs({
            x: fmt(xOf(t.m)),
            y: fmt(padT + plotH + 18),
            "text-anchor": "middle",
            fill: t.m === 15.3 ? C.redBright : C.muted,
            "font-size": "10",
            "font-family": "var(--mono)"
          })
          .children(t.label)
      ),

      // Légende haute
      h.g.children(
        h.line.attrs({
          x1: fmt(padL),
          y1: "14",
          x2: fmt(padL + 22),
          y2: "14",
          stroke: C.gold,
          "stroke-width": "2.2",
          "stroke-dasharray": "5 3"
        }),
        h.svgText
          .attrs({ x: fmt(padL + 28), y: "18", fill: C.gold, "font-size": "10.5", "font-family": "var(--sans)" })
          .children("Plafond légal voté par le Parlement"),
        h.line.attrs({
          x1: fmt(padL + 255),
          y1: "14",
          x2: fmt(padL + 277),
          y2: "14",
          stroke: C.blue,
          "stroke-width": "2.4"
        }),
        h.svgText
          .attrs({ x: fmt(padL + 283), y: "18", fill: C.soft, "font-size": "10.5", "font-family": "var(--sans)" })
          .children("Billets en circulation (jalons primaires)")
      )
    )
}

/**
 * Section 8 — Taux d'escompte au jour près (février 1934 – octobre 1936)
 * Source : Webstat BdF / Tableau 1B analyses/13 (P2-005, lu).
 */
export const DiscountRateStep1934_1936ChartSvg = <M>(
  h: Html.H<M>
): View.Content<M, never> => {
  const startMs = Date.UTC(1934, 0, 1)
  const endMs = Date.UTC(1936, 11, 31)
  const toXNorm = (iso: string): number =>
    (Date.parse(iso) - startMs) / (endMs - startMs)

  const changes: ReadonlyArray<{ readonly date: string; readonly rate: number }> = [
    { date: "1934-01-01", rate: 2.5 },
    { date: "1934-02-08", rate: 3.0 },
    { date: "1934-05-31", rate: 2.5 },
    { date: "1935-05-23", rate: 3.0 },
    { date: "1935-05-25", rate: 4.0 },
    { date: "1935-05-28", rate: 6.0 },
    { date: "1935-06-20", rate: 5.0 },
    { date: "1935-07-04", rate: 4.0 },
    { date: "1935-07-18", rate: 3.5 },
    { date: "1935-08-08", rate: 3.0 },
    { date: "1935-11-14", rate: 4.0 },
    { date: "1935-11-21", rate: 5.0 },
    { date: "1935-11-25", rate: 6.0 },
    { date: "1935-12-31", rate: 5.0 },
    { date: "1936-01-09", rate: 4.0 },
    { date: "1936-02-06", rate: 3.5 },
    { date: "1936-03-28", rate: 5.0 },
    { date: "1936-05-06", rate: 6.0 },
    { date: "1936-06-23", rate: 5.0 },
    { date: "1936-06-25", rate: 4.0 },
    { date: "1936-07-09", rate: 3.0 },
    { date: "1936-09-24", rate: 5.0 },
    { date: "1936-10-02", rate: 3.0 },
    { date: "1936-10-08", rate: 2.5 },
    { date: "1936-10-15", rate: 2.0 },
    { date: "1936-12-31", rate: 2.0 }
  ]

  const W = 840
  const H = 300
  const padL = 50
  const padR = 24
  const padT = 42
  const padB = 46
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const xOf = (iso: string): number => padL + toXNorm(iso) * plotW
  const yOf = (r: number): number => padT + plotH - ((r - 1) / 5.5) * plotH

  // Construction de la courbe en escalier exacte
  const stepParts: Array<string> = []
  for (let i = 0; i < changes.length; i++) {
    const cur = changes[i]!
    const x = xOf(cur.date)
    const y = yOf(cur.rate)
    if (i === 0) {
      stepParts.push(`M ${fmt(x)} ${fmt(y)}`)
    } else {
      const prevY = yOf(changes[i - 1]!.rate)
      stepParts.push(`L ${fmt(x)} ${fmt(prevY)} L ${fmt(x)} ${fmt(y)}`)
    }
  }

  const markers = [
    { date: "1935-05-28", label: "28 mai 1935 : 6 % (Flandin)", color: C.redBright, y: padT - 12, anchor: "middle" },
    { date: "1936-05-06", label: "6 mai 1936 : 6 %", color: C.gold, y: padT - 12, anchor: "middle" },
    { date: "1936-07-24", label: "Loi 24 juil.", color: C.green, y: padT + 14, anchor: "start" },
    { date: "1936-10-01", label: "Déval. 1er oct.", color: C.blue, y: padT + 28, anchor: "end" }
  ]

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Courbe en escalier du taux d'escompte officiel de la Banque de France de 1934 à 1936"
    })
    .children(
      ...[2, 3, 4, 5, 6].map((r) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yOf(r)),
            x2: fmt(W - padR),
            y2: fmt(yOf(r)),
            stroke: C.grid,
            "stroke-dasharray": "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yOf(r) + 4),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${r} %`)
        )
      ),
      h.line.attrs({
        x1: fmt(padL),
        y1: fmt(padT + plotH),
        x2: fmt(W - padR),
        y2: fmt(padT + plotH),
        stroke: C.axis
      }),
      ...markers.map((m) => {
        const x = xOf(m.date)
        return h.g.children(
          h.line.attrs({
            x1: fmt(x),
            y1: fmt(padT - 4),
            x2: fmt(x),
            y2: fmt(padT + plotH),
            stroke: m.color,
            "stroke-dasharray": "3 3",
            opacity: "0.7"
          }),
          h.svgText
            .attrs({
              x: fmt(m.anchor === "start" ? x + 4 : m.anchor === "end" ? x - 4 : x),
              y: fmt(m.y),
              "text-anchor": m.anchor,
              fill: m.color,
              "font-size": "9.5",
              "font-family": "var(--sans)"
            })
            .children(m.label)
        )
      }),
      h.path.attrs({
        d: stepParts.join(" "),
        fill: "none",
        stroke: C.ink,
        "stroke-width": "2.4"
      }),
      // Axe X semestriel
      ...[
        { date: "1934-01-01", label: "Janv. 1934" },
        { date: "1934-07-01", label: "Juil. 1934" },
        { date: "1935-01-01", label: "Janv. 1935" },
        { date: "1935-07-01", label: "Juil. 1935" },
        { date: "1936-01-01", label: "Janv. 1936" },
        { date: "1936-07-01", label: "Juil. 1936" },
        { date: "1936-12-31", label: "Déc. 1936" }
      ].map((t) =>
        h.svgText
          .attrs({
            x: fmt(xOf(t.date)),
            y: fmt(padT + plotH + 18),
            "text-anchor": "middle",
            fill: C.muted,
            "font-size": "9.5",
            "font-family": "var(--mono)"
          })
          .children(t.label)
      )
    )
}

/**
 * Anneau SVG — Audit quantitatif du bordereau Lacroix-Riz (Annexe A2).
 */
export const LrAuditDonutSvg = <M>(
  h: Html.H<M>,
  slices: ReadonlyArray<LrAuditSlice>
): View.Content<M, never> => {
  const size = 240
  const cx = 120
  const cy = 120
  const r = 84
  const circ = 2 * Math.PI * r
  const total = slices.reduce((acc, s) => acc + s.count, 0) || 1
  let offset = 0

  const darkPalette: Readonly<Record<string, string>> = {
    police: C.red,
    abf_ok: C.green,
    abf_inc: C.gold,
    sec: C.blue,
    other: "#6c788c"
  }

  return h.svg
    .class("syc-donut")
    .attrs({
      viewBox: `0 0 ${size} ${size}`,
      role: "img",
      "aria-label": `Répartition des ${total} notes Banque de France d'Annie Lacroix-Riz`
    })
    .children(
      ...slices.map((sl) => {
        const seg = (sl.count / total) * circ
        const el = h.circle.attrs({
          cx: String(cx),
          cy: String(cy),
          r: String(r),
          fill: "none",
          stroke: darkPalette[sl.id] ?? sl.color,
          "stroke-width": "30",
          "stroke-dasharray": `${fmt(seg)} ${fmt(circ - seg)}`,
          "stroke-dashoffset": fmt(-offset),
          transform: `rotate(-90 ${cx} ${cy})`
        })
        offset += seg
        return el
      }),
      h.svgText
        .attrs({
          x: String(cx),
          y: String(cy - 4),
          "text-anchor": "middle",
          fill: C.ink,
          "font-size": "28",
          "font-weight": "700",
          "font-family": "var(--mono)"
        })
        .children(String(total)),
      h.svgText
        .attrs({
          x: String(cx),
          y: String(cy + 16),
          "text-anchor": "middle",
          fill: C.muted,
          "font-size": "11",
          "font-family": "var(--sans)"
        })
        .children("notes auditées")
    )
}
