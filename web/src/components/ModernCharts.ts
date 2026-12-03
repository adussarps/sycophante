import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type {
  BdfResultPoint,
  HolderSlice,
  ModernDebtPoint,
  ModernTimelineNode
} from "../data/banqueDeFranceModern.ts"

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
 * Schéma comparatif SVG : Circuit du Trésor (1945–1967) vs Marché & Eurosystème (1985–2025)
 */
export const CircuitVsMarketSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 920
  const H = 310

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Comparaison du Circuit du Trésor (1945-1967) et du financement de marché sous Eurosystème (1985-2025)"
    })
    .children(
      // Bandeau 1 : Circuit du Trésor (vert/or)
      h.rect.attrs({
        x: "10",
        y: "12",
        width: "900",
        height: "132",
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
        .children("MODÈLE 1 · LE CIRCUIT DU TRÉSOR (1945–1967) — RÉPRESSION FINANCIÈRE & FINANCEMENT CAPTIF"),

      h.g.class("svg-year-group").on("click", onOpenSource("MOD-001")).children(
        h.rect.attrs({ x: "26", y: "48", width: "205", height: "78", rx: "5", fill: C.surface2, stroke: C.green }),
        h.svgText.attrs({ x: "128", y: "70", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700" }).children("1. État & Trésor"),
        h.svgText.attrs({ x: "128", y: "88", "text-anchor": "middle", fill: C.green, "font-size": "10.5", "font-family": "var(--mono)" }).children("BdF 100 % État + CNC"),
        h.svgText.attrs({ x: "128", y: "106", "text-anchor": "middle", fill: C.muted, "font-size": "10" }).children("Dépense & crédit dirigé")
      ),
      h.svgText.attrs({ x: "248", y: "92", "text-anchor": "middle", fill: C.green, "font-size": "18", "font-weight": "700" }).children("→"),
      h.g.class("svg-year-group").on("click", onOpenSource("MOD-003")).children(
        h.rect.attrs({ x: "266", y: "48", width: "265", height: "78", rx: "5", fill: C.surface2, stroke: C.gold }),
        h.svgText.attrs({ x: "398", y: "70", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700" }).children("2. Collecteurs captifs"),
        h.svgText.attrs({ x: "398", y: "88", "text-anchor": "middle", fill: C.gold, "font-size": "10.5", "font-family": "var(--mono)" }).children("Planchers 25 % · CDC · CCP"),
        h.svgText.attrs({ x: "398", y: "106", "text-anchor": "middle", fill: C.muted, "font-size": "10" }).children("Contrôle des changes strict")
      ),
      h.svgText.attrs({ x: "548", y: "92", "text-anchor": "middle", fill: C.green, "font-size": "18", "font-weight": "700" }).children("→"),
      h.g.class("svg-year-group").on("click", onOpenSource("MOD-016")).children(
        h.rect.attrs({ x: "566", y: "48", width: "328", height: "78", rx: "5", fill: C.surface2, stroke: C.green }),
        h.svgText.attrs({ x: "730", y: "70", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700" }).children("3. Retour automatique & prix caché"),
        h.svgText.attrs({ x: "730", y: "88", "text-anchor": "middle", fill: C.soft, "font-size": "10.5", "font-family": "var(--mono)" }).children("Dette 15–27 % PIB · Bilan BdF 13,2 %"),
        h.svgText.attrs({ x: "730", y: "106", "text-anchor": "middle", fill: C.redBright, "font-size": "10" }).children("Mais inflation & 6 dévaluations (1945–69)")
      ),

      // Bandeau 2 : Ordre de la dette de marché + Eurosystème
      h.rect.attrs({
        x: "10",
        y: "162",
        width: "900",
        height: "136",
        rx: "6",
        fill: "rgba(229, 83, 66, 0.06)",
        stroke: "rgba(229, 83, 66, 0.35)"
      }),
      h.svgText
        .attrs({
          x: "26",
          y: "184",
          fill: C.redBright,
          "font-size": "11",
          "font-weight": "700",
          "font-family": "var(--sans)"
        })
        .children("MODÈLE 2 · DETTE DE MARCHÉ & EUROSYSTÈME (1985–2025) — INTERDICTION PRIMAIRE & QE SECONDAIRE"),

      h.g.class("svg-year-group").on("click", onOpenSource("MOD-006")).children(
        h.rect.attrs({ x: "26", y: "198", width: "205", height: "82", rx: "5", fill: C.surface2, stroke: C.blue }),
        h.svgText.attrs({ x: "128", y: "220", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700" }).children("1. Trésor (AFT) émet"),
        h.svgText.attrs({ x: "128", y: "238", "text-anchor": "middle", fill: C.blue, "font-size": "10.5", "font-family": "var(--mono)" }).children("OAT / BTF · Adjudications"),
        h.svgText.attrs({ x: "128", y: "256", "text-anchor": "middle", fill: C.redBright, "font-size": "10" }).children("Art. 123 : 0 crédit direct BdF")
      ),
      h.svgText.attrs({ x: "248", y: "244", "text-anchor": "middle", fill: C.redBright, "font-size": "18", "font-weight": "700" }).children("→"),
      h.g.class("svg-year-group").on("click", onOpenSource("MOD-014")).children(
        h.rect.attrs({ x: "266", y: "198", width: "265", height: "82", rx: "5", fill: C.surface2, stroke: C.red }),
        h.svgText.attrs({ x: "398", y: "220", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700" }).children("2. Banques SVT & Marchés"),
        h.svgText.attrs({ x: "398", y: "238", "text-anchor": "middle", fill: C.redBright, "font-size": "10.5", "font-family": "var(--mono)" }).children("55,4 % non-résidents (2025)"),
        h.svgText.attrs({ x: "398", y: "256", "text-anchor": "middle", fill: C.muted, "font-size": "10" }).children("Spreads · Notations · 64,7 Md€ d'intérêts")
      ),
      h.svgText.attrs({ x: "548", y: "244", "text-anchor": "middle", fill: C.gold, "font-size": "18", "font-weight": "700" }).children("⇄"),
      h.g.class("svg-year-group").on("click", onOpenSource("MOD-015")).children(
        h.rect.attrs({ x: "566", y: "198", width: "328", height: "82", rx: "5", fill: C.surface2, stroke: C.gold }),
        h.svgText.attrs({ x: "730", y: "220", "text-anchor": "middle", fill: C.ink, "font-size": "12", "font-weight": "700" }).children("3. Eurosystème (marché secondaire)"),
        h.svgText.attrs({ x: "730", y: "238", "text-anchor": "middle", fill: C.gold, "font-size": "10.5", "font-family": "var(--mono)" }).children("QE ~830 Md€ (2022) · Bilan 2 043 Md€"),
        h.svgText.attrs({ x: "730", y: "256", "text-anchor": "middle", fill: C.redBright, "font-size": "10" }).children("Décidé à Francfort · Pertes 2023–24")
      )
    )
}

/**
 * Frise horizontale interactive 1945–2025 (12 jalons)
 */
export const ModernTimelineSvg = <M>(
  h: Html.H<M>,
  nodes: ReadonlyArray<ModernTimelineNode>,
  selectedYear: string,
  onSelect: (year: string) => M
): View.Content<M, never> => {
  const W = 940
  const H = 136
  const padL = 44
  const padR = 44
  const axisY = 66
  const span = W - padL - padR
  const step = nodes.length > 1 ? span / (nodes.length - 1) : 0

  const regimeColor = (r: ModernTimelineNode["regime"]): string =>
    r === "circuit" ? C.green : r === "marche" ? C.gold : C.red

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Frise chronologique interactive de la Banque de France 1945-2025"
    })
    .children(
      // Bandes de régime
      h.rect.attrs({ x: "20", y: "12", width: "285", height: "16", rx: "3", fill: C.greenSoft }),
      h.svgText.attrs({ x: "162", y: "24", "text-anchor": "middle", fill: C.green, "font-size": "9.5", "font-weight": "700", "font-family": "var(--mono)" }).children("1945–1973 · CIRCUIT DU TRÉSOR"),
      h.rect.attrs({ x: "312", y: "12", width: "365", height: "16", rx: "3", fill: C.goldSoft }),
      h.svgText.attrs({ x: "494", y: "24", "text-anchor": "middle", fill: C.gold, "font-size": "9.5", "font-weight": "700", "font-family": "var(--mono)" }).children("1973–1998 · MARCHÉISATION & MAASTRICHT"),
      h.rect.attrs({ x: "684", y: "12", width: "236", height: "16", rx: "3", fill: C.redSoft }),
      h.svgText.attrs({ x: "802", y: "24", "text-anchor": "middle", fill: C.redBright, "font-size": "9.5", "font-weight": "700", "font-family": "var(--mono)" }).children("1999–2025 · EUROSYSTÈME & QE"),

      // Ligne horizontale principale
      h.line.attrs({
        x1: String(padL),
        y1: String(axisY),
        x2: String(W - padR),
        y2: String(axisY),
        stroke: C.axis,
        "stroke-width": "2"
      }),

      ...nodes.map((node, i) => {
        const cx = padL + i * step
        const active = node.year === selectedYear
        const col = regimeColor(node.regime)
        return h.g
          .class("svg-year-group", active && "is-selected")
          .on("click", onSelect(node.year))
          .children(
            h.rect.attrs({
              x: String(cx - 28),
              y: "34",
              width: "56",
              height: "92",
              fill: "transparent"
            }),
            active &&
              h.circle.attrs({
                cx: String(cx),
                cy: String(axisY),
                r: "14",
                fill: "none",
                stroke: col,
                "stroke-width": "1.5",
                "stroke-dasharray": "3 2"
              }),
            h.circle.attrs({
              cx: String(cx),
              cy: String(axisY),
              r: active ? "8" : "5.5",
              fill: active ? col : C.surface2,
              stroke: col,
              "stroke-width": "2"
            }),
            h.svgText
              .attrs({
                x: String(cx),
                y: String(axisY - 16),
                "text-anchor": "middle",
                fill: active ? C.ink : C.soft,
                "font-size": active ? "11" : "9.5",
                "font-weight": active ? "700" : "500",
                "font-family": "var(--mono)"
              })
              .children(node.year),
            h.svgText
              .attrs({
                x: String(cx),
                y: String(axisY + (i % 2 === 0 ? 24 : 38)),
                "text-anchor": "middle",
                fill: active ? col : C.muted,
                "font-size": "9",
                "font-family": "var(--sans)"
              })
              .children(
                node.title.length > 16 ? `${node.title.slice(0, 15)}…` : node.title
              )
          )
      })
    )
}

/**
 * Graphique SVG double axe : Dette publique (% PIB, 1950–2025) + Charge d'intérêts (% PIB, 1975–2025)
 */
export const ModernDebtAndInterestSvg = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<ModernDebtPoint>,
  selectedYear: string,
  onSelect: (year: string) => M
): View.Content<M, never> => {
  const W = 920
  const H = 310
  const padL = 56
  const padR = 56
  const padT = 30
  const padB = 46
  const chartW = W - padL - padR
  const chartH = H - padT - padB
  const maxDebt = 130
  const maxInt = 4.5

  const xFor = (idx: number): number =>
    padL + (series.length > 1 ? (idx / (series.length - 1)) * chartW : 0)
  const yDebt = (v: number): number => padT + chartH - (v / maxDebt) * chartH
  const yInt = (v: number): number => padT + chartH - (v / maxInt) * chartH

  const debtPath = series
    .map((p, i) => `${i === 0 ? "M" : "L"} ${xFor(i).toFixed(1)} ${yDebt(p.debtPctGdp).toFixed(1)}`)
    .join(" ")

  const debtArea = `${debtPath} L ${xFor(series.length - 1).toFixed(1)} ${(padT + chartH).toFixed(1)} L ${xFor(0).toFixed(1)} ${(padT + chartH).toFixed(1)} Z`

  const intPoints = series
    .map((p, i) => (p.interestPctGdp !== undefined ? { i, v: p.interestPctGdp } : null))
    .filter((x): x is { i: number; v: number } => x !== null)

  const intPath = intPoints
    .map((pt, k) => `${k === 0 ? "M" : "L"} ${xFor(pt.i).toFixed(1)} ${yInt(pt.v).toFixed(1)}`)
    .join(" ")

  const idx1978 = series.findIndex((p) => p.year === "1978")
  const idx1986 = series.findIndex((p) => p.year === "1986")
  const idx1993 = series.findIndex((p) => p.year === "1993")
  const idx2015 = series.findIndex((p) => p.year === "2015")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Dette publique en pourcentage du PIB (1950-2025) et charge d'intérêts (1975-2025)"
    })
    .children(
      // Grille horizontale
      ...[0, 30, 60, 90, 120].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: String(padL),
            y1: yDebt(v).toFixed(1),
            x2: String(W - padR),
            y2: yDebt(v).toFixed(1),
            stroke: v === 60 ? "rgba(220, 168, 79, 0.35)" : C.grid,
            "stroke-dasharray": v === 60 ? "4 4" : "none"
          }),
          h.svgText
            .attrs({
              x: String(padL - 8),
              y: (yDebt(v) + 4).toFixed(1),
              "text-anchor": "end",
              fill: v === 60 ? C.gold : C.muted,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${v}%`)
        )
      ),
      // Graduations axe droit (intérêts % PIB)
      ...[0, 1, 2, 3, 4].map((v) =>
        h.svgText
          .attrs({
            x: String(W - padR + 8),
            y: (yInt(v) + 4).toFixed(1),
            "text-anchor": "start",
            fill: C.redBright,
            "font-size": "10",
            "font-family": "var(--mono)"
          })
          .children(`${v}%`)
      ),

      // Repères verticaux clés
      ...[
        { idx: idx1978, label: "1978 · INSEE 21,4 %", color: C.muted },
        { idx: idx1986, label: "1985–87 · Bérégovoy", color: C.blue },
        { idx: idx1993, label: "1993–94 · Art. 3", color: C.gold },
        { idx: idx2015, label: "2015 · QE BCE", color: C.green }
      ]
        .filter((m) => m.idx >= 0)
        .map((m) =>
          h.g.children(
            h.line.attrs({
              x1: xFor(m.idx).toFixed(1),
              y1: String(padT),
              x2: xFor(m.idx).toFixed(1),
              y2: String(padT + chartH),
              stroke: m.color,
              "stroke-opacity": "0.45",
              "stroke-dasharray": "3 3"
            }),
            h.svgText
              .attrs({
                x: xFor(m.idx).toFixed(1),
                y: String(padT - 8),
                "text-anchor": "middle",
                fill: m.color,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(m.label)
          )
        ),

      // Aire + courbe dette
      h.path.attrs({ d: debtArea, fill: "rgba(220, 168, 79, 0.12)" }),
      h.path.attrs({
        d: debtPath,
        fill: "none",
        stroke: C.gold,
        "stroke-width": "2.6"
      }),
      // Courbe intérêts
      h.path.attrs({
        d: intPath,
        fill: "none",
        stroke: C.red,
        "stroke-width": "2.2",
        "stroke-dasharray": "5 3"
      }),

      // Points cliquables
      ...series.map((p, i) => {
        const cx = xFor(i)
        const cy = yDebt(p.debtPctGdp)
        const active = p.year === selectedYear
        return h.g
          .class("svg-year-group", active && "is-selected")
          .on("click", onSelect(p.year))
          .children(
            h.rect.attrs({
              x: (cx - 18).toFixed(1),
              y: String(padT),
              width: "36",
              height: String(chartH + 26),
              fill: "transparent"
            }),
            h.circle.attrs({
              cx: cx.toFixed(1),
              cy: cy.toFixed(1),
              r: active ? "6.5" : "4",
              fill: active ? C.gold : C.surface,
              stroke: C.gold,
              "stroke-width": "2"
            }),
            p.interestPctGdp !== undefined &&
              h.circle.attrs({
                cx: cx.toFixed(1),
                cy: yInt(p.interestPctGdp).toFixed(1),
                r: active ? "5.5" : "3.5",
                fill: active ? C.red : C.surface,
                stroke: C.red,
                "stroke-width": "2"
              }),
            (i % 2 === 0 || active || i === series.length - 1) &&
              h.svgText
                .attrs({
                  x: cx.toFixed(1),
                  y: String(H - 18),
                  "text-anchor": "middle",
                  fill: active ? C.ink : C.muted,
                  "font-size": active ? "10.5" : "9.5",
                  "font-weight": active ? "700" : "400",
                  "font-family": "var(--mono)"
                })
                .children(p.year)
          )
      })
    )
}

/**
 * Graphique SVG : Résultat ordinaire vs Résultat net de la Banque de France (2021–2025)
 */
export const BdfLossesSvg = <M>(
  h: Html.H<M>,
  series: ReadonlyArray<BdfResultPoint>,
  selectedYear: string,
  onSelect: (year: string) => M
): View.Content<M, never> => {
  const W = 920
  const H = 285
  const padL = 62
  const padR = 30
  const padT = 26
  const padB = 46
  const chartW = W - padL - padR
  const chartH = H - padT - padB
  const minV = -20
  const maxV = 12
  const yFor = (v: number): number => padT + ((maxV - v) / (maxV - minV)) * chartH
  const zeroY = yFor(0)
  const slotW = chartW / series.length

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Résultat ordinaire et résultat net de la Banque de France 2021-2025 en milliards d'euros"
    })
    .children(
      // Grille
      ...[-20, -15, -10, -5, 0, 5, 10].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: String(padL),
            y1: yFor(v).toFixed(1),
            x2: String(W - padR),
            y2: yFor(v).toFixed(1),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-width": v === 0 ? "1.6" : "1"
          }),
          h.svgText
            .attrs({
              x: String(padL - 8),
              y: (yFor(v) + 4).toFixed(1),
              "text-anchor": "end",
              fill: v === 0 ? C.ink : C.muted,
              "font-size": "10",
              "font-family": "var(--mono)"
            })
            .children(`${v > 0 ? "+" : ""}${v} Md€`)
        )
      ),
      ...series.map((p, i) => {
        const cx = padL + i * slotW + slotW / 2
        const active = p.year === selectedYear
        const barW = 34
        const ordTop = Math.min(zeroY, yFor(p.ordinaryResultBn))
        const ordH = Math.max(2, Math.abs(yFor(p.ordinaryResultBn) - zeroY))
        const netTop = Math.min(zeroY, yFor(p.netResultBn))
        const netH = Math.max(2, Math.abs(yFor(p.netResultBn) - zeroY))

        return h.g
          .class("svg-year-group", active && "is-selected")
          .on("click", onSelect(p.year))
          .children(
            active &&
              h.rect.attrs({
                x: (cx - slotW / 2 + 6).toFixed(1),
                y: String(padT - 6),
                width: (slotW - 12).toFixed(1),
                height: String(chartH + 14),
                rx: "5",
                fill: "rgba(220, 168, 79, 0.08)",
                stroke: "rgba(220, 168, 79, 0.35)"
              }),
            // Barre 1 : Résultat ordinaire
            h.rect.attrs({
              x: (cx - barW - 4).toFixed(1),
              y: ordTop.toFixed(1),
              width: String(barW),
              height: ordH.toFixed(1),
              rx: "3",
              fill: p.ordinaryResultBn < 0 ? C.red : C.blue
            }),
            h.svgText
              .attrs({
                x: (cx - barW / 2 - 4).toFixed(1),
                y: (p.ordinaryResultBn < 0 ? ordTop + ordH + 13 : ordTop - 6).toFixed(1),
                "text-anchor": "middle",
                fill: p.ordinaryResultBn < 0 ? C.redBright : C.blue,
                "font-size": "10",
                "font-weight": "700",
                "font-family": "var(--mono)"
              })
              .children(`${p.ordinaryResultBn > 0 ? "+" : ""}${p.ordinaryResultBn.toFixed(1)}`),
            // Barre 2 : Résultat net (après FRG / RRRODE)
            h.rect.attrs({
              x: (cx + 4).toFixed(1),
              y: netTop.toFixed(1),
              width: String(barW),
              height: netH.toFixed(1),
              rx: "3",
              fill: p.netResultBn < 0 ? C.gold : C.green
            }),
            h.svgText
              .attrs({
                x: (cx + barW / 2 + 4).toFixed(1),
                y: (p.netResultBn < 0 ? netTop + netH + 13 : netTop - 6).toFixed(1),
                "text-anchor": "middle",
                fill: p.netResultBn < 0 ? C.gold : C.green,
                "font-size": "10",
                "font-weight": "700",
                "font-family": "var(--mono)"
              })
              .children(`${p.netResultBn > 0 ? "+" : ""}${p.netResultBn.toFixed(1)}`),
            // Année + taille bilan
            h.svgText
              .attrs({
                x: cx.toFixed(1),
                y: String(H - 22),
                "text-anchor": "middle",
                fill: active ? C.ink : C.soft,
                "font-size": "11.5",
                "font-weight": "700",
                "font-family": "var(--mono)"
              })
              .children(p.year),
            h.svgText
              .attrs({
                x: cx.toFixed(1),
                y: String(H - 7),
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(`Bilan ${Math.round(p.balanceSheetBn)} Md€`)
          )
      })
    )
}

/**
 * Barre empilée horizontale SVG : détenteurs de la dette négociable de l'État (T2 2025)
 */
export const DebtHoldersBarSvg = <M>(
  h: Html.H<M>,
  slices: ReadonlyArray<HolderSlice>
): View.Content<M, never> => {
  const W = 900
  const H = 68
  const total = slices.reduce((acc, s) => acc + s.pct, 0)
  let x = 0

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Répartition par groupe de porteurs de la dette négociable de l'État français au T2 2025"
    })
    .children(
      ...slices.map((s) => {
        const w = (s.pct / total) * W
        const startX = x
        x += w
        return h.g.children(
          h.rect.attrs({
            x: startX.toFixed(1),
            y: "10",
            width: Math.max(2, w - 2).toFixed(1),
            height: "32",
            rx: "3",
            fill: s.color
          }),
          w > 64 &&
            h.svgText
              .attrs({
                x: (startX + w / 2).toFixed(1),
                y: "30",
                "text-anchor": "middle",
                fill: "#0c0f14",
                "font-size": "11",
                "font-weight": "700",
                "font-family": "var(--mono)"
              })
              .children(`${s.pct.toFixed(1)} %`),
          w > 84 &&
            h.svgText
              .attrs({
                x: (startX + w / 2).toFixed(1),
                y: "58",
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9.5",
                "font-family": "var(--sans)"
              })
              .children(s.label.split(" ")[0] ?? s.label)
        )
      })
    )
}

/**
 * Graphique SVG : Apurement des 36,03 Md F de concours BdF au Trésor en 1993 (Rapport Sénat n° 404)
 */
export const TreasuryClearance1993Svg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 920
  const H = 230
  const bars = [
    { label: "S1 1983", sub: "Solde Trésor", val: 0.0, color: C.muted, src: "MOD-021" },
    { label: "S2 1983", sub: "Après mars 83", val: 5.76, color: C.blue, src: "MOD-021" },
    { label: "Plafond 1973", sub: "Conv. 17 sept.", val: 20.5, color: C.gold, src: "MOD-005" },
    { label: "Fin 1992", sub: "+ Pertes FSC", val: 36.03, color: C.red, src: "MOD-021" }
  ]
  const maxV = 40
  const padL = 56
  const chartW = 430
  const chartH = 140
  const baseY = 178

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Évolution et apurement des 36,03 milliards de francs de concours BdF au Trésor en 1993"
    })
    .children(
      // Partie gauche : barres d'évolution
      h.svgText.attrs({ x: "20", y: "22", fill: C.gold, "font-size": "11", "font-weight": "700", "font-family": "var(--mono)" }).children("1. REBOND DES CONCOURS AVANT MAASTRICHT (EN Md F · RAPPORT SÉNAT N° 404)"),
      ...[0, 10, 20, 30, 40].map((v) => {
        const y = baseY - (v / maxV) * chartH
        return h.g.children(
          h.line.attrs({ x1: String(padL), y1: y.toFixed(1), x2: String(padL + chartW), y2: y.toFixed(1), stroke: C.grid }),
          h.svgText.attrs({ x: String(padL - 8), y: (y + 4).toFixed(1), "text-anchor": "end", fill: C.muted, "font-size": "9.5", "font-family": "var(--mono)" }).children(`${v}`)
        )
      }),
      ...bars.map((b, i) => {
        const slot = chartW / bars.length
        const cx = padL + i * slot + slot / 2
        const bh = Math.max(3, (b.val / maxV) * chartH)
        const y = baseY - bh
        return h.g.class("svg-year-group").on("click", onOpenSource(b.src)).children(
          h.rect.attrs({ x: (cx - 26).toFixed(1), y: y.toFixed(1), width: "52", height: bh.toFixed(1), rx: "3", fill: b.color }),
          h.svgText.attrs({ x: cx.toFixed(1), y: (y - 6).toFixed(1), "text-anchor": "middle", fill: C.ink, "font-size": "10.5", "font-weight": "700", "font-family": "var(--mono)" }).children(`${b.val.toFixed(2)} Md`),
          h.svgText.attrs({ x: cx.toFixed(1), y: String(baseY + 16), "text-anchor": "middle", fill: C.soft, "font-size": "10", "font-weight": "600", "font-family": "var(--mono)" }).children(b.label),
          h.svgText.attrs({ x: cx.toFixed(1), y: String(baseY + 30), "text-anchor": "middle", fill: C.muted, "font-size": "9", "font-family": "var(--sans)" }).children(b.sub)
        )
      }),

      // Partie droite : décomposition de l'apurement 1993 + écho 2025
      h.rect.attrs({ x: "520", y: "34", width: "384", height: "180", rx: "6", fill: C.surface2, stroke: "rgba(220, 168, 79, 0.4)" }),
      h.svgText.attrs({ x: "538", y: "58", fill: C.gold, "font-size": "11", "font-weight": "700", "font-family": "var(--mono)" }).children("2. APUREMENT DES 36,03 Md F (LOI 23 JUIL. 1993)"),

      h.g.class("svg-year-group").on("click", onOpenSource("MOD-021")).children(
        h.rect.attrs({ x: "538", y: "74", width: "118", height: "42", rx: "4", fill: C.gold }),
        h.svgText.attrs({ x: "597", y: "93", "text-anchor": "middle", fill: "#0c0f14", "font-size": "11", "font-weight": "700", "font-family": "var(--mono)" }).children("12,03 Md F"),
        h.svgText.attrs({ x: "597", y: "108", "text-anchor": "middle", fill: "#0c0f14", "font-size": "9" }).children("Pris sur l'or"),

        h.rect.attrs({ x: "660", y: "74", width: "226", height: "42", rx: "4", fill: C.blue }),
        h.svgText.attrs({ x: "773", y: "93", "text-anchor": "middle", fill: "#0c0f14", "font-size": "11", "font-weight": "700", "font-family": "var(--mono)" }).children("24,00 Md F"),
        h.svgText.attrs({ x: "773", y: "108", "text-anchor": "middle", fill: "#0c0f14", "font-size": "9" }).children("Remboursés sur 10 ans (1994–2003)")
      ),

      h.line.attrs({ x1: "538", y1: "132", x2: "886", y2: "132", stroke: C.grid }),
      h.g.class("svg-year-group").on("click", onOpenSource("MOD-017")).children(
        h.svgText.attrs({ x: "538", y: "152", fill: C.green, "font-size": "10.5", "font-weight": "700", "font-family": "var(--mono)" }).children("ÉCHO 2025 · LE MÊME AMORTISSEUR EN OR :"),
        h.svgText.attrs({ x: "538", y: "172", fill: C.soft, "font-size": "10.5" }).children("1993 : -24 Md F sur la réserve or (12,03 apurement + 12 devises)"),
        h.svgText.attrs({ x: "538", y: "190", fill: C.soft, "font-size": "10.5" }).children("2025 : +9,7 Md€ repris sur la RRRODE (or/devises) → +8,1 Md€ net"),
        h.svgText.attrs({ x: "538", y: "206", fill: C.gold, "font-size": "9.5", "font-family": "var(--mono)" }).children("Plus-values latentes sur l'or fin 2025 = 257 Md€")
      )
    )
}

/**
 * Schéma SVG comparatif 3 colonnes : Eurosystème/BdF vs Bank of England vs Federal Reserve (2020–2025)
 */
export const CentralBankComparisonSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 920
  const H = 250
  const cards = [
    {
      x: 14,
      title: "FRANCE / EUROSYSTÈME",
      sub: "Monnaie supranationale · Art. 123",
      color: C.red,
      soft: C.redSoft,
      line1: "Découvert direct : INTERDIT",
      line2: "Pertes QE 2023–24 : -12,4 / -17,9 Md€",
      line3: "Amortisseur : FRG + 9,7 Md€ or (2025)",
      line4: "Crise : veto ELA possible (Grèce 2015)",
      src: "MOD-017"
    },
    {
      x: 318,
      title: "ROYAUME-UNI / BoE",
      sub: "Souveraineté nationale · Sterling",
      color: C.gold,
      soft: C.goldSoft,
      line1: "Ways & Means : ÉTENDU (9 avr. 2020)",
      line2: "Pertes APF : indemnité directe HMT",
      line3: "Cash Trésor → BoE : ~£100,1 bn (22–25)",
      line4: "Crise : action coordonnée BoE / Trésor",
      src: "MOD-025"
    },
    {
      x: 622,
      title: "ÉTATS-UNIS / FED",
      sub: "Souveraineté fédérale · Dollar",
      color: C.blue,
      soft: C.blueSoft,
      line1: "Un seul souverain fédéral derrière $",
      line2: "Perte 2023 : -$114,3 bn",
      line3: "Deferred asset : $243,5 bn (fin 2025)",
      line4: "0 $ payé par le Trésor · 0 veto externe",
      src: "MOD-026"
    }
  ]

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Comparaison des modèles Eurosystème, Bank of England et Federal Reserve face au choc Covid et aux pertes 2022-2025"
    })
    .children(
      ...cards.map((c) =>
        h.g.class("svg-year-group").on("click", onOpenSource(c.src)).children(
          h.rect.attrs({
            x: String(c.x),
            y: "14",
            width: "286",
            height: "222",
            rx: "7",
            fill: C.surface2,
            stroke: c.color,
            "stroke-opacity": "0.65"
          }),
          h.rect.attrs({
            x: String(c.x),
            y: "14",
            width: "286",
            height: "52",
            rx: "7",
            fill: c.soft
          }),
          h.svgText.attrs({ x: String(c.x + 143), y: "36", "text-anchor": "middle", fill: c.color, "font-size": "12", "font-weight": "700", "font-family": "var(--mono)" }).children(c.title),
          h.svgText.attrs({ x: String(c.x + 143), y: "54", "text-anchor": "middle", fill: C.soft, "font-size": "10" }).children(c.sub),

          h.svgText.attrs({ x: String(c.x + 16), y: "94", fill: C.ink, "font-size": "10.5", "font-weight": "700" }).children(c.line1),
          h.line.attrs({ x1: String(c.x + 16), y1: "106", x2: String(c.x + 270), y2: "106", stroke: C.grid }),
          h.svgText.attrs({ x: String(c.x + 16), y: "130", fill: C.soft, "font-size": "10.5" }).children(c.line2),
          h.line.attrs({ x1: String(c.x + 16), y1: "142", x2: String(c.x + 270), y2: "142", stroke: C.grid }),
          h.svgText.attrs({ x: String(c.x + 16), y: "166", fill: c.color, "font-size": "10.5", "font-weight": "600" }).children(c.line3),
          h.line.attrs({ x1: String(c.x + 16), y1: "178", x2: String(c.x + 270), y2: "178", stroke: C.grid }),
          h.svgText.attrs({ x: String(c.x + 16), y: "204", fill: C.muted, "font-size": "10" }).children(c.line4),
          h.svgText.attrs({ x: String(c.x + 143), y: "225", "text-anchor": "middle", fill: C.muted, "font-size": "9", "font-family": "var(--mono)" }).children(`Cliquer → ouvrir ${c.src}`)
        )
      )
    )
}
