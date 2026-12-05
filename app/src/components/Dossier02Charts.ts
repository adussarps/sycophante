import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  BDF_RESULTS_SERIES,
  DEBT_HOLDERS_2025,
  MODERN_DEBT_SERIES
} from "../data/banqueDeFranceModern.ts"

/**
 * Graphiques SVG dédiés aux sections du Dossier 02 (1945–2025).
 * Une figure calibrée par section quantitative (sections 1, 3, 4, 5 et 7).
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
 * Section 1 — Poids du bilan BdF (% PIB, 1949–2020) et reflux de la dette 1950–1970
 */
export const CircuitBalanceAndDebtSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 820
  const H = 260
  const padT = 44
  const padB = 46
  const plotH = H - padT - padB

  // Panneau A : bilan BdF en % PIB (Bulletin BdF n° 234)
  const ax0 = 56
  const aw = 325
  const ayOf = (pct: number): number => padT + plotH - (pct / 75) * plotH
  const bdfBars: ReadonlyArray<{
    readonly label: string
    readonly sub: string
    readonly pct: number
    readonly color: string
  }> = [
    { label: "1949–2006", sub: "Circuit et franc", pct: 13.2, color: C.green },
    { label: "2007–2014", sub: "Crise zone euro", pct: 27.6, color: C.gold },
    { label: "Juin 2020", sub: "QE et PEPP", pct: 68.2, color: C.red }
  ]

  // Panneau B : dette publique / PIB 1950–1978
  const bx0 = 458
  const bw = 325
  const earlyDebt = MODERN_DEBT_SERIES.filter(
    (p) => Number(p.year) >= 1950 && Number(p.year) <= 1980
  )
  const byOf = (pct: number): number => padT + plotH - (pct / 35) * plotH
  const bxOf = (i: number): number => bx0 + (i / (earlyDebt.length - 1)) * bw

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Taille du bilan de la Banque de France en % du PIB (1949–2020) et reflux de la dette publique de 1950 à 1980"
    })
    .children(
      h.svgText
        .attrs({
          x: fmt(ax0),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("A. Bilan de la Banque de France (% du PIB)"),
      h.svgText
        .attrs({
          x: fmt(bx0),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("B. Dette publique en % du PIB (1950–1980)"),

      ...[0, 25, 50, 75].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(ax0),
            y1: fmt(ayOf(v)),
            x2: fmt(ax0 + aw),
            y2: fmt(ayOf(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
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
            .children(`${v} %`)
        )
      ),
      ...bdfBars.map((b, i) => {
        const slot = aw / bdfBars.length
        const x = ax0 + i * slot + slot * 0.2
        const barW = slot * 0.6
        const y = ayOf(b.pct)
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("MOD-016"))
          .children(
            h.rect.attrs({
              x: fmt(x),
              y: fmt(y),
              width: fmt(barW),
              height: fmt(Math.max(4, padT + plotH - y)),
              rx: "3",
              fill: b.color
            }),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(y - 7),
                "text-anchor": "middle",
                fill: C.ink,
                "font-size": "10.5",
                "font-weight": "600",
                "font-family": "var(--mono)"
              })
              .children(`${b.pct.toFixed(1)} %`),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(padT + plotH + 17),
                "text-anchor": "middle",
                fill: C.ink,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(b.label),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(padT + plotH + 31),
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9",
                "font-family": "var(--sans)"
              })
              .children(b.sub)
          )
      }),

      ...[0, 10, 20, 30].map((v) =>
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
            .children(`${v} %`)
        )
      ),
      h.polyline.attrs({
        points: earlyDebt
          .map((p, i) => `${fmt(bxOf(i))},${fmt(byOf(p.debtPctGdp))}`)
          .join(" "),
        fill: "none",
        stroke: C.blue,
        "stroke-width": "2.4"
      }),
      ...earlyDebt.map((p, i) =>
        h.g
          .class("svg-year-group")
          .on("click", onOpenSource("MOD-012"))
          .children(
            h.circle.attrs({
              cx: fmt(bxOf(i)),
              cy: fmt(byOf(p.debtPctGdp)),
              r: "4",
              fill: p.grade === "primaire_lu" ? C.blue : C.gold
            }),
            h.svgText
              .attrs({
                x: fmt(bxOf(i)),
                y: fmt(byOf(p.debtPctGdp) - 9),
                "text-anchor": "middle",
                fill: p.grade === "primaire_lu" ? C.blue : C.gold,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(`${p.debtPctGdp.toFixed(1)} %`),
            h.svgText
              .attrs({
                x: fmt(bxOf(i)),
                y: fmt(padT + plotH + 17),
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(p.year)
          )
      ),
      h.svgText
        .attrs({
          x: fmt(bx0),
          y: fmt(H - 10),
          fill: C.muted,
          "font-size": "9",
          "font-family": "var(--sans)"
        })
        .children("Points or (1950–1975) : raccord France Stratégie ; bleu : INSEE Maastricht (1978–1980).")
    )
}

/**
 * Section 3 — Les neuf dévaluations du franc (1945–1983) et le retournement de l'or (1965–1969)
 */
export const DevaluationsAndReservesSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 820
  const H = 345
  const padL = 62
  const padR = 26
  const plotW = W - padL - padR

  const topT = 34
  const topH = 140
  const devals: ReadonlyArray<{
    readonly label: string
    readonly pct: number
    readonly phase: "circuit" | "sme"
    readonly src: string
  }> = [
    { label: "1945", pct: 59.0, phase: "circuit", src: "MOD-001" },
    { label: "1948", pct: 44.4, phase: "circuit", src: "MOD-003" },
    { label: "1949", pct: 22.2, phase: "circuit", src: "MOD-003" },
    { label: "1957", pct: 16.7, phase: "circuit", src: "MOD-003" },
    { label: "1958", pct: 17.5, phase: "circuit", src: "MOD-003" },
    { label: "1969", pct: 11.1, phase: "circuit", src: "MOD-027" },
    { label: "Oct. 81", pct: 3.0, phase: "sme", src: "MOD-028" },
    { label: "Juin 82", pct: 5.75, phase: "sme", src: "MOD-028" },
    { label: "Mars 83", pct: 8.0, phase: "sme", src: "MOD-028" }
  ]
  const yDev = (p: number): number => topT + (p / 65) * topH
  const slot = plotW / devals.length

  // Panneau bas : guerre de l'or 1965–1966 puis revente 1968–1969 (M$ US Treasury Bulletin)
  const botT = 228
  const botH = 88
  const goldZero = botT + botH / 2
  const goldFlows: ReadonlyArray<{
    readonly year: string
    readonly mUsd: number
    readonly note: string
  }> = [
    { year: "1965", mUsd: 884.2, note: "+884,2 M$ achetés" },
    { year: "1966", mUsd: 600.9, note: "+600,9 M$ achetés" },
    { year: "1967", mUsd: 0.0, note: "0 M$" },
    { year: "1968", mUsd: -600.0, note: "-600,0 M$ revendus" },
    { year: "1969", mUsd: -325.0, note: "-325,0 M$ revendus" }
  ]
  const goldSlot = plotW / goldFlows.length
  const yGold = (v: number): number => goldZero - (v / 950) * (botH / 2 - 4)

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Ampleur des neuf dévaluations du franc de 1945 à 1983 et achats puis reventes d'or de la France aux États-Unis de 1965 à 1969"
    })
    .children(
      h.svgText
        .attrs({
          x: fmt(padL),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("A. Les neuf dévaluations du franc (1945–1983, baisse de parité en %)"),

      ...[0, 20, 40, 60].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(padL),
            y1: fmt(yDev(v)),
            x2: fmt(W - padR),
            y2: fmt(yDev(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
          }),
          h.svgText
            .attrs({
              x: fmt(padL - 8),
              y: fmt(yDev(v) + 3.5),
              "text-anchor": "end",
              fill: C.muted,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(v === 0 ? "0 %" : `-${v} %`)
        )
      ),
      ...devals.map((d, i) => {
        const x = padL + i * slot + slot * 0.2
        const barW = slot * 0.6
        const hBar = Math.max(4, yDev(d.pct) - topT)
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource(d.src))
          .children(
            h.rect.attrs({
              x: fmt(x),
              y: fmt(topT),
              width: fmt(barW),
              height: fmt(hBar),
              rx: "2",
              fill: d.phase === "circuit" ? C.red : C.gold
            }),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(topT + hBar + 13),
                "text-anchor": "middle",
                fill: d.phase === "circuit" ? C.redBright : C.gold,
                "font-size": "9",
                "font-family": "var(--mono)"
              })
              .children(`-${d.pct.toFixed(d.pct % 1 === 0 ? 0 : 1)} %`),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(topT - 6),
                "text-anchor": "middle",
                fill: C.soft,
                "font-size": "9",
                "font-family": "var(--mono)"
              })
              .children(d.label)
          )
      }),

      // Panneau B : guerre de l'or
      h.svgText
        .attrs({
          x: fmt(padL),
          y: fmt(botT - 14),
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("B. Transactions d'or France–Trésor US (M$, 1965–1969, FRUS et U.S. Treasury)"),
      h.line.attrs({
        x1: fmt(padL),
        y1: fmt(goldZero),
        x2: fmt(W - padR),
        y2: fmt(goldZero),
        stroke: C.axis
      }),
      ...goldFlows.map((g, i) => {
        const x = padL + i * goldSlot + goldSlot * 0.24
        const barW = goldSlot * 0.52
        const y = yGold(g.mUsd)
        const rectY = g.mUsd >= 0 ? y : goldZero
        const rectH = Math.max(2, Math.abs(y - goldZero))
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("MOD-027"))
          .children(
            h.rect.attrs({
              x: fmt(x),
              y: fmt(rectY),
              width: fmt(barW),
              height: fmt(rectH),
              rx: "2",
              fill: g.mUsd > 0 ? C.green : g.mUsd < 0 ? C.red : C.muted
            }),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(g.mUsd >= 0 ? rectY - 5 : rectY + rectH + 12),
                "text-anchor": "middle",
                fill: g.mUsd > 0 ? C.green : g.mUsd < 0 ? C.redBright : C.muted,
                "font-size": "9",
                "font-family": "var(--mono)"
              })
              .children(g.note),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(H - 6),
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(g.year)
          )
      })
    )
}

/**
 * Section 4 — Dette publique et charge d'intérêts autour de 1973 (1970–1996)
 */
export const DebtAndInterest1970_1996Svg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 820
  const H = 275
  const padL = 56
  const padR = 54
  const padT = 36
  const padB = 46
  const plotW = W - padL - padR
  const plotH = H - padT - padB

  const sub = MODERN_DEBT_SERIES.filter(
    (p) => Number(p.year) >= 1970 && Number(p.year) <= 1996
  )
  const xOfYear = (yr: number): number => padL + ((yr - 1970) / (1996 - 1970)) * plotW
  const yDebt = (pct: number): number => padT + plotH - (pct / 65) * plotH
  const yInt = (pct: number): number => padT + plotH - (pct / 4.5) * plotH

  const debtLine = sub
    .map((p) => `${fmt(xOfYear(Number(p.year)))},${fmt(yDebt(p.debtPctGdp))}`)
    .join(" ")
  const intPts = sub.filter((p) => p.interestPctGdp !== undefined)
  const intLine = intPts
    .map((p) => `${fmt(xOfYear(Number(p.year)))},${fmt(yInt(p.interestPctGdp!))}`)
    .join(" ")

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Dette publique en % du PIB et charge d'intérêts de 1970 à 1996 avec jalons 1973, 1983 et 1993"
    })
    .children(
      ...[0, 15, 30, 45, 60].map((v) =>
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
              fill: C.blue,
              "font-size": "9.5",
              "font-family": "var(--mono)"
            })
            .children(`${v} %`)
        )
      ),
      ...[0, 1, 2, 3, 4].map((v) =>
        h.svgText
          .attrs({
            x: fmt(W - padR + 8),
            y: fmt(yInt(v) + 3.5),
            "text-anchor": "start",
            fill: C.redBright,
            "font-size": "9.5",
            "font-family": "var(--mono)"
          })
          .children(`${v} %`)
      ),

      // Jalons verticaux 1973, 1983, 1993
      ...[
        { yr: 1973, label: "Loi 1973", color: C.gold },
        { yr: 1983, label: "Mars 1983", color: C.soft },
        { yr: 1993, label: "Lois 1993", color: C.redBright }
      ].map((m) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(xOfYear(m.yr)),
            y1: fmt(padT),
            x2: fmt(xOfYear(m.yr)),
            y2: fmt(padT + plotH),
            stroke: m.color,
            "stroke-dasharray": "4 3",
            opacity: "0.75"
          }),
          h.svgText
            .attrs({
              x: fmt(xOfYear(m.yr)),
              y: fmt(padT - 8),
              "text-anchor": "middle",
              fill: m.color,
              "font-size": "9.5",
              "font-family": "var(--sans)"
            })
            .children(m.label)
        )
      ),

      h.polyline.attrs({
        points: debtLine,
        fill: "none",
        stroke: C.blue,
        "stroke-width": "2.4"
      }),
      h.polyline.attrs({
        points: intLine,
        fill: "none",
        stroke: C.redBright,
        "stroke-width": "2.2",
        "stroke-dasharray": "5 3"
      }),
      ...sub.map((p) => {
        const x = xOfYear(Number(p.year))
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource(p.sourceIds[0] ?? "MOD-012"))
          .children(
            h.circle.attrs({
              cx: fmt(x),
              cy: fmt(yDebt(p.debtPctGdp)),
              r: "4",
              fill: C.blue
            }),
            h.svgText
              .attrs({
                x: fmt(x),
                y: fmt(yDebt(p.debtPctGdp) - 9),
                "text-anchor": p.year === "1996" ? "end" : "middle",
                fill: C.blue,
                "font-size": "9",
                "font-family": "var(--mono)"
              })
              .children(`${p.debtPctGdp.toFixed(1)} %`),
            h.svgText
              .attrs({
                x: fmt(x),
                y: fmt(padT + plotH + 18),
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(p.year)
          )
      }),
      h.svgText
        .attrs({
          x: fmt(padL),
          y: fmt(H - 8),
          fill: C.soft,
          "font-size": "9.5",
          "font-family": "var(--sans)"
        })
        .children(
          "Trait plein bleu : dette publique (% PIB, gauche) · Pointillé rouge : charge d'intérêts (% PIB, droite)."
        )
    )
}

/**
 * Section 5 — Montée de la dette Maastricht (1978–2025) et détention 2025 (55,4 % non-résidents)
 */
export const MarketDebtHoldersSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 820
  const H = 285
  const padT = 42
  const padB = 46
  const plotH = H - padT - padB

  // Panneau A : dette INSEE Maastricht 1978–2025
  const ax0 = 54
  const aw = 370
  const insee = MODERN_DEBT_SERIES.filter((p) => Number(p.year) >= 1978)
  const axOf = (yr: number): number => ax0 + ((yr - 1978) / (2025 - 1978)) * aw
  const ayOf = (pct: number): number => padT + plotH - (pct / 130) * plotH

  // Panneau B : barres horizontales détention 2025 (AFT / BdF)
  const bx0 = 472
  const bw = 320

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Dette publique française de 1978 à 2025 en % du PIB et structure de détention de la dette négociable en 2025"
    })
    .children(
      h.svgText
        .attrs({
          x: fmt(ax0),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("A. Dette publique Maastricht (% PIB, 1978–2025)"),
      h.svgText
        .attrs({
          x: fmt(bx0),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("B. Détenteurs de la dette négociable (T2 2025)"),

      ...[0, 30, 60, 90, 120].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(ax0),
            y1: fmt(ayOf(v)),
            x2: fmt(ax0 + aw),
            y2: fmt(ayOf(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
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
            .children(`${v} %`)
        )
      ),
      h.polyline.attrs({
        points: insee
          .map((p) => `${fmt(axOf(Number(p.year)))},${fmt(ayOf(p.debtPctGdp))}`)
          .join(" "),
        fill: "none",
        stroke: C.red,
        "stroke-width": "2.4"
      }),
      ...insee.map((p) => {
        const yr = Number(p.year)
        const show = yr === 1978 || yr === 1990 || yr === 2008 || yr === 2020 || yr === 2025
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("MOD-012"))
          .children(
            h.circle.attrs({
              cx: fmt(axOf(yr)),
              cy: fmt(ayOf(p.debtPctGdp)),
              r: show ? "4" : "2.6",
              fill: C.red
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(yr === 2025 ? axOf(yr) - 4 : axOf(yr)),
                  y: fmt(ayOf(p.debtPctGdp) - 8),
                  "text-anchor": yr === 2025 ? "end" : "middle",
                  fill: C.redBright,
                  "font-size": "9",
                  "font-family": "var(--mono)"
                })
                .children(`${p.debtPctGdp.toFixed(1)} %`)
          )
      }),
      ...[1978, 1986, 1996, 2008, 2015, 2025].map((yr) =>
        h.svgText
          .attrs({
            x: fmt(axOf(yr)),
            y: fmt(padT + plotH + 18),
            "text-anchor": "middle",
            fill: C.muted,
            "font-size": "9.5",
            "font-family": "var(--mono)"
          })
          .children(String(yr))
      ),

      // Panneau B : barres horizontales détention 2025
      ...DEBT_HOLDERS_2025.map((sl, i) => {
        const y = padT + 4 + i * 39
        const wBar = (sl.pct / 60) * (bw - 56)
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("MOD-014"))
          .children(
            h.svgText
              .attrs({
                x: fmt(bx0),
                y: fmt(y + 10),
                fill: C.soft,
                "font-size": "9.5",
                "font-family": "var(--sans)"
              })
              .children(sl.label),
            h.rect.attrs({
              x: fmt(bx0),
              y: fmt(y + 15),
              width: fmt(Math.max(4, wBar)),
              height: "14",
              rx: "2",
              fill: sl.color
            }),
            h.svgText
              .attrs({
                x: fmt(bx0 + wBar + 6),
                y: fmt(y + 26),
                fill: C.ink,
                "font-size": "9.5",
                "font-weight": "600",
                "font-family": "var(--mono)"
              })
              .children(`${sl.pct.toFixed(1)} %`)
          )
      }),
      h.svgText
        .attrs({
          x: fmt(bx0),
          y: fmt(H - 10),
          fill: C.muted,
          "font-size": "9",
          "font-family": "var(--sans)"
        })
        .children("Encours négociable fin 2025 : 2 737 Mds€ (AFT n° 425 et 428).")
    )
}

/**
 * Section 7 — Bilan BdF, reflux QT et résultats 2021–2025
 */
export const BdfResultsAndQeSvg = <M>(
  h: Html.H<M>,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> => {
  const W = 820
  const H = 280
  const padT = 44
  const padB = 46
  const plotH = H - padT - padB

  // Panneau A : bilan BdF (Mds€) 2021–2025
  const ax0 = 56
  const aw = 320
  const ayOf = (bn: number): number => padT + plotH - (bn / 2200) * plotH
  const aSlot = aw / BDF_RESULTS_SERIES.length

  // Panneau B : résultat ordinaire (barres rouges/bleues) et résultat net (losanges or) 2021–2025
  const bx0 = 456
  const bw = 330
  const byOf = (bn: number): number => padT + ((12 - bn) / 32) * plotH
  const bZero = byOf(0)
  const bSlot = bw / BDF_RESULTS_SERIES.length

  return h.svg
    .class("syc-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label":
        "Évolution du bilan de la Banque de France et de ses résultats ordinaire et net entre 2021 et 2025"
    })
    .children(
      h.svgText
        .attrs({
          x: fmt(ax0),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("A. Total du bilan Banque de France (Mds€)"),
      h.svgText
        .attrs({
          x: fmt(bx0),
          y: "20",
          fill: C.ink,
          "font-size": "11.5",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children("B. Résultat ordinaire (barres) et net (or), Mds€"),

      ...[0, 500, 1000, 1500, 2000].map((v) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(ax0),
            y1: fmt(ayOf(v)),
            x2: fmt(ax0 + aw),
            y2: fmt(ayOf(v)),
            stroke: v === 0 ? C.axis : C.grid,
            "stroke-dasharray": v === 0 ? undefined : "3 4"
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
            .children(`${v}`)
        )
      ),
      ...BDF_RESULTS_SERIES.map((p, i) => {
        const x = ax0 + i * aSlot + aSlot * 0.2
        const barW = aSlot * 0.6
        const y = ayOf(p.balanceSheetBn)
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("MOD-016"))
          .children(
            h.rect.attrs({
              x: fmt(x),
              y: fmt(y),
              width: fmt(barW),
              height: fmt(Math.max(4, padT + plotH - y)),
              rx: "2",
              fill: p.year === "2021" ? C.blue : C.soft,
              opacity: p.year === "2021" ? "1" : "0.75"
            }),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(y - 6),
                "text-anchor": "middle",
                fill: C.ink,
                "font-size": "9",
                "font-family": "var(--mono)"
              })
              .children(String(Math.round(p.balanceSheetBn))),
            h.svgText
              .attrs({
                x: fmt(x + barW / 2),
                y: fmt(padT + plotH + 17),
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(p.year)
          )
      }),
      h.svgText
        .attrs({
          x: fmt(ax0),
          y: fmt(H - 10),
          fill: C.muted,
          "font-size": "9",
          "font-family": "var(--sans)"
        })
        .children("Pic achats PSPP et PEPP France : 830 Mds€ en 2022, 650 Mds€ fin 2025."),

      // Panneau B
      ...[10, 0, -10, -20].map((v) =>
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
            .children(`${v > 0 ? "+" : ""}${v}`)
        )
      ),
      ...BDF_RESULTS_SERIES.map((p, i) => {
        const x = bx0 + i * bSlot + bSlot * 0.16
        const barW = bSlot * 0.34
        const ordY = byOf(p.ordinaryResultBn)
        const netY = byOf(p.netResultBn)
        const ordTop = p.ordinaryResultBn >= 0 ? ordY : bZero
        const ordH = Math.max(2, Math.abs(ordY - bZero))
        const netTop = p.netResultBn >= 0 ? netY : bZero
        const netH = Math.max(2, Math.abs(netY - bZero))
        return h.g
          .class("svg-year-group")
          .on("click", onOpenSource("MOD-017"))
          .children(
            h.rect.attrs({
              x: fmt(x),
              y: fmt(ordTop),
              width: fmt(barW),
              height: fmt(ordH),
              rx: "2",
              fill: p.ordinaryResultBn >= 0 ? C.blue : C.red
            }),
            h.rect.attrs({
              x: fmt(x + barW + 3),
              y: fmt(netTop),
              width: fmt(barW),
              height: fmt(netH),
              rx: "2",
              fill: p.netResultBn >= 0 ? C.green : C.gold
            }),
            p.ordinaryResultBn < 0 &&
              h.svgText
                .attrs({
                  x: fmt(x + barW / 2),
                  y: fmt(ordTop + ordH + 11),
                  "text-anchor": "middle",
                  fill: C.redBright,
                  "font-size": "8.5",
                  "font-family": "var(--mono)"
                })
                .children(`${p.ordinaryResultBn.toFixed(1)}`),
            (p.netResultBn !== 0) &&
              h.svgText
                .attrs({
                  x: fmt(x + barW * 1.5 + 3),
                  y: fmt(p.netResultBn > 0 ? netTop - 5 : netTop + netH + 11),
                  "text-anchor": "middle",
                  fill: p.netResultBn > 0 ? C.green : C.gold,
                  "font-size": "8.5",
                  "font-family": "var(--mono)"
                })
                .children(`${p.netResultBn > 0 ? "+" : ""}${p.netResultBn.toFixed(1)}`),
            h.svgText
              .attrs({
                x: fmt(x + barW + 1.5),
                y: fmt(padT + plotH + 17),
                "text-anchor": "middle",
                fill: C.muted,
                "font-size": "9.5",
                "font-family": "var(--mono)"
              })
              .children(p.year)
          )
      }),
      h.svgText
        .attrs({
          x: fmt(bx0),
          y: fmt(H - 10),
          fill: C.muted,
          "font-size": "9",
          "font-family": "var(--sans)"
        })
        .children("2025 : revenu monétaire -5,2 Mds€, résultat net +8,1 Mds€ via reprise RRRODE (+9,7 Mds€).")
    )
}
