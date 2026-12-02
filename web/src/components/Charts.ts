import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type {
  AnnualPoint,
  CapitalistProfile,
  LrAuditSlice
} from "../framework/types.ts"
import type { Pole2AnnualPoint, WwiMatrixPoint } from "../data/pole2Data.ts"
import type { Century19Point } from "../data/century19Data.ts"

/**
 * Graphiques SVG natifs Effect UI (zéro librairie tierce) — palette « Encre de nuit ».
 * Chaque barre ou nœud est cliquable et synchronisé avec l'état Effect UI.
 */

const fmt = (n: number): string => n.toFixed(1)

const C = {
  ink: "#efece4",
  soft: "#c5cbd6",
  muted: "#8490a3",
  grid: "#232d3f",
  axis: "#39475e",
  surface: "#131821",
  surface2: "#1b2230",
  red: "#e55342",
  redSoft: "rgba(229, 83, 66, 0.14)",
  redBright: "#ff7a6b",
  gold: "#dca84f",
  goldSoft: "rgba(220, 168, 79, 0.14)",
  green: "#3dbb82",
  greenSoft: "rgba(61, 187, 130, 0.14)",
  blue: "#5ea0ea",
  blueSoft: "rgba(94, 160, 234, 0.14)"
} as const

/**
 * Schéma 0 : Mécanique de l'effet de levier sur le métal (Boucle vertueuse vs Rupture)
 */
export const LeveragePrincipleSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 920
  const H = 290

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Schéma du levier monétaire sur le métal : boucle commerciale vertueuse contre rupture par papier public"
    })
    .children(
      // Cadre haut : Boucle commerciale (vert)
      h.rect.attrs({
        x: "10",
        y: "12",
        width: "900",
        height: "122",
        rx: "6",
        fill: "rgba(61, 187, 130, 0.06)",
        stroke: "rgba(61, 187, 130, 0.35)"
      }),
      h.svgText
        .attrs({
          x: "26",
          y: "34",
          fill: C.green,
          "font-size": "11",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("BOUCLE 1 · LE PARI CAPITALISTE VERTUEUX (ESCOMPTE COMMERCIAL ≤ 90 JOURS, 3 SIGNATURES)"),

      // 3 boîtes boucle 1
      h.g.class("svg-year-group").on("click", onOpenSource("BF-001")).children(
        h.rect.attrs({ x: "26", y: "48", width: "225", height: "70", rx: "5", fill: C.surface2, stroke: C.green }),
        h.svgText.attrs({ x: "138", y: "70", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700", "font-family": "var(--sans)" }).children("1. Encaisse métal en cave"),
        h.svgText.attrs({ x: "138", y: "88", "text-anchor": "middle", fill: C.gold, "font-size": "11", "font-family": "var(--mono)" }).children("1 F d'or / écus d'argent"),
        h.svgText.attrs({ x: "138", y: "106", "text-anchor": "middle", fill: C.muted, "font-size": "10", "font-family": "var(--sans)" }).children("Convertible à vue (art. 5 § 4)")
      ),
      h.svgText.attrs({ x: "273", y: "88", "text-anchor": "middle", fill: C.green, "font-size": "18", "font-weight": "700" }).children("→"),
      h.g.class("svg-year-group").on("click", onOpenSource("BF-024")).children(
        h.rect.attrs({ x: "295", y: "48", width: "275", height: "70", rx: "5", fill: C.surface2, stroke: C.blue }),
        h.svgText.attrs({ x: "432", y: "70", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700", "font-family": "var(--sans)" }).children("2. Levier ×3 à ×5 en billets"),
        h.svgText.attrs({ x: "432", y: "88", "text-anchor": "middle", fill: C.blue, "font-size": "11", "font-family": "var(--mono)" }).children("Escompte à 4–6 % (vs 24–36 %)"),
        h.svgText.attrs({ x: "432", y: "106", "text-anchor": "middle", fill: C.muted, "font-size": "10", "font-family": "var(--sans)" }).children("Effets de commerce réels ≤ 90 j")
      ),
      h.svgText.attrs({ x: "592", y: "88", "text-anchor": "middle", fill: C.green, "font-size": "18", "font-weight": "700" }).children("→"),
      h.g.class("svg-year-group").on("click", onOpenSource("BF-020")).children(
        h.rect.attrs({ x: "614", y: "48", width: "280", height: "70", rx: "5", fill: C.surface2, stroke: C.green }),
        h.svgText.attrs({ x: "754", y: "70", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700", "font-family": "var(--sans)" }).children("3. Retour du métal à échéance"),
        h.svgText.attrs({ x: "754", y: "88", "text-anchor": "middle", fill: C.green, "font-size": "11", "font-family": "var(--mono)" }).children("Équilibre + rente 7–10 %/an"),
        h.svgText.attrs({ x: "754", y: "106", "text-anchor": "middle", fill: C.muted, "font-size": "10", "font-family": "var(--sans)" }).children("Le crédit baisse & le billet tient")
      ),

      // Cadre bas : Boucle de rupture (rouge)
      h.rect.attrs({
        x: "10",
        y: "152",
        width: "900",
        height: "126",
        rx: "6",
        fill: "rgba(229, 83, 66, 0.08)",
        stroke: "rgba(229, 83, 66, 0.42)"
      }),
      h.svgText
        .attrs({
          x: "26",
          y: "174",
          fill: C.redBright,
          "font-size": "11",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("BOUCLE 2 · LA RUPTURE (LAW 1720 · CAISSE D'ESCOMPTE 1783 · BANQUE DE FRANCE SEPT. 1805 & 1814)"),

      h.g.class("svg-year-group").on("click", onOpenSource("BF-017")).children(
        h.rect.attrs({ x: "26", y: "188", width: "225", height: "74", rx: "5", fill: C.surface2, stroke: C.red }),
        h.svgText.attrs({ x: "138", y: "210", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700", "font-family": "var(--sans)" }).children("1. Papier d'État illiquide"),
        h.svgText.attrs({ x: "138", y: "228", "text-anchor": "middle", fill: C.redBright, "font-size": "11", "font-family": "var(--mono)" }).children("80 M / 97 M en déc. 1805"),
        h.svgText.attrs({ x: "138", y: "246", "text-anchor": "middle", fill: C.muted, "font-size": "10", "font-family": "var(--sans)" }).children("Pris à 6 % (invendable à 12 %)")
      ),
      h.svgText.attrs({ x: "273", y: "228", "text-anchor": "middle", fill: C.redBright, "font-size": "18", "font-weight": "700" }).children("→"),
      h.g.class("svg-year-group").on("click", onOpenSource("BF-017")).children(
        h.rect.attrs({ x: "295", y: "188", width: "275", height: "74", rx: "5", fill: C.surface2, stroke: C.red }),
        h.svgText.attrs({ x: "432", y: "210", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700", "font-family": "var(--sans)" }).children("2. Les caves se vident : levier 66×"),
        h.svgText.attrs({ x: "432", y: "228", "text-anchor": "middle", fill: C.redBright, "font-size": "11", "font-family": "var(--mono)" }).children("79 M billets / 1,2 M métal"),
        h.svgText.attrs({ x: "432", y: "246", "text-anchor": "middle", fill: C.muted, "font-size": "10", "font-family": "var(--sans)" }).children("23 sept. 1805 (lettre Perregaux)")
      ),
      h.svgText.attrs({ x: "592", y: "228", "text-anchor": "middle", fill: C.redBright, "font-size": "18", "font-weight": "700" }).children("→"),
      h.g.class("svg-year-group").on("click", onOpenSource("POL-002")).children(
        h.rect.attrs({ x: "614", y: "188", width: "280", height: "74", rx: "5", fill: C.surface2, stroke: C.red }),
        h.svgText.attrs({ x: "754", y: "210", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700", "font-family": "var(--sans)" }).children("3. Bank run, rationnement & tutelle"),
        h.svgText.attrs({ x: "754", y: "228", "text-anchor": "middle", fill: C.redBright, "font-size": "11", "font-family": "var(--mono)" }).children("Billet -8 % · Faillite Récamier"),
        h.svgText.attrs({ x: "754", y: "246", "text-anchor": "middle", fill: C.muted, "font-size": "10", "font-family": "var(--sans)" }).children("Fouché : tous courent aux écus")
      )
    )
}

/**
 * Graphique 1 : Escomptes commerciaux vs Avances au Trésor (1800-1815)
 */
export const ConstraintSvgChart = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<AnnualPoint>,
  selectedYear: string,
  onSelect: (yearLabel: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 335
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
      h.rect.attrs({
        x: fmt(crisis1805X),
        y: String(padT),
        width: fmt(step * 2),
        height: String(plotH),
        fill: C.redSoft
      }),
      h.svgText
        .attrs({
          x: fmt(crisis1805X + step),
          y: String(padT + 14),
          "text-anchor": "middle",
          fill: C.redBright,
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
        fill: C.redSoft
      }),
      h.svgText
        .attrs({
          x: fmt(crisis1814X + step),
          y: String(padT + 14),
          "text-anchor": "middle",
          fill: C.redBright,
          "font-size": "10",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("Guerre & Invasion (317 %)"),

      ...gridTicks.flatMap((tick) => {
        const y = yOf(tick)
        return [
          h.line.attrs({
            x1: String(padL),
            x2: String(W - padR),
            y1: fmt(y),
            y2: fmt(y),
            stroke: tick === 0 ? C.axis : C.grid,
            "stroke-width": tick === 0 ? "1.2" : "1"
          }),
          h.svgText
            .attrs({
              x: String(padL - 8),
              y: fmt(y + 3.5),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${tick} M`)
        ]
      }),

      ...[0, 25, 50, 75, 100].map((pct) =>
        h.svgText
          .attrs({
            x: String(W - padR + 8),
            y: fmt(yRatio(pct) + 3.5),
            "text-anchor": "start",
            fill: C.gold,
            "font-size": "10",
            "font-family": "var(--mono)"
          })
          .children(pct === 100 ? "≥100%" : `${pct}%`)
      ),
      h.svgText
        .attrs({
          x: String(W - 6),
          y: String(padT - 10),
          "text-anchor": "end",
          fill: C.gold,
          "font-size": "9",
          "font-style": "italic",
          "font-family": "var(--sans)"
        })
        .children("Ratio Trésor/Esc. (plafonné 100 % · 1814 = 317 % ↑)"),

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
            ? C.green
            : pt.grade === "mixte"
              ? C.blue
              : C.gold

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
              fill: isSel ? "rgba(229, 83, 66, 0.16)" : "transparent",
              stroke: isSel ? C.red : "transparent",
              "stroke-width": isSel ? "1.2" : "0"
            }),
            h.rect.attrs({
              x: fmt(commX),
              y: fmt(commY),
              width: fmt(barW),
              height: fmt(Math.max(2, padT + plotH - commY)),
              rx: "2",
              fill: C.blue,
              opacity: isSel ? "1" : "0.85"
            }),
            h.rect.attrs({
              x: fmt(treasX),
              y: fmt(treasY),
              width: fmt(barW),
              height: fmt(Math.max(2, padT + plotH - treasY)),
              rx: "2",
              fill: C.red,
              opacity: isSel ? "1" : "0.92"
            }),
            h.svgText
              .attrs({
                x: fmt(x0 + step / 2),
                y: String(padT + plotH + 17),
                "text-anchor": "middle",
                fill: isSel ? C.ink : C.soft,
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

      h.polyline.attrs({
        points: ratioPoints,
        fill: "none",
        stroke: C.gold,
        "stroke-width": "2.3",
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
            r: isSel ? "5" : "3.5",
            fill: pt.ratioPct > 100 ? C.red : C.surface,
            stroke: pt.ratioPct > 100 ? C.redBright : C.gold,
            "stroke-width": "2"
          }),
          (pt.ratioPct >= 40 || isSel) &&
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(cy - 9),
                "text-anchor": "middle",
                fill: pt.ratioPct > 100 ? C.redBright : C.gold,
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
          .attrs({ id: "divGradDark", x1: "0", y1: "0", x2: "0", y2: "1" })
          .children(
            h.stop.attrs({ offset: "0%", "stop-color": C.gold, "stop-opacity": "0.35" }),
            h.stop.attrs({ offset: "100%", "stop-color": C.gold, "stop-opacity": "0.02" })
          )
      ),
      h.rect.attrs({
        x: String(padL),
        y: fmt(renteTop),
        width: String(plotW),
        height: fmt(renteBot - renteTop),
        fill: C.blueSoft
      }),
      h.svgText
        .attrs({
          x: String(W - padR - 6),
          y: fmt(renteTop + 12),
          "text-anchor": "end",
          fill: C.blue,
          "font-size": "9.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("Rente 5 % consolidés (5,35–7,0 % en 1807–1813)"),

      ...[0, 3, 6, 9, 12].flatMap((t) => {
        const y = yOf(t)
        return [
          h.line.attrs({
            x1: String(padL),
            x2: String(W - padR),
            y1: fmt(y),
            y2: fmt(y),
            stroke: t === 0 ? C.axis : C.grid,
            "stroke-width": "1"
          }),
          h.svgText
            .attrs({
              x: String(padL - 8),
              y: fmt(y + 3.5),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${t}%`)
        ]
      }),

      h.line.attrs({
        x1: String(padL),
        x2: String(W - padR),
        y1: fmt(floor6Y),
        y2: fmt(floor6Y),
        stroke: C.red,
        "stroke-width": "1.6",
        "stroke-dasharray": "5 4"
      }),
      h.svgText
        .attrs({
          x: String(padL + 6),
          y: fmt(floor6Y - 5),
          fill: C.redBright,
          "font-size": "9.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("Plancher statutaire garanti 6 % (décret 1808, art. 21)"),

      h.path.attrs({ d: areaPath, fill: "url(#divGradDark)" }),
      h.polyline.attrs({
        points: lineCoords.join(" "),
        fill: "none",
        stroke: C.gold,
        "stroke-width": "2.6",
        "stroke-linejoin": "round"
      }),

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
              fill: isSel ? C.goldSoft : "transparent",
              rx: "4"
            }),
            h.circle.attrs({
              cx: fmt(cx),
              cy: fmt(cy),
              r: isSel ? "6" : "4",
              fill: isSel ? C.red : C.surface,
              stroke: isSel ? C.redBright : C.gold,
              "stroke-width": "2.2"
            }),
            (isSel || i === 0 || i === 3 || i === 5 || i === 7 || i === 14 || i === 15) &&
              h.svgText
                .attrs({
                  x: fmt(cx),
                  y: fmt(cy - 10),
                  "text-anchor": "middle",
                  fill: isSel ? C.redBright : C.gold,
                  "font-size": "9.5",
                  "font-weight": "700",
                  "font-family": "var(--mono)"
                })
                .children(`${pt.dividendAnnualizedPct.toFixed(1)}%`),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: String(padT + plotH + 18),
                "text-anchor": "middle",
                fill: isSel ? C.ink : C.soft,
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
            stroke: t === 0 ? C.axis : C.grid,
            "stroke-width": "1"
          }),
          h.svgText
            .attrs({
              x: String(padL - 8),
              y: fmt(y + 3.5),
              "text-anchor": "end",
              fill: C.muted,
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
              fill: isSel ? C.blueSoft : "transparent"
            }),
            h.line.attrs({
              x1: fmt(cx),
              x2: fmt(cx),
              y1: fmt(yMax),
              y2: fmt(yMin),
              stroke: danger ? C.red : C.blue,
              "stroke-width": "3.5",
              "stroke-linecap": "round"
            }),
            h.circle.attrs({ cx: fmt(cx), cy: fmt(yMax), r: "4.2", fill: C.green }),
            h.circle.attrs({
              cx: fmt(cx),
              cy: fmt(yMin),
              r: danger ? "5.2" : "4",
              fill: danger ? C.red : C.surface,
              stroke: danger ? C.redBright : C.blue,
              "stroke-width": "2"
            }),
            danger &&
              h.svgText
                .attrs({
                  x: fmt(cx),
                  y: fmt(yMin - 9),
                  "text-anchor": "middle",
                  fill: C.redBright,
                  "font-size": "9.5",
                  "font-weight": "700",
                  "font-family": "var(--mono)"
                })
                .children(`${pt.specieMinM}M`),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: String(padT + plotH + 18),
                "text-anchor": "middle",
                fill: isSel ? C.ink : C.soft,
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
 * Graphique 4 : Fortunes documentées vs Krachs & débets
 */
export const FortunesSvgChart = <M>(
  h: Html.H<M>,
  profiles: ReadonlyArray<CapitalistProfile>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 900
  const rowH = 34
  const padL = 195
  const padR = 260
  const padT = 26
  const H = padT + profiles.length * rowH + 16
  const barMaxW = W - padL - padR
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
          fill: C.muted,
          "font-size": "10",
          "font-style": "italic",
          "font-family": "var(--sans)"
        })
        .children("Échelle √(M F) : fortunes accumulées (émeraude/laiton) face aux krachs & débets (vermillon)"),
      ...profiles.map((p, i) => {
        const y = padT + i * rowH
        const w = scaleW(p.amountM)
        const fill =
          p.amountKind === "passif"
            ? C.red
            : p.amountKind === "fortune"
              ? C.green
              : C.gold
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
                fill: C.ink,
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
                fill: fill === C.red ? C.redBright : C.soft,
                "font-size": "10.2",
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
        .children("69"),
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

/**
 * Graphique 6 : Qui met vraiment l'argent sur la table en 1800 ? (An VIII)
 */
export const CapitalOrigin1800Svg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 880
  const H = 170
  const barX = 210
  const barW = 560
  const stateW = (5.0 / 30) * barW
  const privW = (2.59 / 30) * barW
  const unsubW = barW - stateW - privW

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Répartition réelle du capital de la Banque de France en 1800 (An VIII)"
    })
    .children(
      h.svgText
        .attrs({
          x: String(barX - 12),
          y: "36",
          "text-anchor": "end",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("Capital statutaire (30 M F)"),
      h.g.class("svg-year-group").on("click", onOpenSource("BF-001")).children(
        h.rect.attrs({ x: String(barX), y: "18", width: fmt(stateW), height: "28", rx: "3", fill: C.red }),
        h.rect.attrs({ x: fmt(barX + stateW + 2), y: "18", width: fmt(privW), height: "28", rx: "3", fill: C.green }),
        h.rect.attrs({
          x: fmt(barX + stateW + privW + 4),
          y: "18",
          width: fmt(unsubW - 4),
          height: "28",
          rx: "3",
          fill: C.surface2,
          stroke: C.axis,
          "stroke-dasharray": "4 3"
        }),
        h.svgText
          .attrs({
            x: fmt(barX + stateW + privW + unsubW / 2),
            y: "36",
            "text-anchor": "middle",
            fill: C.muted,
            "font-size": "10.5",
            "font-family": "var(--sans)"
          })
          .children("22,41 M F non encore placés en An VIII (2 ans et demi pour y parvenir)")
      ),
      // Trapèze de zoom reliant 0 → 7,59 M (ligne 1) à 100 % = 7,59 M (ligne 2)
      h.polygon.attrs({
        points: `${barX},46 ${fmt(barX + stateW + privW + 2)},46 ${barX + barW},82 ${barX},82`,
        fill: "rgba(220, 168, 79, 0.08)",
        stroke: "rgba(220, 168, 79, 0.35)",
        "stroke-dasharray": "4 3"
      }),
      h.svgText
        .attrs({
          x: fmt(barX + 185),
          y: "69",
          fill: C.gold,
          "font-size": "9.5",
          "font-weight": "700",
          "font-family": "var(--mono)"
        })
        .children("Zoom sur les 7,59 M F réellement libérés (25,3 % du capital affiché) ↓"),

      h.svgText
        .attrs({
          x: String(barX - 12),
          y: "102",
          "text-anchor": "end",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("Actions libérées An VIII (7,59 M)"),
      h.g.class("svg-year-group").on("click", onOpenSource("BF-001")).children(
        h.rect.attrs({ x: String(barX), y: "82", width: fmt((5.0 / 7.59) * barW), height: "32", rx: "3", fill: C.red }),
        h.svgText
          .attrs({
            x: fmt(barX + ((5.0 / 7.59) * barW) / 2),
            y: "102",
            "text-anchor": "middle",
            fill: "#ffffff",
            "font-size": "11",
            "font-weight": "700",
            "font-family": "var(--mono)"
          })
          .children("État (Caisse d'amort.) : 5 000 actions · 65,9 %"),
        h.rect.attrs({
          x: fmt(barX + (5.0 / 7.59) * barW + 3),
          y: "82",
          width: fmt((2.59 / 7.59) * barW - 3),
          height: "32",
          rx: "3",
          fill: C.green
        }),
        h.svgText
          .attrs({
            x: fmt(barX + (5.0 / 7.59) * barW + ((2.59 / 7.59) * barW) / 2),
            y: "102",
            "text-anchor": "middle",
            fill: "#0b1510",
            "font-size": "10.5",
            "font-weight": "700",
            "font-family": "var(--mono)"
          })
          .children("Privés : 2 590 · 34,1 %")
      ),

      h.svgText
        .attrs({ x: String(barX), y: "142", fill: C.soft, "font-size": "10.5", "font-family": "var(--sans)" })
        .children("+ 5 M F de cautionnements en compte courant public (art. 2) + fusion de la Caisse des comptes courants (24,56 M d'actifs)."),
      h.svgText
        .attrs({ x: String(barX), y: "158", fill: C.muted, "font-size": "10", "font-style": "italic", "font-family": "var(--sans)" })
        .children("Dès 1802, la Caisse d'amortissement revend ses 5 000 actions avec bénéfice à un groupe de banquiers privés (Plessis 2000).")
    )
}

/**
 * Graphique 7 : « Argent gratuit » vs Contrainte métallique — Levier Billets max / Encaisse min
 */
export const MoneyLeverageSvgChart = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<AnnualPoint>,
  selectedYear: string,
  onSelect: (yearLabel: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 250
  const padL = 54
  const padR = 24
  const padT = 28
  const padB = 40
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const step = plotW / series.length
  const maxLev = 85
  const yOf = (lev: number): number =>
    padT + plotH - (Math.sqrt(Math.min(lev, maxLev)) / Math.sqrt(maxLev)) * plotH

  const ticks = [1, 4, 10, 25, 65]

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Ratio billets en circulation sur encaisse métallique minimale (1800-1815)"
    })
    .children(
      h.rect.attrs({
        x: String(padL),
        y: String(padT),
        width: String(plotW),
        height: fmt(yOf(10) - padT),
        fill: C.redSoft
      }),
      h.svgText
        .attrs({
          x: String(W - padR - 6),
          y: fmt(padT + 13),
          "text-anchor": "end",
          fill: C.redBright,
          "font-size": "9.5",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("Zone de rupture métallique (> 10 F de billets par franc d'espèces · échelle √)"),

      ...ticks.flatMap((t) => {
        const y = yOf(t)
        return [
          h.line.attrs({
            x1: String(padL),
            x2: String(W - padR),
            y1: fmt(y),
            y2: fmt(y),
            stroke: t === 10 ? C.red : C.grid,
            "stroke-dasharray": t === 10 ? "4 3" : "none",
            "stroke-width": "1"
          }),
          h.svgText
            .attrs({
              x: String(padL - 8),
              y: fmt(y + 3.5),
              "text-anchor": "end",
              fill: t === 10 ? C.redBright : C.muted,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${t}×`)
        ]
      }),

      ...series.map((pt, i) => {
        const lev = pt.notesMaxM / Math.max(0.5, pt.specieMinM)
        const x0 = padL + i * step
        const barW = Math.max(14, step * 0.54)
        const bx = x0 + (step - barW) / 2
        const by = yOf(lev)
        const isSel = pt.yearLabel === selectedYear
        const rupture = lev >= 10
        return h.g
          .class("svg-year-group", isSel && "is-selected")
          .on("click", onSelect(pt.yearLabel))
          .children(
            h.rect.attrs({
              x: fmt(x0 + 2),
              y: String(padT),
              width: fmt(step - 4),
              height: String(plotH + 26),
              rx: "4",
              fill: isSel ? C.redSoft : "transparent"
            }),
            h.rect.attrs({
              x: fmt(bx),
              y: fmt(by),
              width: fmt(barW),
              height: fmt(Math.max(3, padT + plotH - by)),
              rx: "2.5",
              fill: rupture ? C.red : C.green,
              opacity: isSel ? "1" : "0.9"
            }),
            (isSel || rupture || i === 0 || i === 7 || i === 15) &&
              h.svgText
                .attrs({
                  x: fmt(x0 + step / 2),
                  y: fmt(by - 6),
                  "text-anchor": "middle",
                  fill: rupture ? C.redBright : C.green,
                  "font-size": "9.5",
                  "font-weight": "700",
                  "font-family": "var(--mono)"
                })
                .children(`${lev >= 10 ? Math.round(lev) : lev.toFixed(1)}×`),
            h.svgText
              .attrs({
                x: fmt(x0 + step / 2),
                y: String(padT + plotH + 18),
                "text-anchor": "middle",
                fill: isSel ? C.ink : C.soft,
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
 * Graphique 8 : Monnaie & Crédit — Billets max en circulation vs Portefeuille d'escompte (1800-1815)
 */
export const BilletsVsPortefeuilleSvg = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<AnnualPoint>,
  selectedYear: string,
  onSelect: (yearLabel: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 240
  const padL = 52
  const padR = 24
  const padT = 26
  const padB = 38
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const maxY = 160
  const step = plotW / series.length
  const xOf = (i: number): number => padL + i * step + step / 2
  const yOf = (v: number): number => padT + plotH - (v / maxY) * plotH

  // Portefeuille max issu de Courtois Annexe M (analyses/02)
  const portMax = [21, 34, 67, 72, 76, 93, 71, 71, 106, 131, 149, 135, 42, 58, 33, 43]
  const notesLine = series.map((pt, i) => `${fmt(xOf(i))},${fmt(yOf(pt.notesMaxM))}`).join(" ")
  const portLine = series.map((_pt, i) => `${fmt(xOf(i))},${fmt(yOf(portMax[i] ?? 0))}`).join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Billets maximum en circulation comparés au portefeuille maximum (1800-1815)"
    })
    .children(
      ...[0, 40, 80, 120, 150].flatMap((t) => {
        const y = yOf(t)
        return [
          h.line.attrs({ x1: String(padL), x2: String(W - padR), y1: fmt(y), y2: fmt(y), stroke: t === 0 ? C.axis : C.grid, "stroke-width": "1" }),
          h.svgText.attrs({ x: String(padL - 8), y: fmt(y + 3.5), "text-anchor": "end", fill: C.muted, "font-size": "10", "font-family": "var(--mono)" }).children(`${t} M`)
        ]
      }),
      h.polyline.attrs({ points: portLine, fill: "none", stroke: C.blue, "stroke-width": "2.2", "stroke-dasharray": "5 3" }),
      h.polyline.attrs({ points: notesLine, fill: "none", stroke: C.green, "stroke-width": "2.6" }),
      ...series.map((pt, i) => {
        const cx = xOf(i)
        const isSel = pt.yearLabel === selectedYear
        const pVal = portMax[i] ?? 0
        return h.g.class("svg-year-group", isSel && "is-selected").on("click", onSelect(pt.yearLabel)).children(
          h.rect.attrs({ x: fmt(padL + i * step + 2), y: String(padT), width: fmt(step - 4), height: String(plotH + 26), rx: "4", fill: isSel ? C.greenSoft : "transparent" }),
          h.circle.attrs({ cx: fmt(cx), cy: fmt(yOf(pVal)), r: "3.4", fill: C.surface, stroke: C.blue, "stroke-width": "1.8" }),
          h.circle.attrs({ cx: fmt(cx), cy: fmt(yOf(pt.notesMaxM)), r: isSel ? "5.2" : "3.8", fill: C.green }),
          (i === 5 || i === 10 || i === 12 || i === 14 || isSel) &&
            h.svgText.attrs({ x: fmt(cx), y: fmt(yOf(pt.notesMaxM) - 8), "text-anchor": "middle", fill: C.green, "font-size": "9.5", "font-weight": "700", "font-family": "var(--mono)" }).children(`${pt.notesMaxM}M`),
          h.svgText.attrs({ x: fmt(cx), y: String(padT + plotH + 18), "text-anchor": "middle", fill: isSel ? C.ink : C.soft, "font-size": "10", "font-weight": isSel ? "700" : "500", "font-family": "var(--mono)" }).children(pt.yearLabel)
        )
      })
    )
}

/**
 * Graphique 9 : Rente 5 % consolidés vs Cours de l'action Banque de France (points attestés 1799-1815)
 */
export const RenteVsShareSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 250
  const padL = 52
  const padR = 58
  const padT = 28
  const padB = 42
  const plotW = W - padL - padR
  const plotH = H - padT - padB

  const xOfYear = (yr: number): number => padL + ((yr - 1799) / (1815 - 1799)) * plotW
  const yRente = (f: number): number => padT + plotH - (f / 100) * plotH
  const yShare = (f: number): number => padT + plotH - ((f - 900) / 650) * plotH

  // Points strictement attestés (Courtois 1877, Fournier de Flaix 1880, Fouché t.2 1805-1806)
  const rentePts: ReadonlyArray<{ readonly yr: number; readonly val: number; readonly lbl: string; readonly src: string }> = [
    { yr: 1799.0, val: 7.0, lbl: "7 F (1799)", src: "BF-020" },
    { yr: 1799.85, val: 11.38, lbl: "11,4 F (Brumaire)", src: "BF-020" },
    { yr: 1805.7, val: 53.7, lbl: "53,7 F (sept. 05)", src: "POL-002" },
    { yr: 1806.35, val: 61.9, lbl: "61,9 F (mai 06)", src: "POL-002" },
    { yr: 1807.65, val: 93.4, lbl: "93,4 F (pic août 07)", src: "BF-020" },
    { yr: 1813.02, val: 80.2, lbl: "80,2 F (janv. 13)", src: "BF-020" },
    { yr: 1813.7, val: 71.0, lbl: "71 F (1813)", src: "BF-020" }
  ]

  const sharePts: ReadonlyArray<{ readonly yr: number; readonly val: number; readonly lbl: string; readonly src: string }> = [
    { yr: 1800.15, val: 1000, lbl: "1 000 F (pair)", src: "BF-001" },
    { yr: 1800.7, val: 1450, lbl: "1 450 F", src: "BF-020" },
    { yr: 1804.5, val: 1187.5, lbl: "1 188 F", src: "BF-020" },
    { yr: 1805.75, val: 1243, lbl: "1 243 F (sept. 05)", src: "POL-002" },
    { yr: 1806.35, val: 1077.5, lbl: "1 078 F (8 mai 06)", src: "POL-002" },
    { yr: 1807.5, val: 1430, lbl: "1 430 F (1807)", src: "BF-020" },
    { yr: 1810.5, val: 1295, lbl: "1 295 F", src: "BF-020" },
    { yr: 1815.5, val: 1228, lbl: "1 228 F (1815)", src: "BF-020" }
  ]

  const renteStr = rentePts.map((p) => `${fmt(xOfYear(p.yr))},${fmt(yRente(p.val))}`).join(" ")
  const shareStr = sharePts.map((p) => `${fmt(xOfYear(p.yr))},${fmt(yShare(p.val))}`).join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Évolution comparée de la rente 5 % consolidés et de l'action Banque de France (1799-1815)"
    })
    .children(
      ...[0, 25, 50, 75, 100].flatMap((t) => {
        const y = yRente(t)
        return [
          h.line.attrs({ x1: String(padL), x2: String(W - padR), y1: fmt(y), y2: fmt(y), stroke: t === 0 ? C.axis : C.grid, "stroke-width": "1" }),
          h.svgText.attrs({ x: String(padL - 8), y: fmt(y + 3.5), "text-anchor": "end", fill: C.blue, "font-size": "10", "font-family": "var(--mono)" }).children(`${t} F`)
        ]
      }),
      ...[1000, 1200, 1400].map((s) =>
        h.svgText.attrs({ x: String(W - padR + 8), y: fmt(yShare(s) + 3.5), "text-anchor": "start", fill: C.gold, "font-size": "10", "font-family": "var(--mono)" }).children(`${s} F`)
      ),
      ...[1799, 1801, 1803, 1805, 1807, 1809, 1811, 1813, 1815].map((yr) =>
        h.svgText.attrs({ x: fmt(xOfYear(yr)), y: String(padT + plotH + 18), "text-anchor": "middle", fill: C.muted, "font-size": "10", "font-family": "var(--mono)" }).children(String(yr))
      ),
      h.polyline.attrs({ points: renteStr, fill: "none", stroke: C.blue, "stroke-width": "2.4", "stroke-dasharray": "4 3" }),
      h.polyline.attrs({ points: shareStr, fill: "none", stroke: C.gold, "stroke-width": "2.6" }),
      ...rentePts.map((p) =>
        h.g.class("svg-year-group").on("click", onOpenSource(p.src)).children(
          h.circle.attrs({ cx: fmt(xOfYear(p.yr)), cy: fmt(yRente(p.val)), r: "4.2", fill: C.blue }),
          (p.val === 7.0 || p.val === 93.4 || p.val === 71.0) &&
            h.svgText.attrs({ x: fmt(xOfYear(p.yr)), y: fmt(yRente(p.val) - 8), "text-anchor": "middle", fill: C.blue, "font-size": "9.5", "font-weight": "700", "font-family": "var(--mono)" }).children(p.lbl)
        )
      ),
      ...sharePts.map((p) =>
        h.g.class("svg-year-group").on("click", onOpenSource(p.src)).children(
          h.circle.attrs({ cx: fmt(xOfYear(p.yr)), cy: fmt(yShare(p.val)), r: "4.6", fill: p.val === 1077.5 ? C.red : C.gold }),
          (p.val === 1450 || p.val === 1077.5 || p.val === 1430 || p.val === 1228) &&
            h.svgText.attrs({
              x: fmt(xOfYear(p.yr)),
              y: fmt(p.val === 1077.5 ? yShare(p.val) + 15 : yShare(p.val) - 8),
              "text-anchor": "middle",
              fill: p.val === 1077.5 ? C.redBright : C.gold,
              "font-size": "9.5",
              "font-weight": "700",
              "font-family": "var(--mono)"
            }).children(p.lbl)
        )
      )
    )
}

/**
 * Graphique 10 : Trajectoires de fortunes attestées dans le temps (1780-1847)
 * Distingue strictement : actifs en France (émeraude), actifs/flux hors-France (laiton), krachs papier/crédit (vermillon).
 */
export const WealthTrajectorySvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 316
  const padL = 62
  const padR = 165
  const padT = 30
  const padB = 42
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const xOf = (yr: number): number => padL + ((yr - 1780) / (1848 - 1780)) * plotW
  // Échelle signée en √(|M F|) de -25 M (krachs) à +12 M (fortunes nettes) — Ouvrard annoté hors-échelle (-141,5 M)
  const zeroY = padT + plotH * 0.56
  const yOf = (signedM: number): number => {
    if (signedM >= 0) {
      return zeroY - (Math.sqrt(Math.min(signedM, 13)) / Math.sqrt(13)) * (zeroY - padT - 10)
    }
    return zeroY + (Math.sqrt(Math.min(-signedM, 24)) / Math.sqrt(24)) * (padT + plotH - zeroY - 8)
  }

  interface Track {
    readonly name: string
    readonly color: string
    readonly tag: string
    readonly src: string
    readonly pts: ReadonlyArray<{ readonly yr: number; readonly val: number; readonly lbl?: string }>
  }

  const tracks: ReadonlyArray<Track> = [
    {
      name: "Delessert (France · sucre & banque)",
      color: C.green,
      tag: "> 11 M (1847)",
      src: "CAP-001",
      pts: [
        { yr: 1801, val: 1.0, lbl: "Passy 1801" },
        { yr: 1812, val: 4.5, lbl: "Baron 1812" },
        { yr: 1847, val: 11.2, lbl: "> 11 M F" }
      ]
    },
    {
      name: "Claude Périer (France · Vizille & Anzin)",
      color: "#6ee0ad",
      tag: "~5,8 M (1801)",
      src: "CAP-001",
      pts: [
        { yr: 1780, val: 1.02, lbl: "Vizille 1,02 M" },
        { yr: 1795, val: 3.2, lbl: "Anzin 1795" },
        { yr: 1801, val: 5.8, lbl: "~5,8 M F" }
      ]
    },
    {
      name: "Hottinguer (hors-FR Antigua → Paris)",
      color: C.gold,
      tag: "4,0 M (1841)",
      src: "CAP-001",
      pts: [
        { yr: 1793, val: 2.5, lbl: "Dot 100k £" },
        { yr: 1841, val: 4.0, lbl: "4,0 M (DQ7)" }
      ]
    },
    {
      name: "Napoléon (actions BdF · via Bergeron)",
      color: C.blue,
      tag: "1 000 act. (1808, sec.)",
      src: "BF-029",
      pts: [
        { yr: 1800, val: 0.03 },
        { yr: 1808, val: 1.2, lbl: "1 000 act. (sec.)" }
      ]
    },
    {
      name: "Desprez (confiscation & faillite)",
      color: C.redBright,
      tag: "-13,1 M (1807)",
      src: "CAP-001",
      pts: [
        { yr: 1805, val: 7.9, lbl: "17,6 % BdF" },
        { yr: 1806.3, val: -4.0 },
        { yr: 1807.9, val: -13.13, lbl: "-13,1 M" }
      ]
    },
    {
      name: "Récamier (krach nov. 1805)",
      color: C.red,
      tag: "-21 M / -9,6 M",
      src: "POL-002",
      pts: [
        { yr: 1798, val: 2.0, lbl: "Hôtel 1798" },
        { yr: 1805.9, val: -21.0, lbl: "-21 M (ou -9,6)" }
      ]
    }
  ]

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Trajectoires de fortunes attestées et krachs de 1780 à 1847"
    })
    .children(
      // Ligne zéro
      h.line.attrs({ x1: String(padL), x2: String(W - padR), y1: fmt(zeroY), y2: fmt(zeroY), stroke: C.axis, "stroke-width": "1.5" }),
      h.svgText.attrs({ x: String(padL - 8), y: fmt(zeroY + 3.5), "text-anchor": "end", fill: C.ink, "font-size": "10", "font-weight": "700", "font-family": "var(--mono)" }).children("0 F"),
      ...[10, 5, 1, -5, -15, -21].flatMap((v) => {
        const y = yOf(v)
        return [
          h.line.attrs({ x1: String(padL), x2: String(W - padR), y1: fmt(y), y2: fmt(y), stroke: C.grid, "stroke-width": "1" }),
          h.svgText.attrs({ x: String(padL - 8), y: fmt(y + 3.5), "text-anchor": "end", fill: v < 0 ? C.redBright : C.muted, "font-size": "9.5", "font-family": "var(--mono)" }).children(`${v > 0 ? "+" : ""}${v} M`)
        ]
      }),
      ...[1780, 1790, 1800, 1805, 1810, 1820, 1830, 1840, 1847].map((yr) =>
        h.svgText.attrs({ x: fmt(xOf(yr)), y: String(padT + plotH + 18), "text-anchor": "middle", fill: C.muted, "font-size": "10", "font-family": "var(--mono)" }).children(String(yr))
      ),
      h.svgText.attrs({ x: String(padL + 6), y: "16", fill: C.muted, "font-size": "9.5", "font-style": "italic", "font-family": "var(--sans)" }).children("Points attestés uniquement (lignes pointillées entre bornes) · Hors-échelle : débet Ouvrard = -141,5 M F en 1806 · Rothschild Francfort = 0,058 M en 1808"),
      ...tracks.map((tr) => {
        const linePts = tr.pts.map((p) => `${fmt(xOf(p.yr))},${fmt(yOf(p.val))}`).join(" ")
        const last = tr.pts[tr.pts.length - 1]!
        return h.g.class("svg-year-group").on("click", onOpenSource(tr.src)).children(
          h.polyline.attrs({ points: linePts, fill: "none", stroke: tr.color, "stroke-width": "2.2", "stroke-dasharray": "5 3" }),
          ...tr.pts.map((p) =>
            h.g.children(
              h.circle.attrs({ cx: fmt(xOf(p.yr)), cy: fmt(yOf(p.val)), r: "4.4", fill: tr.color }),
              p.lbl !== undefined &&
                h.svgText.attrs({
                  x: fmt(xOf(p.yr) + (p.yr === 1805.9 ? -6 : 6)),
                  y: fmt(yOf(p.val) + (p.val < -15 ? 14 : -6)),
                  "text-anchor": p.yr === 1805.9 ? "end" : "start",
                  fill: tr.color,
                  "font-size": "9",
                  "font-weight": "700",
                  "font-family": "var(--mono)"
                }).children(p.lbl)
            )
          ),
          h.svgText.attrs({
            x: String(W - padR + 8),
            y: fmt(yOf(last.val) + 3),
            fill: tr.color,
            "font-size": "9.5",
            "font-weight": "700",
            "font-family": "var(--sans)"
          }).children(tr.name.split(" (")[0] ?? tr.name)
        )
      })
    )
}

/**
 * Frise chronologique horizontale SVG : vraie flèche du temps de gauche à droite
 * Voie haute = Histoire politique & guerres · Axe central = Flèche du temps · Voie basse = Banque & monnaie
 */
export interface HorizontalTimelineItem {
  readonly year: string
  readonly shortMacro: string
  readonly shortBank: string
  readonly impact: "choc" | "tournant" | "construction"
}

export const HorizontalTimelineSvg = <M>(
  h: Html.H<M>,
  items: ReadonlyArray<HorizontalTimelineItem>,
  selectedYear: string,
  onSelect: (year: string) => M
): View.Content<M, never> => {
  const step = 142
  const padX = 80
  const W = Math.max(960, padX * 2 + (items.length - 1) * step + 56)
  const H = 296
  const axisY = 148

  const colorOf = (impact: "choc" | "tournant" | "construction"): string =>
    impact === "choc" ? C.red : impact === "tournant" ? C.gold : C.green

  const gapIdx = items.findIndex((it) => it.year === "1897")
  const hasGap = gapIdx >= 0 && gapIdx < items.length - 1
  const gapX = hasGap ? padX + gapIdx * step + step / 2 : -1

  return h.svg
    .class("syc-svg-timeline")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      style: `min-width: ${Math.min(W, 1340)}px`,
      role: "img",
      "aria-label": "Frise chronologique interactive comparant histoire politique et histoire de la Banque de France"
    })
    .children(
      h.defs.children(
        h.linearGradient.attrs({ id: "tlArrowGrad", x1: "0", y1: "0", x2: "1", y2: "0" }).children(
          h.stop.attrs({ offset: "0%", "stop-color": C.green }),
          h.stop.attrs({ offset: "48%", "stop-color": C.gold }),
          h.stop.attrs({ offset: "100%", "stop-color": C.red })
        )
      ),
      // Zones de fond Pôle 1 / Pôle 2
      hasGap &&
        h.g.children(
          h.rect.attrs({ x: "8", y: "26", width: fmt(gapX - 18), height: String(H - 52), rx: "8", fill: "rgba(220, 168, 79, 0.04)", stroke: "rgba(220, 168, 79, 0.14)" }),
          h.rect.attrs({ x: fmt(gapX + 12), y: "26", width: fmt(W - gapX - 20), height: String(H - 52), rx: "8", fill: "rgba(94, 160, 234, 0.05)", stroke: "rgba(94, 160, 234, 0.16)" }),
          h.svgText.attrs({ x: fmt(gapX), y: "42", "text-anchor": "middle", fill: C.gold, "font-size": "9", "font-weight": "700", "font-family": "var(--mono)" }).children("RUPTURE 1914")
        ),
      // Bandeaux de voie
      h.svgText.attrs({ x: "18", y: "18", fill: C.blue, "font-size": "10.5", "font-weight": "700", "font-family": "var(--mono)" }).children("▲ HISTOIRE POLITIQUE, GUERRES & RUPTURES"),
      h.svgText.attrs({ x: "18", y: String(H - 8), fill: C.gold, "font-size": "10.5", "font-weight": "700", "font-family": "var(--mono)" }).children("▼ BANQUE DE FRANCE, MONNAIE & CAPITAL"),

      // Grande flèche du temps dégradée (gauche -> droite)
      h.line.attrs({
        x1: "22",
        x2: String(W - 28),
        y1: String(axisY),
        y2: String(axisY),
        stroke: "url(#tlArrowGrad)",
        "stroke-width": "4",
        "stroke-linecap": "round"
      }),
      h.polygon.attrs({
        points: `${W - 30},${axisY - 9} ${W - 10},${axisY} ${W - 30},${axisY + 9}`,
        fill: C.red
      }),

      // Césure élégante 1814 // 1914
      hasGap &&
        h.g.children(
          h.rect.attrs({ x: fmt(gapX - 10), y: String(axisY - 14), width: "20", height: "28", fill: "#0f141d" }),
          h.line.attrs({ x1: fmt(gapX - 5), x2: fmt(gapX + 1), y1: String(axisY - 13), y2: String(axisY + 13), stroke: C.gold, "stroke-width": "2.2" }),
          h.line.attrs({ x1: fmt(gapX + 2), x2: fmt(gapX + 8), y1: String(axisY - 13), y2: String(axisY + 13), stroke: C.gold, "stroke-width": "2.2" })
        ),

      // Jalons cliquables largement espacés
      ...items.map((it, i) => {
        const cx = padX + i * step
        const col = colorOf(it.impact)
        const isSel = it.year === selectedYear
        const topY = i % 2 === 0 ? 58 : 92
        const botY = i % 2 === 0 ? 240 : 206

        return h.g
          .class("svg-year-group", "tl-node-group", isSel && "is-selected")
          .on("click", onSelect(it.year))
          .children(
            // Tiges verticales
            h.line.attrs({
              x1: fmt(cx),
              x2: fmt(cx),
              y1: String(topY + 13),
              y2: String(axisY - 11),
              stroke: isSel ? C.blue : C.axis,
              "stroke-width": isSel ? "2.4" : "1.2",
              "stroke-dasharray": isSel ? "none" : "3 3"
            }),
            h.line.attrs({
              x1: fmt(cx),
              x2: fmt(cx),
              y1: String(axisY + 11),
              y2: String(botY - 13),
              stroke: isSel ? col : C.axis,
              "stroke-width": isSel ? "2.4" : "1.2",
              "stroke-dasharray": isSel ? "none" : "3 3"
            }),
            // Étiquette haute (politique) — 126px de large, confortable
            h.rect.attrs({
              x: fmt(cx - 63),
              y: String(topY - 13),
              width: "126",
              height: "26",
              rx: "5",
              fill: isSel ? C.blueSoft : C.surface2,
              stroke: isSel ? C.blue : C.grid,
              "stroke-width": isSel ? "1.6" : "1"
            }),
            h.svgText.attrs({
              x: fmt(cx),
              y: String(topY + 3.5),
              "text-anchor": "middle",
              fill: isSel ? C.ink : C.soft,
              "font-size": "10",
              "font-weight": isSel ? "700" : "500",
              "font-family": "var(--sans)"
            }).children(it.shortMacro),
            // Halo sur le jalon actif
            isSel &&
              h.circle.attrs({
                cx: fmt(cx),
                cy: String(axisY),
                r: "17",
                fill: col,
                opacity: "0.22"
              }),
            // Nœud central sur la flèche
            h.circle.attrs({
              cx: fmt(cx),
              cy: String(axisY),
              r: isSel ? "10.5" : "7.5",
              fill: isSel ? col : C.surface,
              stroke: col,
              "stroke-width": isSel ? "3" : "2.4"
            }),
            // Pilule de date
            h.rect.attrs({
              x: fmt(cx - 31),
              y: String(axisY - 29),
              width: "62",
              height: "16",
              rx: "4",
              fill: isSel ? col : "#0e131c",
              stroke: col,
              "stroke-width": isSel ? "0" : "0.8"
            }),
            h.svgText.attrs({
              x: fmt(cx),
              y: String(axisY - 17.5),
              "text-anchor": "middle",
              fill: isSel ? "#0b0e14" : col,
              "font-size": "10",
              "font-weight": "700",
              "font-family": "var(--mono)"
            }).children(it.year),
            // Étiquette basse (Banque)
            h.rect.attrs({
              x: fmt(cx - 63),
              y: String(botY - 13),
              width: "126",
              height: "26",
              rx: "5",
              fill: isSel ? "rgba(229, 83, 66, 0.16)" : C.surface2,
              stroke: isSel ? col : C.grid,
              "stroke-width": isSel ? "1.6" : "1"
            }),
            h.svgText.attrs({
              x: fmt(cx),
              y: String(botY + 3.5),
              "text-anchor": "middle",
              fill: isSel ? C.ink : C.soft,
              "font-size": "10",
              "font-weight": isSel ? "700" : "500",
              "font-family": "var(--sans)"
            }).children(it.shortBank)
          )
      })
    )
}

/**
 * Graphique 11 : Hyperinflation des assignats (1790–1796)
 * Barres vermillon = Émissions cumulées (milliards, d'après Ramel / JSSP 1898)
 * Courbe laiton = Valeur en métal de 100 livres d'assignats (de 97 l. à 0,50 l.)
 */
export const AssignatsCrashSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 920
  const H = 245
  const padL = 56
  const padR = 62
  const padT = 26
  const padB = 40
  const plotW = W - padL - padR
  const plotH = H - padT - padB

  const pts: ReadonlyArray<{
    readonly lbl: string
    readonly issuedBn: number
    readonly val100: number
  }> = [
    { lbl: "Déc. 1790", issuedBn: 1.2, val100: 97 },
    { lbl: "Janv. 1792", issuedBn: 2.0, val100: 89 },
    { lbl: "Janv. 1793", issuedBn: 3.1, val100: 75 },
    { lbl: "Août 1793", issuedBn: 4.1, val100: 47 },
    { lbl: "Déb. 1794", issuedBn: 8.0, val100: 40 },
    { lbl: "Janv. 1795", issuedBn: 14.0, val100: 25 },
    { lbl: "Mi-1795", issuedBn: 30.0, val100: 5 },
    { lbl: "Févr. 1796", issuedBn: 45.6, val100: 0.5 }
  ]

  const step = plotW / pts.length
  const xOf = (i: number): number => padL + i * step + step / 2
  const yVal = (v: number): number => padT + plotH - (v / 100) * plotH
  const yIss = (bn: number): number => padT + plotH - (bn / 50) * plotH

  const lineStr = pts.map((p, i) => `${fmt(xOf(i))},${fmt(yVal(p.val100))}`).join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Effondrement des assignats de 1790 à 1796 : 45,6 milliards émis, valeur tombée à 0,50 livre"
    })
    .children(
      ...[0, 25, 50, 75, 100].flatMap((v) => {
        const y = yVal(v)
        return [
          h.line.attrs({ x1: String(padL), x2: String(W - padR), y1: fmt(y), y2: fmt(y), stroke: v === 0 ? C.axis : C.grid, "stroke-width": "1" }),
          h.svgText.attrs({ x: String(padL - 8), y: fmt(y + 3.5), "text-anchor": "end", fill: C.gold, "font-size": "10", "font-family": "var(--mono)" }).children(`${v} l.`)
        ]
      }),
      ...[0, 15, 30, 45].map((bn) =>
        h.svgText.attrs({ x: String(W - padR + 8), y: fmt(yIss(bn) + 3.5), "text-anchor": "start", fill: C.redBright, "font-size": "10", "font-family": "var(--mono)" }).children(`${bn} Md`)
      ),
      ...pts.map((p, i) => {
        const cx = xOf(i)
        const by = yIss(p.issuedBn)
        const barW = Math.max(22, step * 0.44)
        return h.g.class("svg-year-group").on("click", onOpenSource("BF-025")).children(
          h.rect.attrs({
            x: fmt(cx - barW / 2),
            y: fmt(by),
            width: fmt(barW),
            height: fmt(Math.max(3, padT + plotH - by)),
            rx: "3",
            fill: C.red,
            opacity: "0.55"
          }),
          h.svgText.attrs({
            x: fmt(cx),
            y: String(padT + plotH + 18),
            "text-anchor": "middle",
            fill: C.soft,
            "font-size": "9.5",
            "font-family": "var(--mono)"
          }).children(p.lbl)
        )
      }),
      h.polyline.attrs({ points: lineStr, fill: "none", stroke: C.gold, "stroke-width": "2.8", "stroke-linejoin": "round" }),
      ...pts.map((p, i) => {
        const cx = xOf(i)
        const cy = yVal(p.val100)
        return h.g.attrs({ "pointer-events": "none" }).children(
          h.circle.attrs({ cx: fmt(cx), cy: fmt(cy), r: "4.4", fill: C.gold }),
          h.svgText.attrs({
            x: fmt(cx),
            y: fmt(cy - 8),
            "text-anchor": "middle",
            fill: C.gold,
            "font-size": "9.5",
            "font-weight": "700",
            "font-family": "var(--mono)"
          }).children(p.val100 < 1 ? "0,50 l." : `${p.val100} l.`)
        )
      })
    )
}

/**
 * Graphique 12 : Contre-champ Banque d'Angleterre (1797-1815) vs Banque de France (1800-1815)
 */
export const BoeVsBdfSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 920
  const H = 250
  const padL = 220
  const padR = 130
  const barMax = W - padL - padR

  const rows: ReadonlyArray<{
    readonly label: string
    readonly boeVal: number
    readonly bdfVal: number
    readonly maxRef: number
    readonly boeTxt: string
    readonly bdfTxt: string
  }> = [
    {
      label: "Dette publique perpétuelle (1814–15)",
      boeVal: 22.4,
      bdfVal: 1.26,
      maxRef: 23,
      boeTxt: "~22,4 Mds F (£888,7 M)",
      bdfTxt: "~1,26 Md F (18× moins)"
    },
    {
      label: "Pic de billets en circulation",
      boeVal: 658,
      bdfVal: 134,
      maxRef: 680,
      boeTxt: "~658 M F (£26,1 M)",
      bdfTxt: "134 M F (1812)"
    },
    {
      label: "Décote max du billet vs or",
      boeVal: 29.2,
      bdfVal: 8.0,
      maxRef: 100,
      boeTxt: "-29,2 % (août 1813, 24 ans cours forcé)",
      bdfTxt: "-8 % BdF (1805) · vs -99,5 % assignats"
    }
  ]

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Comparaison chiffrée Banque d'Angleterre et Banque de France pendant les guerres napoléoniennes"
    })
    .children(
      h.g.class("svg-year-group").on("click", onOpenSource("BF-027")).children(
        h.rect.attrs({ x: String(padL), y: "8", width: "12", height: "12", rx: "2", fill: C.blue }),
        h.svgText.attrs({ x: String(padL + 18), y: "18", fill: C.blue, "font-size": "10.5", "font-weight": "700", "font-family": "var(--sans)" }).children("Banque d'Angleterre / Londres (inconvertible 1797–1821)"),
        h.rect.attrs({ x: String(padL + 335), y: "8", width: "12", height: "12", rx: "2", fill: C.gold }),
        h.svgText.attrs({ x: String(padL + 353), y: "18", fill: C.gold, "font-size": "10.5", "font-weight": "700", "font-family": "var(--sans)" }).children("Banque de France / Paris (convertible métal 1800–1815)")
      ),
      ...rows.map((r, idx) => {
        const y0 = 42 + idx * 68
        const wBoe = Math.max(8, (r.boeVal / r.maxRef) * barMax)
        const wBdf = Math.max(8, (r.bdfVal / r.maxRef) * barMax)
        return h.g.class("svg-year-group").on("click", onOpenSource("BF-027")).children(
          h.svgText.attrs({
            x: String(padL - 12),
            y: String(y0 + 24),
            "text-anchor": "end",
            fill: C.ink,
            "font-size": "11",
            "font-weight": "700",
            "font-family": "var(--sans)"
          }).children(r.label),
          h.rect.attrs({ x: String(padL), y: String(y0 + 4), width: fmt(wBoe), height: "18", rx: "3", fill: C.blue }),
          h.svgText.attrs({ x: fmt(padL + wBoe + 8), y: String(y0 + 17), fill: C.blue, "font-size": "10", "font-weight": "700", "font-family": "var(--mono)" }).children(r.boeTxt),
          h.rect.attrs({ x: String(padL), y: String(y0 + 27), width: fmt(wBdf), height: "18", rx: "3", fill: C.gold }),
          h.svgText.attrs({ x: fmt(padL + wBdf + 8), y: String(y0 + 40), fill: C.gold, "font-size": "10", "font-weight": "700", "font-family": "var(--mono)" }).children(r.bdfTxt)
        )
      })
    )
}

/**
 * Graphique 13 (Pôle 2) : Cours de la livre sterling (F/£) & Taux d'escompte BdF (1924-1936)
 */
export const Pole2FxAndRateSvg = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<Pole2AnnualPoint>,
  selectedYear: string,
  onSelect: (year: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 280
  const padL = 56
  const padR = 52
  const padT = 30
  const padB = 40
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const step = plotW / series.length
  const xOf = (i: number): number => padL + i * step + step / 2
  const yFx = (v: number): number => padT + plotH - (v / 260) * plotH
  const yRate = (r: number): number => padT + plotH - (r / 8.5) * plotH

  const fxLine = series.map((p, i) => `${fmt(xOf(i))},${fmt(yFx(p.fxGbpAvg))}`).join(" ")
  const rateLine = series.map((p, i) => `${fmt(xOf(i))},${fmt(yRate(p.discountRateMax))}`).join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Cours de la livre sterling et taux d'escompte de la Banque de France de 1924 à 1936"
    })
    .children(
      // Rupture juin 1928
      h.line.attrs({ x1: fmt(xOf(4)), x2: fmt(xOf(4)), y1: String(padT), y2: String(padT + plotH), stroke: C.gold, "stroke-dasharray": "4 3", "stroke-width": "1.2" }),
      h.svgText.attrs({ x: fmt(xOf(4) + 5), y: String(padT + 12), fill: C.gold, "font-size": "9.5", "font-weight": "700", "font-family": "var(--sans)" }).children("Franc Poincaré (juin 1928)"),
      // Choc sept. 1931 (£ quitte l'or)
      h.line.attrs({ x1: fmt(xOf(7)), x2: fmt(xOf(7)), y1: String(padT), y2: String(padT + plotH), stroke: C.blue, "stroke-dasharray": "4 3", "stroke-width": "1.2" }),
      h.svgText.attrs({ x: fmt(xOf(7) + 5), y: String(padT + 12), fill: C.blue, "font-size": "9.5", "font-weight": "700", "font-family": "var(--sans)" }).children("£ quitte l'or (1931)"),

      ...[0, 60, 120, 180, 240].flatMap((v) => {
        const y = yFx(v)
        return [
          h.line.attrs({ x1: String(padL), x2: String(W - padR), y1: fmt(y), y2: fmt(y), stroke: v === 0 ? C.axis : C.grid, "stroke-width": "1" }),
          h.svgText.attrs({ x: String(padL - 8), y: fmt(y + 3.5), "text-anchor": "end", fill: C.blue, "font-size": "10", "font-family": "var(--mono)" }).children(`${v} F`)
        ]
      }),
      ...[0, 2, 4, 6, 8].map((r) =>
        h.svgText.attrs({ x: String(W - padR + 8), y: fmt(yRate(r) + 3.5), "text-anchor": "start", fill: C.redBright, "font-size": "10", "font-family": "var(--mono)" }).children(`${r}%`)
      ),
      h.polyline.attrs({ points: fxLine, fill: "none", stroke: C.blue, "stroke-width": "2.6" }),
      h.polyline.attrs({ points: rateLine, fill: "none", stroke: C.red, "stroke-width": "2.2", "stroke-dasharray": "5 3" }),
      ...series.map((p, i) => {
        const cx = xOf(i)
        const isSel = p.year === selectedYear
        return h.g.class("svg-year-group", isSel && "is-selected").on("click", onSelect(p.year)).children(
          h.rect.attrs({ x: fmt(padL + i * step + 2), y: String(padT), width: fmt(step - 4), height: String(plotH + 26), rx: "4", fill: isSel ? C.blueSoft : "transparent" }),
          // Pic intraday juil. 1926 (243 F)
          p.fxGbpPeak !== undefined && p.year === "1926" &&
            h.g.children(
              h.line.attrs({ x1: fmt(cx), x2: fmt(cx), y1: fmt(yFx(p.fxGbpAvg)), y2: fmt(yFx(p.fxGbpPeak)), stroke: C.blue, "stroke-dasharray": "2 2" }),
              h.circle.attrs({ cx: fmt(cx), cy: fmt(yFx(p.fxGbpPeak)), r: "4", fill: C.gold }),
              h.svgText.attrs({ x: fmt(cx), y: fmt(yFx(p.fxGbpPeak) - 7), "text-anchor": "middle", fill: C.gold, "font-size": "9.5", "font-weight": "700", "font-family": "var(--mono)" }).children("Pic 243 F")
            ),
          h.circle.attrs({ cx: fmt(cx), cy: fmt(yFx(p.fxGbpAvg)), r: isSel ? "5" : "3.6", fill: C.blue }),
          h.circle.attrs({ cx: fmt(cx), cy: fmt(yRate(p.discountRateMax)), r: isSel ? "5" : "3.6", fill: C.red }),
          (p.year === "1926" || p.year === "1935" || p.year === "1936") &&
            h.svgText.attrs({ x: fmt(cx), y: fmt(yRate(p.discountRateMax) - 8), "text-anchor": "middle", fill: C.redBright, "font-size": "9.5", "font-weight": "700", "font-family": "var(--mono)" }).children(`${p.discountRateMax}%`),
          h.svgText.attrs({ x: fmt(cx), y: String(padT + plotH + 18), "text-anchor": "middle", fill: isSel ? C.ink : C.soft, "font-size": "10", "font-weight": isSel ? "700" : "500", "font-family": "var(--mono)" }).children(p.year)
        )
      })
    )
}

/**
 * Graphique 14 (Pôle 2) : Encaisse-or & Avances directes à l'État (1924-1936, milliards F)
 */
export const Pole2GoldAndStateSvg = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<Pole2AnnualPoint>,
  selectedYear: string,
  onSelect: (year: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 280
  const padL = 56
  const padR = 24
  const padT = 30
  const padB = 40
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const step = plotW / series.length
  const maxY = 92
  const yOf = (bn: number): number => padT + plotH - (bn / maxY) * plotH
  const xOf = (i: number): number => padL + i * step + step / 2

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Encaisse-or et avances à l'État de la Banque de France de 1924 à 1936"
    })
    .children(
      // Rupture juin 1928
      h.rect.attrs({ x: String(padL), y: String(padT), width: fmt(step * 4), height: String(plotH), fill: "rgba(132, 144, 163, 0.06)" }),
      h.svgText.attrs({ x: fmt(padL + step * 2), y: String(padT + 13), "text-anchor": "middle", fill: C.muted, "font-size": "9.5", "font-family": "var(--sans)" }).children("Avant juin 1928 : or compté à parité 1803 (3,68 Mds)"),
      h.svgText.attrs({ x: fmt(xOf(11)), y: String(padT + 13), "text-anchor": "middle", fill: C.redBright, "font-size": "9.5", "font-weight": "700", "font-family": "var(--sans)" }).children("2/3 des fuites d'or AVANT mai 1936"),

      ...[0, 20, 40, 60, 80].flatMap((v) => {
        const y = yOf(v)
        return [
          h.line.attrs({ x1: String(padL), x2: String(W - padR), y1: fmt(y), y2: fmt(y), stroke: v === 0 ? C.axis : C.grid, "stroke-width": "1" }),
          h.svgText.attrs({ x: String(padL - 8), y: fmt(y + 3.5), "text-anchor": "end", fill: C.muted, "font-size": "10", "font-family": "var(--mono)" }).children(`${v} Md`)
        ]
      }),
      ...series.map((p, i) => {
        const x0 = padL + i * step
        const barW = Math.max(10, step * 0.34)
        const goldX = x0 + step * 0.14
        const advX = goldX + barW + 2
        const yG = yOf(p.goldBn)
        const yA = yOf(p.stateAdvancesBn)
        const isSel = p.year === selectedYear
        return h.g.class("svg-year-group", isSel && "is-selected").on("click", onSelect(p.year)).children(
          h.rect.attrs({ x: fmt(x0 + 2), y: String(padT), width: fmt(step - 4), height: String(plotH + 26), rx: "4", fill: isSel ? C.goldSoft : "transparent" }),
          h.rect.attrs({ x: fmt(goldX), y: fmt(yG), width: fmt(barW), height: fmt(Math.max(2, padT + plotH - yG)), rx: "2", fill: C.gold }),
          h.rect.attrs({ x: fmt(advX), y: fmt(yA), width: fmt(barW), height: fmt(Math.max(2, padT + plotH - yA)), rx: "2", fill: C.red }),
          (p.year === "1926" || p.year === "1932" || p.year === "1935" || p.year === "1936") &&
            h.svgText.attrs({ x: fmt(goldX + barW / 2), y: fmt(yG - 5), "text-anchor": "middle", fill: C.gold, "font-size": "9", "font-weight": "700", "font-family": "var(--mono)" }).children(`${p.goldBn.toFixed(0)}`),
          (p.year === "1925" || p.year === "1926" || p.year === "1936") &&
            h.svgText.attrs({ x: fmt(advX + barW / 2), y: fmt(yA - 5), "text-anchor": "middle", fill: C.redBright, "font-size": "9", "font-weight": "700", "font-family": "var(--mono)" }).children(`${p.stateAdvancesBn.toFixed(0)}`),
          h.svgText.attrs({ x: fmt(xOf(i)), y: String(padT + plotH + 18), "text-anchor": "middle", fill: isSel ? C.ink : C.soft, "font-size": "10", "font-weight": isSel ? "700" : "500", "font-family": "var(--mono)" }).children(p.year)
        )
      })
    )
}

/**
 * Graphique 15 (Matrice 1913-1924) : La destruction du franc germinal
 * Barres bleues = Billets (Mds) · Barres rouges = Avances État · Pointillés blancs = Plafond légal (41 Mds) · Courbe or = Prix de gros SGF (×5)
 */
export const WwiFrancCrashSvg = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<WwiMatrixPoint>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 265
  const padL = 56
  const padR = 54
  const padT = 30
  const padB = 40
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const step = plotW / series.length
  const xOf = (i: number): number => padL + i * step + step / 2
  const yBn = (v: number): number => padT + plotH - (v / 45) * plotH
  const yIdx = (idx: number): number => padT + plotH - (idx / 560) * plotH

  const capLine = series.map((p, i) => `${fmt(xOf(i))},${fmt(yBn(p.capBn))}`).join(" ")
  const priceLine = series.map((p, i) => `${fmt(xOf(i))},${fmt(yIdx(p.wholesaleIdx))}`).join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Destruction du franc germinal entre 1913 et 1924 : billets, avances, plafond à 41 Mds et prix multipliés par 5"
    })
    .children(
      // Bandeau 1920-1924 : piège François-Marsal
      h.rect.attrs({ x: fmt(padL + 7 * step), y: String(padT), width: fmt(step * 5), height: String(plotH), fill: C.redSoft }),
      h.svgText.attrs({ x: fmt(padL + 9.5 * step), y: String(padT + 13), "text-anchor": "middle", fill: C.redBright, "font-size": "9.5", "font-weight": "700", "font-family": "var(--sans)" }).children("Piège François-Marsal : plafond bloqué à 41 Mds → faux bilans dès mars 1924"),

      ...[0, 10, 20, 30, 41].flatMap((v) => {
        const y = yBn(v)
        return [
          h.line.attrs({ x1: String(padL), x2: String(W - padR), y1: fmt(y), y2: fmt(y), stroke: v === 41 ? C.red : v === 0 ? C.axis : C.grid, "stroke-dasharray": v === 41 ? "4 3" : "none", "stroke-width": "1" }),
          h.svgText.attrs({ x: String(padL - 8), y: fmt(y + 3.5), "text-anchor": "end", fill: v === 41 ? C.redBright : C.muted, "font-size": "10", "font-family": "var(--mono)" }).children(`${v} Md`)
        ]
      }),
      ...[100, 250, 400, 520].map((idx) =>
        h.svgText.attrs({ x: String(W - padR + 8), y: fmt(yIdx(idx) + 3.5), "text-anchor": "start", fill: C.gold, "font-size": "10", "font-family": "var(--mono)" }).children(String(idx))
      ),
      h.svgText.attrs({ x: String(W - 6), y: String(padT - 10), "text-anchor": "end", fill: C.gold, "font-size": "9", "font-style": "italic", "font-family": "var(--sans)" }).children("Indice prix SGF (juil. 1914 = 100)"),
      ...series.map((p, i) => {
        const x0 = padL + i * step
        const barW = Math.max(10, step * 0.34)
        const bx = x0 + step * 0.14
        const ax = bx + barW + 2
        const yN = yBn(p.notesBn)
        const yA = yBn(p.advancesBn)
        return h.g.class("svg-year-group").on("click", onOpenSource("P2-007")).children(
          h.rect.attrs({ x: fmt(bx), y: fmt(yN), width: fmt(barW), height: fmt(Math.max(2, padT + plotH - yN)), rx: "2", fill: C.blue, opacity: "0.85" }),
          p.advancesBn > 0 &&
            h.rect.attrs({ x: fmt(ax), y: fmt(yA), width: fmt(barW), height: fmt(Math.max(2, padT + plotH - yA)), rx: "2", fill: C.red, opacity: "0.9" }),
          h.svgText.attrs({ x: fmt(xOf(i)), y: String(padT + plotH + 18), "text-anchor": "middle", fill: C.soft, "font-size": "10", "font-family": "var(--mono)" }).children(p.year)
        )
      }),
      h.polyline.attrs({ points: capLine, fill: "none", stroke: C.ink, "stroke-width": "1.6", "stroke-dasharray": "4 3", "pointer-events": "none" }),
      h.polyline.attrs({ points: priceLine, fill: "none", stroke: C.gold, "stroke-width": "2.6", "pointer-events": "none" }),
      ...series.map((p, i) =>
        (p.year === "1913" || p.year === "1918" || p.year === "1920" || p.year === "1924") &&
        h.g.attrs({ "pointer-events": "none" }).children(
          h.circle.attrs({ cx: fmt(xOf(i)), cy: fmt(yIdx(p.wholesaleIdx)), r: "4.2", fill: C.gold }),
          h.svgText.attrs({ x: fmt(xOf(i)), y: fmt(yIdx(p.wholesaleIdx) - 8), "text-anchor": "middle", fill: C.gold, "font-size": "9.5", "font-weight": "700", "font-family": "var(--mono)" }).children(`×${(p.wholesaleIdx / 100).toFixed(1)}`)
        )
      )
    )
}

/**
 * Graphique 16 (Pôle central 1815-1913) : Le siècle d'or en franc-or sans inflation
 * Courbe or = Cours de l'action BdF (1 228 F → 6 880 F en 1881 → 4 655 F)
 * Barres émeraude = Dividende net annuel par action (64 F → 350 F net en 1873 → 200 F)
 */
export const Century19RentSvg = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<Century19Point>,
  selectedYear: string,
  onSelect: (year: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 290
  const padL = 62
  const padR = 58
  const padT = 32
  const padB = 40
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const step = plotW / series.length
  const xOf = (i: number): number => padL + i * step + step / 2
  const yPrice = (f: number): number => padT + plotH - (f / 7400) * plotH
  const yDiv = (d: number): number => padT + plotH - (d / 390) * plotH

  const priceLine = series.map((p, i) => `${fmt(xOf(i))},${fmt(yPrice(p.sharePriceF))}`).join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Cours de l'action et dividende net annuel de la Banque de France en franc-or de 1815 à 1913"
    })
    .children(
      // Repères 1848, 1873, 1897
      h.rect.attrs({ x: fmt(padL + 7 * step), y: String(padT), width: fmt(step * 2), height: String(plotH), fill: C.redSoft }),
      h.svgText.attrs({ x: fmt(padL + 8 * step), y: String(padT + 13), "text-anchor": "middle", fill: C.redBright, "font-size": "9.5", "font-weight": "700", "font-family": "var(--sans)" }).children("Jackpot 1871–74 (5 Mds)"),
      h.line.attrs({ x1: fmt(xOf(11)), x2: fmt(xOf(11)), y1: String(padT), y2: String(padT + plotH), stroke: C.blue, "stroke-dasharray": "4 3" }),
      h.svgText.attrs({ x: fmt(xOf(11) - 4), y: String(padT + 13), "text-anchor": "end", fill: C.blue, "font-size": "9", "font-weight": "700", "font-family": "var(--sans)" }).children("Redevance État 1897"),

      ...[0, 2000, 4000, 6000].flatMap((v) => {
        const y = yPrice(v)
        return [
          h.line.attrs({ x1: String(padL), x2: String(W - padR), y1: fmt(y), y2: fmt(y), stroke: v === 0 ? C.axis : C.grid, "stroke-width": "1" }),
          h.svgText.attrs({ x: String(padL - 8), y: fmt(y + 3.5), "text-anchor": "end", fill: C.gold, "font-size": "10", "font-family": "var(--mono)" }).children(`${v} F`)
        ]
      }),
      ...[0, 100, 200, 350].map((d) =>
        h.svgText.attrs({ x: String(W - padR + 8), y: fmt(yDiv(d) + 3.5), "text-anchor": "start", fill: C.green, "font-size": "10", "font-family": "var(--mono)" }).children(`${d} F`)
      ),
      h.svgText.attrs({ x: String(W - 6), y: String(padT - 10), "text-anchor": "end", fill: C.green, "font-size": "9", "font-style": "italic", "font-family": "var(--sans)" }).children("Dividende net / action (F-or)"),

      ...series.map((p, i) => {
        const cx = xOf(i)
        const barW = Math.max(16, step * 0.44)
        const by = yDiv(p.dividendNetF)
        const isSel = p.year === selectedYear
        return h.g.class("svg-year-group", isSel && "is-selected").on("click", onSelect(p.year)).children(
          h.rect.attrs({ x: fmt(padL + i * step + 2), y: String(padT), width: fmt(step - 4), height: String(plotH + 26), rx: "4", fill: isSel ? C.goldSoft : "transparent" }),
          h.rect.attrs({ x: fmt(cx - barW / 2), y: fmt(by), width: fmt(barW), height: fmt(Math.max(3, padT + plotH - by)), rx: "2.5", fill: C.green, opacity: isSel ? "0.9" : "0.52" }),
          (isSel || p.year === "1815" || p.year === "1856" || p.year === "1873" || p.year === "1913") &&
            h.svgText.attrs({ x: fmt(cx), y: fmt(by - 5), "text-anchor": "middle", fill: C.green, "font-size": "9", "font-weight": "700", "font-family": "var(--mono)" }).children(`${p.dividendNetF}F`),
          h.svgText.attrs({ x: fmt(cx), y: String(padT + plotH + 18), "text-anchor": "middle", fill: isSel ? C.ink : C.soft, "font-size": "10", "font-weight": isSel ? "700" : "500", "font-family": "var(--mono)" }).children(p.year)
        )
      }),
      h.polyline.attrs({ points: priceLine, fill: "none", stroke: C.gold, "stroke-width": "2.8", "stroke-linejoin": "round", "pointer-events": "none" }),
      ...series.map((p, i) => {
        const cx = xOf(i)
        const cy = yPrice(p.sharePriceF)
        const isSel = p.year === selectedYear
        return h.g.attrs({ "pointer-events": "none" }).children(
          h.circle.attrs({ cx: fmt(cx), cy: fmt(cy), r: isSel ? "5.6" : "4", fill: p.year === "1881" ? C.red : C.gold }),
          (isSel || p.year === "1845" || p.year === "1881" || p.year === "1913") &&
            h.svgText.attrs({ x: fmt(cx), y: fmt(cy - 9), "text-anchor": "middle", fill: p.year === "1881" ? C.redBright : C.gold, "font-size": "9.5", "font-weight": "700", "font-family": "var(--mono)" }).children(`${p.sharePriceF} F`)
        )
      })
    )
}
