import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import { fmt } from "./scales.ts"
import { CHART_TOKENS } from "./tokens.ts"

export const renderRegimeBand = <M>(
  h: Html.H<M>,
  props: {
    readonly x0: number
    readonly x1: number
    readonly yTop: number
    readonly height: number
    readonly label?: string
    readonly tone: "alert" | "neutral"
    readonly labelColor?: string
  }
): View.Content<M, never> => {
  const width = Math.max(2, props.x1 - props.x0)
  return h.g.children(
    h.rect.attrs({
      x: fmt(props.x0),
      y: fmt(props.yTop),
      width: fmt(width),
      height: fmt(props.height),
      fill:
        props.tone === "alert"
          ? CHART_TOKENS.zoneAlert
          : CHART_TOKENS.zoneNeutral
    }),
    props.label !== undefined &&
      h.svgText
        .attrs({
          x: fmt(props.x0 + width / 2),
          y: fmt(props.yTop + 14),
          "text-anchor": "middle",
          fill:
            props.labelColor ??
            (props.tone === "alert"
              ? CHART_TOKENS.series3
              : CHART_TOKENS.muted),
          "font-size": "10",
          "font-weight": "600",
          "font-family": "var(--sans, system-ui, sans-serif)"
        })
        .children(props.label)
  )
}

export const renderVerticalMarker = <M>(
  h: Html.H<M>,
  props: {
    readonly x: number
    readonly yTop: number
    readonly yBottom: number
    readonly label: string
    readonly color?: string
    readonly anchor?: "start" | "middle" | "end"
    readonly level?: 0 | 1
    readonly dx?: number
  }
): View.Content<M, never> => {
  const color = props.color ?? CHART_TOKENS.series2
  const anchor = props.anchor ?? "middle"
  const dx = props.dx ?? (anchor === "start" ? 5 : anchor === "end" ? -5 : 0)
  const labelY = props.level === 1 ? props.yTop + 26 : props.yTop + 12
  return h.g.children(
    h.line.attrs({
      x1: fmt(props.x),
      y1: fmt(props.yTop),
      x2: fmt(props.x),
      y2: fmt(props.yBottom),
      stroke: color,
      "stroke-width": "1.2",
      "stroke-dasharray": "4 3"
    }),
    h.svgText
      .attrs({
        x: fmt(props.x + dx),
        y: fmt(labelY),
        "text-anchor": anchor,
        fill: color,
        "font-size": "10",
        "font-weight": "600",
        "font-family": "var(--sans, system-ui, sans-serif)"
      })
      .children(props.label)
  )
}

export const renderHorizontalRefLine = <M>(
  h: Html.H<M>,
  props: {
    readonly x0: number
    readonly width: number
    readonly y: number
    readonly label: string
    readonly color?: string
    readonly labelAlign?: "start" | "end"
  }
): View.Content<M, never> => {
  const color = props.color ?? CHART_TOKENS.series2
  const align = props.labelAlign ?? "end"
  return h.g.children(
    h.line.attrs({
      x1: fmt(props.x0),
      y1: fmt(props.y),
      x2: fmt(props.x0 + props.width),
      y2: fmt(props.y),
      stroke: color,
      "stroke-width": "1.4",
      "stroke-dasharray": "5 3"
    }),
    h.svgText
      .attrs({
        x: fmt(align === "end" ? props.x0 + props.width - 2 : props.x0 + 4),
        y: fmt(props.y - 5),
        "text-anchor": align,
        fill: color,
        "font-size": "10",
        "font-weight": "600",
        "font-family": "var(--mono, ui-monospace, monospace)"
      })
      .children(props.label)
  )
}
