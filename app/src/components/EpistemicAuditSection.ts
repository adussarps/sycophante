import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  EPISTEMIC_REPORTS,
  type DossierEpistemicReport,
  type EpistemicGraphEdge,
  type EpistemicGraphNode
} from "../generated/epistemicReport.ts"
import { LEGAL_PROOFS } from "../generated/legalProofs.ts"
import { StatusBadge } from "./SourceChips.ts"

const STATUS_LABEL_THESIS: Readonly<Record<string, string>> = {
  consensus: "Consensus",
  open_hypothesis: "Hypothèse ouverte",
  unproven: "Non prouvée",
  refuted: "Réfutée"
}

const C = {
  ink: "#efece4",
  soft: "#c5cbd6",
  muted: "#8490a3",
  grid: "#232d3f",
  axis: "#39475e",
  surface: "#131821",
  surface2: "#1b2230",
  red: "#e55342",
  redSoft: "rgba(229, 83, 66, 0.16)",
  redBright: "#ff7a6b",
  gold: "#dca84f",
  goldSoft: "rgba(220, 168, 79, 0.14)",
  green: "#3dbb82",
  greenSoft: "rgba(61, 187, 130, 0.14)",
  blue: "#5ea0ea",
  blueSoft: "rgba(94, 160, 234, 0.14)",
  slateBlue: "#526a8a",
  purple: "#a685e2",
  purpleSoft: "rgba(166, 133, 226, 0.14)",
  purpleText: "#c6aef2",
  edgeCite: "rgba(138, 174, 218, 0.45)",
  edgeCiteDot: "rgba(138, 174, 218, 0.78)",
  edgeSupport: "rgba(61, 187, 130, 0.56)",
  edgeRefute: "rgba(229, 83, 66, 0.68)"
} as const

const fmt = (n: number): string => n.toFixed(1)

const truncate = (s: string, maxLen: number): string => {
  const clean = s.replace(/\s+/g, " ").trim()
  if (clean.length <= maxLen) return clean
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`
}

interface PositionedNode {
  readonly node: EpistemicGraphNode
  readonly col: 0 | 1 | 2
  readonly x: number
  readonly y: number
  readonly w: number
  readonly h: number
  readonly cy: number
}

const EpistemicProfileSvg = <M>(
  h: Html.H<M>,
  report: DossierEpistemicReport,
  onOpen: (sourceId: string) => M
): View.Content<M, never> => {
  const b = report.layerStatusBreakdown
  const totalPieces =
    b.traceRead +
    b.traceUnopened +
    b.interpretationRead +
    b.interpretationUnopened +
    b.memoire

  const segments = [
    {
      key: "traceRead",
      label: "Traces lues / confrontées",
      count: b.traceRead,
      color: C.green,
      textColor: "#0c131d"
    },
    {
      key: "traceUnopened",
      label: "Traces à ouvrir",
      count: b.traceUnopened,
      color: C.gold,
      textColor: "#0c131d"
    },
    {
      key: "interpretationRead",
      label: "Interprétations lues",
      count: b.interpretationRead,
      color: C.blue,
      textColor: "#0c131d"
    },
    {
      key: "interpretationUnopened",
      label: "Interprétations à ouvrir",
      count: b.interpretationUnopened,
      color: C.slateBlue,
      textColor: C.ink
    },
    {
      key: "memoire",
      label: "Mémoire / témoignages",
      count: b.memoire,
      color: C.purple,
      textColor: "#0c131d"
    }
  ] as const

  const topPivots = report.readingRoomPivots.slice(0, 6)
  const maxScore = Math.max(1, ...topPivots.map((p) => p.priorityScore))

  const W = 920
  const barX = 20
  const barW = 880
  const barY = 38
  const barH = 30
  const pivotHeaderY = 98
  const pivotStartY = 114
  const pivotRowH = 30
  const H =
    topPivots.length > 0
      ? pivotStartY + topPivots.length * pivotRowH + 14
      : pivotHeaderY + 28

  let cursorX = barX
  const renderedSegments = segments
    .filter((s) => s.count > 0 && totalPieces > 0)
    .map((s) => {
      const segW = (s.count / totalPieces) * barW
      const x = cursorX
      cursorX += segW
      const pct = Math.round((s.count / totalPieces) * 100)
      return { ...s, x, segW, pct }
    })

  const pivotBarX = 398
  const pivotBarMaxW = 356

  return h.article.class("card", "chart-card", "mt-16").children(
    h.div.class("milestone-date").children("Datalog · Profil épistémique & plan de tir"),
    h.h3.children("Composition du corpus par étage & scores des pivots"),
    h.svg
      .class("syc-svg")
      .attrs({
        viewBox: `0 0 ${W} ${H}`,
        role: "img",
        "aria-label": `Profil épistémique des ${totalPieces} pièces et scores Datalog des top pivots en salle de lecture`
      })
      .children(
        h.svgText
          .attrs({
            x: fmt(barX),
            y: "24",
            fill: C.muted,
            "font-size": "10.5",
            "font-weight": "700",
            "font-family": "var(--mono)"
          })
          .children(
            `COMPOSITION DU CORPUS (${totalPieces} PIÈCE${totalPieces > 1 ? "S" : ""}) · RÈGLE DES TROIS ÉTAGES`
          ),
        h.rect.attrs({
          x: fmt(barX),
          y: fmt(barY),
          width: fmt(barW),
          height: fmt(barH),
          rx: "5",
          fill: C.surface2,
          stroke: C.grid
        }),
        ...renderedSegments.map((s) =>
          h.g.children(
            h.rect.attrs({
              x: fmt(s.x),
              y: fmt(barY),
              width: fmt(Math.max(2, s.segW)),
              height: fmt(barH),
              rx: "2",
              fill: s.color,
              stroke: C.surface,
              "stroke-width": "1"
            }),
            s.segW >= 44 &&
              h.svgText
                .attrs({
                  x: fmt(s.x + s.segW / 2),
                  y: fmt(barY + 19),
                  "text-anchor": "middle",
                  fill: s.textColor,
                  "font-size": "11",
                  "font-weight": "700",
                  "font-family": "var(--mono)"
                })
                .children(`${s.pct}%`)
          )
        ),
        h.line.attrs({
          x1: fmt(barX),
          y1: fmt(pivotHeaderY - 16),
          x2: fmt(barX + barW),
          y2: fmt(pivotHeaderY - 16),
          stroke: C.grid,
          "stroke-width": "1"
        }),
        h.svgText
          .attrs({
            x: fmt(barX),
            y: fmt(pivotHeaderY),
            fill: C.muted,
            "font-size": "10.5",
            "font-weight": "700",
            "font-family": "var(--mono)"
          })
          .children(
            topPivots.length > 0
              ? "TOP PIVOTS SALLE DE LECTURE — SCORE DATALOG (1× CLAIM + 2× THÈSE BLOQUÉE) · CLIQUER POUR OUVRIR"
              : "TOP PIVOTS SALLE DE LECTURE — SCORE DATALOG"
          ),
        topPivots.length === 0 &&
          h.svgText
            .attrs({
              x: fmt(barX),
              y: fmt(pivotHeaderY + 18),
              fill: C.soft,
              "font-size": "11.5",
              "font-family": "var(--sans)"
            })
            .children("Aucun pivot non ouvert ne bloque de thèse ou d'affirmation dans ce dossier."),
        ...topPivots.map((pv, i) => {
          const rowY = pivotStartY + i * pivotRowH
          const fillW = Math.max(10, (pv.priorityScore / maxScore) * pivotBarMaxW)
          const isUnlocated = pv.status === "a_localiser"
          const barColor = isUnlocated ? C.red : C.gold
          return h.g
            .class("svg-year-group")
            .on("click", onOpen(pv.pieceId))
            .children(
              h.rect.attrs({
                x: "12",
                y: fmt(rowY - 2),
                width: fmt(W - 24),
                height: "26",
                rx: "4",
                fill: "transparent"
              }),
              h.svgText
                .attrs({
                  x: fmt(barX),
                  y: fmt(rowY + 15),
                  fill: isUnlocated ? C.redBright : C.gold,
                  "font-size": "11",
                  "font-weight": "700",
                  "font-family": "var(--mono)"
                })
                .children(pv.pieceId),
              h.svgText
                .attrs({
                  x: "102",
                  y: fmt(rowY + 15),
                  fill: C.soft,
                  "font-size": "11",
                  "font-family": "var(--sans)"
                })
                .children(truncate(pv.title, 42)),
              h.rect.attrs({
                x: fmt(pivotBarX),
                y: fmt(rowY + 4),
                width: fmt(pivotBarMaxW),
                height: "14",
                rx: "3",
                fill: C.surface2,
                stroke: C.grid
              }),
              h.rect.attrs({
                x: fmt(pivotBarX),
                y: fmt(rowY + 4),
                width: fmt(fillW),
                height: "14",
                rx: "3",
                fill: barColor
              }),
              h.svgText
                .attrs({
                  x: fmt(pivotBarX + pivotBarMaxW + 12),
                  y: fmt(rowY + 15),
                  fill: C.ink,
                  "font-size": "11",
                  "font-weight": "700",
                  "font-family": "var(--mono)"
                })
                .children(`${pv.priorityScore} pts`),
              h.svgText
                .attrs({
                  x: fmt(W - 20),
                  y: fmt(rowY + 15),
                  "text-anchor": "end",
                  fill: C.muted,
                  "font-size": "10",
                  "font-family": "var(--mono)"
                })
                .children(
                  `${pv.dependentClaims.length}c · ${pv.blockedTheses.length}t`
                )
            )
        })
      ),
    h.div.class("chart-legend", "mt-16").children(
      ...segments.map((s) => {
        const pct = totalPieces > 0 ? Math.round((s.count / totalPieces) * 100) : 0
        return h.span.class("chart-leg-item").children(
          h.span.class("swatch").attrs({ style: `background:${s.color}` }).children(),
          `${s.label} : ${s.count} (${pct} %)`
        )
      })
    )
  )
}

const stylePieceNode = (node: EpistemicGraphNode) => {
  const isRead = node.status === "lu" || node.status === "confronte"
  if (node.layer === "memoire") {
    return {
      fill: C.purpleSoft,
      stroke: C.purple,
      dash: undefined as string | undefined,
      idColor: C.purpleText,
      tag: isRead ? "mémoire · lu" : "mémoire · loc."
    }
  }
  if (node.layer === "trace") {
    if (isRead) {
      return {
        fill: C.greenSoft,
        stroke: C.green,
        dash: undefined as string | undefined,
        idColor: C.green,
        tag: node.status === "confronte" ? "trace · confr." : "trace · lu"
      }
    }
    return {
      fill: C.goldSoft,
      stroke: C.gold,
      dash: undefined as string | undefined,
      idColor: C.gold,
      tag: node.status === "a_localiser" ? "trace · à loc." : "trace · loc."
    }
  }
  if (isRead) {
    return {
      fill: C.blueSoft,
      stroke: C.blue,
      dash: undefined as string | undefined,
      idColor: C.blue,
      tag: "interp. · lu"
    }
  }
  return {
    fill: C.goldSoft,
    stroke: C.gold,
    dash: "4 2" as string | undefined,
    idColor: C.gold,
    tag: node.status === "a_localiser" ? "interp. · à loc." : "interp. · loc."
  }
}

const styleThesisNode = (node: EpistemicGraphNode) => {
  if (node.status === "consensus") {
    return { fill: C.greenSoft, stroke: C.green, idColor: C.green }
  }
  if (node.status === "refuted") {
    return { fill: C.redSoft, stroke: C.red, idColor: C.redBright }
  }
  return { fill: C.goldSoft, stroke: C.gold, idColor: C.gold }
}

const buildEdgePath = (from: PositionedNode, to: PositionedNode): {
  readonly d: string
  readonly tx: number
  readonly ty: number
} => {
  if (from.col < to.col) {
    const x1 = from.x + from.w
    const y1 = from.cy
    const x2 = to.x
    const y2 = to.cy
    const dx = Math.max(36, (x2 - x1) * 0.45)
    return {
      d: `M ${fmt(x1)} ${fmt(y1)} C ${fmt(x1 + dx)} ${fmt(y1)}, ${fmt(x2 - dx)} ${fmt(y2)}, ${fmt(x2)} ${fmt(y2)}`,
      tx: x2,
      ty: y2
    }
  }
  if (from.col === to.col) {
    const x1 = from.x
    const y1 = from.cy
    const x2 = to.x
    const y2 = to.cy
    const bend = Math.min(34, 16 + Math.abs(y2 - y1) * 0.14)
    return {
      d: `M ${fmt(x1)} ${fmt(y1)} C ${fmt(x1 - bend)} ${fmt(y1)}, ${fmt(x2 - bend)} ${fmt(y2)}, ${fmt(x2)} ${fmt(y2)}`,
      tx: x2,
      ty: y2
    }
  }
  const x1 = from.x
  const y1 = from.cy
  const x2 = to.x + to.w
  const y2 = to.cy
  const dx = Math.max(36, (x1 - x2) * 0.45)
  return {
    d: `M ${fmt(x1)} ${fmt(y1)} C ${fmt(x1 - dx)} ${fmt(y1)}, ${fmt(x2 + dx)} ${fmt(y2)}, ${fmt(x2)} ${fmt(y2)}`,
    tx: x2,
    ty: y2
  }
}

const ProvenanceGraphSvg = <M>(
  h: Html.H<M>,
  report: DossierEpistemicReport,
  onOpen: (sourceId: string) => M
): View.Content<M, never> => {
  const { nodes, edges } = report.provenanceGraph
  if (nodes.length === 0) {
    return h.div.children()
  }

  const roots = nodes.filter((n) => n.kind === "root")
  const derived = nodes.filter((n) => n.kind === "derived")
  const theses = nodes.filter((n) => n.kind === "thesis")

  const W = 920
  const colW = 236
  const colX: readonly [number, number, number] = [18, 342, 666]
  const pieceH = 40
  const pieceGap = 8
  const pieceStep = pieceH + pieceGap
  const thesisH = 54
  const thesisGap = 12
  const thesisStep = thesisH + thesisGap

  const topPad = 48
  const bottomPad = 20
  const col0H = roots.length > 0 ? roots.length * pieceStep - pieceGap : 50
  const col1H = derived.length > 0 ? derived.length * pieceStep - pieceGap : 50
  const col2H = theses.length > 0 ? theses.length * thesisStep - thesisGap : 60
  const contentH = Math.max(col0H, col1H, col2H, 120)
  const H = topPad + contentH + bottomPad

  const posById = new Map<string, PositionedNode>()
  const positioned: Array<PositionedNode> = []

  const placeColumn = (
    items: ReadonlyArray<EpistemicGraphNode>,
    col: 0 | 1 | 2,
    nodeH: number,
    step: number,
    colH: number
  ) => {
    const startY = topPad + (contentH - colH) / 2
    items.forEach((node, idx) => {
      const y = startY + idx * step
      const p: PositionedNode = {
        node,
        col,
        x: colX[col],
        y,
        w: colW,
        h: nodeH,
        cy: y + nodeH / 2
      }
      posById.set(node.id, p)
      positioned.push(p)
    })
  }

  placeColumn(roots, 0, pieceH, pieceStep, col0H)
  placeColumn(derived, 1, pieceH, pieceStep, col1H)
  placeColumn(theses, 2, thesisH, thesisStep, col2H)

  const renderEdge = (edge: EpistemicGraphEdge) => {
    const from = posById.get(edge.from)
    const to = posById.get(edge.to)
    if (!from || !to) return false
    const { d, tx, ty } = buildEdgePath(from, to)
    const stroke =
      edge.kind === "supports"
        ? C.edgeSupport
        : edge.kind === "refutes"
          ? C.edgeRefute
          : C.edgeCite
    const dotFill =
      edge.kind === "supports"
        ? C.green
        : edge.kind === "refutes"
          ? C.redBright
          : C.edgeCiteDot
    const attrs: Record<string, string> = {
      d,
      fill: "none",
      stroke,
      "stroke-width": edge.kind === "cites" ? "1.35" : "1.55"
    }
    if (edge.kind === "refutes") {
      attrs["stroke-dasharray"] = "4 3"
    }
    return h.g.attrs({ "pointer-events": "none" }).children(
      h.path.attrs(attrs),
      h.circle.attrs({ cx: fmt(tx), cy: fmt(ty), r: "2.4", fill: dotFill })
    )
  }

  const renderPieceNode = (p: PositionedNode) => {
    const st = stylePieceNode(p.node)
    const rectAttrs: Record<string, string> = {
      x: fmt(p.x),
      y: fmt(p.y),
      width: fmt(p.w),
      height: fmt(p.h),
      rx: "5",
      fill: st.fill,
      stroke: st.stroke,
      "stroke-width": "1.3"
    }
    if (st.dash !== undefined) {
      rectAttrs["stroke-dasharray"] = st.dash
    }
    return h.g
      .class("svg-year-group")
      .on("click", onOpen(p.node.id))
      .children(
        h.rect.attrs(rectAttrs),
        h.svgText
          .attrs({
            x: fmt(p.x + 9),
            y: fmt(p.y + 16),
            fill: st.idColor,
            "font-size": "10.5",
            "font-weight": "700",
            "font-family": "var(--mono)"
          })
          .children(p.node.id),
        h.svgText
          .attrs({
            x: fmt(p.x + p.w - 9),
            y: fmt(p.y + 15.5),
            "text-anchor": "end",
            fill: C.muted,
            "font-size": "8.5",
            "font-family": "var(--mono)"
          })
          .children(st.tag),
        h.svgText
          .attrs({
            x: fmt(p.x + 9),
            y: fmt(p.y + 31),
            fill: C.soft,
            "font-size": "9.8",
            "font-family": "var(--sans)"
          })
          .children(truncate(p.node.label, 30))
      )
  }

  const renderThesisNode = (p: PositionedNode) => {
    const st = styleThesisNode(p.node)
    const badges: Array<{
      readonly text: string
      readonly fill: string
      readonly stroke: string
      readonly color: string
      readonly w: number
    }> = []
    if (p.node.isEcho) {
      badges.push({
        text: "ÉCHO",
        fill: "rgba(220, 168, 79, 0.24)",
        stroke: C.gold,
        color: C.gold,
        w: 38
      })
    }
    if (p.node.hasAnachronism) {
      badges.push({
        text: "ANACH.",
        fill: "rgba(229, 83, 66, 0.25)",
        stroke: C.red,
        color: C.redBright,
        w: 46
      })
    }
    if (p.node.hasContradiction) {
      badges.push({
        text: "CONTRAD.",
        fill: "rgba(229, 83, 66, 0.25)",
        stroke: C.red,
        color: C.redBright,
        w: 56
      })
    }

    let badgeRight = p.x + p.w - 8
    const renderedBadges = badges
      .slice()
      .reverse()
      .map((b) => {
        const bx = badgeRight - b.w
        badgeRight = bx - 4
        return h.g.children(
          h.rect.attrs({
            x: fmt(bx),
            y: fmt(p.y + 6),
            width: fmt(b.w),
            height: "14",
            rx: "3",
            fill: b.fill,
            stroke: b.stroke,
            "stroke-width": "0.9"
          }),
          h.svgText
            .attrs({
              x: fmt(bx + b.w / 2),
              y: fmt(p.y + 15.8),
              "text-anchor": "middle",
              fill: b.color,
              "font-size": "8",
              "font-weight": "700",
              "font-family": "var(--mono)"
            })
            .children(b.text)
        )
      })

    return h.g.children(
      h.rect.attrs({
        x: fmt(p.x),
        y: fmt(p.y),
        width: fmt(p.w),
        height: fmt(p.h),
        rx: "6",
        fill: st.fill,
        stroke: st.stroke,
        "stroke-width": "1.5"
      }),
      h.svgText
        .attrs({
          x: fmt(p.x + 9),
          y: fmt(p.y + 16),
          fill: st.idColor,
          "font-size": "11",
          "font-weight": "700",
          "font-family": "var(--mono)"
        })
        .children(p.node.id),
      ...renderedBadges,
      h.svgText
        .attrs({
          x: fmt(p.x + 9),
          y: fmt(p.y + 32),
          fill: C.ink,
          "font-size": "10.2",
          "font-weight": "600",
          "font-family": "var(--sans)"
        })
        .children(truncate(p.node.label, 30)),
      h.svgText
        .attrs({
          x: fmt(p.x + 9),
          y: fmt(p.y + 46),
          fill: C.muted,
          "font-size": "9",
          "font-family": "var(--mono)"
        })
        .children(STATUS_LABEL_THESIS[p.node.status] ?? p.node.status)
    )
  }

  return h.article.class("card", "chart-card", "mt-16").children(
    h.div.class("milestone-date").children("Datalog · Graphe de provenance (cites → supports / refutes)"),
    h.h3.children("Flux documentaire : racines renseignées → relais → thèses"),
    h.p.class("section-sub").children(
      "Une racine est une fiche sans citation en amont dans ce graphe. Cela ne démontre pas son indépendance. Cliquez sur une pièce pour ouvrir sa fiche."
    ),
    h.svg
      .class("syc-svg")
      .attrs({
        viewBox: `0 0 ${W} ${H}`,
        role: "img",
        "aria-label": `Graphe de provenance Datalog : ${roots.length} racines, ${derived.length} relais dérivés et ${theses.length} thèses`
      })
      .children(
        // Column headers
        h.svgText
          .attrs({
            x: fmt(colX[0] + colW / 2),
            y: "22",
            "text-anchor": "middle",
            fill: C.green,
            "font-size": "10.5",
            "font-weight": "700",
            "font-family": "var(--mono)"
          })
          .children(`1. RACINES RENSEIGNÉES (${roots.length})`),
        h.svgText
          .attrs({
            x: fmt(colX[1] + colW / 2),
            y: "22",
            "text-anchor": "middle",
            fill: C.blue,
            "font-size": "10.5",
            "font-weight": "700",
            "font-family": "var(--mono)"
          })
          .children(`2. RELAIS & INTERPRÉTATIONS (${derived.length})`),
        h.svgText
          .attrs({
            x: fmt(colX[2] + colW / 2),
            y: "22",
            "text-anchor": "middle",
            fill: C.gold,
            "font-size": "10.5",
            "font-weight": "700",
            "font-family": "var(--mono)"
          })
          .children(`3. THÈSES (${theses.length})`),
        h.line.attrs({
          x1: "18",
          y1: "33",
          x2: fmt(W - 18),
          y2: "33",
          stroke: C.grid,
          "stroke-width": "1"
        }),
        derived.length === 0 &&
          h.svgText
            .attrs({
              x: fmt(colX[1] + colW / 2),
              y: fmt(topPad + contentH / 2),
              "text-anchor": "middle",
              fill: C.muted,
              "font-size": "10.5",
              "font-family": "var(--sans)"
            })
            .children("Aucune pièce dérivée"),
        // Edges layer (underneath nodes)
        ...edges.map(renderEdge),
        // Nodes layer
        ...positioned.map((p) =>
          p.node.kind === "thesis" ? renderThesisNode(p) : renderPieceNode(p)
        )
      ),
    h.div.class("chart-legend", "mt-16").children(
      h.span.class("chart-leg-item").children(
        h.span.class("swatch").attrs({ style: `background:${C.green}` }).children(),
        "Trace lue / Thèse consensus"
      ),
      h.span.class("chart-leg-item").children(
        h.span.class("swatch").attrs({ style: `background:${C.gold}` }).children(),
        "Pièce non ouverte / Thèse ouverte ou non prouvée"
      ),
      h.span.class("chart-leg-item").children(
        h.span.class("swatch").attrs({ style: `background:${C.blue}` }).children(),
        "Interprétation lue"
      ),
      h.span.class("chart-leg-item").children(
        h.span.class("swatch").attrs({ style: `background:${C.purple}` }).children(),
        "Mémoire / témoignage"
      ),
      h.span.class("chart-leg-item").children(
        h.span.class("swatch").attrs({ style: `background:${C.red}` }).children(),
        "Thèse réfutée"
      ),
      h.span.class("chart-leg-item").children(
        h.span
          .class("swatch")
          .attrs({ style: `background:${C.edgeCiteDot};height:3px;width:16px` })
          .children(),
        "cites (amont → aval)"
      ),
      h.span.class("chart-leg-item").children(
        h.span
          .class("swatch")
          .attrs({ style: `background:${C.green};height:3px;width:16px` })
          .children(),
        "supports"
      ),
      h.span.class("chart-leg-item").children(
        h.span
          .class("swatch")
          .attrs({
            style: `background:transparent;border-top:2px dashed ${C.redBright};height:0;width:16px`
          })
          .children(),
        "refutes (pointillé)"
      )
    )
  )
}

export const EpistemicAuditSection = <M>(
  h: Html.H<M>,
  slug: string,
  sectionNum: string,
  onOpen: (sourceId: string) => M
): View.Content<M, never> => {
  const report: DossierEpistemicReport | undefined = EPISTEMIC_REPORTS[slug]
  if (report === undefined) {
    return h.div.children()
  }

  const linkedClaims = Object.keys(LEGAL_PROOFS).filter((key) => key.startsWith(`${slug}/`)).length
  const totalAlerts =
    report.citationCycles.length +
    report.echoChamberTheses.length +
    report.causalAnachronisms.length +
    report.allianceContradictions.length +
    report.weakClaims.length

  const chip = (id: string) =>
    h.button
      .class("source-chip")
      .attrs({ type: "button", title: `Ouvrir ${id}` })
      .on("click", onOpen(id))
      .children(id)

  return h.section.class("wrap", "section-block").children(
    h.div.class("section-head").children(
      h.div.class("kicker").children(`${sectionNum}. Audit formel · CUE + Datalog stratifié`),
      h.h2.children("Ce que le compilateur épistémique détecte mécaniquement"),
      h.p.class("section-sub").children(
        "Le dossier est validé par CUE (règle des trois étages, cohérence frontmatter, intervalles datés) puis passé au moteur Datalog stratifié (model/schema/rules.dl). Les diagnostics ci-dessous sont calculés automatiquement depuis le graphe des pièces, événements et relations — sans intervention manuelle."
      ),
      h.p.class("section-sub").children(
        `Parcours juridiques localisés : ${linkedClaims}. Ancien modèle, affirmations non réévaluées : ${report.counts.claims - linkedClaims}.`
      )
    ),
    h.div.class("kpi-strip", "mt-16").children(
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Validation CUE"),
        h.span.class("kpi-val").children("OK"),
        h.span.class("kpi-sub").children(
          `${report.counts.pieces} pièces · ${report.counts.readTraces} traces lues · ${report.counts.unopenedPieces} non ouvertes`
        )
      ),
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Anachronismes causaux"),
        h.span.class("kpi-val").children(`${report.causalAnachronisms.length}`),
        h.span.class("kpi-sub").children(
          "Liens cause → effet où début(cause) > fin(effet)"
        )
      ),
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Contradictions & échos"),
        h.span.class("kpi-val").children(
          `${report.allianceContradictions.length + report.echoChamberTheses.length}`
        ),
        h.span.class("kpi-sub").children(
          `${report.allianceContradictions.length} alliance(s) contredite(s) · ${report.echoChamberTheses.length} chambre(s) d'écho`
        )
      ),
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Signaux Datalog"),
        h.span.class("kpi-val").children(`${totalAlerts}`),
        h.span.class("kpi-sub").children(
          `${report.readingRoomPivots.length} pivots salle de lecture · ${report.weakClaims.length} claim(s) sans trace lue`
        )
      )
    ),

    EpistemicProfileSvg(h, report, onOpen),
    report.provenanceGraph.nodes.length > 0 && ProvenanceGraphSvg(h, report, onOpen),

    (report.causalAnachronisms.length > 0 || report.allianceContradictions.length > 0) &&
      h.div.class("two-col", "mt-16").children(
        report.causalAnachronisms.length > 0 &&
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Datalog · causal_anachronism"),
            h.h3.children("Anachronismes causaux détectés"),
            h.ul.class("fact-list").children(
              ...report.causalAnachronisms.map((a) =>
                h.li.children(
                  h.strong.children(`${a.thesisId} `),
                  `(${a.causeStart} > ${a.effectEnd}) : `,
                  `${a.causeLabel} ne peut causer ${a.effectLabel}. `,
                  h.span.class("source-card-cote").children(a.note)
                )
              )
            )
          ),
        report.allianceContradictions.length > 0 &&
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Datalog · alliance_contradiction"),
            h.h3.children("Alliances alléguées contredites par les archives"),
            h.ul.class("fact-list").children(
              ...report.allianceContradictions.map((c) =>
                h.li.children(
                  h.strong.children(`${c.thesisId} `),
                  `[${c.timing === "overlap" ? "recouvrement" : "hostilité postérieure"}] : `,
                  `${c.actorA} ↔ ${c.actorB} (${c.kind}, ${c.docStart} → ${c.docEnd}) `,
                  chip(c.pieceId)
                )
              )
            )
          )
      ),

    (report.echoChamberTheses.length > 0 || report.weakClaims.length > 0) &&
      h.div.class("two-col", "mt-16").children(
        report.echoChamberTheses.length > 0 &&
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Datalog · thesis_single_root_echo"),
            h.h3.children("Chambres d'écho mono-racine"),
            h.ul.class("fact-list").children(
              ...report.echoChamberTheses.map((e) =>
                h.li.children(
                  h.strong.children(`${e.thesisId}`),
                  ` — ${e.supportCount} appui(s) qui remontent tous à une racine unique : `,
                  chip(e.singleRootId),
                  ` (${e.rootTitle})`
                )
              )
            )
          ),
        report.weakClaims.length > 0 &&
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Datalog · claim_weak_backing (auto-contrôle)"),
            h.h3.children("Verdicts fermes à réexaminer"),
            h.ul.class("fact-list").children(
              ...report.weakClaims.map((w) =>
                h.li.children(
                  h.strong.children(`${w.claimId}`),
                  ` · ${w.verdict === "refute" ? "Réfutation" : "Confirmation"} : « ${w.text} » — aucune trace lue répondant aux critères du modèle.`
                )
              )
            )
          )
      ),

    h.div.class("table-scroll", "mt-16").children(
      h.table.class("data-table").children(
        h.thead.children(
          h.tr.children(
            h.th.children("Thèse"),
            h.th.children("Statut"),
            h.th.children("Trace lue"),
            h.th.children("Racines du graphe de citations")
          )
        ),
        h.tbody.children(
          ...report.thesisRoots.map((tr) =>
            h.tr.children(
              h.td.children(h.strong.children(`${tr.thesisId} — ${tr.thesisTitle}`)),
              h.td.children(STATUS_LABEL_THESIS[tr.status] ?? tr.status),
              h.td.children(
                h.span
                  .class(
                    "badge",
                    tr.hasReadTrace ? "badge-verdict-confirme" : "badge-verdict-tronque"
                  )
                  .children(tr.hasReadTrace ? "Oui" : "Non")
              ),
              h.td.children(
                h.span.class("mono").children(`${tr.roots.length} racine(s) : `),
                ...tr.roots.map(chip)
              )
            )
          )
        )
      )
    ),

    report.readingRoomPivots.length > 0 &&
      h.div.class("table-scroll", "mt-16").children(
        h.table.class("data-table").children(
          h.thead.children(
            h.tr.children(
              h.th.children("Score"),
              h.th.children("Pièce pivot non ouverte"),
              h.th.children("Dépôt & cote"),
              h.th.children("Statut"),
              h.th.children("Impact (claims + thèses bloquées)")
            )
          ),
          h.tbody.children(
            ...report.readingRoomPivots.slice(0, 6).map((pv) =>
              h.tr.children(
                h.td.class("mono").children(h.strong.children(`${pv.priorityScore}`)),
                h.td.children(chip(pv.pieceId), " ", pv.title),
                h.td.class("mono").children(`${pv.depot} · ${pv.cote}`),
                h.td.children(
                  StatusBadge(
                    h,
                    pv.status === "a_localiser" ? "a_localiser" : "localise"
                  )
                ),
                h.td.children(
                  `${pv.dependentClaims.length} affirmation(s)` +
                    (pv.blockedTheses.length > 0
                      ? ` · bloque ${pv.blockedTheses.join(", ")}`
                      : "")
                )
              )
            )
          )
        )
      )
  )
}
