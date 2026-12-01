import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type {
  AnnualPoint,
  CapitalistProfile,
  LrAuditSlice
} from "../framework/types.ts"

/**
 * Graphiques SVG natifs Effect UI (zéro librairie tierce).
 * Chaque nœud ou barre reste directement interactif via `.on("click", ...)`.
 */

const fmt = (n: number): string => n.toFixed(1)

/**
 * Graphique 1 : Escomptes commerciaux vs Avances au Trésor (1800-1815)
 * Barres groupées + courbe du ratio Trésor/Escomptes + zones annotées.
 */
export const ConstraintSvgChart = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<AnnualPoint>,
  selectedYear: string,
  onSelect: (yearLabel: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 330
  const padL = 56
  const padR = 54
  const padT = 32
  const padB = 48
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const maxY = 760
  const step = plotW / series.length
  const yOf = (v: number): number => padT + plotH - (v / maxY) * plotH
  const yRatio = (r: number): number => {
    const capped = Math.min(r, 100)
    return padT + plotH - (capped / 100) * plotH
  }

  const gridTicks = [0, 200, 400, 600, 750]
  const ratioPoints = series
    .map((pt, i) => `${fmt(padL + i * step + step / 2)},${fmt(yRatio(pt.ratioPct))}`)
    .join(" ")

  const crisis1805X = padL + 5 * step
  const crisis1814X = padL + 13 * step

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Escomptes commerciaux et avances au Trésor de 1800 à 1815"
    })
    .children(
      // Zones de crise ombrées
      h.rect.attrs({
        x: fmt(crisis1805X),
        y: String(padT),
        width: fmt(step * 2),
        height: String(plotH),
        fill: "rgba(140, 58, 43, 0.07)"
      }),
      h.svgText
        .attrs({
          x: fmt(crisis1805X + step),
          y: String(padT + 13),
          "text-anchor": "middle",
          fill: "#8c3a2b",
          "font-size": "10",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("Crise 1805–06 & Capture"),
      h.rect.attrs({
        x: fmt(crisis1814X),
        y: String(padT),
        width: fmt(step * 2),
        height: String(plotH),
        fill: "rgba(140, 58, 43, 0.07)"
      }),
      h.svgText
        .attrs({
          x: fmt(crisis1814X + step),
          y: String(padT + 13),
          "text-anchor": "middle",
          fill: "#8c3a2b",
          "font-size": "10",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("Guerre & Invasion (317 % en 1814)"),

      // Grille horizontale + graduations gauche (M F)
      ...gridTicks.flatMap((tick) => {
        const y = yOf(tick)
        return [
          h.line.attrs({
            x1: String(padL),
            x2: String(W - padR),
            y1: fmt(y),
            y2: fmt(y),
            stroke: tick === 0 ? "#bdb09a" : "#e3dacb",
            "stroke-width": tick === 0 ? "1.2" : "1"
          }),
          h.svgText
            .attrs({
              x: String(padL - 8),
              y: fmt(y + 3.5),
              "text-anchor": "end",
              fill: "#675f53",
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${tick} M`)
        ]
      }),

      // Axe droit (%)
      ...[0, 25, 50, 75, 100].map((pct) =>
        h.svgText
          .attrs({
            x: String(W - padR + 8),
            y: fmt(yRatio(pct) + 3.5),
            "text-anchor": "start",
            fill: "#8a6932",
            "font-size": "10",
            "font-family": "var(--mono)"
          })
          .children(pct === 100 ? "100%+" : `${pct}%`)
      ),

      // Barres par année (cliquables)
      ...series.map((pt, i) => {
        const x0 = padL + i * step
        const barW = Math.max(8, step * 0.34)
        const commX = x0 + step * 0.13
        const treasX = commX + barW + 2
        const commY = yOf(pt.commercialDiscountsM)
        const treasY = yOf(pt.treasuryAdvancesM)
        const isSel = pt.yearLabel === selectedYear
        const gradeColor =
          pt.grade === "primaire_lu"
            ? "#2c5e3b"
            : pt.grade === "mixte"
              ? "#3d5260"
              : "#9a7b4f"

        return h.g
          .class("svg-year-group", isSel && "is-selected")
          .on("click", onSelect(pt.yearLabel))
          .children(
            h.rect.attrs({
              x: fmt(x0 + 2),
              y: String(padT),
              width: fmt(step - 4),
              height: String(plotH + 34),
              rx: "4",
              fill: isSel ? "rgba(140, 58, 43, 0.11)" : "transparent",
              stroke: isSel ? "#8c3a2b" : "transparent",
              "stroke-width": isSel ? "1.2" : "0"
            }),
            h.rect.attrs({
              x: fmt(commX),
              y: fmt(commY),
              width: fmt(barW),
              height: fmt(Math.max(2, padT + plotH - commY)),
              rx: "2",
              fill: "#3d5260",
              opacity: isSel ? "1" : "0.86"
            }),
            h.rect.attrs({
              x: fmt(treasX),
              y: fmt(treasY),
              width: fmt(barW),
              height: fmt(Math.max(2, padT + plotH - treasY)),
              rx: "2",
              fill: "#8c3a2b",
              opacity: isSel ? "1" : "0.9"
            }),
            h.svgText
              .attrs({
                x: fmt(x0 + step / 2),
                y: String(padT + plotH + 17),
                "text-anchor": "middle",
                fill: isSel ? "#6d2a1e" : "#39332b",
                "font-size": "10.5",
                "font-weight": isSel ? "700" : "500",
                "font-family": "var(--mono)"
              })
              .children(pt.yearLabel),
            h.circle.attrs({
              cx: fmt(x0 + step / 2),
              cy: String(padT + plotH + 28),
              r: "3.2",
              fill: gradeColor
            })
          )
      }),

      // Courbe du ratio Trésor / Escomptes
      h.polyline.attrs({
        points: ratioPoints,
        fill: "none",
        stroke: "#9a7b4f",
        "stroke-width": "2.2",
        "stroke-linejoin": "round",
        "pointer-events": "none"
      }),
      ...series.map((pt, i) => {
        const cx = padL + i * step + step / 2
        const cy = yRatio(pt.ratioPct)
        const isSel = pt.yearLabel === selectedYear
        return h.g.attrs({ "pointer-events": "none" }).children(
          h.circle.attrs({
            cx: fmt(cx),
            cy: fmt(cy),
            r: isSel ? "5" : "3.4",
            fill: pt.ratioPct > 100 ? "#8c3a2b" : "#fcf9f3",
            stroke: pt.ratioPct > 100 ? "#8c3a2b" : "#9a7b4f",
            "stroke-width": "2"
          }),
          (pt.ratioPct >= 40 || isSel) &&
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(cy - 8),
                "text-anchor": "middle",
                fill: pt.ratioPct > 100 ? "#8c3a2b" : "#6d4f1d",
                "font-size": "9.5",
                "font-weight": "700",
                "font-family": "var(--mono)"
              })
              .children(`${Math.round(pt.ratioPct)}%`)
        )
      })
    )
}

/**
 * Graphique 2 : Rendement annuel des actionnaires (%) vs Plancher 6 % & Rente 5 %
 */
export const DividendSvgChart = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<AnnualPoint>,
  selectedYear: string,
  onSelect: (yearLabel: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 260
  const padL = 50
  const padR = 26
  const padT = 26
  const padB = 40
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const maxY = 12.5
  const step = plotW / series.length
  const xOf = (i: number): number => padL + i * step + step / 2
  const yOf = (pct: number): number => padT + plotH - (pct / maxY) * plotH

  const lineCoords = series.map((pt, i) => `${fmt(xOf(i))},${fmt(yOf(pt.dividendAnnualizedPct))}`)
  const areaPath =
    `M ${fmt(xOf(0))} ${fmt(yOf(0))} ` +
    series.map((pt, i) => `L ${fmt(xOf(i))} ${fmt(yOf(pt.dividendAnnualizedPct))}`).join(" ") +
    ` L ${fmt(xOf(series.length - 1))} ${fmt(yOf(0))} Z`

  // Bande de référence rente 5 % consolidés (5,35 % pic 1807 à 7,0 % en 1813)
  const renteTop = yOf(7.0)
  const renteBot = yOf(5.35)
  const floor6Y = yOf(6.0)

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Rendement annuel de l'action Banque de France de 1800 à 1815"
    })
    .children(
      h.defs.children(
        h.linearGradient
          .attrs({ id: "divGrad", x1: "0", y1: "0", x2: "0", y2: "1" })
          .children(
            h.stop.attrs({ offset: "0%", "stop-color": "#9a7b4f", "stop-opacity": "0.32" }),
            h.stop.attrs({ offset: "100%", "stop-color": "#9a7b4f", "stop-opacity": "0.03" })
          )
      ),
      // Bande Rente 5 % (1807-1813)
      h.rect.attrs({
        x: String(padL),
        y: fmt(renteTop),
        width: String(plotW),
        height: fmt(renteBot - renteTop),
        fill: "rgba(61, 82, 96, 0.11)"
      }),
      h.svgText
        .attrs({
          x: String(W - padR - 6),
          y: fmt(renteTop + 12),
          "text-anchor": "end",
          fill: "#3d5260",
          "font-size": "9.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("Rente 5 % consolidés (5,35–7,0 % en 1807–1813)"),

      // Grille
      ...[0, 3, 6, 9, 12].flatMap((t) => {
        const y = yOf(t)
        return [
          h.line.attrs({
            x1: String(padL),
            x2: String(W - padR),
            y1: fmt(y),
            y2: fmt(y),
            stroke: t === 0 ? "#bdb09a" : "#e5dccd",
            "stroke-width": "1"
          }),
          h.svgText
            .attrs({
              x: String(padL - 8),
              y: fmt(y + 3.5),
              "text-anchor": "end",
              fill: "#675f53",
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${t}%`)
        ]
      }),

      // Ligne plancher 6 % garanti (art. 21 décret 1808)
      h.line.attrs({
        x1: String(padL),
        x2: String(W - padR),
        y1: fmt(floor6Y),
        y2: fmt(floor6Y),
        stroke: "#8c3a2b",
        "stroke-width": "1.5",
        "stroke-dasharray": "5 4"
      }),
      h.svgText
        .attrs({
          x: String(padL + 6),
          y: fmt(floor6Y - 5),
          fill: "#8c3a2b",
          "font-size": "9.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("Plancher statutaire garanti 6 % (décret 1808, art. 21)"),

      // Aire + courbe
      h.path.attrs({ d: areaPath, fill: "url(#divGrad)" }),
      h.polyline.attrs({
        points: lineCoords.join(" "),
        fill: "none",
        stroke: "#8a6932",
        "stroke-width": "2.6",
        "stroke-linejoin": "round"
      }),

      // Points cliquables
      ...series.map((pt, i) => {
        const cx = xOf(i)
        const cy = yOf(pt.dividendAnnualizedPct)
        const isSel = pt.yearLabel === selectedYear
        return h.g
          .class("svg-year-group", isSel && "is-selected")
          .on("click", onSelect(pt.yearLabel))
          .children(
            h.rect.attrs({
              x: fmt(padL + i * step + 2),
              y: String(padT),
              width: fmt(step - 4),
              height: String(plotH + 26),
              fill: isSel ? "rgba(138, 105, 50, 0.1)" : "transparent",
              rx: "4"
            }),
            h.circle.attrs({
              cx: fmt(cx),
              cy: fmt(cy),
              r: isSel ? "6" : "4",
              fill: isSel ? "#8c3a2b" : "#fcf9f3",
              stroke: isSel ? "#8c3a2b" : "#8a6932",
              "stroke-width": "2.2"
            }),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(cy - 9),
                "text-anchor": "middle",
                fill: isSel ? "#6d2a1e" : "#5a4319",
                "font-size": "9.5",
                "font-weight": isSel ? "700" : "600",
                "font-family": "var(--mono)"
              })
              .children(`${pt.dividendAnnualizedPct.toFixed(1)}%`),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: String(padT + plotH + 18),
                "text-anchor": "middle",
                fill: isSel ? "#6d2a1e" : "#39332b",
                "font-size": "10",
                "font-weight": isSel ? "700" : "500",
                "font-family": "var(--mono)"
              })
              .children(pt.yearLabel)
          )
      })
    )
}

/**
 * Graphique 3 : Haltères min / max de l'encaisse métallique (1800-1815)
 */
export const SpecieRangeSvgChart = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<AnnualPoint>,
  selectedYear: string,
  onSelect: (yearLabel: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 220
  const padL = 50
  const padR = 24
  const padT = 22
  const padB = 38
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const maxY = 130
  const step = plotW / series.length
  const xOf = (i: number): number => padL + i * step + step / 2
  const yOf = (v: number): number => padT + plotH - (v / maxY) * plotH

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Encaisse métallique minimum et maximum par année (1800-1815)"
    })
    .children(
      ...[0, 30, 60, 90, 120].flatMap((t) => {
        const y = yOf(t)
        return [
          h.line.attrs({
            x1: String(padL),
            x2: String(W - padR),
            y1: fmt(y),
            y2: fmt(y),
            stroke: t === 0 ? "#bdb09a" : "#e5dccd",
            "stroke-width": "1"
          }),
          h.svgText
            .attrs({
              x: String(padL - 8),
              y: fmt(y + 3.5),
              "text-anchor": "end",
              fill: "#675f53",
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${t} M`)
        ]
      }),
      ...series.map((pt, i) => {
        const cx = xOf(i)
        const yMin = yOf(pt.specieMinM)
        const yMax = yOf(pt.specieMaxM)
        const isSel = pt.yearLabel === selectedYear
        const danger = pt.specieMinM <= 5
        return h.g
          .class("svg-year-group", isSel && "is-selected")
          .on("click", onSelect(pt.yearLabel))
          .children(
            h.rect.attrs({
              x: fmt(padL + i * step + 2),
              y: String(padT),
              width: fmt(step - 4),
              height: String(plotH + 26),
              rx: "4",
              fill: isSel ? "rgba(61, 82, 96, 0.1)" : "transparent"
            }),
            h.line.attrs({
              x1: fmt(cx),
              x2: fmt(cx),
              y1: fmt(yMax),
              y2: fmt(yMin),
              stroke: danger ? "#8c3a2b" : "#3d5260",
              "stroke-width": "3.5",
              "stroke-linecap": "round"
            }),
            h.circle.attrs({
              cx: fmt(cx),
              cy: fmt(yMax),
              r: "4",
              fill: "#2c5e3b"
            }),
            h.circle.attrs({
              cx: fmt(cx),
              cy: fmt(yMin),
              r: danger ? "5" : "4",
              fill: danger ? "#8c3a2b" : "#fcf9f3",
              stroke: danger ? "#8c3a2b" : "#3d5260",
              "stroke-width": "2"
            }),
            danger &&
              h.svgText
                .attrs({
                  x: fmt(cx),
                  y: fmt(yMin - 9),
                  "text-anchor": "middle",
                  fill: "#8c3a2b",
                  "font-size": "9",
                  "font-weight": "700",
                  "font-family": "var(--mono)"
                })
                .children(`${pt.specieMinM}M`),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: String(padT + plotH + 18),
                "text-anchor": "middle",
                fill: isSel ? "#6d2a1e" : "#39332b",
                "font-size": "10",
                "font-weight": isSel ? "700" : "500",
                "font-family": "var(--mono)"
              })
              .children(pt.yearLabel)
          )
      })
    )
}

/**
 * Graphique 4 : Fortunes documentées vs Krachs & débets (barres horizontales SVG)
 */
export const FortunesSvgChart = <M>(
  h: Html.H<M>,
  profiles: ReadonlyArray<CapitalistProfile>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 900
  const rowH = 34
  const padL = 195
  const padR = 230
  const padT = 26
  const H = padT + profiles.length * rowH + 16
  const barMaxW = W - padL - padR
  // Échelle racine carrée (clairement indiquée) pour rendre lisible 0,8 M à côté de 141 M
  const scaleW = (m: number): number =>
    Math.max(8, (Math.sqrt(m) / Math.sqrt(145)) * barMaxW)

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Fortunes documentées et krachs des financiers de 1796-1815"
    })
    .children(
      h.svgText
        .attrs({
          x: String(padL),
          y: "14",
          fill: "#675f53",
          "font-size": "10",
          "font-style": "italic",
          "font-family": "var(--sans)"
        })
        .children("Échelle proportionnelle en √(M F) pour comparer fortunes (vert/or) et krachs/débets (rouge) sur un même axe"),
      ...profiles.map((p, i) => {
        const y = padT + i * rowH
        const w = scaleW(p.amountM)
        const fill =
          p.amountKind === "passif"
            ? "#8c3a2b"
            : p.amountKind === "fortune"
              ? "#2c5e3b"
              : "#9a7b4f"
        const firstSrc = p.sourceIds[0] ?? "CAP-001"
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource(firstSrc))
          .children(
            h.svgText
              .attrs({
                x: String(padL - 10),
                y: fmt(y + 18),
                "text-anchor": "end",
                fill: "#1a1714",
                "font-size": "11.5",
                "font-weight": "700",
                "font-family": "var(--sans)"
              })
              .children(p.name),
            h.rect.attrs({
              x: String(padL),
              y: fmt(y + 5),
              width: fmt(w),
              height: "19",
              rx: "3",
              fill
            }),
            h.svgText
              .attrs({
                x: fmt(padL + w + 8),
                y: fmt(y + 18),
                fill: fill === "#8c3a2b" ? "#6d2a1e" : "#39332b",
                "font-size": "10.5",
                "font-weight": "600",
                "font-family": "var(--mono)"
              })
              .children(p.amountLabel)
          )
      })
    )
}

/**
 * Graphique 5 : Anneau Donut SVG — Audit quantitatif des 69 notes Lacroix-Riz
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
  let offset = 0

  return h.svg
    .class("syc-donut")
    .attrs({
      viewBox: `0 0 ${size} ${size}`,
      role: "img",
      "aria-label": "Répartition des 69 notes Banque de France d'Annie Lacroix-Riz"
    })
    .children(
      ...slices.map((sl) => {
        const seg = (sl.count / 69) * circ
        const el = h.circle.attrs({
          cx: String(cx),
          cy: String(cy),
          r: String(r),
          fill: "none",
          stroke: sl.color,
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
          fill: "#1a1714",
          "font-size": "28",
          "font-weight": "700",
          "font-family": "var(--mono)"
        })
        .children("69"),
      h.svgText
        .attrs({
          x: String(cx),
          y: String(cy + 16),
          "text-anchor": "middle",
          fill: "#675f53",
          "font-size": "11",
          "font-family": "var(--sans)"
        })
        .children("notes auditées")
    )
}
