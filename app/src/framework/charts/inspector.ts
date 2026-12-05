import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { ObservationGrade } from "../../generated/series.generated.ts"
import { PieceChip } from "../../components/SourceChips.ts"
import { OBSERVATION_GRADE_LABELS } from "./tokens.ts"

export interface InspectedDatum {
  readonly key: string
  readonly dateLabel: string
  readonly valuesLabel: string
  readonly grade?: ObservationGrade
  readonly note?: string
  readonly sourceId?: string
}

export interface ChartInteractionHandlers<M> {
  readonly activeKey: string
  readonly onInspect: (key: string) => M
  readonly onOpenSource: (sourceId: string) => M
}

/**
 * Enveloppe un repère SVG avec focus clavier (Tab), activation Entrée/Espace,
 * survol pointeur et clic.
 */
export const interactiveSvgTarget = <M>(
  h: Html.H<M>,
  props: {
    readonly keyId: string
    readonly ariaLabel: string
    readonly activeKey: string
    readonly onInspect: (key: string) => M
    readonly onActivate?: M
    readonly children: ReadonlyArray<
      View.Content<M, never> | false | null | undefined
    >
  }
): View.Content<M, never> => {
  const isActive = props.activeKey === props.keyId
  const clickMsg = props.onActivate ?? props.onInspect(props.keyId)
  const validChildren = props.children.filter(
    (c): c is View.Content<M, never> =>
      c !== false && c !== null && c !== undefined
  )
  return h.g
    .class("chart-hit-target", isActive && "is-active")
    .attrs({
      role: "button",
      tabindex: "0",
      "aria-label": props.ariaLabel
    })
    .on("pointerenter", props.onInspect(props.keyId))
    .on("focus", props.onInspect(props.keyId))
    .on("click", clickMsg)
    .on(
      "keydown",
      ({ key }) => (key === "Enter" || key === " " ? clickMsg : undefined),
      { preventDefault: true }
    )
    .children(...validChildren)
}

export const renderInspectorStrip = <M>(
  h: Html.H<M>,
  datum: InspectedDatum | undefined,
  onOpenSource: (sourceId: string) => M
): View.Content<M, never> =>
  h.div
    .class("chart-inspector")
    .attrs({ role: "status", "aria-live": "polite" })
    .children(
      datum === undefined
        ? h.span
            .class("chart-inspector-empty")
            .children(
              "Survolez ou parcourez au clavier (Tab) les jalons du graphique pour afficher le détail, le grade et la cote d'archive."
            )
        : h.div.class("chart-inspector-main").children(
            h.span.class("chart-inspector-date").children(datum.dateLabel),
            h.span.class("chart-inspector-values").children(datum.valuesLabel),
            datum.grade !== undefined &&
              h.span
                .class("chart-grade-pill", `chart-grade-pill-${datum.grade}`)
                .children(OBSERVATION_GRADE_LABELS[datum.grade]),
            datum.note !== undefined &&
              h.span.class("chart-inspector-note").children(datum.note)
          ),
      datum !== undefined &&
        datum.sourceId !== undefined &&
        PieceChip(h, datum.sourceId, onOpenSource)
    )
