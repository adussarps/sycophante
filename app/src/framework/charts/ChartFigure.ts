import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import { SourceChipRow } from "../../components/SourceChips.ts"
import { renderDataDrawer, type ChartDataTableSpec } from "./DataDrawer.ts"
import { renderInspectorStrip, type InspectedDatum } from "./inspector.ts"

export interface LegendItem {
  readonly label: string
  readonly color: string
  readonly kind:
    | "bar"
    | "line"
    | "dashed"
    | "dotted"
    | "dot-solid"
    | "dot-hollow"
    | "zone"
}

export interface ChartFigureProps<M> {
  readonly id: string
  readonly kicker: string
  readonly title: string
  readonly question: string
  readonly unit: string
  readonly ariaSummary: string
  readonly legend?: ReadonlyArray<LegendItem>
  readonly dense?: boolean
  readonly chart: View.Content<M, never>
  readonly inspectedDatum?: InspectedDatum | undefined
  readonly showInspector?: boolean
  readonly caption: string
  readonly sourceIds: ReadonlyArray<string>
  readonly dataTable?: ChartDataTableSpec
  readonly onOpenSource: (sourceId: string) => M
}

const renderSwatch = <M>(
  h: Html.H<M>,
  item: LegendItem
): View.Content<M, never> => {
  switch (item.kind) {
    case "bar":
      return h.span
        .class("chart-swatch", "chart-swatch-bar")
        .attrs({ style: `background:${item.color}`, "aria-hidden": "true" })
    case "zone":
      return h.span
        .class("chart-swatch", "chart-swatch-zone")
        .attrs({ style: `background:${item.color}`, "aria-hidden": "true" })
    case "line":
      return h.span
        .class("chart-swatch", "chart-swatch-line")
        .attrs({ style: `color:${item.color}`, "aria-hidden": "true" })
    case "dashed":
      return h.span
        .class("chart-swatch", "chart-swatch-dashed")
        .attrs({ style: `color:${item.color}`, "aria-hidden": "true" })
    case "dotted":
      return h.span
        .class("chart-swatch", "chart-swatch-dotted")
        .attrs({ style: `color:${item.color}`, "aria-hidden": "true" })
    case "dot-solid":
      return h.span
        .class("chart-swatch", "chart-swatch-dot-solid")
        .attrs({ style: `color:${item.color}`, "aria-hidden": "true" })
    case "dot-hollow":
      return h.span
        .class("chart-swatch", "chart-swatch-dot-hollow")
        .attrs({ style: `color:${item.color}`, "aria-hidden": "true" })
  }
}

export const renderStandardChartFigure = <M>(
  h: Html.H<M>,
  props: ChartFigureProps<M>
): View.Content<M, never> =>
  h.figure.class("chart-figure").children(
    h.div.class("chart-head").children(
      h.div.class("chart-head-top").children(
        h.span.class("chart-kicker").children(props.kicker),
        h.span.class("chart-unit-badge").children(props.unit)
      ),
      h.h2
        .class("chart-title")
        .attrs({ id: `${props.id}-title` })
        .children(props.title),
      h.p.class("chart-question").children(props.question),
      h.p
        .class("sr-only")
        .attrs({ id: `${props.id}-desc` })
        .children(props.ariaSummary)
    ),
    props.legend !== undefined &&
      props.legend.length > 0 &&
      h.div
        .class("chart-legend")
        .attrs({ role: "list", "aria-label": "Légende du graphique" })
        .children(
          ...props.legend.map((item) =>
            h.span
              .class("chart-legend-item")
              .attrs({ role: "listitem" })
              .children(renderSwatch(h, item), item.label)
          )
        ),
    h.span
      .class("chart-scroll-hint")
      .attrs({ "aria-hidden": "true" })
      .children("← Glisser horizontalement pour lire l'ensemble du graphique →"),
    h.div.class("chart-scroll-frame").children(props.chart),
    (props.showInspector ?? true) &&
      renderInspectorStrip(h, props.inspectedDatum, props.onOpenSource),
    h.figcaption.class("chart-figcaption").children(
      h.p.children(props.caption),
      SourceChipRow(h, props.sourceIds, props.onOpenSource)
    ),
    props.dataTable !== undefined && renderDataDrawer(h, props.dataTable)
  )
