import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { ObservationGrade } from "../../generated/series.generated.ts"
import { fmt } from "./scales.ts"
import { CHART_TOKENS, gradeIsHollow, gradeStrokeDash } from "./tokens.ts"

export interface LinePoint {
  readonly x: number
  readonly y: number | null
  readonly grade?: ObservationGrade
}

/**
 * Trace une courbe en respectant les ruptures de série (`y === null`)
 * et les changements de palier d'observation (`primaire_lu` plein, `mixte` tireté, etc.).
 */
export const renderSegmentedLine = <M>(
  h: Html.H<M>,
  props: {
    readonly points: ReadonlyArray<LinePoint>
    readonly color: string
    readonly strokeWidth?: number
    readonly forceDash?: string
  }
): View.Content<M, never> => {
  const sw = String(props.strokeWidth ?? 2.3)
  const segments: Array<View.Content<M, never>> = []
  for (let i = 1; i < props.points.length; i++) {
    const a = props.points[i - 1]!
    const b = props.points[i]!
    if (a.y === null || b.y === null) continue
    const dash =
      props.forceDash ??
      gradeStrokeDash(b.grade ?? a.grade ?? "primaire_lu")
    segments.push(
      h.line.attrs({
        x1: fmt(a.x),
        y1: fmt(a.y),
        x2: fmt(b.x),
        y2: fmt(b.y),
        stroke: props.color,
        "stroke-width": sw,
        "stroke-dasharray": dash,
        "stroke-linecap": "round"
      })
    )
  }
  return h.g.children(...segments)
}

/**
 * Construit un chemin SVG en escalier (plafonds légaux, taux directeurs).
 */
export const buildStepPath = (
  points: ReadonlyArray<{ readonly x: number; readonly y: number }>
): string => {
  if (points.length === 0) return ""
  const parts: Array<string> = []
  for (let i = 0; i < points.length; i++) {
    const cur = points[i]!
    if (i === 0) {
      parts.push(`M ${fmt(cur.x)} ${fmt(cur.y)}`)
    } else {
      const prevY = points[i - 1]!.y
      parts.push(`L ${fmt(cur.x)} ${fmt(prevY)} L ${fmt(cur.x)} ${fmt(cur.y)}`)
    }
  }
  return parts.join(" ")
}

/**
 * Marqueur d'observation encodant visuellement son grade de preuve :
 * - primaire_lu : disque plein
 * - mixte : disque plein entouré d'un anneau bg
 * - localise / secondaire_a_verifier : cercle évidé (fond --chart-bg)
 */
export const renderGradePoint = <M>(
  h: Html.H<M>,
  props: {
    readonly cx: number
    readonly cy: number
    readonly color: string
    readonly grade: ObservationGrade
    readonly radius?: number
    readonly active?: boolean
    readonly hollow?: boolean
  }
): View.Content<M, never> => {
  const r = props.radius ?? 4
  const hollow = props.hollow ?? gradeIsHollow(props.grade)
  return h.g.children(
    h.circle
      .class("chart-hit-halo")
      .attrs({
        cx: fmt(props.cx),
        cy: fmt(props.cy),
        r: fmt(r + 4.5),
        fill: "none",
        stroke: props.color,
        "stroke-width": "1.6"
      }),
    h.circle.attrs({
      cx: fmt(props.cx),
      cy: fmt(props.cy),
      r: fmt(props.active ? r + 1 : r),
      fill: hollow ? CHART_TOKENS.bg : props.color,
      stroke: hollow ? props.color : CHART_TOKENS.bg,
      "stroke-width": hollow ? "2" : "1.3"
    })
  )
}

/**
 * Barre signée ou positive à origine zéro propre :
 * une valeur exactement nulle (0) trace un trait fin centré sur l'axe zéro
 * au lieu d'une fausse barre négative ou positive.
 */
export const renderSignedBar = <M>(
  h: Html.H<M>,
  props: {
    readonly x: number
    readonly width: number
    readonly value: number
    readonly yOf: (v: number) => number
    readonly color: string
    readonly hatched?: boolean
  }
): View.Content<M, never> => {
  const zeroY = props.yOf(0)
  if (Math.abs(props.value) < 1e-9) {
    return h.line.attrs({
      x1: fmt(props.x),
      y1: fmt(zeroY),
      x2: fmt(props.x + props.width),
      y2: fmt(zeroY),
      stroke: props.color,
      "stroke-width": "2.4",
      "stroke-linecap": "round"
    })
  }
  const valY = props.yOf(props.value)
  const top = Math.min(zeroY, valY)
  const height = Math.max(2, Math.abs(valY - zeroY))
  return h.rect.attrs({
    x: fmt(props.x),
    y: fmt(top),
    width: fmt(props.width),
    height: fmt(height),
    rx: "2",
    fill: props.hatched ? CHART_TOKENS.bg : props.color,
    stroke: props.hatched ? props.color : "none",
    "stroke-width": props.hatched ? "1.6" : undefined,
    "stroke-dasharray": props.hatched ? "3 2" : undefined
  })
}

/**
 * Pastille de grade sous un axe annuel (restaure l'encodage probatoire perdu en PR #2).
 */
export const renderGradeDot = <M>(
  h: Html.H<M>,
  props: {
    readonly cx: number
    readonly cy: number
    readonly grade: ObservationGrade
  }
): View.Content<M, never> => {
  const color =
    props.grade === "primaire_lu"
      ? CHART_TOKENS.series4
      : props.grade === "secondaire_a_verifier"
        ? CHART_TOKENS.series3
        : CHART_TOKENS.series2
  const hollow = gradeIsHollow(props.grade)
  return h.circle.attrs({
    cx: fmt(props.cx),
    cy: fmt(props.cy),
    r: "3.2",
    fill: hollow ? CHART_TOKENS.bg : color,
    stroke: color,
    "stroke-width": "1.5"
  })
}
