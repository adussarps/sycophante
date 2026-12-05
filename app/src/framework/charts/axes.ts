import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import { fmt } from "./scales.ts"
import { CHART_TOKENS } from "./tokens.ts"

export const renderPanelTitle = <M>(
  h: Html.H<M>,
  props: {
    readonly x: number
    readonly y: number
    readonly title: string
    readonly subtitle?: string
  }
): View.Content<M, never> =>
  h.g.children(
    h.svgText
      .attrs({
        x: fmt(props.x),
        y: fmt(props.y),
        fill: CHART_TOKENS.ink,
        "font-size": "12",
        "font-weight": "650",
        "font-family": "var(--sans, system-ui, sans-serif)"
      })
      .children(props.title),
    props.subtitle !== undefined &&
      h.svgText
        .attrs({
          x: fmt(props.x),
          y: fmt(props.y + 14),
          fill: CHART_TOKENS.muted,
          "font-size": "10",
          "font-family": "var(--sans, system-ui, sans-serif)"
        })
        .children(props.subtitle)
  )

export const renderHorizontalGrid = <M>(
  h: Html.H<M>,
  props: {
    readonly x0: number
    readonly width: number
    readonly ticks: ReadonlyArray<number>
    readonly yOf: (v: number) => number
    readonly formatTick: (v: number) => string
    readonly highlightZero?: boolean
  }
): View.Content<M, never> =>
  h.g.children(
    ...props.ticks.map((v) => {
      const isZero = (props.highlightZero ?? true) && v === 0
      const y = props.yOf(v)
      return h.g.children(
        h.line.attrs({
          x1: fmt(props.x0),
          y1: fmt(y),
          x2: fmt(props.x0 + props.width),
          y2: fmt(y),
          stroke: isZero ? CHART_TOKENS.axis : CHART_TOKENS.grid,
          "stroke-width": isZero ? "1.3" : "1",
          "stroke-dasharray": isZero ? undefined : "3 4"
        }),
        h.svgText
          .attrs({
            x: fmt(props.x0 - 8),
            y: fmt(y + 3.5),
            "text-anchor": "end",
            fill: isZero ? CHART_TOKENS.ink : CHART_TOKENS.muted,
            "font-size": "10.5",
            "font-family": "var(--mono, ui-monospace, monospace)"
          })
          .children(props.formatTick(v))
      )
    })
  )

export const renderXAxisTicks = <M>(
  h: Html.H<M>,
  props: {
    readonly ticks: ReadonlyArray<{
      readonly label: string
      readonly x: number
      readonly anchor?: "start" | "middle" | "end"
    }>
    readonly y: number
  }
): View.Content<M, never> =>
  h.g.children(
    ...props.ticks.map((t) =>
      h.svgText
        .attrs({
          x: fmt(t.x),
          y: fmt(props.y),
          "text-anchor": t.anchor ?? "middle",
          fill: CHART_TOKENS.muted,
          "font-size": "10.5",
          "font-family": "var(--mono, ui-monospace, monospace)"
        })
        .children(t.label)
    )
  )
