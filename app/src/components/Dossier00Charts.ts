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
  BIENS_NATIONAUX,
  type BienNationalRow
} from "../data/dossier00Content.ts"
import {
  SERIES_ASSIGNATS_1789_1799,
  SERIES_BOE_1793_1821,
  SERIES_CAISSE_ESCOMPTE_1776_1793,
  SERIES_LAW_1716_1720
} from "../generated/series.generated.ts"

/**
 * Graphiques refondus du Dossier 00 (1716–1797 et contre-champ Londres 1793–1821).
 * 100 % alimentés par series.generated.ts, 100 % tokens CSS --chart-*, origine 0 stricte.
 */

const findDatum = (
  items: ReadonlyArray<InspectedDatum>,
  activeKey: string
): InspectedDatum | undefined => items.find((i) => i.key === activeKey)

/**
 * Section 1 — Deux banques qui marchaient avant capture fiscale :
 * Caisse d'Escompte (1777–1785, billets et encaisse) + Banque générale (1716–1718).
 */
export const renderD0Section1Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const caisseCommercial = SERIES_CAISSE_ESCOMPTE_1776_1793.filter(
    (r) => r.notesM !== null && r.specieM !== null
  )
  const lawEarly = SERIES_LAW_1716_1720.filter((r) => r.date <= "1718-12")

  const datums: Array<InspectedDatum> = [
    ...caisseCommercial.map((r) => ({
      key: `d0s1_ce_${r.date}`,
      dateLabel: `Caisse d'Escompte · ${r.date.slice(0, 4)}`,
      valuesLabel: `Billets : ${formatFr(r.notesM!, 1)} millions de livres tournois · Encaisse métallique : ${formatFr(r.specieM!, 2)} millions de livres`,
      grade: r.grade,
      note: r.event,
      sourceId: r.sourceIds[0] ?? "PRE-005"
    })),
    ...lawEarly.map((r) => ({
      key: `d0s1_bg_${r.date}`,
      dateLabel: `Banque générale · ${r.date}`,
      valuesLabel:
        `Billets nets : ${formatFr(r.notesNetM, 1)} millions de livres tournois` +
        (r.fxLondonD !== null ? ` · Change à Londres : ${formatFr(r.fxLondonD, 1)} pence sterling par écu de 3 livres (pair 45,3)` : ""),
      grade: r.grade,
      note: r.event,
      sourceId: "PRE-001"
    }))
  ]

  const W = 720
  const H = 415
  const padL = 60
  const padR = 24
  const plotW = W - padL - padR

  // Panneau A : Caisse d'Escompte 1777–1785 (billets vs encaisse, origine 0)
  const topT = 48
  const topH = 136
  const bandA = makeBandScale(caisseCommercial.length, padL, plotW, 0.24)
  const yA = makeLinearYScale(0, 80, topT, topH)

  // Panneau B : Banque générale 1716–1718 (billets nets sur temps continu, origine 0)
  const botT = 260
  const botH = 114
  const xB = makeTimeScale(1716.25, 1719.05, padL, plotW)
  const yB = makeLinearYScale(0, 60, botT, botH)

  const id = "fig-d0-s1"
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
        y: 22,
        title: "A. Caisse d'Escompte (1777–1785) : billets et encaisse métallique (millions de livres tournois)",
        subtitle: "Origine 0 · Avant la ponction du capital en février 1787 (alerte d'août 1783 : avance secrète de 6 millions)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 20, 40, 60, 80],
        yOf: yA,
        formatTick: (v) => `${v} M`
      }),
      ...caisseCommercial.map((r, i) => {
        const x = bandA.xAt(i)
        const half = (bandA.barWidth - 3) / 2
        const yr = r.date.slice(0, 4)
        const keyId = `d0s1_ce_${r.date}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Caisse d'Escompte ${yr} : billets ${formatFr(r.notesM!, 1)} millions, encaisse ${formatFr(r.specieM!, 2)} millions de livres`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("PRE-005"),
          children: [
            renderSignedBar(h, {
              x,
              width: half,
              value: r.notesM!,
              yOf: yA,
              color: CHART_TOKENS.series1
            }),
            renderSignedBar(h, {
              x: x + half + 3,
              width: half,
              value: r.specieM!,
              yOf: yA,
              color: CHART_TOKENS.series4
            }),
            r.date === "1783-08" &&
              h.svgText
                .attrs({
                  x: fmt(bandA.centerAt(i)),
                  y: fmt(yA(r.notesM!) - 7),
                  "text-anchor": "middle",
                  fill: CHART_TOKENS.series3,
                  "font-size": "9.5",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children("Crise : 0,14 M"),
            h.svgText
              .attrs({
                x: fmt(bandA.centerAt(i)),
                y: fmt(topT + topH + 16),
                "text-anchor": "middle",
                fill: yr === "1783" ? CHART_TOKENS.series3 : CHART_TOKENS.muted,
                "font-size": "10",
                "font-weight": yr === "1783" ? "650" : "400",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(yr)
          ]
        })
      }),

      renderPanelTitle(h, {
        x: padL,
        y: botT - 30,
        title: "B. Banque générale de Law (mai 1716 – déc. 1718) : billets nets (millions de livres tournois)",
        subtitle: "Temps continu, origine 0 · Change à Londres tenu à 47,1–48,0 pence sterling par écu de 3 livres (pair : 45,3)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 20, 40, 60],
        yOf: yB,
        formatTick: (v) => `${v} M`
      }),
      renderVerticalMarker(h, {
        x: xB("1718-12"),
        yTop: botT,
        yBottom: botT + botH,
        label: "4 déc. 1718 : Banque royale",
        color: CHART_TOKENS.series3,
        anchor: "end"
      }),
      renderSegmentedLine(h, {
        points: lawEarly.map((r) => ({
          x: xB(r.date),
          y: yB(r.notesNetM),
          grade: r.grade
        })),
        color: CHART_TOKENS.series4,
        strokeWidth: 2.5
      }),
      ...lawEarly.map((r) => {
        const cx = xB(r.date)
        const cy = yB(r.notesNetM)
        const keyId = `d0s1_bg_${r.date}`
        const showLabel = r.date === "1716-05" || r.date === "1718-12"
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Banque générale ${r.date} : ${formatFr(r.notesNetM, 1)} millions de livres de billets nets`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("PRE-001"),
          children: [
            renderGradePoint(h, {
              cx,
              cy,
              color: CHART_TOKENS.series4,
              grade: r.grade,
              radius: 4.5,
              active: props.interaction.activeKey === keyId
            }),
            showLabel &&
              h.svgText
                .attrs({
                  x: fmt(r.date === "1718-12" ? cx - 8 : cx + 6),
                  y: fmt(r.date === "1718-12" ? cy + 16 : cy - 8),
                  "text-anchor": r.date === "1718-12" ? "end" : "start",
                  fill: CHART_TOKENS.ink,
                  "font-size": "9.5",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(
                  `${formatFr(r.notesNetM, 1)} M liv.` +
                    (r.fxLondonD !== null ? ` (${formatFr(r.fxLondonD, 1)} pence)` : "")
                )
          ]
        })
      }),
      renderXAxisTicks(h, {
        y: botT + botH + 18,
        ticks: [
          { label: "Mai 1716", x: xB("1716-05"), anchor: "start" },
          { label: "1717", x: xB(1717), anchor: "middle" },
          { label: "1718", x: xB(1718), anchor: "middle" },
          { label: "Déc. 1718", x: xB("1718-12"), anchor: "end" }
        ]
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 00.1",
    title: props.title,
    question: "Les deux premières banques d'émission françaises fonctionnaient-elles avant la ponction fiscale ?",
    unit: "Millions de livres tournois · Origine 0",
    ariaSummary:
      "Deux panneaux à origine zéro : billets et encaisse métallique de la Caisse d'Escompte de 1777 à 1785, puis circulation nette disciplinée de la Banque générale de 1716 à 1718.",
    legend: [
      { label: "Billets Caisse d'Escompte (millions de livres)", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Encaisse métallique (millions de livres)", color: CHART_TOKENS.series4, kind: "bar" },
      { label: "Billets Banque générale (millions de livres)", color: CHART_TOKENS.series4, kind: "line" },
      { label: "Primaire lu (plein)", color: CHART_TOKENS.ink, kind: "dot-solid" },
      { label: "Localisé / secondaire (évidé)", color: CHART_TOKENS.ink, kind: "dot-hollow" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1776-1793-caisse-escompte.csv",
      csvNote: "Panneau A issu de 1776-1793-caisse-escompte.csv ; panneau B issu de 1716-1720-law.csv.",
      columns: [
        { header: "Date" },
        { header: "Escomptes (millions de livres)", numeric: true },
        { header: "Billets (millions de livres)", numeric: true },
        { header: "Encaisse (millions de livres)", numeric: true },
        { header: "Grade" }
      ],
      rows: caisseCommercial.map((r) => [
        r.date,
        r.discountsM !== null ? formatFr(r.discountsM, 1) : "—",
        formatFr(r.notesM!, 1),
        formatFr(r.specieM!, 2),
        OBSERVATION_GRADE_LABELS[r.grade]
      ])
    }
  })
}

/**
 * Section 3 — Le plancher : Law complet en 3 panneaux alignés sur temps continu (mai 1716 – janv. 1721)
 * Panneau A : billets nets (M L) · Panneau B : action Compagnie des Indes (L) · Panneau C : change Paris–Londres (d.)
 */
export const renderD0Section3Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = SERIES_LAW_1716_1720
  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: `d0s3_${r.date}`,
    dateLabel: r.date,
    valuesLabel:
      `Billets : ${formatFr(r.notesNetM, 1)} millions de livres tournois` +
      (r.sharePriceL !== null ? ` · Action : ${formatIntFr(r.sharePriceL)} livres tournois` : "") +
      (r.fxLondonD !== null ? ` · Change à Londres : ${formatFr(r.fxLondonD, 2)} pence sterling / écu de 3 livres (pair 45,3)` : ""),
    grade: r.grade,
    note: r.event,
    sourceId: r.date >= "1720-05" ? "PRE-004" : r.sharePriceL !== null ? "PRE-003" : "PRE-002"
  }))

  const W = 720
  const H = 535
  const padL = 62
  const padR = 32
  const plotW = W - padL - padR

  const xOf = makeTimeScale(
    dateToDecimalYear("1716-05"),
    dateToDecimalYear("1721-01"),
    padL,
    plotW
  )

  const p1T = 62
  const p1H = 114
  const p2T = 222
  const p2H = 114
  const p3T = 382
  const p3H = 104

  const yNotes = makeLinearYScale(0, 2900, p1T, p1H)
  const yShare = makeLinearYScale(0, 11500, p2T, p2H)
  const yFx = makeLinearYScale(0, 56, p3T, p3H)

  const xRoyale = xOf("1718-12")
  const xPlancher = xOf("1720-03")
  const xMai = xOf("1720-05")

  const id = "fig-d0-s3"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Repères verticaux traversant les 3 panneaux (étiquettes au-dessus de p1T, sans toucher la courbe)
      renderVerticalMarker(h, {
        x: xRoyale,
        yTop: p1T - 10,
        yBottom: p3T + p3H,
        label: "Déc. 1718 : Banque royale",
        color: CHART_TOKENS.muted,
        anchor: "end",
        level: 0
      }),
      renderVerticalMarker(h, {
        x: xPlancher,
        yTop: p1T - 10,
        yBottom: p3T + p3H,
        label: "5 mars 1720 : plancher",
        color: CHART_TOKENS.series2,
        anchor: "end",
        level: 0
      }),
      renderVerticalMarker(h, {
        x: xMai,
        yTop: p1T - 10,
        yBottom: p3T + p3H,
        label: "21 mai (-50 %)",
        color: CHART_TOKENS.series3,
        anchor: "start",
        level: 0
      }),

      // Panneau A : Billets nets
      renderPanelTitle(h, {
        x: padL,
        y: 20,
        title: "A. Stock net de billets en circulation (millions de livres tournois, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 1000, 2000, 2900],
        yOf: yNotes,
        formatTick: (v) => formatIntFr(v)
      }),
      renderSegmentedLine(h, {
        points: rows.map((r) => ({
          x: xOf(r.date),
          y: yNotes(r.notesNetM),
          grade: r.grade
        })),
        color: CHART_TOKENS.series3
      }),
      ...rows.map((r) => {
        const keyId = `d0s3_${r.date}`
        const show = r.date === "1716-05" || r.date === "1720-06"
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Law ${r.date} : billets ${formatFr(r.notesNetM, 1)} millions de livres`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("PRE-002"),
          children: [
            renderGradePoint(h, {
              cx: xOf(r.date),
              cy: yNotes(r.notesNetM),
              color: CHART_TOKENS.series3,
              grade: r.grade,
              radius: show ? 4.2 : 2.8,
              active: props.interaction.activeKey === keyId
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(r.date === "1720-06" ? xOf(r.date) + 7 : xOf(r.date) + 4),
                  y: fmt(r.date === "1720-06" ? yNotes(r.notesNetM) + 3 : yNotes(r.notesNetM) - 8),
                  "text-anchor": "start",
                  fill: CHART_TOKENS.series3,
                  "font-size": "9.5",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(r.date === "1716-05" ? "0 M" : `${formatIntFr(r.notesNetM)} M`)
          ]
        })
      }),

      // Panneau B : Action Compagnie des Indes
      renderPanelTitle(h, {
        x: padL,
        y: p2T - 14,
        title: "B. Cours de l'action Compagnie des Indes (livres tournois, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 3000, 6000, 9000, 11000],
        yOf: yShare,
        formatTick: (v) => formatIntFr(v)
      }),
      renderHorizontalRefLine(h, {
        x0: padL,
        width: plotW,
        y: yShare(9000),
        label: "Plancher garanti : 9 000 livres tournois",
        color: CHART_TOKENS.series2,
        labelAlign: "start"
      }),
      renderSegmentedLine(h, {
        points: rows
          .filter((r) => r.sharePriceL !== null)
          .map((r) => ({
            x: xOf(r.date),
            y: yShare(r.sharePriceL!),
            grade: r.grade
          })),
        color: CHART_TOKENS.series2
      }),
      ...rows
        .filter((r) => r.sharePriceL !== null)
        .map((r) => {
          const keyId = `d0s3_${r.date}`
          const show = r.date === "1719-12" || r.date === "1721-01"
          return interactiveSvgTarget(h, {
            keyId,
            ariaLabel: `Action Compagnie des Indes ${r.date} : ${formatIntFr(r.sharePriceL!)} livres`,
            activeKey: props.interaction.activeKey,
            onInspect: props.interaction.onInspect,
            onActivate: props.interaction.onOpenSource("PRE-003"),
            children: [
              renderGradePoint(h, {
                cx: xOf(r.date),
                cy: yShare(r.sharePriceL!),
                color: CHART_TOKENS.series2,
                grade: r.grade,
                radius: show ? 4.2 : 3,
                active: props.interaction.activeKey === keyId
              }),
              show &&
                h.svgText
                  .attrs({
                    x: fmt(xOf(r.date)),
                    y: fmt(yShare(r.sharePriceL!) - 8),
                    "text-anchor": "end",
                    fill: CHART_TOKENS.series2,
                    "font-size": "9.5",
                    "font-weight": "650",
                    "font-family": "var(--mono, ui-monospace, monospace)"
                  })
                  .children(`${formatIntFr(r.sharePriceL!)} liv.`)
            ]
          })
        }),

      // Panneau C : Change Paris–Londres (pence sterling pour 1 écu de 3 livres)
      renderPanelTitle(h, {
        x: padL,
        y: p3T - 14,
        title: "C. Change Paris–Londres (pence sterling pour 1 écu de 3 livres tournois, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 15, 30, 45],
        yOf: yFx,
        formatTick: (v) => `${v} p.`
      }),
      renderHorizontalRefLine(h, {
        x0: padL,
        width: plotW,
        y: yFx(45.33),
        label: "Pair métallique : 45,3 pence / écu",
        color: CHART_TOKENS.series4,
        labelAlign: "end"
      }),
      renderSegmentedLine(h, {
        points: rows
          .filter((r) => r.fxLondonD !== null)
          .map((r) => ({
            x: xOf(r.date),
            y: yFx(r.fxLondonD!),
            grade: r.grade
          })),
        color: CHART_TOKENS.series1
      }),
      ...rows
        .filter((r) => r.fxLondonD !== null)
        .map((r) => {
          const keyId = `d0s3_${r.date}`
          const show = r.date === "1716-05" || r.date === "1720-09"
          return interactiveSvgTarget(h, {
            keyId,
            ariaLabel: `Change Paris-Londres ${r.date} : ${formatFr(r.fxLondonD!, 2)} deniers sterling`,
            activeKey: props.interaction.activeKey,
            onInspect: props.interaction.onInspect,
            onActivate: props.interaction.onOpenSource("PRE-004"),
            children: [
              renderGradePoint(h, {
                cx: xOf(r.date),
                cy: yFx(r.fxLondonD!),
                color: CHART_TOKENS.series1,
                grade: r.grade,
                radius: show ? 4.2 : 3.2,
                active: props.interaction.activeKey === keyId
              }),
              show &&
                h.svgText
                  .attrs({
                    x: fmt(r.date === "1720-09" ? xOf(r.date) + 8 : xOf(r.date) + 6),
                    y: fmt(r.date === "1720-09" ? yFx(r.fxLondonD!) + 4 : yFx(r.fxLondonD!) - 8),
                    "text-anchor": "start",
                    fill: CHART_TOKENS.series1,
                    "font-size": "9.5",
                    "font-weight": "650",
                    "font-family": "var(--mono, ui-monospace, monospace)"
                  })
                  .children(`${formatFr(r.fxLondonD!, 1)} pence`)
            ]
          })
        }),

      renderXAxisTicks(h, {
        y: p3T + p3H + 22,
        ticks: [
          { label: "1716", x: xOf("1716-05"), anchor: "start" },
          { label: "1717", x: xOf(1717) },
          { label: "1718", x: xOf(1718) },
          { label: "1719", x: xOf(1719) },
          { label: "1720", x: xOf(1720) },
          { label: "1721", x: xOf("1721-01"), anchor: "end" }
        ]
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 00.3",
    title: props.title,
    question: "Comment la garantie de cours du 5 mars 1720 fait-elle diverger billets, action et change à Londres ?",
    unit: "Livres tournois & pence sterling / écu · Temps continu 1716–1721",
    ariaSummary:
      "Trois panneaux alignés sur temps continu : stock net de billets de 0 à 2 359 millions de livres tournois, action de la Compagnie des Indes jusqu'à 10 025 livres tournois, et chute du change Paris-Londres de 48 à 6 pence sterling par écu de 3 livres.",
    legend: [
      { label: "Billets nets (millions de livres tournois)", color: CHART_TOKENS.series3, kind: "line" },
      { label: "Action Compagnie des Indes (livres tournois)", color: CHART_TOKENS.series2, kind: "line" },
      { label: "Change Paris–Londres (pence sterling / écu)", color: CHART_TOKENS.series1, kind: "line" },
      { label: "Primaire lu (plein)", color: CHART_TOKENS.ink, kind: "dot-solid" },
      { label: "Localisé / secondaire (évidé)", color: CHART_TOKENS.ink, kind: "dot-hollow" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1716-1720-law.csv",
      columns: [
        { header: "Date" },
        { header: "Billets nets (millions de livres)", numeric: true },
        { header: "Action (livres tournois)", numeric: true },
        { header: "Change Londres (pence / écu)", numeric: true },
        { header: "Grade" },
        { header: "Événement", wrap: true }
      ],
      rows: rows.map((r) => [
        r.date,
        formatFr(r.notesNetM, 1),
        r.sharePriceL !== null ? formatIntFr(r.sharePriceL) : "—",
        r.fxLondonD !== null ? formatFr(r.fxLondonD, 2) : "—",
        OBSERVATION_GRADE_LABELS[r.grade],
        r.event
      ])
    }
  })
}

/**
 * Section 4 — La saignée : engagements cumulés de la Caisse d'Escompte sur le Trésor royal
 * sur axe temps continu 1783–1790 (origine 0 stricte).
 */
export const renderD0Section4Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const captureRows = SERIES_CAISSE_ESCOMPTE_1776_1793.filter(
    (r) => r.phase === "Capture" && r.cumTreasuryClaimsM !== null
  )
  const datums: ReadonlyArray<InspectedDatum> = captureRows.map((r) => ({
    key: `d0s4_${r.date}`,
    dateLabel: r.date,
    valuesLabel: `Engagements cumulés : ${formatIntFr(r.cumTreasuryClaimsM!)} millions de livres tournois`,
    grade: r.grade,
    note: r.event,
    sourceId: r.sourceIds[0] ?? "PRE-005"
  }))

  const W = 720
  const H = 275
  const padL = 62
  const padR = 32
  const padT = 38
  const padB = 46
  const plotW = W - padL - padR
  const plotH = H - padT - padB

  const xOf = makeTimeScale(1783.0, 1790.3, padL, plotW)
  const yOf = makeLinearYScale(0, 280, padT, plotH)
  const stepD = buildStepPath(
    captureRows.map((r) => ({ x: xOf(r.date), y: yOf(r.cumTreasuryClaimsM!) }))
  )

  const id = "fig-d0-s4"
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
        title: "Engagements cumulés de la Caisse d'Escompte sur l'État (millions de livres, temps continu 1783–1789)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 70, 140, 210, 280],
        yOf,
        formatTick: (v) => `${v} M`
      }),
      renderVerticalMarker(h, {
        x: xOf("1788-08"),
        yTop: padT,
        yBottom: padT + plotH,
        label: "18 août 1788 : cours forcé",
        color: CHART_TOKENS.series3,
        anchor: "end"
      }),
      h.path.attrs({
        d: stepD,
        fill: "none",
        stroke: CHART_TOKENS.series3,
        "stroke-width": "2.4"
      }),
      ...captureRows.map((r) => {
        const cx = xOf(r.date)
        const cy = yOf(r.cumTreasuryClaimsM!)
        const keyId = `d0s4_${r.date}`
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Caisse d'Escompte ${r.date} : ${formatIntFr(r.cumTreasuryClaimsM!)} millions de livres d'engagements cumulés`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("PRE-005"),
          children: [
            h.line.attrs({
              x1: fmt(cx),
              y1: fmt(cy),
              x2: fmt(cx),
              y2: fmt(yOf(0)),
              stroke: CHART_TOKENS.series3,
              "stroke-width": "1.4",
              opacity: "0.45"
            }),
            renderGradePoint(h, {
              cx,
              cy,
              color: CHART_TOKENS.series3,
              grade: r.grade,
              radius: 5,
              active: props.interaction.activeKey === keyId
            }),
            h.svgText
              .attrs({
                x: fmt(r.date === "1789-12" ? cx - 6 : cx),
                y: fmt(cy - 10),
                "text-anchor": r.date === "1789-12" ? "end" : "middle",
                fill: CHART_TOKENS.ink,
                "font-size": "10",
                "font-weight": "650",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(`${formatIntFr(r.cumTreasuryClaimsM!)} M`)
          ]
        })
      }),
      renderXAxisTicks(h, {
        y: padT + plotH + 22,
        ticks: [1783, 1784, 1785, 1786, 1787, 1788, 1789, 1790].map((yr) => ({
          label: String(yr),
          x: xOf(yr)
        }))
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 00.4",
    title: props.title,
    question: "À quel rythme le Trésor royal absorbe-t-il le bilan de la Caisse d'Escompte entre 1783 et 1789 ?",
    unit: "Millions de livres tournois · Temps continu · Origine 0",
    ariaSummary:
      "Progression chronologique réelle des engagements cumulés de la Caisse d'Escompte sur le Trésor royal : 6 millions en août 1783, 70 millions en février 1787, 95 millions en août 1788, 185 millions en avril 1789 et 265 millions de livres tournois en décembre 1789.",
    legend: [
      { label: "Engagements cumulés (millions de livres tournois)", color: CHART_TOKENS.series3, kind: "line" },
      { label: "Primaire lu (AP t. XV & XIX)", color: CHART_TOKENS.series3, kind: "dot-solid" },
      { label: "Secondaire à vérifier (1783)", color: CHART_TOKENS.series3, kind: "dot-hollow" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1776-1793-caisse-escompte.csv",
      columns: [
        { header: "Date" },
        { header: "Engagements cumulés (millions de livres)", numeric: true },
        { header: "Grade" },
        { header: "Fait documenté", wrap: true }
      ],
      rows: captureRows.map((r) => [
        r.date,
        formatIntFr(r.cumTreasuryClaimsM!),
        OBSERVATION_GRADE_LABELS[r.grade],
        r.event
      ])
    }
  })
}

/**
 * Section 5 — Les assignats et la rente 5 % (1789–1799) en 2 panneaux alignés sur temps continu.
 * Sans double axe linéaire/log et sans mélange plafond/circulation nette.
 */
export const renderD0Section5Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = SERIES_ASSIGNATS_1789_1799
  const assignatRows = rows.filter((r) => r.date <= "1796-02")
  const renteRows = rows.filter((r) => r.rente5PctF !== null)

  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: `d0s5_${r.date}`,
    dateLabel: r.date,
    valuesLabel:
      r.rente5PctF !== null
        ? `Rente 5 % : ${formatFr(r.rente5PctF, 2)} francs pour 100 francs · Émissions figées à ${formatFr(r.cumIssuedBn, 2)} milliards de francs`
        : `100 livres d'assignats = ${formatFr(r.seineValue100l, 2)} livres en métal · Émissions cumulées : ${formatFr(r.cumIssuedBn, 2)} milliards de francs` +
          (r.netCircBn !== null ? ` (en circulation nette : ${formatFr(r.netCircBn, 2)} milliards)` : ""),
    grade: r.grade,
    note: r.event,
    sourceId: r.date <= "1790-09" ? "PRE-006" : r.date >= "1797-01" ? "PRE-008" : "PRE-007"
  }))

  const W = 720
  const H = 395
  const padL = 62
  const padR = 24
  const plotW = W - padL - padR

  const xOf = makeTimeScale(
    dateToDecimalYear("1789-12"),
    dateToDecimalYear("1799-09"),
    padL,
    plotW
  )

  const topT = 42
  const topH = 136
  const botT = 232
  const botH = 118

  const yVal = makeLinearYScale(0, 100, topT, topH)
  const yIss = makeLinearYScale(0, 50, botT, botH)

  const id = "fig-d0-s5"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      // Bande Maximum (oct. 1793 – déc. 1794)
      renderRegimeBand(h, {
        x0: xOf("1793-10"),
        x1: xOf("1794-12"),
        yTop: topT,
        height: topH,
        label: "Maximum",
        tone: "neutral"
      }),
      // Rupture franche : bris des planches (19 févr. 1796) — étiquette à droite pour éviter "Maximum"
      renderVerticalMarker(h, {
        x: xOf("1796-02"),
        yTop: topT,
        yBottom: botT + botH,
        label: "19 févr. 1796 : bris des planches",
        color: CHART_TOKENS.series3,
        anchor: "start",
        level: 0
      }),

      // Panneau A : Valeur métal 100 livres d'assignats (1789–1796) puis Rente 5 % (1797–1799)
      renderPanelTitle(h, {
        x: padL,
        y: 22,
        title: "A. Valeur en métal de 100 livres d'assignats (1789–1796), puis cours de la rente 5 % (1797–1799)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 25, 50, 75, 100],
        yOf: yVal,
        formatTick: (v) => `${v}`
      }),
      renderSegmentedLine(h, {
        points: assignatRows.map((r) => ({
          x: xOf(r.date),
          y: yVal(r.seineValue100l),
          grade: r.grade
        })),
        color: CHART_TOKENS.series1
      }),
      renderSegmentedLine(h, {
        points: renteRows.map((r) => ({
          x: xOf(r.date),
          y: yVal(r.rente5PctF!),
          grade: r.grade
        })),
        color: CHART_TOKENS.series2
      }),
      ...assignatRows.map((r) => {
        const keyId = `d0s5_${r.date}`
        const show = r.date === "1789-12" || r.date === "1793-12" || r.date === "1796-02"
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Assignat ${r.date} : 100 livres valent ${formatFr(r.seineValue100l, 2)} livres métal`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("PRE-007"),
          children: [
            renderGradePoint(h, {
              cx: xOf(r.date),
              cy: yVal(r.seineValue100l),
              color: r.date === "1796-02" ? CHART_TOKENS.series3 : CHART_TOKENS.series1,
              grade: r.grade,
              radius: show ? 4.2 : 2.8,
              active: props.interaction.activeKey === keyId
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(r.date === "1796-02" ? xOf(r.date) - 5 : xOf(r.date)),
                  y: fmt(yVal(r.seineValue100l) - 8),
                  "text-anchor": r.date === "1789-12" ? "start" : r.date === "1796-02" ? "end" : "middle",
                  fill: r.date === "1796-02" ? CHART_TOKENS.series3 : CHART_TOKENS.series1,
                  "font-size": "9.5",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(r.date === "1796-02" ? "0,36 liv." : `${formatFr(r.seineValue100l, 1)} liv.`)
          ]
        })
      }),
      ...renteRows.map((r) => {
        const keyId = `d0s5_${r.date}`
        const show = r.date === "1797-06" || r.date === "1799-09"
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Rente 5 % ${r.date} : ${formatFr(r.rente5PctF!, 2)} francs`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("PRE-008"),
          children: [
            renderGradePoint(h, {
              cx: xOf(r.date),
              cy: yVal(r.rente5PctF!),
              color: CHART_TOKENS.series2,
              grade: r.grade,
              radius: 4.2,
              active: props.interaction.activeKey === keyId
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(xOf(r.date)),
                  y: fmt(yVal(r.rente5PctF!) - 8),
                  "text-anchor": r.date === "1799-09" ? "end" : "middle",
                  fill: CHART_TOKENS.series2,
                  "font-size": "9.5",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(`${formatFr(r.rente5PctF!, 1)} F`)
          ]
        })
      }),

      // Panneau B : Émissions cumulées (monotones croissantes, origine 0) + jalons circulation nette
      renderPanelTitle(h, {
        x: padL,
        y: botT - 14,
        title: "B. Émissions cumulées d'assignats (milliards de francs, origine 0) et circulation nette"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 10, 20, 30, 40, 50],
        yOf: yIss,
        formatTick: (v) => `${v} Md`
      }),
      renderSegmentedLine(h, {
        points: assignatRows.map((r) => ({
          x: xOf(r.date),
          y: yIss(r.cumIssuedBn),
          grade: r.grade
        })),
        color: CHART_TOKENS.series3
      }),
      // Jalons circulation nette distincts (sans polluer la courbe cumulée)
      ...assignatRows
        .filter((r) => r.netCircBn !== null)
        .map((r) =>
          h.circle.attrs({
            cx: fmt(xOf(r.date)),
            cy: fmt(yIss(r.netCircBn!)),
            r: "4",
            fill: CHART_TOKENS.bg,
            stroke: CHART_TOKENS.series4,
            "stroke-width": "2"
          })
        ),
      ...assignatRows.map((r) => {
        const keyId = `d0s5_${r.date}`
        const show = r.date === "1794-12" || r.date === "1796-02"
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Émissions cumulées ${r.date} : ${formatFr(r.cumIssuedBn, 2)} milliards de francs`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("PRE-007"),
          children: [
            renderGradePoint(h, {
              cx: xOf(r.date),
              cy: yIss(r.cumIssuedBn),
              color: CHART_TOKENS.series3,
              grade: r.grade,
              radius: show ? 4.2 : 2.8,
              active: props.interaction.activeKey === keyId
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(r.date === "1796-02" ? xOf(r.date) - 7 : xOf(r.date) - 8),
                  y: fmt(r.date === "1796-02" ? yIss(r.cumIssuedBn) - 7 : yIss(r.cumIssuedBn) - 6),
                  "text-anchor": "end",
                  fill: CHART_TOKENS.series3,
                  "font-size": "9.5",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(`${formatFr(r.cumIssuedBn, 2)} Mds`)
          ]
        })
      }),

      renderXAxisTicks(h, {
        y: botT + botH + 22,
        ticks: [1790, 1791, 1792, 1793, 1794, 1795, 1796, 1797, 1798, 1799].map((yr) => ({
          label: String(yr),
          x: xOf(yr)
        }))
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 00.5",
    title: props.title,
    question: "À quelle vitesse 100 livres d'assignats s'effondrent-elles face aux émissions, puis comment évolue la rente 5 % ?",
    unit: "Livres tournois (pour 100 livres) & milliards de francs · Temps continu",
    ariaSummary:
      "Deux panneaux sur temps continu : valeur métallique de 100 livres d'assignats tombant à 0,36 livre en février 1796 suivie de la rente 5 % de 1797 à 1799, et émissions cumulées strictement croissantes jusqu'à 45,58 milliards de francs.",
    legend: [
      { label: "Valeur métal de 100 livres d'assignats (Seine)", color: CHART_TOKENS.series1, kind: "line" },
      { label: "Cours rente 5 % en francs métal (1797–1799)", color: CHART_TOKENS.series2, kind: "line" },
      { label: "Émissions cumulées (milliards de francs)", color: CHART_TOKENS.series3, kind: "line" },
      { label: "Jalons circulation nette (séparés)", color: CHART_TOKENS.series4, kind: "dot-hollow" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1789-1799-assignats-et-rente.csv",
      columns: [
        { header: "Date" },
        { header: "Cumul émis (milliards F)", numeric: true },
        { header: "Circ. nette (milliards F)", numeric: true },
        { header: "Valeur de 100 livres (Seine)", numeric: true },
        { header: "Rente 5 % (francs)", numeric: true },
        { header: "Événement", wrap: true }
      ],
      rows: rows.map((r) => [
        r.date,
        formatFr(r.cumIssuedBn, 2),
        r.netCircBn !== null ? formatFr(r.netCircBn, 2) : "—",
        r.date <= "1796-02" ? formatFr(r.seineValue100l, 2) : "—",
        r.rente5PctF !== null ? formatFr(r.rente5PctF, 2) : "—",
        r.event
      ])
    }
  })
}

/**
 * Section 6 — Londres, même siècle : Banque d'Angleterre sous Restriction (1793–1821).
 * 3 panneaux alignés sur temps continu, origine 0 stricte (plus de double axe Consols tronqué à 3 %).
 */
export const renderD0Section6Figure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = SERIES_BOE_1793_1821
  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: `d0s6_${r.year}`,
    dateLabel: String(r.year),
    valuesLabel: `Billets : ${formatFr(r.notesM, 2)} millions £ · Encaisse-or : ${formatFr(r.bullionM, 2)} millions £ (couverture ${formatFr(r.coverPct, 1)} %) · Dette : ${formatFr(r.debtM, 1)} millions £ · Rendement Consols 3 % : ${formatFr(r.consolsPct, 2)} %`,
    grade: r.grade,
    note:
      r.year >= 1797 && r.year <= 1821
        ? "Sous Bank Restriction Act (cours forcé britannique 1797–1821)"
        : "Convertibilité métallique avant 1797",
    sourceId: r.sourceIds[0] ?? "BF-027"
  }))

  const W = 720
  const H = 485
  const padL = 62
  const padR = 24
  const plotW = W - padL - padR

  const xOf = makeTimeScale(1793, 1821, padL, plotW)

  const p1T = 40
  const p1H = 114
  const p2T = 196
  const p2H = 104
  const p3T = 342
  const p3H = 98

  const yNotes = makeLinearYScale(0, 36, p1T, p1H)
  const yDebt = makeLinearYScale(0, 950, p2T, p2H)
  const yConsols = makeLinearYScale(0, 7, p3T, p3H)

  const id = "fig-d0-s6"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      renderRegimeBand(h, {
        x0: xOf(1797),
        x1: xOf(1821),
        yTop: p1T,
        height: p1H,
        label: "Bank Restriction Act : 24 ans d'inconvertibilité (1797–1821)",
        tone: "neutral"
      }),
      renderRegimeBand(h, {
        x0: xOf(1797),
        x1: xOf(1821),
        yTop: p2T,
        height: p2H,
        tone: "neutral"
      }),
      renderRegimeBand(h, {
        x0: xOf(1797),
        x1: xOf(1821),
        yTop: p3T,
        height: p3H,
        tone: "neutral"
      }),

      // Panneau A : Billets & Encaisse or
      renderPanelTitle(h, {
        x: padL,
        y: 22,
        title: "A. Billets de la Banque d'Angleterre et encaisse-or (millions de livres sterling, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 10, 20, 30],
        yOf: yNotes,
        formatTick: (v) => `${v} M£`
      }),
      renderSegmentedLine(h, {
        points: rows.map((r) => ({ x: xOf(r.year), y: yNotes(r.notesM), grade: r.grade })),
        color: CHART_TOKENS.series1
      }),
      renderSegmentedLine(h, {
        points: rows.map((r) => ({ x: xOf(r.year), y: yNotes(r.bullionM), grade: r.grade })),
        color: CHART_TOKENS.series2
      }),
      ...rows.map((r) => {
        const keyId = `d0s6_${r.year}`
        const show = r.year === 1797 || r.year === 1815 || r.year === 1821
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `Banque d'Angleterre ${r.year} : billets £${formatFr(r.notesM, 2)} M, or £${formatFr(r.bullionM, 2)} M`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("BF-027"),
          children: [
            renderGradePoint(h, {
              cx: xOf(r.year),
              cy: yNotes(r.notesM),
              color: CHART_TOKENS.series1,
              grade: r.grade,
              radius: show ? 4 : 2.8,
              active: props.interaction.activeKey === keyId
            }),
            renderGradePoint(h, {
              cx: xOf(r.year),
              cy: yNotes(r.bullionM),
              color: CHART_TOKENS.series2,
              grade: r.grade,
              radius: show ? 4 : 2.8,
              active: props.interaction.activeKey === keyId
            }),
            show &&
              h.svgText
                .attrs({
                  x: fmt(xOf(r.year)),
                  y: fmt(yNotes(r.notesM) - 8),
                  "text-anchor": r.year === 1821 ? "end" : "middle",
                  fill: CHART_TOKENS.series1,
                  "font-size": "9.5",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(`£${formatFr(r.notesM, 1)} M`)
          ]
        })
      }),

      // Panneau B : Dette publique UK
      renderPanelTitle(h, {
        x: padL,
        y: p2T - 14,
        title: "B. Dette publique britannique (millions de livres sterling, origine 0)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 300, 600, 900],
        yOf: yDebt,
        formatTick: (v) => `${v} M£`
      }),
      renderSegmentedLine(h, {
        points: rows.map((r) => ({ x: xOf(r.year), y: yDebt(r.debtM), grade: r.grade })),
        color: CHART_TOKENS.series4
      }),
      ...rows
        .filter((r) => r.year === 1793 || r.year === 1815 || r.year === 1821)
        .map((r) =>
          h.svgText
            .attrs({
              x: fmt(xOf(r.year)),
              y: fmt(yDebt(r.debtM) - 8),
              "text-anchor": r.year === 1793 ? "start" : r.year === 1821 ? "end" : "middle",
              fill: CHART_TOKENS.series4,
              "font-size": "9.5",
              "font-weight": "650",
              "font-family": "var(--mono, ui-monospace, monospace)"
            })
            .children(`£${formatIntFr(r.debtM)} M`)
        ),

      // Panneau C : Rendement des Consols 3 % (origine 0 % stricte)
      renderPanelTitle(h, {
        x: padL,
        y: p3T - 14,
        title: "C. Rendement des Consols 3 % (% annuel, origine 0 %)"
      }),
      renderHorizontalGrid(h, {
        x0: padL,
        width: plotW,
        ticks: [0, 2, 4, 6],
        yOf: yConsols,
        formatTick: (v) => `${v} %`
      }),
      renderSegmentedLine(h, {
        points: rows.map((r) => ({ x: xOf(r.year), y: yConsols(r.consolsPct), grade: r.grade })),
        color: CHART_TOKENS.series3
      }),
      ...rows
        .filter((r) => r.year === 1798 || r.year === 1821)
        .map((r) =>
          h.svgText
            .attrs({
              x: fmt(xOf(r.year)),
              y: fmt(yConsols(r.consolsPct) - 7),
              "text-anchor": r.year === 1821 ? "end" : "middle",
              fill: CHART_TOKENS.series3,
              "font-size": "9.5",
              "font-weight": "650",
              "font-family": "var(--mono, ui-monospace, monospace)"
            })
            .children(`${formatFr(r.consolsPct, 2)} %`)
        ),

      renderXAxisTicks(h, {
        y: p3T + p3H + 22,
        ticks: [1793, 1797, 1800, 1805, 1810, 1815, 1819, 1821].map((yr) => ({
          label: String(yr),
          x: xOf(yr)
        }))
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 00.6",
    title: props.title,
    question: "Comment Londres traverse-t-elle 24 ans de cours forcé sans hyperinflation ni défaut souverain ?",
    unit: "Millions de livres sterling (£) & % annuel · Origine 0",
    ariaSummary:
      "Trois panneaux sur temps continu de 1793 à 1821 : billets de la Banque d'Angleterre et encaisse-or, dette publique britannique passant de 272 à 889 millions de livres sterling, et rendement des Consols 3 % contenu entre 4 % et 6 %.",
    legend: [
      { label: "Billets Banque d'Angleterre (millions de livres sterling)", color: CHART_TOKENS.series1, kind: "line" },
      { label: "Encaisse-or (millions de livres sterling)", color: CHART_TOKENS.series2, kind: "line" },
      { label: "Dette publique britannique (millions de livres sterling)", color: CHART_TOKENS.series4, kind: "line" },
      { label: "Rendement des Consols 3 % (% annuel)", color: CHART_TOKENS.series3, kind: "line" },
      { label: "Bank Restriction Act (1797–1821)", color: CHART_TOKENS.zoneNeutral, kind: "zone" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "1793-1821-boe.csv",
      columns: [
        { header: "Année", numeric: true },
        { header: "Billets (millions £)", numeric: true },
        { header: "Encaisse-or (millions £)", numeric: true },
        { header: "Couverture or (%)", numeric: true },
        { header: "Dette publique (millions £)", numeric: true },
        { header: "Rendement Consols (%)", numeric: true }
      ],
      rows: rows.map((r) => [
        String(r.year),
        formatFr(r.notesM, 2),
        formatFr(r.bullionM, 2),
        formatFr(r.coverPct, 1),
        formatFr(r.debtM, 1),
        formatFr(r.consolsPct, 2)
      ])
    }
  })
}

/**
 * Annexe A3 — Biens nationaux (1791–1798) : part réellement payée en métal vs gain réel de l'acheteur (%).
 * Barres empilées à 100 % sur 10 cas représentatifs (dont les 4 calculs directs sur quittances).
 */
export const renderD0BiensNationauxFigure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const featuredIds = new Set([1, 9, 11, 12, 13, 14, 15, 16, 17, 18])
  const rows: ReadonlyArray<BienNationalRow> = BIENS_NATIONAUX.filter((b) =>
    featuredIds.has(b.id)
  )

  const fmtPaid = (v: number) => formatFr(v, v < 3 ? 2 : 1)

  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: `d0a3_${r.id}`,
    dateLabel: `${r.shortLabel} · ${r.date}`,
    valuesLabel: `Payé en métal : ${fmtPaid(r.partPayeePct)} % · Gain réel de l'acheteur : ${r.gainReelLabel} · ${r.multipleLabel}`,
    grade: r.status,
    note: `${r.acquereur} — Prix nominal : ${r.prixNominal} · Valeur métal : ${r.valeurReelle}. ${r.note}`,
    sourceId: "PRE-009"
  }))

  const W = 760
  const rowH = 34
  const padL = 198
  const padR = 178
  const padT = 54
  const padB = 34
  const plotW = W - padL - padR
  const H = padT + rows.length * rowH + padB

  const xPct = (pct: number) => padL + (Math.max(0, Math.min(100, pct)) / 100) * plotW

  const id = "fig-d0-a3"
  const svg = h.svg
    .class("chart-svg", "chart-svg-dense")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      renderPanelTitle(h, {
        x: 12,
        y: 22,
        title: "Part payée en métal et gain réel de l'acheteur (% du prix initial, 1791–1798)",
        subtitle: "★ = calcul direct sur quittances (sommiers des Domaines) · Autres cas : borne haute au cours Seine (gain minimal)"
      }),
      // Grille verticale 0 % - 25 % - 50 % - 75 % - 100 %
      ...[0, 25, 50, 75, 100].map((pct) => {
        const x = xPct(pct)
        return h.g.children(
          h.line.attrs({
            x1: fmt(x),
            x2: fmt(x),
            y1: fmt(padT - 4),
            y2: fmt(padT + rows.length * rowH),
            stroke: pct === 0 || pct === 100 ? CHART_TOKENS.axis : CHART_TOKENS.grid,
            "stroke-width": pct === 0 ? "1.2" : "1",
            ...(pct > 0 && pct < 100 ? { "stroke-dasharray": "2 3" } : {})
          }),
          h.svgText
            .attrs({
              x: fmt(x),
              y: fmt(padT + rows.length * rowH + 18),
              "text-anchor": pct === 0 ? "start" : pct === 100 ? "end" : "middle",
              fill: CHART_TOKENS.muted,
              "font-size": "9.5",
              "font-family": "var(--mono, ui-monospace, monospace)"
            })
            .children(`${pct} %`)
        )
      }),
      ...rows.map((r, idx) => {
        const y = padT + idx * rowH + 5
        const barH = 22
        const paidW = Math.max(2, (r.partPayeePct / 100) * plotW)
        const gainW = Math.max(0, plotW - paidW)
        const keyId = `d0a3_${r.id}`
        const isActive = props.interaction.activeKey === keyId
        return interactiveSvgTarget(h, {
          keyId,
          ariaLabel: `${r.bien} (${r.date}) : ${formatFr(r.partPayeePct, 1)} % payé en métal, gain réel de l'acheteur ${r.gainReelLabel} (${r.multipleLabel})`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("PRE-009"),
          children: [
            // Étiquette du bien à gauche
            h.svgText
              .attrs({
                x: fmt(padL - 8),
                y: fmt(y + 14),
                "text-anchor": "end",
                fill: r.isDirectReceipt ? CHART_TOKENS.ink : CHART_TOKENS.muted,
                "font-size": "10",
                "font-weight": r.isDirectReceipt || isActive ? "650" : "400",
                "font-family": "var(--sans, sans-serif)"
              })
              .children(`${r.isDirectReceipt ? "★ " : ""}${r.shortLabel}`),
            // Segment payé en valeur métal
            h.rect.attrs({
              x: fmt(padL),
              y: fmt(y),
              width: fmt(paidW),
              height: fmt(barH),
              rx: "2",
              fill: CHART_TOKENS.series2,
              opacity: isActive ? "1" : "0.9"
            }),
            // Segment gain réel de l'acheteur (% économisé)
            h.rect.attrs({
              x: fmt(padL + paidW),
              y: fmt(y),
              width: fmt(gainW),
              height: fmt(barH),
              rx: "2",
              fill: CHART_TOKENS.series4,
              opacity: r.isDirectReceipt ? (isActive ? "0.98" : "0.88") : (isActive ? "0.82" : "0.66")
            }),
            // Annotation gain à l'intérieur si barre assez large
            gainW >= 82 &&
              h.svgText
                .attrs({
                  x: fmt(padL + paidW + gainW / 2),
                  y: fmt(y + 14),
                  "text-anchor": "middle",
                  fill: r.isDirectReceipt ? "var(--surface, #ffffff)" : "#ffffff",
                  "font-size": "9.5",
                  "font-weight": "650",
                  "font-family": "var(--mono, ui-monospace, monospace)"
                })
                .children(`Gain ${r.isDirectReceipt ? "" : "≥ "}${formatFr(r.gainReelPct, 1)} %`),
            // Résumé chiffré à droite de la barre
            h.svgText
              .attrs({
                x: fmt(padL + plotW + 8),
                y: fmt(y + 14),
                "text-anchor": "start",
                fill: r.isDirectReceipt ? CHART_TOKENS.series4 : CHART_TOKENS.muted,
                "font-size": "9.5",
                "font-weight": r.isDirectReceipt ? "650" : "500",
                "font-family": "var(--mono, ui-monospace, monospace)"
              })
              .children(
                `Payé ${fmtPaid(r.partPayeePct)} % · Gain ${r.isDirectReceipt ? "" : "≥"}${formatFr(r.gainReelPct, 1)} %`
              )
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 00.7",
    title: props.title,
    question: "Quelle part du prix initial les acheteurs de Biens nationaux économisent-ils réellement grâce à la chute du papier ?",
    unit: "% du prix initial (100 % = part payée en métal + gain réel de l'acheteur)",
    ariaSummary:
      "Barres horizontales comparant la part réellement payée en métal et le gain réel de l'acheteur sur dix ventes de Biens nationaux entre 1791 et 1798 : de 8,5 % minimum en 1791 jusqu'à 80,3 % dans le Cher (1793), 88,2 % à Chaumousey (1796) et 97,0 % à Las Brugues (1795).",
    legend: [
      { label: "Part réellement payée en valeur métal (%)", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Gain réel de l'acheteur (% du prix économisé)", color: CHART_TOKENS.series4, kind: "bar" }
    ],
    dense: true,
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "biens-nationaux-1791-1798.csv",
      csvNote: "Gain réel (%) = 100 % moins la part effectivement payée en valeur métal (les bornes hautes indiquent un gain minimal si l'acheteur a étalé ses annuités).",
      columns: [
        { header: "Date" },
        { header: "Bien" },
        { header: "Part payée (%)", numeric: true },
        { header: "Gain réel acheteur", numeric: true },
        { header: "Équivalent" }
      ],
      rows: rows.map((r) => [
        r.date,
        r.shortLabel,
        `${formatFr(r.partPayeePct, 1)} %`,
        r.gainReelLabel,
        r.multipleLabel
      ])
    }
  })
}
