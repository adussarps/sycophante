import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type {
  AnnualPoint,
  CapitalistProfile,
  LrAuditSlice
} from "../framework/types.ts"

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
          .children(pct === 100 ? "100%+" : `${pct}%`)
      ),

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
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(cy - 9),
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
            h.svgText
              .attrs({
                x: fmt(x0 + step / 2),
                y: fmt(by - 5),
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
