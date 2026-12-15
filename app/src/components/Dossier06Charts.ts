import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  CHART_TOKENS,
  fmt,
  formatFr,
  formatIntFr,
  interactiveSvgTarget,
  renderStandardChartFigure,
  type ChartInteractionHandlers,
  type InspectedDatum
} from "../framework/charts/index.ts"

const findDatum = (
  items: ReadonlyArray<InspectedDatum>,
  activeKey: string
): InspectedDatum | undefined => items.find((i) => i.key === activeKey)

/**
 * Figure 06.1 / 06.2 — Comparaison des financements américains documentés (1935–1967)
 * Échelle linéaire stricte (origine 0) en millions de dollars courants.
 */
export const renderD6BudgetsFigure = <M>(
  h: Html.H<M>,
  props: {
    readonly figureId: string
    readonly kicker: string
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = [
    {
      key: `${props.figureId}_wpa`,
      label: "New Deal · WPA-FAP (1935–1943)",
      sub: "5 300 artistes salariés au pic · Pollock ~7 800 $ sur 8 ans",
      valueM: 35,
      valueLabel: "35,0 M$",
      color: CHART_TOKENS.series2,
      sourceId: "ART-003",
      grade: "primaire_lu" as const,
      dateLabel: "1935–1943",
      note: "Programme civil fédéral du New Deal (McKinzie 1975 ; dossier Pollock MoMA/O'Connor 1967)."
    },
    {
      key: `${props.figureId}_ccf`,
      label: "CCF / Farfield (CIA, 1950–1967)",
      sub: "Budget annuel estimé tous arts & revues confondus (part arts plastiques non ouverte)",
      valueM: 1.0,
      valueLabel: "~1,0 M$/an",
      color: CHART_TOKENS.series1,
      sourceId: "ART-008",
      grade: "mixte" as const,
      dateLabel: "1950–1967",
      note: "Financement clandestin CIA via fondations-écrans (Farfield), interrompu le 29 mars 1967 (ART-011)."
    },
    {
      key: `${props.figureId}_moma`,
      label: "MoMA International Program (1952–1957)",
      sub: "Dotation quinquennale du Rockefeller Brothers Fund (tournées en Europe)",
      valueM: 0.625,
      valueLabel: "0,625 M$ (5 ans)",
      color: CHART_TOKENS.series3,
      sourceId: "ART-009",
      grade: "primaire_lu" as const,
      dateLabel: "1952–1957",
      note: "Financement philanthropique Rockefeller permettant au MoMA d'exporter l'abstraction en Europe."
    },
    {
      key: `${props.figureId}_advancing`,
      label: "Liquidation Advancing American Art (1948)",
      sub: "117 tableaux fédéraux bradés comme surplus de guerre (achetés 49 000 $ en 1946)",
      valueM: 0.005544,
      valueLabel: "0,0055 M$ (5 544 $)",
      color: CHART_TOKENS.muted,
      sourceId: "ART-005",
      grade: "primaire_lu" as const,
      dateLabel: "1948",
      note: "Vente de liquidation par la War Assets Administration après le rappel exigé par le Congrès."
    }
  ] as const

  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: r.key,
    dateLabel: r.dateLabel,
    valuesLabel: `${r.label} : ${r.valueLabel}`,
    grade: r.grade,
    note: r.note,
    sourceId: r.sourceId
  }))

  const W = 720
  const rowH = 56
  const padT = 26
  const padL = 235
  const padR = 118
  const padB = 34
  const plotW = W - padL - padR
  const H = padT + rows.length * rowH + padB
  const maxVal = 35

  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${props.figureId}-title ${props.figureId}-desc`
    })
    .children(
      ...[0, 10, 20, 30, 35].map((tick) => {
        const x = padL + (tick / maxVal) * plotW
        return h.g.children(
          h.line.attrs({
            x1: fmt(x),
            x2: fmt(x),
            y1: String(padT - 6),
            y2: String(H - padB + 4),
            stroke: tick === 0 ? CHART_TOKENS.axis : CHART_TOKENS.grid,
            "stroke-width": tick === 0 ? "1.2" : "1",
            ...(tick > 0 ? { "stroke-dasharray": "3 3" } : {})
          }),
          h.svgText
            .attrs({
              x: fmt(x),
              y: String(H - 10),
              "text-anchor": "middle",
              fill: CHART_TOKENS.muted,
              "font-family": "var(--mono)",
              "font-size": "9.5"
            })
            .children(`${tick} M$`)
        )
      }),
      ...rows.map((r, i) => {
        const yTop = padT + i * rowH
        const barW = Math.max(4, (r.valueM / maxVal) * plotW)
        const active = props.interaction.activeKey === r.key
        return interactiveSvgTarget(h, {
          keyId: r.key,
          ariaLabel: `${r.label} : ${r.valueLabel}`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource(r.sourceId),
          children: [
            h.svgText
              .attrs({
                x: String(padL - 10),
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
                x: String(padL - 10),
                y: fmt(yTop + 31),
                "text-anchor": "end",
                fill: CHART_TOKENS.muted,
                "font-family": "var(--sans)",
                "font-size": "8.6"
              })
              .children(r.sub.slice(0, 46)),
            h.rect.attrs({
              x: String(padL),
              y: fmt(yTop + 7),
              width: fmt(barW),
              height: "24",
              rx: "2",
              fill: r.color,
              opacity: active ? "0.95" : "0.78"
            }),
            h.svgText
              .attrs({
                x: fmt(padL + barW + 8),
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
    )

  return renderStandardChartFigure(h, {
    id: props.figureId,
    kicker: props.kicker,
    title: props.title,
    question: "Quel poids réel pèse le New Deal civil face aux programmes de guerre froide et au fiasco de 1948 ?",
    unit: "Millions de dollars courants · Origine 0 stricte",
    ariaSummary:
      "Histogramme horizontal comparant 35 millions de dollars pour le New Deal WPA-FAP (1935–1943), environ 1 million de dollars par an pour le CCF (1950–1967), 0,625 million sur cinq ans pour le MoMA International Program (1952–1957) et 5 544 dollars pour la liquidation d'Advancing American Art (1948).",
    legend: [
      { label: "New Deal civil (WPA-FAP)", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Flux clandestin CIA / CCF", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Philanthropie Rockefeller / MoMA", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Liquidation surplus 1948", color: CHART_TOKENS.muted, kind: "bar" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "art-moderne-ventes-et-budget-1935-1973.csv",
      columns: [
        { header: "Programme / opération", wrap: true },
        { header: "Période" },
        { header: "Montant", numeric: true },
        { header: "Pièce" }
      ],
      rows: rows.map((r) => [r.label, r.dateLabel, r.valueLabel, r.sourceId])
    }
  })
}

/**
 * Figure 06.3 — Mécanique fiscale IRC § 170 (toile achetée 5 000 $, réévaluée 50 000 $, donnée au musée)
 * Compare l'économie d'impôt du collectionneur (91 %, 70 %, 37 %) face à l'artiste vivant après 1969.
 */
export const renderD6TaxLeverFigure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const rows = [
    {
      key: "d6tax_91",
      label: "Collectionneur · années 1950 (taux 91 %)",
      sub: "Déduction 50 000 $ FMV, 0 $ sur plus-value (× 9,1 la mise)",
      saving: 45500,
      color: CHART_TOKENS.series1,
      sourceId: "ART-016",
      dateLabel: "1950–1963",
      note: "Au taux marginal de 91 %, donner une toile achetée 5 000 $ et estimée 50 000 $ économise 45 500 $ d'impôt."
    },
    {
      key: "d6tax_70",
      label: "Collectionneur · années 1970 (taux 70 %)",
      sub: "Déduction 50 000 $ FMV, 0 $ sur plus-value (× 7,0 la mise)",
      saving: 35000,
      color: CHART_TOKENS.series2,
      sourceId: "ART-016",
      dateLabel: "1965–1981",
      note: "Après la baisse du taux marginal supérieur à 70 %, l'avantage fiscal reste égal à sept fois la mise."
    },
    {
      key: "d6tax_37",
      label: "Collectionneur · régime actuel (taux 37 %)",
      sub: "Déduction 50 000 $ FMV toujours maintenue (× 3,7 la mise)",
      saving: 18500,
      color: CHART_TOKENS.series3,
      sourceId: "ART-016",
      dateLabel: "Régime actuel",
      note: "Même au taux marginal fédéral de 37 %, le don d'une œuvre réévaluée rapporte 18 500 $ d'économie d'impôt."
    },
    {
      key: "d6tax_artist",
      label: "Artiste vivant après 1969 (§ 170(e)(1)(A))",
      sub: "Déduction limitée aux matériaux (ex. 500 $ × 37 %)",
      saving: 185,
      color: CHART_TOKENS.muted,
      sourceId: "ART-016",
      dateLabel: "Depuis 1969",
      note: "Le Tax Reform Act de 1969 prive les artistes de la déduction à la valeur de marché pour leurs propres œuvres."
    }
  ] as const

  const datums: ReadonlyArray<InspectedDatum> = rows.map((r) => ({
    key: r.key,
    dateLabel: r.dateLabel,
    valuesLabel: `Économie d'impôt : ${formatIntFr(r.saving)} $ (pour 5 000 $ payés à l'achat)`,
    grade: "primaire_lu",
    note: r.note,
    sourceId: r.sourceId
  }))

  const W = 720
  const rowH = 56
  const padT = 26
  const padL = 250
  const padR = 100
  const padB = 34
  const plotW = W - padL - padR
  const H = padT + rows.length * rowH + padB
  const maxVal = 50000
  const xCost = padL + (5000 / maxVal) * plotW

  const id = "fig-d6-s4"
  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      ...[0, 10000, 20000, 30000, 40000, 50000].map((tick) => {
        const x = padL + (tick / maxVal) * plotW
        return h.g.children(
          h.line.attrs({
            x1: fmt(x),
            x2: fmt(x),
            y1: String(padT - 6),
            y2: String(H - padB + 4),
            stroke: tick === 0 ? CHART_TOKENS.axis : CHART_TOKENS.grid,
            "stroke-width": tick === 0 ? "1.2" : "1",
            ...(tick > 0 ? { "stroke-dasharray": "3 3" } : {})
          }),
          h.svgText
            .attrs({
              x: fmt(x),
              y: String(H - 10),
              "text-anchor": "middle",
              fill: CHART_TOKENS.muted,
              "font-family": "var(--mono)",
              "font-size": "9.5"
            })
            .children(`${formatIntFr(tick / 1000)} k$`)
        )
      }),
      // Repère vertical : prix d'achat initial (5 000 $)
      h.line.attrs({
        x1: fmt(xCost),
        x2: fmt(xCost),
        y1: String(padT - 8),
        y2: String(H - padB + 4),
        stroke: CHART_TOKENS.series4,
        "stroke-width": "1.6",
        "stroke-dasharray": "4 3"
      }),
      h.svgText
        .attrs({
          x: fmt(xCost + 4),
          y: String(padT - 10),
          "text-anchor": "start",
          fill: CHART_TOKENS.series4,
          "font-family": "var(--mono)",
          "font-size": "9",
          "font-weight": "650"
        })
        .children("Mise initiale : 5 000 $"),
      ...rows.map((r, i) => {
        const yTop = padT + i * rowH
        const barW = Math.max(4, (r.saving / maxVal) * plotW)
        const active = props.interaction.activeKey === r.key
        return interactiveSvgTarget(h, {
          keyId: r.key,
          ariaLabel: `${r.label} : ${formatIntFr(r.saving)} dollars d'économie fiscale`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource(r.sourceId),
          children: [
            h.svgText
              .attrs({
                x: String(padL - 10),
                y: fmt(yTop + 17),
                "text-anchor": "end",
                fill: CHART_TOKENS.ink,
                "font-family": "var(--sans)",
                "font-size": "10.6",
                "font-weight": active ? "700" : "600"
              })
              .children(r.label),
            h.svgText
              .attrs({
                x: String(padL - 10),
                y: fmt(yTop + 31),
                "text-anchor": "end",
                fill: CHART_TOKENS.muted,
                "font-family": "var(--sans)",
                "font-size": "8.6"
              })
              .children(r.sub),
            h.rect.attrs({
              x: String(padL),
              y: fmt(yTop + 7),
              width: fmt(barW),
              height: "24",
              rx: "2",
              fill: r.color,
              opacity: active ? "0.95" : "0.78"
            }),
            h.svgText
              .attrs({
                x: fmt(padL + barW + 8),
                y: fmt(yTop + 23),
                "text-anchor": "start",
                fill: r.color,
                "font-family": "var(--mono)",
                "font-size": "10.5",
                "font-weight": "650"
              })
              .children(`${formatIntFr(r.saving)} $`)
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 06.3",
    title: props.title,
    question: "Pourquoi un don au musée rapporte-t-il au collectionneur beaucoup plus que le prix payé — mais rien à l'artiste vivant ?",
    unit: "Économie d'impôt en dollars · Exemple normé (achat 5 k$, FMV 50 k$)",
    ariaSummary:
      "Simulation fiscale IRC § 170 pour une œuvre achetée 5 000 dollars et estimée 50 000 dollars : économie d'impôt de 45 500 dollars au taux marginal de 91 %, 35 000 dollars à 70 %, 18 500 dollars à 37 %, contre 185 dollars pour un artiste vivant donnant sa propre œuvre depuis 1969.",
    legend: [
      { label: "Années 1950 (91 %)", color: CHART_TOKENS.series1, kind: "bar" },
      { label: "Années 1970 (70 %)", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Régime actuel (37 %)", color: CHART_TOKENS.series3, kind: "bar" },
      { label: "Mise d'achat initiale (5 000 $)", color: CHART_TOKENS.series4, kind: "line" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "IRC § 170 (P.L. 65-50 & Tax Reform Act 1969)",
      columns: [
        { header: "Profil de donateur", wrap: true },
        { header: "Base déductible", numeric: true },
        { header: "Économie d'impôt", numeric: true },
        { header: "Multiple / mise" }
      ],
      rows: [
        ["Collectionneur (taux 91 %, années 1950)", "50 000 $", "45 500 $", "× 9,1"],
        ["Collectionneur (taux 70 %, années 1970)", "50 000 $", "35 000 $", "× 7,0"],
        ["Collectionneur (taux 37 %, actuel)", "50 000 $", "18 500 $", "× 3,7"],
        ["Artiste vivant après 1969 (matériaux 500 $)", "500 $", "185 $", "× 0,04"]
      ]
    }
  })
}

/**
 * Figure 06.4 — La vente Robert & Ethel Scull (18 octobre 1973) :
 * Comparaison prix d'achat initial contre adjudication chez Sotheby Parke Bernet.
 */
export const renderD6ScullFigure = <M>(
  h: Html.H<M>,
  props: {
    readonly title: string
    readonly caption: string
    readonly sourceIds: ReadonlyArray<string>
    readonly interaction: ChartInteractionHandlers<M>
  }
): View.Content<M, never> => {
  const lots = [
    {
      key: "d6scull_johns",
      label: "Jasper Johns · Double White Map",
      buyK: 10,
      sellK: 240,
      multiple: "× 24",
      note: "Acheté 10 000 $, adjugé 240 000 $ le 18 octobre 1973 chez Sotheby Parke Bernet."
    },
    {
      key: "d6scull_rausch",
      label: "Robert Rauschenberg · Thaw (1958)",
      buyK: 0.9,
      sellK: 85,
      multiple: "× 94,4",
      note: "Acheté 900 $ en 1958, adjugé 85 000 $ le 18 octobre 1973 : déclenche l'altercation filmée entre Rauschenberg et Scull."
    }
  ] as const

  const datums: ReadonlyArray<InspectedDatum> = lots.map((l) => ({
    key: l.key,
    dateLabel: "18 oct. 1973",
    valuesLabel: `${l.label} : achat ${formatFr(l.buyK, 1)} k$ -> enchère ${formatIntFr(l.sellK)} k$ (${l.multiple})`,
    grade: "primaire_lu",
    note: l.note,
    sourceId: "ART-017"
  }))

  const W = 720
  const rowH = 74
  const padT = 28
  const padL = 225
  const padR = 110
  const padB = 34
  const plotW = W - padL - padR
  const H = padT + lots.length * rowH + padB
  const maxK = 250

  const id = "fig-d6-s5"
  const svg = h.svg
    .class("chart-svg")
    .attrs({
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-labelledby": `${id}-title ${id}-desc`
    })
    .children(
      ...[0, 50, 100, 150, 200, 250].map((tick) => {
        const x = padL + (tick / maxK) * plotW
        return h.g.children(
          h.line.attrs({
            x1: fmt(x),
            x2: fmt(x),
            y1: String(padT - 6),
            y2: String(H - padB + 4),
            stroke: tick === 0 ? CHART_TOKENS.axis : CHART_TOKENS.grid,
            "stroke-width": tick === 0 ? "1.2" : "1",
            ...(tick > 0 ? { "stroke-dasharray": "3 3" } : {})
          }),
          h.svgText
            .attrs({
              x: fmt(x),
              y: String(H - 10),
              "text-anchor": "middle",
              fill: CHART_TOKENS.muted,
              "font-family": "var(--mono)",
              "font-size": "9.5"
            })
            .children(`${tick} k$`)
        )
      }),
      ...lots.map((l, i) => {
        const yTop = padT + i * rowH
        const buyW = Math.max(4, (l.buyK / maxK) * plotW)
        const sellW = Math.max(4, (l.sellK / maxK) * plotW)
        const active = props.interaction.activeKey === l.key
        return interactiveSvgTarget(h, {
          keyId: l.key,
          ariaLabel: `${l.label} : de ${formatFr(l.buyK, 1)} k$ à ${l.sellK} k$ (${l.multiple})`,
          activeKey: props.interaction.activeKey,
          onInspect: props.interaction.onInspect,
          onActivate: props.interaction.onOpenSource("ART-017"),
          children: [
            h.svgText
              .attrs({
                x: String(padL - 10),
                y: fmt(yTop + 26),
                "text-anchor": "end",
                fill: CHART_TOKENS.ink,
                "font-family": "var(--sans)",
                "font-size": "11",
                "font-weight": active ? "700" : "600"
              })
              .children(l.label),
            h.svgText
              .attrs({
                x: String(padL - 10),
                y: fmt(yTop + 42),
                "text-anchor": "end",
                fill: CHART_TOKENS.series1,
                "font-family": "var(--mono)",
                "font-size": "9.5",
                "font-weight": "650"
              })
              .children(`Multiple : ${l.multiple}`),
            // Barre achat initial
            h.rect.attrs({
              x: String(padL),
              y: fmt(yTop + 8),
              width: fmt(buyW),
              height: "18",
              rx: "2",
              fill: CHART_TOKENS.series2,
              opacity: "0.85"
            }),
            h.svgText
              .attrs({
                x: fmt(padL + buyW + 7),
                y: fmt(yTop + 21),
                "text-anchor": "start",
                fill: CHART_TOKENS.series2,
                "font-family": "var(--mono)",
                "font-size": "9.5"
              })
              .children(`Achat : ${formatFr(l.buyK, 1)} k$`),
            // Barre adjudication 1973
            h.rect.attrs({
              x: String(padL),
              y: fmt(yTop + 31),
              width: fmt(sellW),
              height: "22",
              rx: "2",
              fill: CHART_TOKENS.series1,
              opacity: active ? "0.98" : "0.82"
            }),
            h.svgText
              .attrs({
                x: fmt(padL + sellW + 7),
                y: fmt(yTop + 46),
                "text-anchor": "start",
                fill: CHART_TOKENS.series1,
                "font-family": "var(--mono)",
                "font-size": "10.5",
                "font-weight": "650"
              })
              .children(`1973 : ${formatIntFr(l.sellK)} k$`)
          ]
        })
      })
    )

  return renderStandardChartFigure(h, {
    id,
    kicker: "Figure 06.4",
    title: props.title,
    question: "Comment la vente Scull du 18 octobre 1973 prouve-t-elle que l'art d'artistes vivants devient un actif spéculatif ?",
    unit: "Milliers de dollars courants · Origine 0 stricte",
    ariaSummary:
      "Comparaison des prix d'achat et d'adjudication lors de la vente Scull du 18 octobre 1973 : Jasper Johns Double White Map passe de 10 000 à 240 000 dollars (× 24) et Robert Rauschenberg Thaw passe de 900 à 85 000 dollars (× 94,4).",
    legend: [
      { label: "Prix d'achat initial par Robert Scull", color: CHART_TOKENS.series2, kind: "bar" },
      { label: "Adjudication Sotheby Parke Bernet (18 oct. 1973)", color: CHART_TOKENS.series1, kind: "bar" }
    ],
    chart: svg,
    inspectedDatum: findDatum(datums, props.interaction.activeKey),
    caption: props.caption,
    sourceIds: props.sourceIds,
    onOpenSource: props.interaction.onOpenSource,
    dataTable: {
      csvFile: "art-moderne-ventes-et-budget-1935-1973.csv",
      columns: [
        { header: "Œuvre", wrap: true },
        { header: "Achat initial", numeric: true },
        { header: "Enchère 18 oct. 1973", numeric: true },
        { header: "Multiple", numeric: true }
      ],
      rows: [
        ["Jasper Johns · Double White Map", "10 000 $", "240 000 $", "× 24"],
        ["Robert Rauschenberg · Thaw (1958)", "900 $", "85 000 $", "× 94,4"],
        ["Total de la vente Scull (50 lots)", "—", "2 242 900 $", "—"]
      ]
    }
  })
}
