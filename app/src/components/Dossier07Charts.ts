import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  CHART_TOKENS,
  fmt,
  interactiveSvgTarget,
  renderStandardChartFigure,
  type ChartInteractionHandlers,
  type InspectedDatum
} from "../framework/charts/index.ts"
import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import type { ObservationGrade } from "../generated/series.generated.ts"

interface D7BarRow {
  readonly key: string
  readonly label: string
  readonly sub: string
  readonly value: number
  readonly valueLabel: string
  readonly color: string
  readonly sourceId: string
  readonly grade: ObservationGrade
  readonly dateLabel: string
  readonly note: string
  /** Rendu hachuré pour une estimation (borne basse ou valeur approchée) */
  readonly estimate?: boolean
}

interface D7FigureProps<M> {
  readonly title: string
  readonly caption: string
  readonly sourceIds: ReadonlyArray<string>
  readonly interaction: ChartInteractionHandlers<M>
}

const findDatum = (
  items: ReadonlyArray<InspectedDatum>,
  activeKey: string
): InspectedDatum | undefined => items.find((i) => i.key === activeKey)

const toDatums = (rows: ReadonlyArray<D7BarRow>): ReadonlyArray<InspectedDatum> =>
  rows.map((r) => ({
    key: r.key,
    dateLabel: r.dateLabel,
    valuesLabel: `${r.label} : ${r.valueLabel}`,
    grade: r.grade,
    note: r.note,
    sourceId: r.sourceId
  }))

/**
 * Panneau d'histogramme horizontal à origine 0 stricte, réutilisé par les figures 07.x.
 */
const renderHBarPanel = <M>(
  h: Html.H<M>,
  options: {
    readonly rows: ReadonlyArray<D7BarRow>
    readonly maxValue: number
    readonly ticks: ReadonlyArray<number>
    readonly tickLabel: (tick: number) => string
    readonly x: number
    readonly y: number
    readonly width: number
    readonly labelWidth: number
    readonly rowH: number
    readonly heading?: string
    readonly interaction: ChartInteractionHandlers<M>
  }
): ReadonlyArray<View.Content<M, never>> => {
  const { rows, maxValue, ticks, x, y, width, labelWidth, rowH, interaction } = options
  const padR = 96
  const plotX = x + labelWidth
  const plotW = width - labelWidth - padR
  const headingH = options.heading !== undefined ? 18 : 0
  const top = y + headingH
  const bottom = top + rows.length * rowH
  const scaleX = (v: number) => plotX + (Math.max(0, v) / maxValue) * plotW

  return [
    ...(options.heading !== undefined
      ? [
          h.svgText
            .attrs({
              x: fmt(x),
              y: fmt(y + 10),
              fill: CHART_TOKENS.ink,
              "font-family": "var(--mono)",
              "font-size": "9.5",
              "font-weight": "650"
            })
            .children(options.heading)
        ]
      : []),
    ...ticks.map((tick) => {
      const tx = scaleX(tick)
      return h.g.children(
        h.line.attrs({
          x1: fmt(tx),
          x2: fmt(tx),
          y1: fmt(top - 4),
          y2: fmt(bottom + 4),
          stroke: tick === 0 ? CHART_TOKENS.axis : CHART_TOKENS.grid,
          "stroke-width": tick === 0 ? "1.2" : "1",
          ...(tick > 0 ? { "stroke-dasharray": "3 3" } : {})
        }),
        h.svgText
          .attrs({
            x: fmt(tx),
            y: fmt(bottom + 18),
            "text-anchor": "middle",
            fill: CHART_TOKENS.muted,
            "font-family": "var(--mono)",
            "font-size": "9.5"
          })
          .children(options.tickLabel(tick))
      )
    }),
    ...rows.map((r, i) => {
      const yTop = top + i * rowH
      const barW = Math.max(3, scaleX(r.value) - plotX)
      const active = interaction.activeKey === r.key
      return interactiveSvgTarget(h, {
        keyId: r.key,
        ariaLabel: `${r.label} : ${r.valueLabel}`,
        activeKey: interaction.activeKey,
        onInspect: interaction.onInspect,
        onActivate: interaction.onOpenSource(r.sourceId),
        children: [
          h.svgText
            .attrs({
              x: fmt(plotX - 10),
              y: fmt(yTop + 17),
              "text-anchor": "end",
              fill: CHART_TOKENS.ink,
              "font-family": "var(--sans)",
              "font-size": "10.8",
              "font-weight": active ? "700" : "600"
            })
            .children(r.label),
          h.svgText
            .attrs({
              x: fmt(plotX - 10),
              y: fmt(yTop + 31),
              "text-anchor": "end",
              fill: CHART_TOKENS.muted,
              "font-family": "var(--sans)",
              "font-size": "8.6"
            })
            .children(r.sub.slice(0, 52)),
          h.rect.attrs({
            x: fmt(plotX),
            y: fmt(yTop + 7),
            width: fmt(barW),
            height: "24",
            rx: "2",
            fill: r.color,
            opacity: active ? "0.95" : r.estimate === true ? "0.55" : "0.8",
            ...(r.estimate === true
              ? { stroke: r.color, "stroke-width": "1.2", "stroke-dasharray": "4 3" }
              : {})
          }),
          h.svgText
            .attrs({
              x: fmt(plotX + barW + 8),
              y: fmt(yTop + 23),
              "text-anchor": "start",
              fill: r.color,
              "font-family": "var(--mono)",
              "font-size": "10.5",
              "font-weight": "650"
            })
            .children(r.valueLabel)
        ]
      })
    })
  ]
}

/**
 * Figure 07.1 — Échelle des financements transatlantiques (1946–1967).
 * Échelle linéaire stricte (origine 0) en millions de dollars courants.
 */
export const renderD7FundingScaleFigure = <M>(
  h: Html.H<M>,
  props: D7FigureProps<M>
): View.Content<M, never> => {
  const rows: ReadonlyArray<D7BarRow> = [
    {
      key: "d7fund_eximbank",
      label: "Crédit Eximbank Blum-Byrnes (1946)",
      sub: "Étage commercial · lié aux concessions françaises (clause NAC)",
      value: 650,
      valueLabel: "650 M$",
      color: CHART_TOKENS.series2,
      sourceId: "TRN-002",
      grade: "primaire_lu",
      dateLabel: "28 mai 1946",
      note: "Crédit de l'Export-Import Bank lié par clause de liaison globale à l'ensemble des accords (FRUS 1946, vol. V, doc. 307)."
    },
    {
      key: "d7fund_img",
      label: "Informational Media Guaranty (1re année)",
      sub: "Étage commercial · conversion en dollars des recettes médias",
      value: 15,
      valueLabel: "15 M$/an",
      color: CHART_TOKENS.series3,
      sourceId: "TRN-005",
      grade: "primaire_lu",
      dateLabel: "3 avril 1948",
      note: "Plafond de la première année fixé par la section 111(b)(3) de la loi du Plan Marshall (P.L. 80-472)."
    },
    {
      key: "d7fund_acue",
      label: "Aide américaine via l’ACUE",
      sub: "Étage clandestin · cumul 1949–1960 (borne basse)",
      value: 3,
      valueLabel: "> 3 M$ (cumul)",
      color: CHART_TOKENS.series1,
      sourceId: "TRN-012",
      grade: "mixte",
      dateLabel: "1949–1960",
      note: "Plus de 3 millions de dollars documentés par Aldrich (1997), en majorité d'origine gouvernementale.",
      estimate: true
    },
    {
      key: "d7fund_ccf",
      label: "CCF / Farfield (CIA)",
      sub: "Étage clandestin · volet élites artistiques (Dossier 06)",
      value: 1,
      valueLabel: "~1 M$/an",
      color: CHART_TOKENS.series4,
      sourceId: "ART-008",
      grade: "mixte",
      dateLabel: "1950–1967",
      note: "Ordre de grandeur annuel reconnu par Michael Josselson, interrompu par la directive Johnson du 29 mars 1967 (TRN-011).",
      estimate: true
    }
  ]

  const W = 720
  const rowH = 56
  const H = 26 + rows.length * rowH + 40
  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": "fig-d7-fund-title fig-d7-fund-desc"
    })
    .children(
      ...renderHBarPanel(h, {
        rows,
        maxValue: 650,
        ticks: [0, 100, 200, 300, 400, 500, 600, 650],
        tickLabel: (t) => `${t}`,
        x: 0,
        y: 20,
        width: W,
        labelWidth: 250,
        rowH,
        interaction: props.interaction
      })
    )

  return renderStandardChartFigure(h, {
    id: "fig-d7-fund",
    kicker: "Figure 07.1",
    title: props.title,
    question:
      "Quel poids pèse l'étage clandestin face aux financements commerciaux ouverts de l'après-guerre ?",
    unit: "Millions de dollars courants · Origine 0 stricte",
    ariaSummary:
      "Histogramme horizontal comparant 650 millions de dollars de crédit Eximbank (1946), 15 millions de garantie IMG la première année (1948), plus de 3 millions cumulés de l'ACUE (1949–1960) et environ 1 million par an pour le CCF (1950–1967).",
    legend: [
      { label: "Étage commercial ouvert", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Garantie médias (IMG)", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Clandestin ACUE (estimation)", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Clandestin CCF (estimation)", color: CHART_TOKENS.series4, kind: "bar" }
    ],
    chart: svg,
    inspectedDatum: findDatum(toDatums(rows), props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "transatlantique-budgets-et-cinema-1946-1974.csv",
      columns: [
        { header: "Flux", wrap: true },
        { header: "Période" },
        { header: "Montant", numeric: true },
        { header: "Palier" },
        { header: "Pièce" }
      ],
      rows: rows.map((r) => [r.label, r.dateLabel, r.valueLabel, r.grade, r.sourceId])
    }
  })
}

/**
 * Figure 07.2 — Cinéma franco-américain 1946–1948 : quotas d'écran et assiette de la TSA.
 */
export const renderD7CinemaQuotaFigure = <M>(
  h: Html.H<M>,
  props: D7FigureProps<M>
): View.Content<M, never> => {
  const rows: ReadonlyArray<D7BarRow> = [
    {
      key: "d7cine_1946",
      label: "Quota Blum-Byrnes (mai 1946)",
      sub: "4 semaines sur 13 réservées aux films français",
      value: 30.8,
      valueLabel: "30,8 %",
      color: CHART_TOKENS.series1,
      sourceId: "TRN-002",
      grade: "primaire_lu",
      dateLabel: "28 mai 1946",
      note: "L'annexe cinéma remplace le contingentement de 1936 par un quota d'écran trimestriel ; 9 semaines sur 13 sont ouvertes."
    },
    {
      key: "d7cine_1948",
      label: "Quota renégocié (septembre 1948)",
      sub: "5 semaines sur 13 réservées aux films français",
      value: 38.5,
      valueLabel: "38,5 %",
      color: CHART_TOKENS.series2,
      sourceId: "TRN-003",
      grade: "primaire_lu",
      dateLabel: "Septembre 1948",
      note: "Renégociation de l'annexe après les manifestations professionnelles de janvier 1948."
    },
    {
      key: "d7cine_tsa",
      label: "Assiette de la TSA (loi 48-1474)",
      sub: "Taxe sur toutes les entrées, films américains compris",
      value: 100,
      valueLabel: "100 % des billets",
      color: CHART_TOKENS.series3,
      sourceId: "TRN-003",
      grade: "primaire_lu",
      dateLabel: "23 septembre 1948",
      note: "La taxe spéciale additionnelle est assise sur les recettes de toutes les entrées en salles et finance le CNC (TRN-016)."
    }
  ]

  const W = 720
  const rowH = 56
  const H = 26 + rows.length * rowH + 40
  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": "fig-d7-cine-title fig-d7-cine-desc"
    })
    .children(
      ...renderHBarPanel(h, {
        rows,
        maxValue: 100,
        ticks: [0, 25, 50, 75, 100],
        tickLabel: (t) => `${t} %`,
        x: 0,
        y: 20,
        width: W,
        labelWidth: 250,
        rowH,
        interaction: props.interaction
      })
    )

  return renderStandardChartFigure(h, {
    id: "fig-d7-cine",
    kicker: "Figure 07.2",
    title: props.title,
    question:
      "Quelle part des écrans et des billets la France reprend-elle deux ans après Blum-Byrnes ?",
    unit: "Pourcentage · Origine 0 stricte",
    ariaSummary:
      "Histogramme horizontal : quota d'écran français de 30,8 % en 1946 (4 semaines sur 13), 38,5 % après renégociation en 1948 (5 semaines sur 13) et taxe spéciale additionnelle portant sur 100 % des billets vendus.",
    legend: [
      { label: "Quota 1946", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Quota 1948", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Assiette de la taxe 1948", color: CHART_TOKENS.series3, kind: "bar" }
    ],
    chart: svg,
    inspectedDatum: findDatum(toDatums(rows), props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "transatlantique-budgets-et-cinema-1946-1974.csv",
      columns: [
        { header: "Mesure", wrap: true },
        { header: "Date" },
        { header: "Valeur", numeric: true },
        { header: "Pièce" }
      ],
      rows: rows.map((r) => [r.label, r.dateLabel, r.valueLabel, r.sourceId])
    }
  })
}

/**
 * Figure 07.3 — Guerre du poulet 1962–1974 : effondrement des exportations et représailles.
 * Deux panneaux à origine 0 : millions de dollars (gauche) et pourcentages (droite).
 */
export const renderD7ChickenWarFigure = <M>(
  h: Html.H<M>,
  props: D7FigureProps<M>
): View.Content<M, never> => {
  const exportRows: ReadonlyArray<D7BarRow> = [
    {
      key: "d7chick_1962",
      label: "Vers la RFA (1962)",
      sub: "Avant le Règlement 22 de la PAC",
      value: 30.7,
      valueLabel: "30,7 M$",
      color: CHART_TOKENS.series2,
      sourceId: "TRN-018",
      grade: "mixte",
      dateLabel: "1962",
      note: "Exportations américaines de poulets de chair vers l'Allemagne de l'Ouest (Cato Institute, 2003)."
    },
    {
      key: "d7chick_1974",
      label: "Vers toute la CEE (1974)",
      sub: "Après triplement du tarif (-98 %)",
      value: 0.572,
      valueLabel: "0,572 M$",
      color: CHART_TOKENS.series1,
      sourceId: "TRN-018",
      grade: "mixte",
      dateLabel: "1974",
      note: "Effondrement de 98 % malgré la surtaxe américaine de 1963."
    }
  ]
  const retaliationRows: ReadonlyArray<D7BarRow> = [
    {
      key: "d7chick_surtax",
      label: "Surtaxe Proclamation 3564",
      sub: "Utilitaires légers, cognac, fécule",
      value: 25,
      valueLabel: "25 %",
      color: CHART_TOKENS.series3,
      sourceId: "TRN-010",
      grade: "primaire_lu",
      dateLabel: "4 décembre 1963",
      note: "Suspension de concessions tarifaires signée par Lyndon B. Johnson (77 Stat. 1035)."
    },
    {
      key: "d7chick_share",
      label: "Part CEE des produits visés",
      sub: "Valeur importée en 1962",
      value: 94,
      valueLabel: "94 %",
      color: CHART_TOKENS.series4,
      sourceId: "TRN-018",
      grade: "mixte",
      dateLabel: "1962",
      note: "Environ 94 % de la valeur importée des produits de la liste finale provenait de pays de la CEE."
    }
  ]

  const W = 760
  const rowH = 56
  const panelW = 370
  const H = 20 + 18 + 2 * rowH + 40
  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": "fig-d7-chicken-title fig-d7-chicken-desc"
    })
    .children(
      ...renderHBarPanel(h, {
        rows: exportRows,
        maxValue: 32,
        ticks: [0, 10, 20, 30],
        tickLabel: (t) => `${t} M$`,
        x: 0,
        y: 12,
        width: panelW,
        labelWidth: 150,
        rowH,
        heading: "Exportations US de volaille",
        interaction: props.interaction
      }),
      ...renderHBarPanel(h, {
        rows: retaliationRows,
        maxValue: 100,
        ticks: [0, 50, 100],
        tickLabel: (t) => `${t} %`,
        x: W - panelW,
        y: 12,
        width: panelW,
        labelWidth: 150,
        rowH,
        heading: "Représailles de 1963",
        interaction: props.interaction
      })
    )

  const allRows = [...exportRows, ...retaliationRows]
  return renderStandardChartFigure(h, {
    id: "fig-d7-chicken",
    kicker: "Figure 07.3",
    title: props.title,
    question:
      "Une Communauté soumise à Washington aurait-elle fait chuter de 98 % les exportations américaines de volaille ?",
    unit: "Millions de dollars courants (gauche) · Pourcentage (droite) · Origine 0",
    ariaSummary:
      "Deux panneaux : exportations américaines de volaille passant de 30,7 millions de dollars vers la RFA en 1962 à 0,572 million vers toute la CEE en 1974, et représailles américaines de 1963 avec une surtaxe de 25 % sur des produits venus à 94 % de la CEE.",
    legend: [
      { label: "Exportations 1962", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Exportations 1974", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Surtaxe US", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Part CEE visée", color: CHART_TOKENS.series4, kind: "bar" }
    ],
    chart: svg,
    inspectedDatum: findDatum(toDatums(allRows), props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "transatlantique-budgets-et-cinema-1946-1974.csv",
      columns: [
        { header: "Indicateur", wrap: true },
        { header: "Date" },
        { header: "Valeur", numeric: true },
        { header: "Palier" },
        { header: "Pièce" }
      ],
      rows: allRows.map((r) => [r.label, r.dateLabel, r.valueLabel, r.grade, r.sourceId])
    }
  })
}

/**
 * Figure 07.4 — Deux périmètres emboîtés, pas deux exercices consécutifs.
 */
export const renderD7AcueShareFigure = <M>(
  h: Html.H<M>,
  props: D7FigureProps<M>
): View.Content<M, never> => {
  const amounts = EPISTEMIC_REPORTS["07-architecture-transatlantique"]?.influence
    ?.find((item) => item.claimId === "CL-05")?.rebattet
  if (!amounts) throw new Error("Calcul de Rebattet absent du rapport ACUE")
  const pounds = (value: number) => `${value.toLocaleString("fr-FR")} £`
  const shareLabel = (tenths: number) => `≈ ${(tenths / 10).toLocaleString("fr-FR")} %`
  const periods = [
    {
      key: "d7acue_1945",
      label: "1945 – début 1953",
      sub: "Dépenses de la période",
      base: amounts.spending,
      share: amounts.shareTenths / 10,
      shareLabel: shareLabel(amounts.shareTenths),
      note: "Rebattet, cité par Aldrich, p. 214 : fonds venus des États-Unis, toutes origines confondues."
    },
    {
      key: "d7acue_1948",
      label: "Fin 1948 – début 1953",
      sub: "Après retrait des fonds antérieurs",
      base: amounts.adjustedSpending,
      share: amounts.adjustedShareTenths / 10,
      shareLabel: shareLabel(amounts.adjustedShareTenths),
      note: `Aldrich retranche environ ${pounds(amounts.priorFunds)} de fonds européens antérieurs. Le montant américain ne change pas.`
    }
  ] as const

  const datums: ReadonlyArray<InspectedDatum> = periods.map((p) => ({
    key: p.key,
    dateLabel: p.label,
    valuesLabel: `${pounds(amounts.usFunds)} / ${pounds(p.base)} ${p.shareLabel}`,
    grade: "mixte",
    note: p.note,
    sourceId: "TRN-012"
  }))

  const W = 720
  const padL = 180
  const padR = 40
  const plotW = W - padL - padR
  const rowH = 62
  const top = 26
  const H = top + periods.length * rowH + 40
  const scaleX = (v: number) => padL + (v / 100) * plotW

  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": "fig-d7-acue-title fig-d7-acue-desc"
    })
    .children(
      ...[0, 25, 50, 75, 100].map((tick) =>
        h.g.children(
          h.line.attrs({
            x1: fmt(scaleX(tick)),
            x2: fmt(scaleX(tick)),
            y1: String(top - 6),
            y2: fmt(top + periods.length * rowH + 2),
            stroke: tick === 0 || tick === 50 ? CHART_TOKENS.axis : CHART_TOKENS.grid,
            "stroke-width": tick === 50 ? "1.4" : "1",
            ...(tick > 0 && tick !== 50 ? { "stroke-dasharray": "3 3" } : {})
          }),
          h.svgText
            .attrs({
              x: fmt(scaleX(tick)),
              y: fmt(H - 12),
              "text-anchor": "middle",
              fill: CHART_TOKENS.muted,
              "font-family": "var(--mono)",
              "font-size": "9.5"
            })
            .children(`${tick} %`)
        )
      ),
      ...periods.map((p, i) => {
        const yTop = top + i * rowH
        const active = props.interaction.activeKey === p.key
        return interactiveSvgTarget(h, {
          keyId: p.key,
          ariaLabel: `${p.label} : fonds américains ${p.shareLabel}`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("TRN-012"),
          children: [
            h.svgText
              .attrs({
                x: String(padL - 10),
                y: fmt(yTop + 20),
                "text-anchor": "end",
                fill: CHART_TOKENS.ink,
                "font-family": "var(--sans)",
                "font-size": "11",
                "font-weight": active ? "700" : "600"
              })
              .children(p.label),
            h.svgText
              .attrs({
                x: String(padL - 10),
                y: fmt(yTop + 34),
                "text-anchor": "end",
                fill: CHART_TOKENS.muted,
                "font-family": "var(--sans)",
                "font-size": "8.6"
              })
              .children(p.sub),
            h.rect.attrs({
              x: String(padL),
              y: fmt(yTop + 8),
              width: fmt(scaleX(p.share) - padL),
              height: "30",
              fill: CHART_TOKENS.series1,
              opacity: active ? "0.95" : "0.78",
              stroke: CHART_TOKENS.series1,
              "stroke-width": "1.2",
              "stroke-dasharray": "6 3"
            }),
            h.rect.attrs({
              x: fmt(scaleX(p.share)),
              y: fmt(yTop + 8),
              width: fmt(scaleX(100) - scaleX(p.share)),
              height: "30",
              fill: CHART_TOKENS.zoneNeutral,
              stroke: CHART_TOKENS.grid,
              "stroke-width": "1"
            }),
            h.svgText
              .attrs({
                x: fmt(padL + 10),
                y: fmt(yTop + 28),
                fill: CHART_TOKENS.surface,
                "font-family": "var(--mono)",
                "font-size": "11",
                "font-weight": "700"
              })
              .children(`É.-U. ${p.shareLabel}`),
            h.svgText
              .attrs({
                x: fmt(scaleX(100) - 10),
                y: fmt(yTop + 28),
                "text-anchor": "end",
                fill: CHART_TOKENS.muted,
                "font-family": "var(--mono)",
                "font-size": "10"
              })
              .children("Autres ressources")
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id: "fig-d7-acue",
    kicker: "Figure 07.4",
    title: props.title,
    question:
      "Pourquoi la part américaine change-t-elle quand on change la date de départ ?",
    unit: "Montants approximatifs en livres sterling · Deux périodes qui se recouvrent",
    ariaSummary:
      periods.map((p) => `${p.label} : ${pounds(amounts.usFunds)} sur ${pounds(p.base)}, ${p.shareLabel}.`).join(" "),
    legend: [
      { label: "Fonds américains (Rebattet cité par Aldrich)", color: CHART_TOKENS.series1, kind: "dashed" },
      { label: "Autres ressources du Mouvement", color: CHART_TOKENS.zoneNeutral, kind: "zone" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      columns: [
        { header: "Période" },
        { header: "Fonds américains", numeric: true },
        { header: "Base retenue", numeric: true },
        { header: "Part estimée", numeric: true },
        { header: "Pièce" }
      ],
      rows: periods.map((p) => [p.label, pounds(amounts.usFunds), pounds(p.base), p.shareLabel, "TRN-012 · p. 214"])
    }
  })
}
