import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  buildStepPath,
  CHART_TOKENS,
  dateToDecimalYear,
  fmt,
  formatFr,
  formatIntFr,
  interactiveSvgTarget,
  makeBandScale,
  makeLinearXScale,
  makeLinearYScale,
  makeTimeScale,
  OBSERVATION_GRADE_LABELS,
  renderGradeDot,
  renderGradePoint,
  renderHorizontalGrid,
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

export interface AuditSliceInput {
  readonly id: string
  readonly label: string
  readonly count: number
  readonly pct: number
  readonly note: string
}
import {
  SERIES_BDF_1800_1815,
  SERIES_BDF_1924_1936,
  SERIES_CAPITAL_BDF_1800_1808,
  SERIES_DIVIDENDES_DFIH_1815_1913,
  SERIES_REDEVANCE_BDF_1897_1913,
  SERIES_TAUX_ESCOMPTE_1934_1936,
  SERIES_WWI_1913_1924
} from "../generated/series.generated.ts"

/**
 * Graphiques refondus du Dossier 01 (Banque de France, 1796–1945).
 * 100 % tokens CSS --chart-*, zéro hex en dur, origine 0 stricte, données issues de series.generated.ts.
 */

const findDatum = (
  items: ReadonlyArray<InspectedDatum>,
  activeKey: string
): InspectedDatum | undefined => items.find((i) => i.key === activeKey)

/**
 * Section 1 — Actions libérées et rémunérées, 1800–1808.
 * Corrige la part Caisse d'amortissement en An X (1802 : 500 actions selon BF-030),
 * montre les semestres S1/S2 quand ils diffèrent (1804, 1808) et signale 1806 comme secondaire à vérifier.
 */
export const renderD1Section1Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = SERIES_CAPITAL_BDF_1800_1808
  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: `d1s1_${r.year}`,
    dateLabel: `${r.exercise} (${r.year})`,
    valuesLabel:
      `Plafond ${formatIntFr(r.capShares)} · Rémunérées ` +
      (r.paidSharesS1 !== r.paidSharesS2
        ? `${formatIntFr(r.paidSharesS1)} (S1) → ${formatIntFr(r.paidSharesS2)} (S2)`
        : formatIntFr(r.paidSharesS2)) +
      (r.publicShares > 0 ? ` · Caisse d'amort. ${formatIntFr(r.publicShares)}` : ""),
    grade: r.grade,
    note: r.note,
    sourceId: r.sourceIds[0] ?? "BF-030"
  }))

  const W = 720
  const H = 320
  const padL = 62
  const padR = 24
  const padT = 38
  const padB = 56
  const plotW = W - padL - padR
  const plotH = H - padT - padB

  const band = makeBandScale(rows.length, padL, plotW, 0.22)
  const yOf = makeLinearYScale(0, 95000, padT, plotH)

  const id = "fig-d1-s1"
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
        title: "Plafond statutaire, actions rémunérées et part publique (Caisse d'amortissement, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 30000, 45000, 60000, 90000],
        yOf,
        formatTick: (v) => `${formatIntFr(v / 1000)}k`
      }),
      ...rows.map((r, i) => {
        const x = band.xAt(i)
        const w = band.barWidth
        const cx = band.centerAt(i)
        const yCap = yOf(r.capShares)
        const yPaid2 = yOf(r.paidSharesS2)
        const yPaid1 = yOf(r.paidSharesS1)
        const yPub = yOf(r.publicShares)
        const y0 = yOf(0)
        const keyId = `d1s1_${r.year}`
        const isUnverified = r.grade === "secondaire_a_verifier"

        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `${r.exercise} (${r.year}) : plafond ${formatIntFr(r.capShares)}, rémunérées ${formatIntFr(r.paidSharesS2)}, Caisse d'amortissement ${formatIntFr(r.publicShares)}`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource(r.sourceIds[0] ?? "BF-030"),
          children: [
            // Contour du plafond statutaire
            h.rect.attrs({
              x: fmt(x),
              y: fmt(yCap),
              width: fmt(w),
              height: fmt(Math.max(0, y0 - yCap)),
              fill: CHART_TOKENS.zoneNeutral,
              stroke: CHART_TOKENS.axis,
              "stroke-width": "1",
              "stroke-dasharray": "3 2",
              rx: "1.5"
            }),
            // Actions rémunérées (S2 ou unique)
            h.rect.attrs({
              x: fmt(x + 2),
              y: fmt(yPaid2),
              width: fmt(Math.max(4, w - 4)),
              height: fmt(Math.max(0, y0 - yPaid2)),
              fill: CHART_TOKENS.series1,
              opacity: isUnverified ? "0.45" : "0.9",
              stroke: isUnverified ? CHART_TOKENS.series1 : "none",
              "stroke-width": isUnverified ? "1.2" : "0",
              "stroke-dasharray": isUnverified ? "3 2" : "none",
              rx: "1.5"
            }),
            // Repère S1 si différent de S2 (1804 et 1808)
            r.paidSharesS1 !== r.paidSharesS2 &&
              h.line.attrs({
                x1: fmt(x + 2),
                y1: fmt(yPaid1),
                x2: fmt(x + w - 2),
                y2: fmt(yPaid1),
                stroke: CHART_TOKENS.bg,
                "stroke-width": "2"
              }),
            // Part Caisse d'amortissement (5 000 en 1800-1801, 500 en 1802, 0 ensuite)
            r.publicShares > 0 &&
              h.rect.attrs({
                x: fmt(x + 2),
                y: fmt(yPub),
                width: fmt(Math.max(4, w - 4)),
                height: fmt(Math.max(2, y0 - yPub)),
                fill: CHART_TOKENS.series2
              }),
            // Valeur directe au-dessus des barres rémunérées
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(yPaid2 - 6),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "9.5",
                "font-weight": "600",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(
                r.paidSharesS1 !== r.paidSharesS2
                  ? `${formatFr(r.paidSharesS1 / 1000, 1)}→${formatFr(r.paidSharesS2 / 1000, 1)}k`
                  : `${formatFr(r.paidSharesS2 / 1000, 1)}k`
              ),
            // Libellé année + exercice + pastille de grade
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(y0 + 16),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "10",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(String(r.year)),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(y0 + 29),
                "text-anchor": "middle",
                fill: CHART_TOKENS.muted,
                "font-size": "8.8",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(r.exercise),
            renderGradeDot(h, {
              cx,
              cy: y0 + 41,
              grade: r.grade
            })
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 01.1",
    title: props.title,
    question: "À quelle vitesse le capital nominal de 30 000 puis 90 000 actions est-il réellement souscrit et rémunéré ?",
    unit: "Nombre d'actions · Origine 0",
    ariaSummary:
      "Plafond statutaire comparé aux actions effectivement rémunérées de 1800 à 1808 : 7 590 en An VIII dont 5 000 de la Caisse d'amortissement, réduites à 500 dès l'An X (1802) puis 0 en 1803 ; 45 000 en 1807 puis 62 480 à 73 449 en 1808.",
    legend: [
      { label: "Plafond statutaire", color: CHART_TOKENS.axis, kind: "zone" },
      { label: "Actions rémunérées (trait blanc = S1)", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Part Caisse d'amortissement (BF-030)", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Primaire lu (pastille pleine)", color: CHART_TOKENS.series4, kind: "dot-solid" },
      { label: "Secondaire à vérifier (1806, évidée)", color: CHART_TOKENS.series2, kind: "dot-hollow" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1800-1808-capital-bdf.csv",
      columns: [
        { header: "Exercice" },
        { header: "Plafond", numeric: true },
        { header: "Rémunérées S1", numeric: true },
        { header: "Rémunérées S2", numeric: true },
        { header: "Caisse d'amort.", numeric: true },
        { header: "Grade" }
      ],
      rows: rows.map((r) => [
        `${r.exercise} (${r.year})`,
        formatIntFr(r.capShares),
        formatIntFr(r.paidSharesS1),
        formatIntFr(r.paidSharesS2),
        formatIntFr(r.publicShares),
        OBSERVATION_GRADE_LABELS[r.grade]
      ])
    }
  })
}

/**
 * Section 3 — Crise de 1805 : escomptes/avances et encaisse métallique/billets (1803–1806).
 * Signale explicitement les 15 mois d'An XIV–1806, dégage l'étiquette 1,2 M hors de la boîte et restaure les pastilles de grade.
 */
export const renderD1Section3Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = SERIES_BDF_1800_1815.filter((r) => r.year >= 1803 && r.year <= 1806)
  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: `d1s3_${r.year}`,
    dateLabel: `${r.exercise} (${r.year})`,
    valuesLabel: `Escomptes : ${formatFr(r.commercialDiscountsM, 1)} millions de francs · Avances État : ${formatFr(r.treasuryAdvancesM, 1)} millions · Encaisse métallique : ${formatFr(r.specieMinM, 1)}–${formatFr(r.specieMaxM, 1)} millions · Billets max : ${formatFr(r.notesMaxM, 1)} millions`,
    grade: r.grade,
    note:
      r.year === 1805
        ? "Plancher d'encaisse à 1,2 M le 23 septembre 1805 (rationnement des remboursements à vue)"
        : r.year === 1806
          ? "Exercice exceptionnel de 15 mois (retour au calendrier grégorien, An XIV–1806)"
          : r.regime,
    sourceId: r.sourceIds[0] ?? "BF-017"
  }))

  const W = 720
  const H = 370
  const padL = 62
  const padR = 24
  const plotW = W - padL - padR

  const band = makeBandScale(rows.length, padL, plotW, 0.28)
  const topT = 40
  const topH = 128
  const botT = 212
  const botH = 108

  const yFlow = makeLinearYScale(0, 700, topT, topH)
  const yStock = makeLinearYScale(0, 110, botT, botH)

  const id = "fig-d1-s3"
  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Panneau A : flux d'escomptes et d'avances
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Volumes d'escomptes commerciaux et d'avances au Trésor (millions de francs, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 200, 400, 600],
        yOf: yFlow,
        formatTick: (v) => `${v} M`
      }),
      ...rows.map((r, i) => {
        const x = band.xAt(i)
        const half = (band.barWidth - 4) / 2
        const keyId = `d1s3_${r.year}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `${r.exercise} : escomptes ${formatFr(r.commercialDiscountsM, 1)} M, avances ${formatFr(r.treasuryAdvancesM, 1)} M`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("BF-017"),
          children: [
            renderSignedBar(h, {
              x,
              width: half,
              value: r.commercialDiscountsM,
              yOf: yFlow,
              color: CHART_TOKENS.series1
            }),
            renderSignedBar(h, {
              x: x + half + 4,
              width: half,
              value: r.treasuryAdvancesM,
              yOf: yFlow,
              color: CHART_TOKENS.series3
            }),
            h.svgText
              .attrs({
                x: fmt(x + half / 2),
                y: fmt(yFlow(r.commercialDiscountsM) - 5),
                "text-anchor": "middle",
                fill: CHART_TOKENS.series1,
                "font-size": "9.5",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(formatFr(r.commercialDiscountsM, 0)),
            h.svgText
              .attrs({
                x: fmt(x + half + 4 + half / 2),
                y: fmt(yFlow(r.treasuryAdvancesM) - 5),
                "text-anchor": "middle",
                fill: CHART_TOKENS.series3,
                "font-size": "9.5",
                "font-weight": r.year === 1805 || r.year === 1806 ? "650" : "400",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(formatFr(r.treasuryAdvancesM, 0))
          ]
        })
      }),

      // Panneau B : fourchette d'encaisse métallique et billets max
      renderPanelTitle(h, {
        x: padL,
        y: botT - 18,
        title: "B. Plafond annuel des billets et fourchette d'encaisse métallique min–max (millions de francs, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 25, 50, 75, 100],
        yOf: yStock,
        formatTick: (v) => `${v} M`
      }),
      ...rows.map((r, i) => {
        const cx = band.centerAt(i)
        const keyId = `d1s3_${r.year}`
        const yBillets = yStock(r.notesMaxM)
        const yMax = yStock(r.specieMaxM)
        const yMin = yStock(r.specieMinM)

        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `${r.exercise} : billets max ${formatFr(r.notesMaxM, 1)} M, encaisse de ${formatFr(r.specieMinM, 1)} à ${formatFr(r.specieMaxM, 1)} M`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("BF-018"),
          children: [
            // Barre verticale de fourchette encaisse min–max
            h.rect.attrs({
              x: fmt(cx - 14),
              y: fmt(yMax),
              width: "28",
              height: fmt(Math.max(3, yMin - yMax)),
              fill: CHART_TOKENS.series4,
              opacity: "0.28",
              stroke: CHART_TOKENS.series4,
              "stroke-width": "1.6",
              rx: "2"
            }),
            // Point encaisse minimale
            h.circle.attrs({
              cx: fmt(cx),
              cy: fmt(yMin),
              r: r.year === 1805 ? "4.6" : "3.4",
              fill: r.year === 1805 ? CHART_TOKENS.series3 : CHART_TOKENS.series4
            }),
            // Étiquette 1,2 M dégagée à droite (hors de la boîte)
            r.year === 1805 &&
              h.svgText
                .attrs({
                  x: fmt(cx + 20),
                  y: fmt(yMin + 3),
                  "text-anchor": "start",
                  fill: CHART_TOKENS.series3,
                  "font-size": "9.5",
                  "font-weight": "700",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children("1,2 M (23 sept.)"),
            // Repère billets max (losange / trait horizontal)
            h.line.attrs({
              x1: fmt(cx - 22),
              y1: fmt(yBillets),
              x2: fmt(cx + 22),
              y2: fmt(yBillets),
              stroke: CHART_TOKENS.series2,
              "stroke-width": "2.6"
            }),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(yBillets - 6),
                "text-anchor": "middle",
                fill: CHART_TOKENS.series2,
                "font-size": "9.5",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${formatFr(r.notesMaxM, 0)} M`),
            // Axe X + mention 15 mois pour 1806 + pastille de grade
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(botT + botH + 17),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "10",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(r.year === 1806 ? "An XIV–1806*" : `${r.exercise} (${r.year})`),
            r.year === 1806 &&
              h.svgText
                .attrs({
                  x: fmt(cx),
                  y: fmt(botT + botH + 29),
                  "text-anchor": "middle",
                  fill: CHART_TOKENS.muted,
                  "font-size": "8.8",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children("*exercice de 15 mois"),
            renderGradeDot(h, {
              cx,
              cy: botT + botH + 39,
              grade: r.grade
            })
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 01.3",
    title: props.title,
    question: "Comment les avances au Trésor de 1805 vident-elles l'encaisse métallique alors que les billets culminent ?",
    unit: "Millions de francs · Origine 0",
    ariaSummary:
      "Deux panneaux de 1803 à 1806 : escomptes commerciaux et avances au Trésor atteignant 274,3 millions en 1805, face à une encaisse métallique qui tombe à 1,2 million le 23 septembre 1805 pour 79 millions de billets.",
    legend: [
      { label: "Escomptes commerciaux", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Avances au Trésor", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Plafond billets (M F)", color: CHART_TOKENS.series2, kind: "line" },
      { label: "Fourchette encaisse (min–max)", color: CHART_TOKENS.series4, kind: "zone" },
      { label: "Primaire lu (pastille pleine)", color: CHART_TOKENS.series4, kind: "dot-solid" },
      { label: "Mixte (pastille évidée)", color: CHART_TOKENS.series2, kind: "dot-hollow" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1800-1815-bdf.csv",
      columns: [
        { header: "Exercice" },
        { header: "Escomptes (millions F)", numeric: true },
        { header: "Avances État (millions F)", numeric: true },
        { header: "Encaisse min–max (millions F)", numeric: true },
        { header: "Billets max (millions F)", numeric: true },
        { header: "Grade" }
      ],
      rows: rows.map((r) => [
        `${r.exercise} (${r.year})`,
        formatFr(r.commercialDiscountsM, 1),
        formatFr(r.treasuryAdvancesM, 1),
        `${formatFr(r.specieMinM, 1)}–${formatFr(r.specieMaxM, 1)}`,
        formatFr(r.notesMaxM, 1),
        OBSERVATION_GRADE_LABELS[r.grade]
      ])
    }
  })
}

/**
 * Section 4 — Tutelle 1800–1815 (toutes les 16 années, 2 panneaux empilés, zéro double axe).
 * Panneau A : volumes escomptes & avances (M F, origine 0) + notes 7,8 mois (1800) et 15 mois (1806).
 * Panneau B : ratio avances / escomptes (%) coupé proprement entre 1800–1810 (0–80 %) et 1811–1815 (0–350 %),
 * avec pastilles de grade restaurées sous chaque année.
 */
export const renderD1Section4Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = SERIES_BDF_1800_1815
  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: `d1s4_${r.year}`,
    dateLabel: `${r.exercise} (${r.year})`,
    valuesLabel: `Escomptes commerciaux : ${formatFr(r.commercialDiscountsM, 1)} millions de francs · Avances au Trésor : ${formatFr(r.treasuryAdvancesM, 1)} millions · Ratio : ${formatFr(r.ratioPct, 1)} %`,
    grade: r.grade,
    note:
      r.year === 1800
        ? "Exercice partiel de 7,8 mois (2e semestre An VIII)"
        : r.year === 1806
          ? "Exercice de 15 mois · Loi du 22 avril 1806 (gouverneur nommé)"
          : r.regime,
    sourceId: r.sourceIds[0] ?? "BF-003"
  }))

  const W = 740
  const H = 410
  const padL = 56
  const padR = 46
  const plotW = W - padL - padR

  const band = makeBandScale(rows.length, padL, plotW, 0.18)
  const topT = 40
  const topH = 140
  const botT = 224
  const botH = 128

  const yVol = makeLinearYScale(0, 800, topT, topH)
  const yRatioLow = makeLinearYScale(0, 80, botT, botH)
  const yRatioHigh = makeLinearYScale(0, 350, botT, botH)

  // Position de la coupure entre 1810 (index 10) et 1811 (index 11)
  const xBreak = (band.centerAt(10) + band.centerAt(11)) / 2
  const leftW = xBreak - padL - 6
  const rightX0 = xBreak + 6
  const rightW = padL + plotW - rightX0

  const earlyRows = rows.slice(0, 11)
  const lateRows = rows.slice(11)

  const id = "fig-d1-s4"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Panneau A : volumes escomptes & avances
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Escomptes commerciaux et avances au Trésor, 1800–1815 (millions de francs, origine 0)",
        subtitle: "1800 = 7,8 mois (An VIII) · 1806 = 15 mois (An XIV–1806)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 200, 400, 600, 800],
        yOf: yVol,
        formatTick: (v) => `${v}`
      }),
      renderVerticalMarker(h, {
        x: band.centerAt(6),
        yTop: topT,
        yBottom: topT + topH,
        label: "1806 : tutelle",
        color: CHART_TOKENS.muted,
        anchor: "start"
      }),
      ...rows.map((r, i) => {
        const x = band.xAt(i)
        const half = (band.barWidth - 2) / 2
        const keyId = `d1s4_${r.year}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `${r.year} : escomptes ${formatFr(r.commercialDiscountsM, 1)} M, avances ${formatFr(r.treasuryAdvancesM, 1)} M, ratio ${formatFr(r.ratioPct, 1)} %`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("BF-030"),
          children: [
            renderSignedBar(h, {
              x,
              width: half,
              value: r.commercialDiscountsM,
              yOf: yVol,
              color: CHART_TOKENS.series1
            }),
            renderSignedBar(h, {
              x: x + half + 2,
              width: half,
              value: r.treasuryAdvancesM,
              yOf: yVol,
              color: CHART_TOKENS.series3
            })
          ]
        })
      }),

      // Panneau B : ratio avances / escomptes (%) coupé proprement en deux échelles (0–80 % | 0–350 %)
      renderPanelTitle(h, {
        x: padL,
        y: botT - 18,
        title: "B. Ratio avances au Trésor / escomptes commerciaux (%) — coupure d'échelle entre 1810 et 1811"
      }),
      // Grille gauche 0–80 % (1800–1810)
      renderHorizontalGrid(h, {
        x0: padL,
        width: leftW,
        ticks: [0, 20, 40, 60, 80],
        yOf: yRatioLow,
        formatTick: (v) => `${v}%`
      }),
      // Grille droite 0–350 % (1811–1815) avec étiquettes à droite
      ...[0, 100, 200, 300, 350].map((tick) => {
        const y = yRatioHigh(tick)
        return h.g.children(
          h.line.attrs({
            x1: fmt(rightX0),
            y1: fmt(y),
            x2: fmt(rightX0 + rightW),
            y2: fmt(y),
            stroke: tick === 0 ? CHART_TOKENS.axis : CHART_TOKENS.grid,
            "stroke-width": tick === 0 ? "1.3" : "1",
            "stroke-dasharray": tick === 0 ? "none" : "2 3"
          }),
          h.svgText
            .attrs({
              x: fmt(rightX0 + rightW + 6),
              y: fmt(y + 3.5),
              "text-anchor": "start",
              fill: CHART_TOKENS.series3,
              "font-size": "9.5",
              "font-family": "var(--mono, ui-monospace, monospace)"
            })
            .children(`${tick}%`)
        )
      }),
      // Double trait de rupture d'échelle
      h.line.attrs({
        x1: fmt(xBreak - 2),
        y1: fmt(botT),
        x2: fmt(xBreak - 2),
        y2: fmt(botT + botH),
        stroke: CHART_TOKENS.axis,
        "stroke-width": "1",
        "stroke-dasharray": "4 2"
      }),
      h.line.attrs({
        x1: fmt(xBreak + 2),
        y1: fmt(botT),
        x2: fmt(xBreak + 2),
        y2: fmt(botT + botH),
        stroke: CHART_TOKENS.axis,
        "stroke-width": "1",
        "stroke-dasharray": "4 2"
      }),
      h.svgText
        .attrs({
          x: fmt(rightX0 + 4),
          y: fmt(botT + 12),
          "text-anchor": "start",
          fill: CHART_TOKENS.series3,
          "font-size": "9",
          "font-weight": "650",
          "font-family": "var(--mono, ui-monospace, monospace)"
        })
        .children("Échelle 0–350 %"),

      // Courbe gauche (1800–1810)
      renderSegmentedLine(h, {
        points: earlyRows.map((r, i) => ({
          x: band.centerAt(i),
          y: yRatioLow(r.ratioPct),
          grade: r.grade
        })),
        color: CHART_TOKENS.series2
      }),
      // Courbe droite (1811–1815)
      renderSegmentedLine(h, {
        points: lateRows.map((r, idx) => ({
          x: band.centerAt(11 + idx),
          y: yRatioHigh(r.ratioPct),
          grade: r.grade
        })),
        color: CHART_TOKENS.series3
      }),

      // Points + annotations clés + axe X + pastilles de grade restaurées
      ...rows.map((r, i) => {
        const cx = band.centerAt(i)
        const isLate = i >= 11
        const cy = isLate ? yRatioHigh(r.ratioPct) : yRatioLow(r.ratioPct)
        const color = isLate ? CHART_TOKENS.series3 : CHART_TOKENS.series2
        const keyId = `d1s4_${r.year}`
        const showVal = r.year === 1806 || r.year === 1808 || r.year === 1814 || r.year === 1815

        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `${r.year} : ratio avances/escomptes ${formatFr(r.ratioPct, 1)} % (${OBSERVATION_GRADE_LABELS[r.grade]})`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("BF-030"),
          children: [
            renderGradePoint(h, {
              cx,
              cy,
              color,
              grade: r.grade,
              radius: showVal ? 4.2 : 3.2,
              active: props.interaction.activeKey === keyId
            }),
            showVal &&
              h.svgText
                .attrs({
                  x: fmt(cx),
                  y: fmt(r.year === 1808 ? cy + 14 : cy - 8),
                  "text-anchor": "middle",
                  fill: color,
                  "font-size": "9.2",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(`${formatFr(r.ratioPct, 1)}%`),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(botT + botH + 17),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "9.2",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(String(r.year).slice(2)),
            renderGradeDot(h, {
              cx,
              cy: botT + botH + 29,
              grade: r.grade
            })
          ]
        })
      }),
      h.svgText
        .attrs({
          x: fmt(padL),
          y: fmt(botT + botH + 45),
          "text-anchor": "start",
          fill: CHART_TOKENS.muted,
          "font-size": "9",
          "font-family": "var(--mono, ui-monospace, monospace)"
        })
        .children("Années 1800 à 1815 · Pastilles sous l'axe : primaire lu (plein) vs mixte Courtois/compte rendu (évidé)")
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 01.4",
    title: props.title,
    question: "La tutelle de 1806 contient-elle les avances au Trésor, et jusqu'à quelle date ?",
    unit: "Millions de francs (panneau A) et % (panneau B) · Origine 0",
    ariaSummary:
      "Deux panneaux de 1800 à 1815 : volumes d'escomptes et d'avances en millions de francs, puis ratio avances sur escomptes retombant de 71,8 % en 1806 à 6,3 % en 1808 avant de bondir à 317,2 % en 1814.",
    legend: [
      { label: "Escomptes commerciaux (M F)", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Avances au Trésor (M F)", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Ratio 1800–1810 (échelle 0–80 %)", color: CHART_TOKENS.series2, kind: "line" },
      { label: "Ratio 1811–1815 (échelle 0–350 %)", color: CHART_TOKENS.series3, kind: "line" },
      { label: "Primaire lu (pastille pleine)", color: CHART_TOKENS.series4, kind: "dot-solid" },
      { label: "Mixte (pastille évidée)", color: CHART_TOKENS.series2, kind: "dot-hollow" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1800-1815-bdf.csv",
      columns: [
        { header: "Exercice" },
        { header: "Escomptes (millions F)", numeric: true },
        { header: "Avances État (millions F)", numeric: true },
        { header: "Ratio (%)", numeric: true },
        { header: "Grade" }
      ],
      rows: rows.map((r) => [
        `${r.exercise} (${r.year})`,
        formatFr(r.commercialDiscountsM, 1),
        formatFr(r.treasuryAdvancesM, 1),
        formatFr(r.ratioPct, 1),
        OBSERVATION_GRADE_LABELS[r.grade]
      ])
    }
  })
}

/**
 * Section 5 — Monopole national (1848–1865) : 2 panneaux propres (fin du mélange des 3 grandeurs).
 * Panneau A : Capital social (M F) + succursales ouvertes ;
 * Panneau B : Contreparties permanentes envers le Trésor (avances + rentes 3 % immobilisées en 1857).
 */
export const renderD1Section5Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const milestones = [
    {
      key: "d1s5_1847",
      year: 1847,
      label: "Avant 1848",
      capitalM: 67.9,
      branches: 15,
      treasuryPermanentM: 0,
      note: "67 900 actions (9 banques départementales autonomes) · 15 comptoirs BdF",
      sourceId: "BF-031"
    },
    {
      key: "d1s5_1848",
      year: 1848,
      label: "Mai 1848",
      capitalM: 91.25,
      branches: 24,
      treasuryPermanentM: 50,
      note: "Absorption des 9 banques départementales (décrets 27 avr. & 2 mai) · Cours forcé provisoire 1848–1850 (plafond 452 puis 525 M)",
      sourceId: "BF-005"
    },
    {
      key: "d1s5_1857",
      year: 1857,
      label: "Juin 1857",
      capitalM: 182.5,
      branches: 42,
      treasuryPermanentM: 160,
      note: "Loi du 9 juin 1857 : capital doublé à 182,5 M contre 100 M de rentes 3 % immobilisées + 60 M d'avance permanente au Trésor",
      sourceId: "BF-005"
    },
    {
      key: "d1s5_1865",
      year: 1865,
      label: "1865",
      capitalM: 182.5,
      branches: 56,
      treasuryPermanentM: 160,
      note: "Déploiement national stabilisé : 56 succursales en activité sous monopole unifié",
      sourceId: "BF-031"
    }
  ] as const

  const datums: ReadonlyArray<InspectedDatum> = milestones.map((m) => ({
    key: m.key,
    dateLabel: m.label,
    valuesLabel: `Capital social : ${formatFr(m.capitalM, 2)} millions de francs · ${m.branches} succursales · Contreparties au Trésor : ${formatIntFr(m.treasuryPermanentM)} millions de francs`,
    grade: "primaire_lu",
    note: m.note,
    sourceId: m.sourceId
  }))

  const W = 720
  const H = 350
  const padL = 62
  const padR = 24
  const plotW = W - padL - padR

  const band = makeBandScale(milestones.length, padL, plotW, 0.34)
  const topT = 40
  const topH = 115
  const botT = 205
  const botH = 105

  const yCap = makeLinearYScale(0, 200, topT, topH)
  const yTreas = makeLinearYScale(0, 180, botT, botH)

  const id = "fig-d1-s5"
  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Panneau A : Capital social & réseau de succursales
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Capital social de la Banque de France (millions de francs, origine 0) et maillage de succursales",
        subtitle: "Cours forcé temporaire 1848–1850 : plafond légal relevé à 452 puis 525 millions de francs (levé le 6 août 1850)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 50, 100, 150, 200],
        yOf: yCap,
        formatTick: (v) => `${v} M`
      }),
      ...milestones.map((m, i) => {
        const x = band.xAt(i)
        const cx = band.centerAt(i)
        return interactiveSvgTarget(h, {
          keyId: m.key,
          ariaLabel: `${m.label} : capital social ${formatFr(m.capitalM, 2)} millions de francs, ${m.branches} succursales`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource(m.sourceId),
          children: [
            renderSignedBar(h, {
              x,
              width: band.barWidth,
              value: m.capitalM,
              yOf: yCap,
              color: CHART_TOKENS.series1
            }),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(yCap(m.capitalM) - 6),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "9.5",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${formatFr(m.capitalM, 2)} M (${m.branches} succ.)`)
          ]
        })
      }),

      // Panneau B : Contreparties permanentes envers le Trésor (avances + rentes 3 % immobilisées)
      renderPanelTitle(h, {
        x: padL,
        y: botT - 16,
        title: "B. Contreparties permanentes au Trésor : avances et rentes 3 % (millions de francs, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 60, 120, 180],
        yOf: yTreas,
        formatTick: (v) => `${v} M`
      }),
      ...milestones.map((m, i) => {
        const x = band.xAt(i)
        const cx = band.centerAt(i)
        const rentesM = m.year >= 1857 ? 100 : 0
        const avancesM = m.treasuryPermanentM - rentesM
        const y0 = yTreas(0)
        const yAv = yTreas(avancesM)
        const yTot = yTreas(m.treasuryPermanentM)

        return interactiveSvgTarget(h, {
          keyId: m.key,
          ariaLabel: `${m.label} : contreparties permanentes au Trésor ${formatIntFr(m.treasuryPermanentM)} millions de francs`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource(m.sourceId),
          children: [
            avancesM > 0 &&
              h.rect.attrs({
                x: fmt(x),
                y: fmt(yAv),
                width: fmt(band.barWidth),
                height: fmt(Math.max(0, y0 - yAv)),
                fill: CHART_TOKENS.series3,
                rx: "1.5"
              }),
            rentesM > 0 &&
              h.rect.attrs({
                x: fmt(x),
                y: fmt(yTot),
                width: fmt(band.barWidth),
                height: fmt(Math.max(0, yAv - yTot)),
                fill: CHART_TOKENS.series2,
                rx: "1.5"
              }),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(m.treasuryPermanentM > 0 ? yTot - 6 : y0 - 6),
                "text-anchor": "middle",
                fill: m.treasuryPermanentM > 0 ? CHART_TOKENS.ink : CHART_TOKENS.muted,
                "font-size": "9.5",
                "font-weight": m.treasuryPermanentM > 0 ? "650" : "400",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(
                m.treasuryPermanentM === 0
                  ? "0 M"
                  : rentesM > 0
                    ? "60 + 100 M"
                    : `${avancesM} M`
              ),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(botT + botH + 18),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "10",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(m.label)
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 01.5",
    title: props.title,
    question: "Quel est le prix budgétaire et territorial du monopole d'émission consolidé entre 1848 et 1865 ?",
    unit: "Millions de francs · Origine 0",
    ariaSummary:
      "Deux panneaux de 1847 à 1865 : capital social passant de 67,90 à 91,25 puis 182,50 millions de francs avec 56 succursales, en regard de 160 millions de contreparties permanentes au Trésor en 1857 (60 M d'avance + 100 M de rentes 3 %).",
    legend: [
      { label: "Capital social (M F)", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Avance permanente Trésor (M F)", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Rentes 3 % immobilisées en 1857 (M F)", color: CHART_TOKENS.series2, kind: "bar" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1815-1913-bdf.csv",
      csvNote: "Jalons de capital (BF-005, BF-031) et série longue 1815–1913 disponible dans 1815-1913-bdf.csv.",
      columns: [
        { header: "Jalon" },
        { header: "Capital (millions F)", numeric: true },
        { header: "Succursales", numeric: true },
        { header: "Contreparties Trésor (millions F)", numeric: true }
      ],
      rows: milestones.map((m) => [
        m.label,
        formatFr(m.capitalM, 2),
        String(m.branches),
        formatIntFr(m.treasuryPermanentM)
      ])
    }
  })
}

/**
 * Section 6 — Dividende annuel DFIH complet (99 exercices, 1815–1913)
 * et prélèvements fiscaux séparés (redevance seule 1897–1910 vs total fiscal 1898/1908/1913).
 */
export const renderD1Section6Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const divs = SERIES_DIVIDENDES_DFIH_1815_1913
  const redOnly = SERIES_REDEVANCE_BDF_1897_1913.filter((r) => r.redevanceOnlyM !== null)
  const totalFiscal = SERIES_REDEVANCE_BDF_1897_1913.filter((r) => r.totalFiscalM !== null)

  const datums: Array<InspectedDatum> = [
    ...divs.map((r) => ({
      key: `d1s6_div_${r.year}`,
      dateLabel: `Exercice ${r.year}`,
      valuesLabel: `Dividende brut : ${formatFr(r.dividendGrossF, 2)} francs-or par action · ${formatIntFr(r.sharesCount)} actions`,
      grade: r.grade,
      note:
        r.year === 1857
          ? "Doublement du capital en juin 1857 (91 250 → 182 500 actions)"
          : r.year === 1873
            ? "Pic séculaire du dividende brut (360,81 F par action en franc-or)"
            : "Série annuelle DFIH / Neymarck (franc-or constant)",
      sourceId: "BF-031"
    })),
    ...redOnly.map((r) => ({
      key: `d1s6_red_${r.year}`,
      dateLabel: `Redevance ${r.year}`,
      valuesLabel: `Redevance seule versée à l'État : ${formatFr(r.redevanceOnlyM!, 3)} millions de francs`,
      grade: r.grade,
      note: r.note,
      sourceId: "BF-005"
    })),
    ...totalFiscal.map((r) => ({
      key: `d1s6_fis_${r.year}`,
      dateLabel: `Prélèvements totaux ${r.year}`,
      valuesLabel:
        `Impôts + redevance : ${formatFr(r.totalFiscalM!, 2)} M F` +
        (r.netDividendsTotalM !== null ? ` · Dividendes nets totaux : ${formatFr(r.netDividendsTotalM, 2)} M F` : ""),
      grade: r.grade,
      note: r.note,
      sourceId: "BF-029"
    }))
  ]

  const W = 740
  const H = 415
  const padL = 58
  const padR = 24
  const plotW = W - padL - padR

  // Panneau A : 99 ans DFIH 1815–1913
  const topT = 40
  const topH = 148
  const xDiv = makeTimeScale(1815, 1913, padL, plotW)
  const yDiv = makeLinearYScale(0, 400, topT, topH)

  // Panneau B : scindé en B1 (Redevance seule 1897–1910, gauche) et B2 (Total fiscal 1898/1908/1913, droite)
  const botT = 242
  const botH = 128
  const splitGap = 52
  const leftW = Math.round((plotW - splitGap) * 0.58)
  const rightX0 = padL + leftW + splitGap
  const rightW = plotW - leftW - splitGap

  const xRed = makeTimeScale(1896.5, 1910.6, padL, leftW)
  const yRed = makeLinearYScale(0, 10, botT, botH)

  const bandFis = makeBandScale(totalFiscal.length, rightX0, rightW, 0.25)
  const yFis = makeLinearYScale(0, 40, botT, botH)

  const id = "fig-d1-s6"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Panneau A : Série DFIH complète (99 ans)
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Dividende brut annuel par action, série DFIH complète (99 exercices, 1815–1913, franc-or, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 100, 200, 300, 400],
        yOf: yDiv,
        formatTick: (v) => `${v} F`
      }),
      renderVerticalMarker(h, {
        x: xDiv(1857),
        yTop: topT,
        yBottom: topT + topH,
        label: "1857 : capital ×2",
        color: CHART_TOKENS.series2,
        anchor: "end"
      }),
      renderSegmentedLine(h, {
        points: divs.map((r) => ({
          x: xDiv(r.year),
          y: yDiv(r.dividendGrossF),
          grade: r.grade
        })),
        color: CHART_TOKENS.series1,
        strokeWidth: 2
      }),
      // Points interactifs tous les 5 ans + jalons majeurs (1815, 1857, 1873, 1897, 1913)
      ...divs
        .filter(
          (r) =>
            r.year === 1815 ||
            r.year === 1857 ||
            r.year === 1873 ||
            r.year === 1897 ||
            r.year === 1913 ||
            r.year % 5 === 0
        )
        .map((r) => {
          const cx = xDiv(r.year)
          const cy = yDiv(r.dividendGrossF)
          const keyId = `d1s6_div_${r.year}`
          const isPeak = r.year === 1873 || r.year === 1913
          return interactiveSvgTarget(h, {
            keyId,
            ariaLabel: `Dividende ${r.year} : ${formatFr(r.dividendGrossF, 2)} francs par action`,
            activeKey: props.interaction.activeKey,
            onInspect: props.interaction.onInspect,
            onActivate: props.interaction.onOpenSource("BF-031"),
            children: [
              renderGradePoint(h, {
                cx,
                cy,
                color: isPeak ? CHART_TOKENS.series3 : CHART_TOKENS.series1,
                grade: r.grade,
                radius: isPeak ? 4 : 2.5,
                active: props.interaction.activeKey === keyId
              }),
              isPeak &&
                h.svgText
                  .attrs({
                    x: fmt(r.year === 1913 ? cx - 4 : cx),
                    y: fmt(cy - 8),
                    "text-anchor": r.year === 1913 ? "end" : "middle",
                    fill: CHART_TOKENS.series3,
                    "font-size": "9.5",
                    "font-weight": "650",
                    "font-family": "var(--mono, ui-monospace, monospace)"
                  })
                  .children(`${r.year} : ${formatFr(r.dividendGrossF, 1)} F`)
            ]
          })
        }),
      renderXAxisTicks(h, {
        y: topT + topH + 17,
        ticks: [1815, 1830, 1848, 1857, 1873, 1897, 1913].map((yr) => ({
          label: String(yr),
          x: xDiv(yr)
        }))
      }),

      // Panneau B1 : Redevance seule (1897–1910)
      renderPanelTitle(h, {
        x: padL,
        y: botT - 18,
        title: "B1. Redevance seule versée à l'État (1897–1910, millions de francs)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: leftW,
        ticks: [0, 2.5, 5, 7.5, 10],
        yOf: yRed,
        formatTick: (v) => `${formatFr(v, 1)} M`
      }),
      ...redOnly.map((r) => {
        const cx = xRed(r.year)
        const keyId = `d1s6_red_${r.year}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Redevance seule ${r.year} : ${formatFr(r.redevanceOnlyM!, 3)} millions de francs`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("BF-005"),
          children: [
            renderSignedBar(h, {
              x: cx - 7,
              width: 14,
              value: r.redevanceOnlyM!,
              yOf: yRed,
              color: CHART_TOKENS.series4
            }),
            (r.year === 1897 || r.year === 1907 || r.year === 1910) &&
              h.svgText
                .attrs({
                  x: fmt(cx),
                  y: fmt(yRed(r.redevanceOnlyM!) - 6),
                  "text-anchor": "middle",
                  fill: CHART_TOKENS.series4,
                  "font-size": "9",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(formatFr(r.redevanceOnlyM!, 2))
          ]
        })
      }),
      renderXAxisTicks(h, {
        y: botT + botH + 17,
        ticks: [1897, 1900, 1903, 1907, 1910].map((yr) => ({
          label: String(yr),
          x: xRed(yr)
        }))
      }),

      // Panneau B2 : Total fiscal (impôts + redevance) vs dividendes nets 1913
      renderPanelTitle(h, {
        x: rightX0,
        y: botT - 18,
        title: "B2. Total fiscal : impôts et redevance (millions de francs)"
      }),
      renderHorizontalGrid(h, {
        x0: rightX0,
        width: rightW,
        ticks: [0, 10, 20, 30, 40],
        yOf: yFis,
        formatTick: (v) => `${v} M`
      }),
      ...totalFiscal.map((r, i) => {
        const x = bandFis.xAt(i)
        const w = bandFis.barWidth
        const cx = bandFis.centerAt(i)
        const keyId = `d1s6_fis_${r.year}`
        const hasDiv = r.netDividendsTotalM !== null
        const half = hasDiv ? (w - 3) / 2 : w

        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Total fiscal ${r.year} : ${formatFr(r.totalFiscalM!, 2)} M F` + (hasDiv ? `, dividendes nets ${formatFr(r.netDividendsTotalM!, 2)} M F` : ""),
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("BF-029"),
          children: [
            renderSignedBar(h, {
              x,
              width: half,
              value: r.totalFiscalM!,
              yOf: yFis,
              color: CHART_TOKENS.series2
            }),
            hasDiv &&
              renderSignedBar(h, {
                x: x + half + 3,
                width: half,
                value: r.netDividendsTotalM!,
                yOf: yFis,
                color: CHART_TOKENS.series1
              }),
            h.svgText
              .attrs({
                x: fmt(hasDiv ? x + half / 2 : cx),
                y: fmt(yFis(r.totalFiscalM!) - 5),
                "text-anchor": "middle",
                fill: CHART_TOKENS.series2,
                "font-size": "9",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(formatFr(r.totalFiscalM!, 1)),
            hasDiv &&
              h.svgText
                .attrs({
                  x: fmt(x + half + 3 + half / 2),
                  y: fmt(yFis(r.netDividendsTotalM!) - 5),
                  "text-anchor": "middle",
                  fill: CHART_TOKENS.series1,
                  "font-size": "9",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(formatFr(r.netDividendsTotalM!, 1)),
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
    kicker: "Figure 01.6",
    title: props.title,
    question: "Comment la rente actionnariale séculaire (1815–1913) se partage-t-elle avec l'État après la loi de 1897 ?",
    unit: "Francs-or par action (A) · Millions de francs (B1 et B2) · Origine 0",
    ariaSummary:
      "Série complète DFIH des 99 dividendes annuels de 1815 à 1913 avec pic à 360,81 francs en 1873, puis redevance seule de 1897 à 1910 séparée du total fiscal impôts plus redevance de 1898, 1908 et 1913 (18,13 millions contre 36,50 millions de dividendes nets).",
    legend: [
      { label: "Dividende brut / action (DFIH 99 ans)", color: CHART_TOKENS.series1, kind: "line" },
      { label: "Redevance seule (1897–1910)", color: CHART_TOKENS.series4, kind: "bar" },
      { label: "Total fiscal impôts + redevance", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Dividendes nets totaux (1913)", color: CHART_TOKENS.series1, kind: "bar" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1897-1913-redevance-bdf.csv",
      csvNote: "Tableau des prélèvements 1897–1913 ; la série annuelle complète des 99 dividendes est dans 1815-1913-dividendes-dfih.csv.",
      columns: [
        { header: "Année", numeric: true },
        { header: "Redevance seule (millions F)", numeric: true },
        { header: "Total fiscal (millions F)", numeric: true },
        { header: "Dividendes nets (millions F)", numeric: true }
      ],
      rows: SERIES_REDEVANCE_BDF_1897_1913.map((r) => [
        String(r.year),
        r.redevanceOnlyM !== null ? formatFr(r.redevanceOnlyM, 3) : "—",
        r.totalFiscalM !== null ? formatFr(r.totalFiscalM, 2) : "—",
        r.netDividendsTotalM !== null ? formatFr(r.netDividendsTotalM, 2) : "—"
      ])
    }
  })
}

/**
 * Section 7 — Crise de 1925 en 3 panneaux empilés (arbitrage #2 validé) :
 * A. Montée de guerre 1913–1924 (intègre 1913-1924-wwi.csv !), origine 0.
 * B. Billets & plafond légal 1924–1926 à origine 0 stricte, point évidé pour le faux bilan fin 1924 (40,6 Mds).
 * C. Écart `billets − plafond` centré sur 0 montrant nettement le franchissement d'avril 1925 (+2,0 Mds).
 */
export const renderD1Section7Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const wwi = SERIES_WWI_1913_1924
  const crisisPoints = [
    {
      key: "d1s7_1924_01",
      date: "1924-01",
      label: "Janv. 1924",
      notesBn: 38.8,
      capBn: 41.0,
      fauxBilan: false,
      note: "Circulation sous le plafond légal de 41 Mds fixé en déc. 1920"
    },
    {
      key: "d1s7_1924_12",
      date: "1924-12",
      label: "Fin 1924 (publié)",
      notesBn: 40.6,
      capBn: 41.0,
      fauxBilan: true,
      note: "Chiffre publié officiellement (40,6 Mds) : bilan ajusté masquant le dépassement réel du plafond de 41 Mds"
    },
    {
      key: "d1s7_1925_04",
      date: "1925-04",
      label: "9 avr. 1925",
      notesBn: 43.0,
      capBn: 41.0,
      fauxBilan: false,
      note: "Publication du bilan réel (43,0 Mds, +2,0 Mds au-dessus du plafond) ; chute du cabinet Herriot le 10 avril"
    },
    {
      key: "d1s7_1925_04b",
      date: "1925-04-15",
      label: "15 avr. 1925",
      notesBn: 43.0,
      capBn: 45.0,
      fauxBilan: false,
      note: "Relèvement d'urgence du plafond légal à 45 Mds"
    },
    {
      key: "d1s7_1925_06",
      date: "1925-06-27",
      label: "27 juin 1925",
      notesBn: 44.6,
      capBn: 51.0,
      fauxBilan: false,
      note: "Plafond porté à 51 Mds"
    },
    {
      key: "d1s7_1925_12",
      date: "1925-12-04",
      label: "Déc. 1925",
      notesBn: 51.09,
      capBn: 58.5,
      fauxBilan: false,
      note: "Billets 51,09 Mds sous plafond porté à 58,5 Mds (4 déc. 1925)"
    },
    {
      key: "d1s7_1926_12",
      date: "1926-12",
      label: "Déc. 1926",
      notesBn: 52.91,
      capBn: 58.5,
      fauxBilan: false,
      note: "Stabilisation de fait Poincaré : billets contenus à 52,91 Mds sous 58,5 Mds"
    }
  ] as const

  const datums: Array<InspectedDatum> = [
    ...wwi.map((r) => ({
      key: `d1s7_wwi_${r.year}`,
      dateLabel: `Guerre / après-guerre · ${r.year}`,
      valuesLabel: `Billets en circulation : ${formatFr(r.notesBn, 2)} milliards de francs · Plafond légal : ${formatFr(r.capBn, 1)} milliards · Avances État : ${formatFr(r.advancesBn, 1)} milliards`,
      grade: "primaire_lu" as const,
      note: `Change £ : ${formatFr(r.fxGbp, 2)} F · Indice prix de gros (1914=100) : ${formatFr(r.wholesaleIdx1914, 1)}`,
      sourceId: "P2-005"
    })),
    ...crisisPoints.map((p) => ({
      key: p.key,
      dateLabel: p.label,
      valuesLabel: `Billets : ${formatFr(p.notesBn, 2)} milliards de francs · Plafond légal : ${formatFr(p.capBn, 1)} milliards · Écart : ${p.notesBn - p.capBn >= 0 ? "+" : ""}${formatFr(p.notesBn - p.capBn, 2)} milliards`,
      grade: p.fauxBilan ? ("mixte" as const) : ("primaire_lu" as const),
      note: p.note,
      sourceId: "P2-001"
    }))
  ]

  const W = 720
  const H = 510
  const padL = 62
  const padR = 24
  const plotW = W - padL - padR

  // Panneau A : 1913–1924 (WWI)
  const p1T = 40
  const p1H = 104
  const xWwi = makeTimeScale(1913, 1924, padL, plotW)
  const yWwi = makeLinearYScale(0, 46, p1T, p1H)

  // Panneaux B et C : 1924–1926 (temps continu partagé)
  const p2T = 198
  const p2H = 126
  const p3T = 368
  const p3H = 96

  const xCr = makeTimeScale(
    dateToDecimalYear("1924-01"),
    dateToDecimalYear("1926-12"),
    padL,
    plotW
  )
  const yCr = makeLinearYScale(0, 65, p2T, p2H)
  const yDiff = makeLinearYScale(-10, 4, p3T, p3H)

  const id = "fig-d1-s7"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Panneau A : Montée WWI 1913–1924
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Amont de guerre 1913–1924 : billets, plafond légal et avances à l'État (milliards de francs, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 15, 30, 45],
        yOf: yWwi,
        formatTick: (v) => `${v} Md`
      }),
      h.path.attrs({
        d: buildStepPath(wwi.map((r) => ({ x: xWwi(r.year), y: yWwi(r.capBn) }))),
        fill: "none",
        stroke: CHART_TOKENS.series2,
        "stroke-width": "2",
        "stroke-dasharray": "4 2"
      }),
      renderSegmentedLine(h, {
        points: wwi.map((r) => ({ x: xWwi(r.year), y: yWwi(r.notesBn), grade: "primaire_lu" })),
        color: CHART_TOKENS.series1
      }),
      renderSegmentedLine(h, {
        points: wwi.map((r) => ({ x: xWwi(r.year), y: yWwi(r.advancesBn), grade: "primaire_lu" })),
        color: CHART_TOKENS.series3,
        strokeWidth: 1.8
      }),
      ...wwi.map((r) => {
        const keyId = `d1s7_wwi_${r.year}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `WWI ${r.year} : billets ${formatFr(r.notesBn, 2)} Mds, plafond ${formatFr(r.capBn, 1)} Mds, avances ${formatFr(r.advancesBn, 1)} Mds`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("P2-005"),
          children: [
            renderGradePoint(h, {
              cx: xWwi(r.year),
              cy: yWwi(r.notesBn),
              color: CHART_TOKENS.series1,
              grade: "primaire_lu",
              radius: r.year === 1913 || r.year === 1920 || r.year === 1924 ? 3.8 : 2.5,
              active: props.interaction.activeKey === keyId
            })
          ]
        })
      }),
      renderXAxisTicks(h, {
        y: p1T + p1H + 17,
        ticks: [1913, 1915, 1918, 1920, 1922, 1924].map((yr) => ({
          label: String(yr),
          x: xWwi(yr)
        }))
      }),

      // Panneau B : 1924–1926 à origine 0 stricte + point évidé pour faux bilan fin 1924
      renderPanelTitle(h, {
        x: padL,
        y: p2T - 18,
        title: "B. Crise du plafond 1924–1926 : billets et plafond légal (milliards de francs, origine 0 stricte)"
      }),
      renderRegimeBand(h, {
        x0: xCr("1924-03"),
        x1: xCr("1925-04"),
        yTop: p2T,
        height: p2H,
        label: "Bilans ajustés (mars 1924 – avr. 1925)",
        tone: "alert"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 20, 40, 60],
        yOf: yCr,
        formatTick: (v) => `${v} Md`
      }),
      h.path.attrs({
        d: buildStepPath(crisisPoints.map((p) => ({ x: xCr(p.date), y: yCr(p.capBn) }))),
        fill: "none",
        stroke: CHART_TOKENS.series2,
        "stroke-width": "2.2",
        "stroke-dasharray": "5 3"
      }),
      renderSegmentedLine(h, {
        points: crisisPoints.map((p) => ({
          x: xCr(p.date),
          y: yCr(p.notesBn),
          grade: p.fauxBilan ? "mixte" : "primaire_lu"
        })),
        color: CHART_TOKENS.series1
      }),
      ...crisisPoints
        .filter((p) => p.key !== "d1s7_1925_04b")
        .map((p) => {
          const cx = xCr(p.date)
          const cy = yCr(p.notesBn)
          return interactiveSvgTarget(h, {
            keyId: p.key,
            ariaLabel: `${p.label} : billets ${formatFr(p.notesBn, 2)} Mds, plafond ${formatFr(p.capBn, 1)} Mds`,
            activeKey: props.interaction.activeKey,
            onInspect: props.interaction.onInspect,
            onActivate: props.interaction.onOpenSource("P2-001"),
            children: [
              renderGradePoint(h, {
                cx,
                cy,
                color: p.fauxBilan || p.notesBn > p.capBn ? CHART_TOKENS.series3 : CHART_TOKENS.series1,
                grade: p.fauxBilan ? "mixte" : "primaire_lu",
                hollow: p.fauxBilan,
                radius: p.fauxBilan || p.key === "d1s7_1925_04" ? 5 : 3.4,
                active: props.interaction.activeKey === p.key
              }),
              p.fauxBilan &&
                h.svgText
                  .attrs({
                    x: fmt(cx - 8),
                    y: fmt(cy + 16),
                    "text-anchor": "end",
                    fill: CHART_TOKENS.series3,
                    "font-size": "9",
                    "font-weight": "650",
                    "font-family": "var(--mono, ui-monospace, monospace)"
                  })
                  .children("40,6 (publié, évidé)"),
              p.key === "d1s7_1925_04" &&
                h.svgText
                  .attrs({
                    x: fmt(cx - 8),
                    y: fmt(cy - 10),
                    "text-anchor": "end",
                    fill: CHART_TOKENS.series3,
                    "font-size": "9.5",
                    "font-weight": "700",
                    "font-family": "var(--mono, ui-monospace, monospace)"
                  })
                  .children("43,0 Mds (9 avr.)")
            ]
          })
        }),

      // Panneau C : Écart billets − plafond centré sur 0
      renderPanelTitle(h, {
        x: padL,
        y: p3T - 16,
        title: "C. Écart billets − plafond légal (milliards de francs, positif = dépassement)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [-10, -5, 0, 4],
        yOf: yDiff,
        formatTick: (v) => (v > 0 ? `+${v}` : `${v}`)
      }),
      ...crisisPoints.map((p) => {
        const cx = xCr(p.date)
        const diff = Number((p.notesBn - p.capBn).toFixed(2))
        const isBreach = diff > 0
        return interactiveSvgTarget(h, {
          keyId: p.key,
          ariaLabel: `Écart ${p.label} : ${diff > 0 ? "+" : ""}${formatFr(diff, 2)} milliards de francs`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("P2-001"),
          children: [
            renderSignedBar(h, {
              x: cx - 10,
              width: 20,
              value: diff,
              yOf: yDiff,
              color: isBreach ? CHART_TOKENS.series3 : p.fauxBilan ? CHART_TOKENS.muted : CHART_TOKENS.series4
            }),
            (isBreach || p.key === "d1s7_1925_12") &&
              h.svgText
                .attrs({
                  x: fmt(cx),
                  y: fmt(isBreach ? yDiff(diff) - 6 : yDiff(diff) + 12),
                  "text-anchor": "middle",
                  fill: isBreach ? CHART_TOKENS.series3 : CHART_TOKENS.series4,
                  "font-size": "9.5",
                  "font-weight": "700",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(`${diff > 0 ? "+" : ""}${formatFr(diff, 1)} Md`)
          ]
        })
      }),
      renderXAxisTicks(h, {
        y: p3T + p3H + 22,
        ticks: [
          { label: "Janv. 1924", x: xCr("1924-01"), anchor: "start" },
          { label: "Juil. 1924", x: xCr("1924-07") },
          { label: "Janv. 1925", x: xCr("1925-01") },
          { label: "Juil. 1925", x: xCr("1925-07") },
          { label: "Janv. 1926", x: xCr("1926-01") },
          { label: "Déc. 1926", x: xCr("1926-12"), anchor: "end" }
        ]
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 01.7",
    title: props.title,
    question: "Comment la guerre de 1914–1918 prépare-t-elle le franchissement du plafond de 41 Mds révélé le 9 avril 1925 ?",
    unit: "Milliards de francs · Origine 0 (A, B) et écart centré sur 0 (C)",
    ariaSummary:
      "Trois panneaux : montée de guerre 1913–1924 de 5,7 à 41 milliards, billets et plafond 1924–1926 à origine zéro avec point évidé pour le bilan publié fin 1924, et panneau d'écart centré sur zéro isolant le dépassement de +2,0 milliards du 9 avril 1925.",
    legend: [
      { label: "Billets en circulation", color: CHART_TOKENS.series1, kind: "line" },
      { label: "Plafond légal (escalier)", color: CHART_TOKENS.series2, kind: "line" },
      { label: "Avances à l'État (1913–1924)", color: CHART_TOKENS.series3, kind: "line" },
      { label: "Bilan ajusté fin 1924 (point évidé)", color: CHART_TOKENS.series3, kind: "dot-hollow" },
      { label: "Dépassement (> 0) / marge (< 0)", color: CHART_TOKENS.series3, kind: "bar" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1913-1924-wwi.csv",
      csvNote: "Panneau A issu de 1913-1924-wwi.csv ; jalons 1924–1926 issus de 1924-1936-bdf.csv et des bilans hebdomadaires BdF (P2-001).",
      columns: [
        { header: "Date / Année" },
        { header: "Billets (milliards F)", numeric: true },
        { header: "Plafond (milliards F)", numeric: true },
        { header: "Écart / Avances (milliards F)", numeric: true },
        { header: "Repère", wrap: true }
      ],
      rows: [
        ...wwi.map((r) => [
          String(r.year),
          formatFr(r.notesBn, 2),
          formatFr(r.capBn, 1),
          `Avances ${formatFr(r.advancesBn, 1)}`,
          `Change £ : ${formatFr(r.fxGbp, 2)} F`
        ]),
        ...crisisPoints.map((p) => {
          const d = p.notesBn - p.capBn
          return [
            p.label,
            formatFr(p.notesBn, 2),
            formatFr(p.capBn, 1),
            `${d >= 0 ? "+" : ""}${formatFr(d, 2)}`,
            p.note
          ]
        })
      ]
    }
  })
}

/**
 * Section 8 — Taux d'escompte officiel au jour près (1934–1936, Webstat, origine 0 %)
 * ET encaisse-or de la Banque de France (1932–1936, chute 83,0 → 60,4 Mds, origine 0) en 2e panneau.
 */
export const renderD1Section8Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rateRows = SERIES_TAUX_ESCOMPTE_1934_1936
  const goldRows = SERIES_BDF_1924_1936.filter((r) => r.year >= 1932 && r.year <= 1936)

  const datums: Array<InspectedDatum> = [
    ...rateRows.map((r) => ({
      key: `d1s8_rate_${r.date}`,
      dateLabel: r.date,
      valuesLabel: `Taux d'escompte officiel : ${formatFr(r.ratePct, 2)} %`,
      grade: r.grade,
      note: r.event,
      sourceId: r.sourceIds[0] ?? "P2-005"
    })),
    ...goldRows.map((r) => ({
      key: `d1s8_gold_${r.year}`,
      dateLabel: `Encaisse-or fin ${r.year}`,
      valuesLabel: `Encaisse-or : ${formatFr(r.goldBn, 2)} milliards de francs Poincaré · Billets : ${formatFr(r.notesBn, 2)} milliards de francs`,
      grade: "primaire_lu" as const,
      note: r.regime,
      sourceId: r.sourceIds[0] ?? "P2-005"
    }))
  ]

  const W = 720
  const H = 445
  const padL = 62
  const padR = 24
  const plotW = W - padL - padR

  // Panneau A : Taux d'escompte 1934–1936 (origine 0 % stricte)
  const topT = 48
  const topH = 140
  const xRate = makeTimeScale(
    dateToDecimalYear("1934-01-01"),
    dateToDecimalYear("1936-12-31"),
    padL,
    plotW
  )
  const yRate = makeLinearYScale(0, 7.5, topT, topH)

  // Panneau B : Encaisse-or 1932–1936 (origine 0 stricte)
  const botT = 270
  const botH = 126
  const bandGold = makeBandScale(goldRows.length, padL, plotW, 0.34)
  const yGold = makeLinearYScale(0, 100, botT, botH)

  const stepPath = buildStepPath(
    rateRows.map((r) => ({ x: xRate(r.date), y: yRate(r.ratePct) }))
  )

  const id = "fig-d1-s8"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Panneau A : Taux d'escompte Webstat (origine 0 %)
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Taux d'escompte officiel au jour près, 1934–1936 (Webstat BdF, %, origine 0 %)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 2, 4, 6],
        yOf: yRate,
        formatTick: (v) => `${v} %`
      }),
      renderVerticalMarker(h, {
        x: xRate("1935-05-28"),
        yTop: topT,
        yBottom: topT + topH,
        label: "Mai 1935 : Flandin",
        color: CHART_TOKENS.series3,
        anchor: "end",
        level: 0
      }),
      renderVerticalMarker(h, {
        x: xRate("1936-05-06"),
        yTop: topT,
        yBottom: topT + topH,
        label: "6 mai 1936 : 6 %",
        color: CHART_TOKENS.series2,
        anchor: "end",
        level: 0
      }),
      renderVerticalMarker(h, {
        x: xRate("1936-07-24"),
        yTop: topT,
        yBottom: topT + topH,
        label: "24 juil. : loi",
        color: CHART_TOKENS.series4,
        anchor: "middle",
        level: 1
      }),
      renderVerticalMarker(h, {
        x: xRate("1936-10-01"),
        yTop: topT,
        yBottom: topT + topH,
        label: "1er oct. : déval.",
        color: CHART_TOKENS.series1,
        anchor: "end",
        level: 0
      }),
      h.path.attrs({
        d: stepPath,
        fill: "none",
        stroke: CHART_TOKENS.series3,
        "stroke-width": "2.4"
      }),
      ...rateRows.map((r) => {
        const keyId = `d1s8_rate_${r.date}`
        const isMajor =
          r.date === "1935-05-28" ||
          r.date === "1935-11-25" ||
          r.date === "1936-05-06" ||
          r.date === "1936-10-15"
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Taux d'escompte ${r.date} : ${formatFr(r.ratePct, 2)} % (${r.event})`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("P2-005"),
          children: [
            renderGradePoint(h, {
              cx: xRate(r.date),
              cy: yRate(r.ratePct),
              color: CHART_TOKENS.series3,
              grade: r.grade,
              radius: isMajor ? 4 : 2.6,
              active: props.interaction.activeKey === keyId
            })
          ]
        })
      }),
      renderXAxisTicks(h, {
        y: topT + topH + 17,
        ticks: [
          { label: "Janv. 1934", x: xRate("1934-01-01"), anchor: "start" },
          { label: "Juil. 1934", x: xRate("1934-07-01") },
          { label: "Janv. 1935", x: xRate("1935-01-01") },
          { label: "Juil. 1935", x: xRate("1935-07-01") },
          { label: "Janv. 1936", x: xRate("1936-01-01") },
          { label: "Oct. 1936", x: xRate("1936-10-15"), anchor: "end" }
        ]
      }),

      // Panneau B : Encaisse-or 1932–1936 (origine 0)
      renderPanelTitle(h, {
        x: padL,
        y: botT - 30,
        title: "B. Encaisse-or de la Banque de France, 1932–1936 (milliards de francs Poincaré, origine 0)",
        subtitle: "Hémorragie du Bloc-or : −22,6 Mds entre fin 1932 (83,02 Mds) et fin 1936 (60,36 Mds)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 25, 50, 75, 100],
        yOf: yGold,
        formatTick: (v) => `${v} Md`
      }),
      ...goldRows.map((r, i) => {
        const x = bandGold.xAt(i)
        const cx = bandGold.centerAt(i)
        const keyId = `d1s8_gold_${r.year}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Encaisse-or fin ${r.year} : ${formatFr(r.goldBn, 2)} milliards de francs`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("P2-005"),
          children: [
            renderSignedBar(h, {
              x,
              width: bandGold.barWidth,
              value: r.goldBn,
              yOf: yGold,
              color: r.year >= 1935 ? CHART_TOKENS.series2 : CHART_TOKENS.series1
            }),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(yGold(r.goldBn) - 6),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "9.5",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${formatFr(r.goldBn, 2)} Md`),
            h.svgText
              .attrs({
                x: fmt(cx),
                y: fmt(botT + botH + 18),
                "text-anchor": "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "10",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(String(r.year))
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 01.8",
    title: props.title,
    question: "Comment la défense du Bloc-or conjugue-t-elle escalades du taux d'escompte et hémorragie d'encaisse-or ?",
    unit: "% annuel (A) et milliards de francs Poincaré (B) · Origine 0",
    ariaSummary:
      "Deux panneaux à origine zéro : escalier journalier Webstat du taux d'escompte de 2,5 % à 6 % en mai 1935 puis mai 1936 avant retour à 2 % en octobre 1936, et recul de l'encaisse-or de 83,02 milliards fin 1932 à 60,36 milliards fin 1936.",
    legend: [
      { label: "Taux d'escompte officiel Webstat (%)", color: CHART_TOKENS.series3, kind: "line" },
      { label: "Encaisse-or 1932–1934 (Mds F)", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Hémorragie 1935–1936 (Mds F)", color: CHART_TOKENS.series2, kind: "bar" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1934-1936-taux-escompte-bdf.csv",
      csvNote: "Taux journaliers Webstat (1934-1936-taux-escompte-bdf.csv) ; encaisse-or issue de 1924-1936-bdf.csv.",
      columns: [
        { header: "Date" },
        { header: "Taux (%)", numeric: true },
        { header: "Événement", wrap: true }
      ],
      rows: rateRows.map((r) => [r.date, formatFr(r.ratePct, 2), r.event])
    }
  })
}

/**
 * Annexe A2 — Remplacement de LrAuditDonutSvg par des barres horizontales triées
 * avec effectifs, pourcentages et mention explicite 0 note CAEF (Finances).
 */
export const renderD1AuditBarsFigure = <M>(
  h: Html.H<M>,
  props: {
    readonly slices: ReadonlyArray<AuditSliceInput>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = [
    ...props.slices
      .slice()
      .sort((a, b) => b.count - a.count)
      .map((s) => ({
        id: s.id,
        label: s.label,
        count: s.count,
        pct: s.pct,
        note: s.note,
        tone:
          s.id === "police"
            ? CHART_TOKENS.series3
            : s.id === "abf_ok"
              ? CHART_TOKENS.series4
              : s.id === "abf_inc"
                ? CHART_TOKENS.series2
                : CHART_TOKENS.series1
      })),
    {
      id: "caef_zero",
      label: "Archives du Trésor (CAEF)",
      count: 0,
      pct: 0,
      note: "Aucune des 69 notes de l'étude ne renvoie au Centre des archives économiques et financières (Savigny-le-Temple)",
      tone: CHART_TOKENS.muted
    }
  ]

  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: `d1a2_${r.id}`,
    dateLabel: r.label,
    valuesLabel: `${r.count} notes (${formatFr(r.pct, 1)} % sur 69)`,
    grade: "primaire_lu",
    note: r.note,
    sourceId: "P2-001"
  }))

  const W = 720
  const rowH = 38
  const padL = 228
  const padR = 112
  const padT = 36
  const padB = 34
  const plotW = W - padL - padR
  const H = padT + rows.length * rowH + padB

  const xOf = makeLinearXScale(45, padL, plotW)

  const id = "fig-d1-a2-audit"
  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      renderPanelTitle(h, {
        x: 16,
        y: 19,
        title: "Répartition des 69 notes d'archives d'Annie Lacroix-Riz (2016) par nature de fonds (%)"
      }),
      // Grille verticale
      ...[0, 10, 20, 30, 40].map((tick) => {
        const x = xOf(tick)
        return h.g.children(
          h.line.attrs({
            x1: fmt(x),
            y1: fmt(padT),
            x2: fmt(x),
            y2: fmt(H - padB),
            stroke: tick === 0 ? CHART_TOKENS.axis : CHART_TOKENS.grid,
            "stroke-width": tick === 0 ? "1.3" : "1",
            "stroke-dasharray": tick === 0 ? "none" : "2 3"
          }),
          h.svgText
            .attrs({
              x: fmt(x),
              y: fmt(H - padB + 16),
              "text-anchor": "middle",
              fill: CHART_TOKENS.muted,
              "font-size": "9.5",
              "font-family": "var(--mono, ui-monospace, monospace)"
            })
            .children(`${tick} %`)
        )
      }),
      ...rows.map((r, i) => {
        const y = padT + i * rowH + 8
        const barH = 20
        const w = Math.max(0, xOf(r.pct) - padL)
        const keyId = `d1a2_${r.id}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `${r.label} : ${r.count} notes, soit ${formatFr(r.pct, 1)} %`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          children: [
            h.svgText
              .attrs({
                x: fmt(padL - 10),
                y: fmt(y + 14),
                "text-anchor": "end",
                fill: r.count === 0 ? CHART_TOKENS.muted : CHART_TOKENS.ink,
                "font-size": "10.5",
                "font-weight": r.id === "police" || r.id === "abf_ok" ? "650" : "450",
                "font-family": "var(--sans, system-ui, sans-serif)"
              })
              .children(r.label),
            w > 0 &&
              h.rect.attrs({
                x: fmt(padL),
                y: fmt(y),
                width: fmt(w),
                height: fmt(barH),
                fill: r.tone,
                rx: "2"
              }),
            h.svgText
              .attrs({
                x: fmt(padL + w + 8),
                y: fmt(y + 14),
                "text-anchor": "start",
                fill: r.count === 0 ? CHART_TOKENS.muted : CHART_TOKENS.ink,
                "font-size": "10",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${r.count} (${formatFr(r.pct, 1)} %)`)
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Annexe A2 · Audit",
    title: "Structure des 69 notes d'archives de l'étude Lacroix-Riz (2016)",
    question: "Quels dépôts fondent réellement les 69 notes d'archives de l'étude, entre rapports de police, BdF et Trésor ?",
    unit: "Effectifs et part sur 69 notes · Origine 0 %",
    ariaSummary:
      "Barres horizontales triées : 27 notes de police (39,1 %), 21 notes BdF à cote complète (30,4 %), 9 notes BdF incomplètes (13,0 %), 8 seconde main (11,6 %), 4 autres fonds AN (5,8 %), et 0 note CAEF (0 %).",
    legend: [
      { label: "Rapports de police (AN F/7, APP)", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Archives BdF cote complète", color: CHART_TOKENS.series4, kind: "bar" },
      { label: "Archives BdF cote incomplète", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Seconde main / autres AN", color: CHART_TOKENS.series1, kind: "bar" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption:
      "La somme des pourcentages affichés vaut 99,9 % par arrondi au dixième (69 notes = 100 %). Le contraste central oppose 27 notes policières (39,1 %) à 21 cotes complètes de la Banque de France (30,4 %) et 0 note au CAEF (Trésor).",
    sourceIds: ["P2-001", "POL-002"],
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      columns: [
        { header: "Catégorie de fonds" },
        { header: "Notes", numeric: true },
        { header: "Part (%)", numeric: true },
        { header: "Précision", wrap: true }
      ],
      rows: rows.map((r) => [r.label, String(r.count), formatFr(r.pct, 1), r.note])
    }
  })
}
