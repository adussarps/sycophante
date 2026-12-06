import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  CHART_TOKENS,
  fmt,
  formatFr,
  interactiveSvgTarget,
  makeBandScale,
  makeLinearXScale,
  makeLinearYScale,
  makeTimeScale,
  OBSERVATION_GRADE_LABELS,
  renderGradePoint,
  renderHorizontalGrid,
  renderHorizontalRefLine,
  renderPanelTitle,
  renderRegimeBand,
  renderSegmentedLine,
  renderSignedBar,
  renderStandardChartFigure,
  renderVerticalMarker,
  renderXAxisTicks,
  type ChartInteractionHandlers,
  type InspectedDatum
} from "../framework/charts/index.ts"
import {
  SERIES_DETENTEURS_DETTE_2025,
  SERIES_DETTE_FRANCE_1950_2025,
  SERIES_DEVALUATIONS_1945_1983,
  SERIES_OR_FRANCE_US_1965_1969,
  SERIES_RESULTATS_BDF_2021_2025
} from "../generated/series.generated.ts"

/**
 * Graphiques refondus du Dossier 02 (Banque de France, 1945–2025).
 * 100 % tokens CSS --chart-*, zéro hex en dur, origine 0 stricte, axe temps linéaire, données depuis series.generated.ts.
 */

const findDatum = (
  items: ReadonlyArray<InspectedDatum>,
  activeKey: string
): InspectedDatum | undefined => items.find((i) => i.key === activeKey)

const REGIME_BALANCE_SHEET_PCT = [
  {
    key: "reg_1949_2006",
    label: "1949–2006",
    short: "Circuit & transition",
    pctGdp: 13.2,
    note: "Moyenne de longue période du bilan de la Banque de France avant les achats d'actifs (13,2 % du PIB, BdF)"
  },
  {
    key: "reg_2007_2014",
    label: "2007–2014",
    short: "Crises 2008 & zone euro",
    pctGdp: 27.6,
    note: "Expansion bilancielle liée aux refinancements longs et à la crise souveraine (27,6 % du PIB)"
  },
  {
    key: "reg_2020_06",
    label: "Juin 2020",
    short: "Pic QE / PEPP",
    pctGdp: 68.2,
    note: "Achats d'actifs massifs (PSPP + PEPP) et TLTRO III : 68,2 % du PIB (pic absolu 2 042,8 Md€ en 2021)"
  }
] as const

/**
 * Section 1 — Le Circuit du Trésor (1945–1973) :
 * A. Poids du bilan BdF par régime (% PIB : 13,2 % / 27,6 % / 68,2 %, origine 0).
 * B. Reflux de la dette publique 1950–1980 sur vrai axe temps linéaire avec rupture 1978 (INSEE).
 */
export const renderD2Section1Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const earlyDebt = SERIES_DETTE_FRANCE_1950_2025.filter((r) => r.year <= 1980)
  const pre1978 = earlyDebt.filter((r) => r.year < 1978)
  const post1978 = earlyDebt.filter((r) => r.year >= 1978)

  const datums: Array<InspectedDatum> = [
    ...REGIME_BALANCE_SHEET_PCT.map((r) => ({
      key: `d2s1_${r.key}`,
      dateLabel: `Bilan BdF · ${r.label}`,
      valuesLabel: `${formatFr(r.pctGdp, 1)} % du PIB (${r.short})`,
      grade: "primaire_lu" as const,
      note: r.note,
      sourceId: "MOD-009"
    })),
    ...earlyDebt.map((r) => ({
      key: `d2s1_debt_${r.year}`,
      dateLabel: `Dette publique ${r.year}`,
      valuesLabel: `${formatFr(r.debtPctGdp, 1)} % du PIB`,
      grade: r.grade,
      note: r.event,
      sourceId: r.sourceIds[0] ?? "MOD-012"
    }))
  ]

  const W = 720
  const H = 365
  const padL = 62
  const padR = 24
  const plotW = W - padL - padR

  // Panneau A : 3 paliers bilan BdF (% PIB)
  const topT = 40
  const topH = 112
  const bandReg = makeBandScale(REGIME_BALANCE_SHEET_PCT.length, padL, plotW, 0.36)
  const yReg = makeLinearYScale(0, 80, topT, topH)

  // Panneau B : Dette publique 1950–1980 (axe temps linéaire)
  const botT = 212
  const botH = 112
  const xDebt = makeTimeScale(1950, 1980, padL, plotW)
  const yDebt = makeLinearYScale(0, 35, botT, botH)

  const id = "fig-d2-s1"
  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Taille du bilan de la Banque de France par régime (% du PIB, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 20, 40, 60, 80],
        yOf: yReg,
        formatTick: (v) => `${v} %`
      }),
      ...REGIME_BALANCE_SHEET_PCT.map((r, i) => {
        const x = bandReg.xAt(i)
        const cx = bandReg.centerAt(i)
        const keyId = `d2s1_${r.key}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Bilan BdF ${r.label} : ${formatFr(r.pctGdp, 1)} % du PIB`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("MOD-009"),
          children: [
            renderSignedBar(h, {
              x,
              width: bandReg.barWidth,
              value: r.pctGdp,
              yOf: yReg,
              color: i === 0 ? CHART_TOKENS.series4 : i === 1 ? CHART_TOKENS.series2 : CHART_TOKENS.series1
            }),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(yReg(r.pctGdp) - 6),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "10",
                "font-weight": "700",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${formatFr(r.pctGdp, 1)} %`),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(topT + topH + 16),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "9.5",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${r.label} (${r.short})`)
          ]
        })
      }),

      renderPanelTitle(h, {
        x: padL,
        y: botT - 18,
        title: "B. Dette publique pendant le Circuit et la transition, 1950–1980 (% du PIB, temps linéaire, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 10, 20, 30],
        yOf: yDebt,
        formatTick: (v) => `${v} %`
      }),
      renderVerticalMarker(h, {
        x: xDebt(1973),
        yTop: botT,
        yBottom: botT + botH,
        label: "Loi 3 janv. 1973",
        color: CHART_TOKENS.series2,
        anchor: "end"
      }),
      renderVerticalMarker(h, {
        x: xDebt(1978),
        yTop: botT,
        yBottom: botT + botH,
        label: "1978 : série INSEE",
        color: CHART_TOKENS.series1,
        anchor: "end",
        level: 1
      }),
      // Segment pré-1978 (mixte, tireté)
      renderSegmentedLine(h, {
        points: pre1978.map((r) => ({ x: xDebt(r.year), y: yDebt(r.debtPctGdp), grade: "mixte" })),
        color: CHART_TOKENS.series2
      }),
      // Segment 1978–1980 (primaire INSEE, plein — rupture volontaire entre 1975 et 1978)
      renderSegmentedLine(h, {
        points: post1978.map((r) => ({ x: xDebt(r.year), y: yDebt(r.debtPctGdp), grade: "primaire_lu" })),
        color: CHART_TOKENS.series1
      }),
      ...earlyDebt.map((r) => {
        const cx = xDebt(r.year)
        const cy = yDebt(r.debtPctGdp)
        const keyId = `d2s1_debt_${r.year}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Dette ${r.year} : ${formatFr(r.debtPctGdp, 1)} % du PIB`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("MOD-012"),
          children: [
            renderGradePoint(h, {
              cx,
              cy,
              color: r.year >= 1978 ? CHART_TOKENS.series1 : CHART_TOKENS.series2,
              grade: r.grade,
              radius: 4.2,
              active: props.interaction.activeKey === keyId
            }),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(cy - 9),
                "text-anchor": r.year === 1950 ? "start" : r.year === 1980 ? "end" : "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "9.5",
                "font-weight": "600",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${formatFr(r.debtPctGdp, 1)} %`)
          ]
        })
      }),
      renderXAxisTicks(h, {
        y: botT + botH + 20,
        ticks: [1950, 1955, 1960, 1965, 1970, 1975, 1980].map((yr) => ({
          label: String(yr),
          x: xDebt(yr)
        }))
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 02.1",
    title: props.title,
    question: "Le Circuit du Trésor (1945–1973) reposait-il sur un gros bilan de banque centrale ou sur la croissance nominale ?",
    unit: "% du PIB · Origine 0",
    ariaSummary:
      "Bilan de la Banque de France à 13,2 % du PIB en moyenne sur 1949–2006 contre 68,2 % en juin 2020, et reflux de la dette publique de 27,4 % en 1950 à 15,2 % en 1970 puis 21,1 % en 1980 avec rupture statistique INSEE en 1978.",
    legend: [
      { label: "Bilan BdF par régime (% PIB)", color: CHART_TOKENS.series4, kind: "bar" },
      { label: "Dette 1950–1975 (série reconstruite, tireté)", color: CHART_TOKENS.series2, kind: "line" },
      { label: "Dette ≥ 1978 (INSEE Maastricht, plein)", color: CHART_TOKENS.series1, kind: "line" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1950-2026-dette-france.csv",
      columns: [
        { header: "Année", numeric: true },
        { header: "Dette (% PIB)", numeric: true },
        { header: "Grade" },
        { header: "Contexte", wrap: true }
      ],
      rows: earlyDebt.map((r) => [
        String(r.year),
        formatFr(r.debtPctGdp, 1),
        OBSERVATION_GRADE_LABELS[r.grade],
        r.event
      ])
    }
  })
}

/**
 * Section 3 — La contrainte extérieure :
 * A. Les 9 dévaluations du franc (1945–1983) sur vrai axe temps continu (6 sous le Circuit, 3 sous le SME).
 * B. Achats puis reventes d'or France–Trésor américain (1965–1969, M$, zéro propre).
 */
export const renderD2Section3Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const devals = SERIES_DEVALUATIONS_1945_1983
  const gold = SERIES_OR_FRANCE_US_1965_1969

  const datums: Array<InspectedDatum> = [
    ...devals.map((d) => ({
      key: `d2s3_dev_${d.date}`,
      dateLabel: `${d.label} (${d.date})`,
      valuesLabel: `Dévaluation −${formatFr(d.devaluationPct, 2)} % (${d.phase === "circuit" ? "Circuit du Trésor" : "SME"})`,
      grade: d.grade,
      note: d.event,
      sourceId: d.sourceIds[0] ?? "MOD-003"
    })),
    ...gold.map((g) => ({
      key: `d2s3_gold_${g.year}`,
      dateLabel: `Or France–USA · ${g.year}`,
      valuesLabel: `${g.goldFlowMUsd > 0 ? "+" : ""}${formatFr(g.goldFlowMUsd, 1)} millions de dollars d'or`,
      grade: g.grade,
      note: g.note,
      sourceId: g.sourceIds[0] ?? "MOD-027"
    }))
  ]

  const W = 720
  const H = 405
  const padL = 62
  const padR = 24
  const plotW = W - padL - padR

  // Panneau A : 9 dévaluations 1945–1983 (temps continu, origine 0 %)
  const topT = 40
  const topH = 148
  const xDev = makeTimeScale(1945, 1985, padL, plotW)
  const yDev = makeLinearYScale(0, 65, topT, topH)

  // Panneau B : Flux d'or France–US 1965–1969 (M$, centré sur 0)
  const botT = 248
  const botH = 120
  const bandGold = makeBandScale(gold.length, padL, plotW, 0.34)
  const yGold = makeLinearYScale(-800, 1000, botT, botH)

  const id = "fig-d2-s3"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Les neuf dévaluations du franc, 1945–1983 (ampleur en %, temps continu, origine 0 %)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 20, 40, 60],
        yOf: yDev,
        formatTick: (v) => `${v} %`
      }),
      renderVerticalMarker(h, {
        x: xDev("1983-03-21"),
        yTop: topT,
        yBottom: topT + topH,
        label: "21 mars 1983 : rigueur",
        color: CHART_TOKENS.series3,
        anchor: "end"
      }),
      ...devals.map((d) => {
        const cx = xDev(d.date)
        const keyId = `d2s3_dev_${d.date}`
        const color = d.phase === "circuit" ? CHART_TOKENS.series2 : CHART_TOKENS.series3
        const yTopBar = yDev(d.devaluationPct)
        const labelDy =
          d.date === "1957-08-10"
            ? -18
            : d.date === "1981-10-04"
              ? -8
              : d.date === "1982-06-12"
                ? -22
                : d.date === "1983-03-21"
                  ? -8
                  : -6
        const labelDx = d.date === "1981-10-04" ? -6 : d.date === "1983-03-21" ? 8 : 0
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Dévaluation ${d.label} : ${formatFr(d.devaluationPct, 2)} % (${d.event})`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource(d.sourceIds[0] ?? "MOD-003"),
          children: [
            renderSignedBar(h, {
              x: cx - 6,
              width: 12,
              value: d.devaluationPct,
              yOf: yDev,
              color
            }),
            h.svgText
              .attrs({
                x: fmt(cx + labelDx),
                y: fmt(yTopBar + labelDy),
                "text-anchor": d.date === "1981-10-04" ? "end" : d.date === "1983-03-21" ? "start" : "middle",
                fill: color,
                "font-size": "9",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${formatFr(d.devaluationPct, d.devaluationPct % 1 === 0 ? 0 : 1)}%`)
          ]
        })
      }),
      renderXAxisTicks(h, {
        y: topT + topH + 17,
        ticks: [1945, 1950, 1958, 1969, 1975, 1981, 1983].map((yr) => ({
          label: String(yr),
          x: xDev(yr)
        }))
      }),

      // Panneau B : Or France–US 1965–1969
      renderPanelTitle(h, {
        x: padL,
        y: botT - 18,
        title: "B. Flux nets d'or entre la France et le Trésor américain, 1965–1969 (millions de dollars, positif = achats français)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [-800, -400, 0, 500, 1000],
        yOf: yGold,
        formatTick: (v) => (v > 0 ? `+${v}` : `${v}`)
      }),
      ...gold.map((g, i) => {
        const x = bandGold.xAt(i)
        const cx = bandGold.centerAt(i)
        const keyId = `d2s3_gold_${g.year}`
        const isPos = g.goldFlowMUsd > 0
        const isNeg = g.goldFlowMUsd < 0
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Transactions or ${g.year} : ${g.goldFlowMUsd > 0 ? "+" : ""}${formatFr(g.goldFlowMUsd, 1)} millions de dollars`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("MOD-027"),
          children: [
            renderSignedBar(h, {
              x,
              width: bandGold.barWidth,
              value: g.goldFlowMUsd,
              yOf: yGold,
              color: isPos ? CHART_TOKENS.series4 : isNeg ? CHART_TOKENS.series3 : CHART_TOKENS.muted
            }),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(
                  isPos
                    ? yGold(g.goldFlowMUsd) - 6
                    : isNeg
                      ? yGold(g.goldFlowMUsd) + 12
                      : yGold(0) - 6
                ),
                "text-anchor": "middle",
                fill: isPos ? CHART_TOKENS.series4 : isNeg ? CHART_TOKENS.series3 : CHART_TOKENS.muted,
                "font-size": "9.5",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(
                g.goldFlowMUsd === 0
                  ? "0 M$"
                  : `${isPos ? "+" : ""}${formatFr(g.goldFlowMUsd, 1)}`
              ),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(botT + botH + 17),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "10",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(String(g.year))
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 02.3",
    title: props.title,
    question: "Pourquoi le Circuit du Trésor et le SME butent-ils à neuf reprises sur la contrainte de change entre 1945 et 1983 ?",
    unit: "% de dévaluation (A) · Millions de dollars d'or (B) · Origine 0",
    ariaSummary:
      "Neuf dévaluations du franc de 1945 à 1983 (six sous le Circuit de 59 % à 11,1 %, trois sous le SME de 3 % à 8 % jusqu'au 21 mars 1983), et retournement des flux d'or France-USA (+1 485 M$ achetés en 1965–1966, −925 M$ revendus en 1968–1969).",
    legend: [
      { label: "Dévaluations sous le Circuit (1945–1969)", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Réajustements SME (1981–1983)", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Achats nets d'or (1965–1966)", color: CHART_TOKENS.series4, kind: "bar" },
      { label: "Reventes d'or après Mai 1968", color: CHART_TOKENS.series3, kind: "bar" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1945-1983-devaluations-franc.csv",
      csvNote: "Panneau A : 1945-1983-devaluations-franc.csv ; panneau B : 1965-1969-or-france-us.csv.",
      columns: [
        { header: "Date" },
        { header: "Régime" },
        { header: "Ampleur (%)", numeric: true },
        { header: "Événement", wrap: true }
      ],
      rows: devals.map((d) => [
        d.date,
        d.phase === "circuit" ? "Circuit" : "SME",
        formatFr(d.devaluationPct, 2),
        d.event
      ])
    }
  })
}

/**
 * Section 4 — Le mythe de 1973 :
 * 2 panneaux empilés partageant un VRAI axe temps linéaire 1950–2025 (fin du double axe et de l'axe catégoriel !).
 * Rupture franche en 1978 (début INSEE Maastricht), repère 1973, zone neutre avant 1975 pour les intérêts.
 */
export const renderD2Section4Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = SERIES_DETTE_FRANCE_1950_2025
  const pre1978 = rows.filter((r) => r.year < 1978)
  const post1978 = rows.filter((r) => r.year >= 1978)
  const interestRows = rows.filter((r) => r.interestPctGdp !== null)

  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: `d2s4_${r.year}`,
    dateLabel: String(r.year),
    valuesLabel:
      `Dette : ${formatFr(r.debtPctGdp, 1)} % du PIB` +
      (r.debtBnEur !== null ? ` (${formatFr(r.debtBnEur, 1)} milliards d'euros)` : "") +
      (r.interestPctGdp !== null ? ` · Intérêts : ${formatFr(r.interestPctGdp, 1)} % du PIB` : ""),
    grade: r.grade,
    note: r.event,
    sourceId: r.sourceIds[0] ?? "MOD-012"
  }))

  const W = 740
  const H = 430
  const padL = 58
  const padR = 24
  const plotW = W - padL - padR

  const xOf = makeTimeScale(1950, 2025, padL, plotW)

  const topT = 44
  const topH = 152
  const botT = 244
  const botH = 132

  const yDebt = makeLinearYScale(0, 130, topT, topH)
  const yInt = makeLinearYScale(0, 4.5, botT, botH)

  const id = "fig-d2-s4"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Repères verticaux datés traversant les 2 panneaux (étagés sur 2 niveaux sans collision)
      renderVerticalMarker(h, {
        x: xOf(1973),
        yTop: topT,
        yBottom: botT + botH,
        label: "1973 : loi BdF",
        color: CHART_TOKENS.series2,
        anchor: "end",
        level: 0
      }),
      renderVerticalMarker(h, {
        x: xOf(1978),
        yTop: topT,
        yBottom: botT + botH,
        label: "1978 : INSEE",
        color: CHART_TOKENS.muted,
        anchor: "start",
        level: 1
      }),
      renderVerticalMarker(h, {
        x: xOf(1986),
        yTop: topT,
        yBottom: botT + botH,
        label: "1985–87 : OAT/SVT",
        color: CHART_TOKENS.series1,
        anchor: "middle",
        level: 0
      }),
      renderVerticalMarker(h, {
        x: xOf(1993.5),
        yTop: topT,
        yBottom: botT + botH,
        label: "1993–94 : art. 3",
        color: CHART_TOKENS.series4,
        anchor: "start",
        level: 1
      }),
      renderVerticalMarker(h, {
        x: xOf(2020),
        yTop: topT,
        yBottom: botT + botH,
        label: "2020 : Covid",
        color: CHART_TOKENS.series3,
        anchor: "end",
        level: 0
      }),

      // Panneau A : Dette publique (% PIB, 1950–2025)
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Dette publique française (% du PIB, axe temps linéaire 1950–2025, origine 0 %)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 30, 60, 90, 120],
        yOf: yDebt,
        formatTick: (v) => `${v} %`
      }),
      // Segment 1950–1975 (mixte, tireté)
      renderSegmentedLine(h, {
        points: pre1978.map((r) => ({ x: xOf(r.year), y: yDebt(r.debtPctGdp), grade: "mixte" })),
        color: CHART_TOKENS.series2
      }),
      // Segment 1978–2025 (INSEE Maastricht, trait plein — rupture franche en 1978)
      renderSegmentedLine(h, {
        points: post1978.map((r) => ({ x: xOf(r.year), y: yDebt(r.debtPctGdp), grade: "primaire_lu" })),
        color: CHART_TOKENS.series1
      }),
      ...rows.map((r) => {
        const cx = xOf(r.year)
        const cy = yDebt(r.debtPctGdp)
        const keyId = `d2s4_${r.year}`
        const show = r.year === 1970 || r.year === 1978 || r.year === 1996 || r.year === 2025
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Dette ${r.year} : ${formatFr(r.debtPctGdp, 1)} % du PIB`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("MOD-012"),
          children: [
            renderGradePoint(h, {
              cx,
              cy,
              color: r.year >= 1978 ? CHART_TOKENS.series1 : CHART_TOKENS.series2,
              grade: r.grade,
              radius: show ? 4.2 : 3,
              active: props.interaction.activeKey === keyId
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(r.year === 2025 ? cx - 4 : cx),
                  y: fmt(cy - 9),
                  "text-anchor": r.year === 2025 ? "end" : "middle",
                  fill: CHART_TOKENS.ink,
                  "font-size": "9.5",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(`${formatFr(r.debtPctGdp, 1)} %`)
          ]
        })
      }),

      // Panneau B : Charge d'intérêts (% PIB, 1975–2025)
      renderPanelTitle(h, {
        x: padL,
        y: botT - 18,
        title: "B. Charge d'intérêts de la dette publique (% du PIB, origine 0 %)"
      }),
      renderRegimeBand(h, {
        x0: xOf(1950),
        x1: xOf(1975),
        yTop: botT,
        height: botH,
        label: "Série non homogène avant 1975",
        tone: "neutral"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 1, 2, 3, 4],
        yOf: yInt,
        formatTick: (v) => `${v} %`
      }),
      renderSegmentedLine(h, {
        points: interestRows.map((r) => ({
          x: xOf(r.year),
          y: yInt(r.interestPctGdp!),
          grade: r.grade
        })),
        color: CHART_TOKENS.series3
      }),
      ...interestRows.map((r) => {
        const cx = xOf(r.year)
        const cy = yInt(r.interestPctGdp!)
        const keyId = `d2s4_${r.year}`
        const show = r.year === 1975 || r.year === 1996 || r.year === 2020 || r.year === 2025
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Charge d'intérêts ${r.year} : ${formatFr(r.interestPctGdp!, 1)} % du PIB`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("MOD-013"),
          children: [
            renderGradePoint(h, {
              cx,
              cy,
              color: CHART_TOKENS.series3,
              grade: r.grade,
              radius: show ? 4.2 : 3,
              active: props.interaction.activeKey === keyId
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(r.year === 2025 ? cx - 4 : cx),
                  y: fmt(r.year === 2020 ? cy + 14 : cy - 8),
                  "text-anchor": r.year === 2025 ? "end" : "middle",
                  fill: CHART_TOKENS.series3,
                  "font-size": "9.5",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(`${formatFr(r.interestPctGdp!, 1)} %`)
          ]
        })
      }),

      renderXAxisTicks(h, {
        y: botT + botH + 22,
        ticks: [1950, 1960, 1970, 1978, 1985, 1995, 2005, 2015, 2025].map((yr) => ({
          label: String(yr),
          x: xOf(yr)
        }))
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 02.4",
    title: props.title,
    question: "La dette et la charge d'intérêts décrochent-elles après la loi de 1973 ou après le choc de taux des années 1980 ?",
    unit: "% du PIB · Axe temps linéaire 1950–2025 · Origine 0 %",
    ariaSummary:
      "Deux panneaux partageant un axe temps linéaire de 1950 à 2025 : dette publique stable autour de 21 % jusqu'en 1980 puis en hausse jusqu'à 113,2 % en 2025 (rupture INSEE en 1978), et charge d'intérêts culminant à 3,6 % en 1996 avant de retomber à 1,3 % en 2020 puis 2,1 % en 2025.",
    legend: [
      { label: "Dette 1950–1975 (mixte, tireté)", color: CHART_TOKENS.series2, kind: "line" },
      { label: "Dette 1978–2025 (INSEE Maastricht)", color: CHART_TOKENS.series1, kind: "line" },
      { label: "Charge d'intérêts (% PIB, 1975–2025)", color: CHART_TOKENS.series3, kind: "line" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1950-2026-dette-france.csv",
      columns: [
        { header: "Année", numeric: true },
        { header: "Dette (% PIB)", numeric: true },
        { header: "Dette (milliards €)", numeric: true },
        { header: "Intérêts (% PIB)", numeric: true },
        { header: "Grade" }
      ],
      rows: rows.map((r) => [
        String(r.year),
        formatFr(r.debtPctGdp, 1),
        r.debtBnEur !== null ? formatFr(r.debtBnEur, 1) : "—",
        r.interestPctGdp !== null ? formatFr(r.interestPctGdp, 1) : "—",
        OBSERVATION_GRADE_LABELS[r.grade]
      ])
    }
  })
}

/**
 * Section 5 — La mise en marché (arbitrage #4 validé) :
 * A. Barres horizontales triées des détenteurs T2 2025 sans aucune troncature (« Investisseurs non-résidents »),
 *    note arrondis 100,3 % et mention transparente de la lacune 1985–1995.
 * B. Apurement 1993 corrigé : ordre chronologique strict S1 1983 → S2 1983 → Fin 1992
 *    avec le plafond 1973 (20,5 Md F) tracé en ligne horizontale de référence !
 */
export const renderD2Section5Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const holders = [...SERIES_DETENTEURS_DETTE_2025].sort((a, b) => b.pct - a.pct)
  const apurement = [
    {
      key: "d2s5_ap_s1_1983",
      label: "S1 1983",
      amountBnF: 0,
      note: "Concours non rémunérés de la Banque de France au Trésor soldés à zéro au premier semestre 1983"
    },
    {
      key: "d2s5_ap_s2_1983",
      label: "S2 1983",
      amountBnF: 5.76,
      note: "Encours utilisé de 5,76 Md F sous le plafond légal de 20,5 Md F (rapport annuel BdF 1983)"
    },
    {
      key: "d2s5_ap_1992",
      label: "Fin 1992 (apurement 1993)",
      amountBnF: 36.03,
      note: "Encours cumulé de 36,03 Md F figé et remboursé sur 10 ans (convention du 10 juin 1993 / loi du 4 août 1993)"
    }
  ] as const

  const datums: Array<InspectedDatum> = [
    ...holders.map((d) => ({
      key: `d2s5_h_${d.id}`,
      dateLabel: `${d.label} (T2 2025)`,
      valuesLabel: `${formatFr(d.pct, 1)} % de la dette négociable (total AFT arrondi : 100,3 %)`,
      grade: d.grade,
      note: d.note,
      sourceId: d.sourceIds[0] ?? "MOD-014"
    })),
    ...apurement.map((a) => ({
      key: a.key,
      dateLabel: `Concours directs BdF · ${a.label}`,
      valuesLabel: `${formatFr(a.amountBnF, 2)} milliards de francs (plafond légal de 1973 = 20,5 milliards)`,
      grade: "primaire_lu" as const,
      note: a.note,
      sourceId: "MOD-007"
    }))
  ]

  const W = 740
  const H = 430
  const padLHolders = 258
  const padR = 64
  const plotWHolders = W - padLHolders - padR

  // Panneau A : Barres horizontales détenteurs T2 2025 (aucune troncature)
  const topT = 40
  const rowH = 30
  const xHold = makeLinearXScale(62, padLHolders, plotWHolders)

  // Panneau B : Apurement 1993 (ordre chronologique strict + ligne ref 20,5 Md F)
  const botT = 254
  const botH = 124
  const padLBot = 62
  const plotWBot = W - padLBot - 28
  const bandAp = makeBandScale(apurement.length, padLBot, plotWBot, 0.4)
  const yAp = makeLinearYScale(0, 42, botT, botH)

  const id = "fig-d2-s5"
  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Panneau A : Détenteurs T2 2025
      renderPanelTitle(h, {
        x: 16,
        y: 20,
        title: "A. Détenteurs de la dette négociable française au T2 2025 (AFT/BdF, % — total arrondi 100,3 %)",
        subtitle: "80,8 % de détention non-résidente sur BTF court terme · Lacune d'archive 1985–1995 non extrapolée"
      }),
      ...[0, 20, 40, 60].map((tick) => {
        const x = xHold(tick)
        return h.g.children(
          h.line.attrs({
            x1: fmt(x),
            y1: fmt(topT + 8),
            x2: fmt(x),
            y2: fmt(topT + 8 + holders.length * rowH),
            stroke: tick === 0 ? CHART_TOKENS.axis : CHART_TOKENS.grid,
            "stroke-width": tick === 0 ? "1.3" : "1",
            "stroke-dasharray": tick === 0 ? "none" : "2 3"
          }),
          h.svgText
            .attrs({
              x: fmt(x),
              y: fmt(topT + 22 + holders.length * rowH),
              "text-anchor": "middle",
              fill: CHART_TOKENS.muted,
              "font-size": "9.2",
              "font-family": "var(--mono, ui-monospace, monospace)"
            })
            .children(`${tick} %`)
        )
      }),
      ...holders.map((d, i) => {
        const y = topT + 12 + i * rowH
        const w = Math.max(0, xHold(d.pct) - padLHolders)
        const keyId = `d2s5_h_${d.id}`
        const tone =
          i === 0
            ? CHART_TOKENS.series3
            : i === 1
              ? CHART_TOKENS.series1
              : i === 2
                ? CHART_TOKENS.series2
                : CHART_TOKENS.series4

        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `${d.label} : ${formatFr(d.pct, 1)} % de la dette négociable française`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("MOD-014"),
          children: [
            h.svgText
              .attrs({
                x: fmt(padLHolders - 10),
                y: fmt(y + 13),
                "text-anchor": "end",
                fill: CHART_TOKENS.ink,
                "font-size": "10.5",
                "font-weight": i === 0 ? "650" : "450",
                "font-family": "var(--sans, system-ui, sans-serif)"
              })
              .children(d.label),
            h.rect.attrs({
              x: fmt(padLHolders),
              y: fmt(y),
              width: fmt(w),
              height: "18",
              fill: tone,
              rx: "2"
            }),
            h.svgText
              .attrs({
                x: fmt(padLHolders + w + 7),
                y: fmt(y + 13),
                "text-anchor": "start",
                fill: CHART_TOKENS.ink,
                "font-size": "10",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${formatFr(d.pct, 1)} %`)
          ]
        })
      }),

      // Panneau B : Apurement 1993 (ordre chronologique strict + plafond 1973 en ligne horizontale)
      renderPanelTitle(h, {
        x: padLBot,
        y: botT - 18,
        title: "B. Concours directs de la Banque de France au Trésor jusqu'à l'apurement de 1993 (milliards de francs)"
      }),
      renderHorizontalGrid(h, {
        x0: padLBot,
        width: plotWBot,
        ticks: [0, 10, 20, 30, 40],
        yOf: yAp,
        formatTick: (v) => `${v} Md F`
      }),
      renderHorizontalRefLine(h, {
        x0: padLBot,
        width: plotWBot,
        y: yAp(20.5),
        label: "Plafond initial loi 1973 : 20,5 milliards de francs",
        color: CHART_TOKENS.series2,
        labelAlign: "start"
      }),
      ...apurement.map((a, i) => {
        const x = bandAp.xAt(i)
        const cx = bandAp.centerAt(i)
        const tone = a.amountBnF > 20.5 ? CHART_TOKENS.series3 : CHART_TOKENS.series1
        return interactiveSvgTarget(h, {
          keyId: a.key,
          ariaLabel: `Concours directs BdF ${a.label} : ${formatFr(a.amountBnF, 2)} milliards de francs`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("MOD-007"),
          children: [
            renderSignedBar(h, {
              x,
              width: bandAp.barWidth,
              value: a.amountBnF,
              yOf: yAp,
              color: tone
            }),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(a.amountBnF === 0 ? yAp(0) - 7 : yAp(a.amountBnF) - 7),
                "text-anchor": "middle",
                fill: a.amountBnF === 0 ? CHART_TOKENS.muted : tone,
                "font-size": "10",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(a.amountBnF === 0 ? "0,00 Md F" : `${formatFr(a.amountBnF, 2)} Md F`),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(botT + botH + 18),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "10",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(a.label)
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 02.5",
    title: props.title,
    question: "Qui détient la dette négociable en 2025, et comment s'apurent en 1993 les concours directs hérités de 1973 ?",
    unit: "% de la dette (A) · Milliards de francs (B) · Origine 0",
    ariaSummary:
      "Détenteurs T2 2025 en barres horizontales triées sans troncature : 55,4 % Investisseurs non-résidents, 23,1 % Autres résidents français dont Eurosystème, 10,3 % Établissements de crédit, 9,8 % Assurances, 1,7 % OPCVM (somme arrondie 100,3 %). Panneau B : concours directs en ordre chronologique 0 en S1 1983, 5,76 Md F en S2 1983, 36,03 Md F fin 1992 face à la ligne de référence du plafond 1973 à 20,5 Md F.",
    legend: [
      { label: "Investisseurs non-résidents (55,4 %)", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Autres résidents (incl. Eurosystème)", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Plafond initial 1973 (20,5 Md F)", color: CHART_TOKENS.series2, kind: "line" },
      { label: "Encours apuré en 1993 (36,03 Md F)", color: CHART_TOKENS.series3, kind: "bar" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "2025-detenteurs-dette.csv",
      csvNote:
        "Total des 5 parts T2 2025 = 100,3 % par arrondis AFT (BM n° 425). Série annuelle continue 1985–1995 absente des archives ouvertes (lacune consignée) ; jalons d'apurement 1993 ajoutés en fin de tableau.",
      columns: [
        { header: "Catégorie / Jalon" },
        { header: "Valeur", numeric: true },
        { header: "Périmètre", wrap: true }
      ],
      rows: [
        ...holders.map((d) => [d.label, `${formatFr(d.pct, 1)} %`, d.note]),
        ...apurement.map((a) => [
          `Concours BdF · ${a.label}`,
          `${formatFr(a.amountBnF, 2)} Md F`,
          `${a.note} (plafond 1973 = 20,5 Md F)`
        ])
      ]
    }
  })
}

/**
 * Section 7 — Le bilan central (arbitrage #5 validé) :
 * A. Compte de résultat BdF 2021–2025 (sans inventer 2019–2020), couleurs fixes par série quel que soit le signe, zéro propre.
 * B. Bilan BdF : paliers de régime (% PIB : 13,2 % / 27,6 % / 68,2 %) + trajectoire 2021–2025 en Md€ (origine 0).
 */
export const renderD2Section7Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = SERIES_RESULTATS_BDF_2021_2025

  const datums: Array<InspectedDatum> = [
    ...rows.map((r) => ({
      key: `d2s7_res_${r.year}`,
      dateLabel: `Comptes BdF · ${r.year}`,
      valuesLabel:
        `Bilan : ${formatFr(r.balanceSheetBn, 1)} milliards d'euros` +
        (r.monetaryIncomeBn !== null ? ` · Revenu monétaire : ${r.monetaryIncomeBn > 0 ? "+" : ""}${formatFr(r.monetaryIncomeBn, 1)} Mds €` : "") +
        ` · Résultat ordinaire : ${r.ordinaryResultBn > 0 ? "+" : ""}${formatFr(r.ordinaryResultBn, 1)} Mds €` +
        ` · Net : ${r.netResultBn > 0 ? "+" : ""}${formatFr(r.netResultBn, 1)} Mds €` +
        (r.stateTransferBn !== null ? ` · Versé à l'État : ${formatFr(r.stateTransferBn, 1)} milliards d'euros` : ""),
      grade: "primaire_lu" as const,
      note: r.note,
      sourceId: "MOD-010"
    })),
    ...REGIME_BALANCE_SHEET_PCT.map((reg) => ({
      key: `d2s7_${reg.key}`,
      dateLabel: `Régime bilan BdF · ${reg.label}`,
      valuesLabel: `${formatFr(reg.pctGdp, 1)} % du PIB (${reg.short})`,
      grade: "primaire_lu" as const,
      note: reg.note,
      sourceId: "MOD-009"
    }))
  ]

  const W = 740
  const H = 435
  const padL = 62
  const padR = 24
  const plotW = W - padL - padR

  // Panneau A : Compte de résultat 2021–2025 (couleurs fixes par série, zéro propre)
  const topT = 44
  const topH = 162
  const bandRes = makeBandScale(rows.length, padL, plotW, 0.22)
  const yRes = makeLinearYScale(-20, 12, topT, topH)

  // Panneau B : scindé en B1 (paliers % PIB : 13,2 / 27,6 / 68,2) et B2 (bilan 2021–2025 en Md€)
  const botT = 262
  const botH = 124
  const splitGap = 54
  const leftW = Math.round((plotW - splitGap) * 0.44)
  const rightX0 = padL + leftW + splitGap
  const rightW = plotW - leftW - splitGap

  const bandReg = makeBandScale(REGIME_BALANCE_SHEET_PCT.length, padL, leftW, 0.3)
  const yReg = makeLinearYScale(0, 80, botT, botH)

  const bandBal = makeBandScale(rows.length, rightX0, rightW, 0.28)
  const yBal = makeLinearYScale(0, 2200, botT, botH)

  const seriesMeta = [
    { key: "monetaryIncomeBn", label: "Revenu monétaire net", color: CHART_TOKENS.series1 },
    { key: "ordinaryResultBn", label: "Résultat ordinaire", color: CHART_TOKENS.series2 },
    { key: "netResultBn", label: "Résultat net", color: CHART_TOKENS.series3 },
    { key: "stateTransferBn", label: "Versement État (IS/div.)", color: CHART_TOKENS.series4 }
  ] as const

  const id = "fig-d2-s7"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Panneau A : Compte de résultat 2021–2025
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Compte de résultat de la Banque de France, 2021–2025 (milliards d'euros)",
        subtitle: "Couleur fixe par agrégat quel que soit le signe · Zéro exact (0,0) marqué sur l'axe sans barre fictive"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [-20, -10, 0, 5, 10],
        yOf: yRes,
        formatTick: (v) => (v > 0 ? `+${v}` : `${v}`)
      }),
      ...rows.map((r, i) => {
        const x0 = bandRes.xAt(i)
        const cx = bandRes.centerAt(i)
        const subGap = 3
        const subW = (bandRes.barWidth - subGap * 3) / 4
        const keyId = `d2s7_res_${r.year}`
        const values: ReadonlyArray<number | null> = [
          r.monetaryIncomeBn,
          r.ordinaryResultBn,
          r.netResultBn,
          r.stateTransferBn
        ]

        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Comptes BdF ${r.year} : ordinaire ${formatFr(r.ordinaryResultBn, 1)} Md€, net ${formatFr(r.netResultBn, 1)} Md€`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("MOD-010"),
          children: [
            ...values.map((val, sIdx) => {
              const sx = x0 + sIdx * (subW + subGap)
              if (val === null) return null
              return h.g.children(
                renderSignedBar(h, {
                  x: sx,
                  width: subW,
                  value: val,
                  yOf: yRes,
                  color: seriesMeta[sIdx]!.color
                }),
                // Marque discrète sur zéro exact pour ne pas confondre 0,0 avec donnée manquante
                val === 0 &&
                  h.circle.attrs({
                    cx: fmt(sx + subW / 2),
                    cy: fmt(yRes(0)),
                    r: "2.4",
                    fill: CHART_TOKENS.bg,
                    stroke: seriesMeta[sIdx]!.color,
                    "stroke-width": "1.6"
                  })
              )
            }),
            // Étiquette clé sur résultat net ou ordinaire extrême
            (r.year === 2024 || r.year === 2025) &&
              h.svgText
                .attrs({
                  x: fmt(cx),
                  y: fmt(r.year === 2024 ? yRes(r.ordinaryResultBn) + 12 : yRes(r.netResultBn) - 7),
                  "text-anchor": "middle",
                  fill: r.year === 2024 ? CHART_TOKENS.series2 : CHART_TOKENS.series3,
                  "font-size": "9.2",
                  "font-weight": "700",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(r.year === 2024 ? "Ord. −17,9 · Net −7,7" : "Net +8,1"),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(topT + topH + 17),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "10",
                "font-weight": "600",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(String(r.year))
          ]
        })
      }),

      // Panneau B1 : Paliers de régime bilan BdF (% PIB)
      renderPanelTitle(h, {
        x: padL,
        y: botT - 18,
        title: "B1. Paliers de régime du bilan (% PIB, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: leftW,
        ticks: [0, 20, 40, 60, 80],
        yOf: yReg,
        formatTick: (v) => `${v}%`
      }),
      ...REGIME_BALANCE_SHEET_PCT.map((reg, i) => {
        const x = bandReg.xAt(i)
        const cx = bandReg.centerAt(i)
        const keyId = `d2s7_${reg.key}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Bilan BdF ${reg.label} : ${formatFr(reg.pctGdp, 1)} % du PIB`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("MOD-009"),
          children: [
            renderSignedBar(h, {
              x,
              width: bandReg.barWidth,
              value: reg.pctGdp,
              yOf: yReg,
              color: i === 0 ? CHART_TOKENS.series4 : i === 1 ? CHART_TOKENS.series2 : CHART_TOKENS.series1
            }),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(yReg(reg.pctGdp) - 6),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "9.5",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${formatFr(reg.pctGdp, 1)} %`),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(botT + botH + 17),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "9",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(reg.label)
          ]
        })
      }),

      // Panneau B2 : Contraction du bilan BdF 2021–2025 (Md€, origine 0)
      renderPanelTitle(h, {
        x: rightX0,
        y: botT - 18,
        title: "B2. Total de bilan 2021–2025 (milliards d'euros, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: rightX0,
        width: rightW,
        ticks: [0, 500, 1000, 1500, 2000],
        yOf: yBal,
        formatTick: (v) => `${v}`
      }),
      ...rows.map((r, i) => {
        const x = bandBal.xAt(i)
        const cx = bandBal.centerAt(i)
        const keyId = `d2s7_res_${r.year}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Total de bilan BdF ${r.year} : ${formatFr(r.balanceSheetBn, 1)} milliards d'euros`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("MOD-010"),
          children: [
            renderSignedBar(h, {
              x,
              width: bandBal.barWidth,
              value: r.balanceSheetBn,
              yOf: yBal,
              color: CHART_TOKENS.series1
            }),
            (r.year === 2021 || r.year === 2025) &&
              h.svgText
                .attrs({
                  x: fmt(cx),
                  y: fmt(yBal(r.balanceSheetBn) - 5),
                  "text-anchor": "middle",
                  fill: CHART_TOKENS.series1,
                  "font-size": "9",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(formatFr(r.balanceSheetBn, 0)),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(botT + botH + 17),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "9.5",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(String(r.year))
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 02.7",
    title: props.title,
    question: "Comment le retournement des taux BCE en 2022–2024 retourne-t-il le compte de résultat de la Banque de France ?",
    unit: "Milliards d'euros (A, B2) et % du PIB (B1) · Origine 0",
    ariaSummary:
      "Compte de résultat Banque de France 2021–2025 avec couleurs fixes par série (perte ordinaire de -17,9 Md€ et nette de -7,7 Md€ en 2024, redressement à +8,1 Md€ en 2025), face aux paliers de bilan en % du PIB (13,2 %, 27,6 %, 68,2 %) et à la contraction du bilan de 2 042,8 à 1 521 Md€.",
    legend: [
      { label: "Revenu monétaire net", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Résultat ordinaire", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Résultat net", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Versement État (IS/div.)", color: CHART_TOKENS.series4, kind: "bar" },
      { label: "Zéro exact (0,0 Md€)", color: CHART_TOKENS.ink, kind: "dot-hollow" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "2019-2025-resultats-bdf.csv",
      csvNote: "Série annuelle homogène 2021–2025 (rapports annuels BdF) ; 2019–2020 non extrapolés.",
      columns: [
        { header: "Année", numeric: true },
        { header: "Bilan (milliards €)", numeric: true },
        { header: "Rev. monétaire (milliards €)", numeric: true },
        { header: "Rés. ordinaire (milliards €)", numeric: true },
        { header: "Rés. net (milliards €)", numeric: true },
        { header: "Versé à l'État (milliards €)", numeric: true }
      ],
      rows: rows.map((r) => [
        String(r.year),
        formatFr(r.balanceSheetBn, 1),
        r.monetaryIncomeBn !== null ? formatFr(r.monetaryIncomeBn, 1) : "—",
        formatFr(r.ordinaryResultBn, 1),
        formatFr(r.netResultBn, 1),
        r.stateTransferBn !== null ? formatFr(r.stateTransferBn, 1) : "—"
      ])
    }
  })
}
