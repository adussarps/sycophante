import { UiSchema, type View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  SEMANTIC_INDEX,
  type SemanticActor,
  type SemanticActorPhase,
  type SemanticEvent,
  type SemanticPieceRef,
  type SemanticRelation,
  type SemanticRevision
} from "../generated/semanticIndex.ts"
import { LayerBadge, SourceChipRow, StatusBadge } from "./SourceChips.ts"

const ExplorerMode = Schema.Literals(["actors", "timeline", "relations", "revisions"])
type ExplorerMode = typeof ExplorerMode.Type

const RelationKindFilter = Schema.Literals([
  "all",
  "targets_for_arrest",
  "hunts",
  "finances",
  "recruits",
  "protects",
  "opposes",
  "collaborates_with"
])
type RelationKindFilter = typeof RelationKindFilter.Type

export const SemanticExplorerMessage = UiSchema.TaggedEnum({
  SetMode: { mode: ExplorerMode },
  ChangedActorQuery: { query: Schema.String },
  SelectActor: { actorKey: Schema.String },
  ChangedDateInput: { dateInput: Schema.String },
  SetRelationKind: { kind: RelationKindFilter },
  ChangedRelationQuery: { query: Schema.String },
  ChangedRevisionQuery: { query: Schema.String },
  ClickedOpenSource: { sourceId: Schema.String },
  ClickedOpenDossier: { dossierId: Schema.String }
})
type SemanticExplorerMessage = typeof SemanticExplorerMessage.Type

export const SemanticExplorerEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String },
  RequestedOpenDossier: { dossierId: Schema.String }
})

const SemanticExplorerDef = Html.component({
  name: "SemanticExplorerView",
  model: Schema.Struct({
    mode: ExplorerMode,
    actorQuery: Schema.String,
    selectedActorKey: Schema.NullOr(Schema.String),
    dateInput: Schema.String,
    relationKind: RelationKindFilter,
    relationQuery: Schema.String,
    revisionQuery: Schema.String
  }),
  message: SemanticExplorerMessage,
  events: SemanticExplorerEvents
})

// ---------------------------------------------------------------------------
// Constants, labels & lookup indices
// ---------------------------------------------------------------------------

const FEATURED_ACTOR_KEYS: ReadonlyArray<readonly [string, string]> = [
  ["banque_de_france", "Banque de France"],
  ["barbie", "Klaus Barbie"],
  ["frenay", "Henri Frenay"],
  ["benouville", "Pierre de Bénouville"],
  ["hardy", "René Hardy"],
  ["moulin", "Jean Moulin"],
  ["bonaparte_etat", "Bonaparte / État"],
  ["bce_eurosyst", "BCE / Eurosystème"],
  ["banque_worms", "Banque Worms"]
]

const TIMELINE_SHORTCUTS: ReadonlyArray<string> = [
  "1800",
  "1806",
  "1925",
  "1936",
  "1941",
  "1943-06",
  "1947",
  "1973",
  "1993",
  "2015",
  "2020"
]

const ACTOR_KIND_LABELS: Readonly<Record<SemanticActor["kind"], string>> = {
  person: "Personne",
  organisation: "Organisation",
  state_service: "Service d'État"
}

const RELATION_KIND_LABELS: Readonly<Record<string, string>> = {
  all: "Toutes",
  targets_for_arrest: "Cible d'arrestation",
  hunts: "Traque",
  finances: "Finance",
  recruits: "Recrute",
  protects: "Protège",
  opposes: "S'oppose à",
  collaborates_with: "Collabore avec"
}

const RELATION_KIND_OPTIONS: ReadonlyArray<RelationKindFilter> = [
  "all",
  "targets_for_arrest",
  "hunts",
  "finances",
  "recruits",
  "protects",
  "opposes",
  "collaborates_with"
]

const CERTAINTY_LABELS: Readonly<Record<SemanticEvent["certainty"], string>> = {
  established: "Établi",
  probable: "Probable",
  alleged: "Allégué"
}

const REVISION_FIELD_LABELS: Readonly<Record<string, string>> = {
  start: "Date de début",
  end: "Date de fin",
  role: "Rôle / statut temporel"
}

const DOSSIER_SHORT_LABELS: Readonly<Record<string, string>> = {
  "01-banque-de-france-1796-1945": "D01 · BdF 1796–1945",
  "02-banque-de-france-1945-2025": "D02 · BdF 1945–2025",
  "03-synarchie": "D03 · Synarchie",
  "05-mystere-moulin": "D05 · Mystère Moulin",
  "06-art-moderne": "D06 · Art moderne",
  "07-architecture-transatlantique": "D07 · Architecture transatlantique"
}

const ACTORS_BY_KEY: ReadonlyMap<string, SemanticActor> = new Map(
  SEMANTIC_INDEX.actors.map((a) => [a.key, a])
)

const EVENTS_BY_KEY: ReadonlyMap<string, SemanticEvent> = new Map(
  SEMANTIC_INDEX.events.map((e) => [e.key, e])
)

const dossierSlugToAppId = (slug: string): string => slug.replace(/^\d+-/, "")

const dossierLabel = (slug: string): string => DOSSIER_SHORT_LABELS[slug] ?? slug

const formatPeriod = (start: string, end?: string): string => {
  if (end === undefined) return `${start} → en cours`
  if (start === end) return start
  return `${start} → ${end}`
}

const relationBadgeClass = (kind: string): string => {
  if (kind === "targets_for_arrest" || kind === "hunts" || kind === "opposes") {
    return "badge-verdict-refute"
  }
  if (kind === "protects" || kind === "finances") {
    return "badge-verdict-confirme"
  }
  return "badge-verdict-tronque"
}

const certaintyBadgeClass = (certainty: SemanticEvent["certainty"]): string => {
  if (certainty === "established") return "badge-verdict-confirme"
  if (certainty === "probable") return "badge-verdict-tronque"
  return "badge-verdict-refute"
}

// ---------------------------------------------------------------------------
// Temporal window parser (YYYY | YYYY-MM | YYYY-MM-DD | YYYY-YYYY | range)
// ---------------------------------------------------------------------------

interface DateWindow {
  readonly qStart: string
  readonly qEnd: string
  readonly label: string
}

const daysInMonth = (year: number, month: number): string => {
  const d = new Date(Date.UTC(year, month, 0)).getUTCDate()
  return String(d).padStart(2, "0")
}

const parseSingleToken = (
  token: string
): { readonly start: string; readonly end: string } | null => {
  const t = token.trim()
  const fullMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t)
  if (fullMatch) {
    const m = Number(fullMatch[2])
    const d = Number(fullMatch[3])
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      return { start: t, end: t }
    }
    return null
  }
  const ymMatch = /^(\d{4})-(\d{2})$/.exec(t)
  if (ymMatch) {
    const y = Number(ymMatch[1])
    const m = Number(ymMatch[2])
    if (m >= 1 && m <= 12) {
      return {
        start: `${ymMatch[1]}-${ymMatch[2]}-01`,
        end: `${ymMatch[1]}-${ymMatch[2]}-${daysInMonth(y, m)}`
      }
    }
    return null
  }
  const yMatch = /^(\d{4})$/.exec(t)
  if (yMatch) {
    return {
      start: `${yMatch[1]}-01-01`,
      end: `${yMatch[1]}-12-31`
    }
  }
  return null
}

export const parseDateWindow = (raw: string): DateWindow | null => {
  const trimmed = raw.trim()
  if (trimmed.length === 0) return null

  const single = parseSingleToken(trimmed)
  if (single !== null) {
    return {
      qStart: single.start,
      qEnd: single.end,
      label:
        single.start === single.end
          ? single.start
          : `${trimmed} (${single.start} → ${single.end})`
    }
  }

  // Range: "1800-1806", "1800–1806", "1943-06..1943-09", "1943-06-01 / 1943-06-30"
  const yearRange = /^(\d{4})\s*[-–—]\s*(\d{4})$/.exec(trimmed)
  if (yearRange) {
    const a = `${yearRange[1]}-01-01`
    const b = `${yearRange[2]}-12-31`
    const qStart = a <= b ? a : `${yearRange[2]}-01-01`
    const qEnd = a <= b ? b : `${yearRange[1]}-12-31`
    return {
      qStart,
      qEnd,
      label: `${trimmed} (${qStart} → ${qEnd})`
    }
  }

  const sepParts = trimmed.split(/\s*(?:\.\.|–|—|\/|\s-\s|\s+à\s+)\s*/)
  if (sepParts.length === 2 && sepParts[0] !== undefined && sepParts[1] !== undefined) {
    const left = parseSingleToken(sepParts[0])
    const right = parseSingleToken(sepParts[1])
    if (left !== null && right !== null) {
      const qStart = left.start <= right.end ? left.start : right.start
      const qEnd = left.start <= right.end ? right.end : left.end
      return {
        qStart,
        qEnd,
        label: `${qStart} → ${qEnd}`
      }
    }
  }

  return null
}

const phaseActiveInWindow = (
  phase: SemanticActorPhase,
  qStart: string,
  qEnd: string
): boolean => phase.since <= qEnd && (phase.expired ?? "9999-12-31") >= qStart

const rangeOverlapsWindow = (
  start: string,
  end: string,
  qStart: string,
  qEnd: string
): boolean => start <= qEnd && end >= qStart

// ---------------------------------------------------------------------------
// Reusable UI fragments
// ---------------------------------------------------------------------------

const PieceChip = (
  h: Html.H<SemanticExplorerMessage>,
  pieceId: string,
  locator?: string
): View.Content<SemanticExplorerMessage, never> => {
  const piece: SemanticPieceRef | undefined = SEMANTIC_INDEX.pieces[pieceId]
  const title = piece
    ? `${piece.id} — ${piece.title} (${piece.depot})`
    : `Ouvrir la source ${pieceId}`
  return h.button
    .class("source-chip")
    .attrs({ type: "button", title })
    .on("click", SemanticExplorerMessage.ClickedOpenSource({ sourceId: pieceId }))
    .children(locator !== undefined ? `${pieceId} · ${locator}` : pieceId)
}

const DossierBadgeButton = (
  h: Html.H<SemanticExplorerMessage>,
  slug: string
): View.Content<SemanticExplorerMessage, never> =>
  h.button
    .class("dossier-crumb")
    .attrs({
      type: "button",
      title: `Ouvrir le dossier ${slug}`
    })
    .on(
      "click",
      SemanticExplorerMessage.ClickedOpenDossier({
        dossierId: dossierSlugToAppId(slug)
      })
    )
    .children(dossierLabel(slug))

const ActorLinkButton = (
  h: Html.H<SemanticExplorerMessage>,
  actorKey: string,
  fallbackLabel?: string
): View.Content<SemanticExplorerMessage, never> => {
  const actor = ACTORS_BY_KEY.get(actorKey)
  const text = actor?.label ?? fallbackLabel ?? actorKey
  return h.button
    .class("btn-inline-source")
    .attrs({
      type: "button",
      title: `Inspecter la fiche sémantique de ${text}`
    })
    .on("click", SemanticExplorerMessage.SelectActor({ actorKey }))
    .children(text)
}

// ---------------------------------------------------------------------------
// Mode 1 : Acteurs & Institutions
// ---------------------------------------------------------------------------

const renderActorDetail = (
  h: Html.H<SemanticExplorerMessage>,
  actor: SemanticActor
): View.Content<SemanticExplorerMessage, never> => {
  const actorRelations = SEMANTIC_INDEX.relations.filter(
    (r) => r.fromActor === actor.key || r.toActor === actor.key
  )
  const actorEvents: ReadonlyArray<SemanticEvent> = actor.eventKeys
    .map((k) => EVENTS_BY_KEY.get(k))
    .filter((ev): ev is SemanticEvent => ev !== undefined)

  return h.article.class("card", "inspector-card", "mt-16").children(
    h.div.class("portrait-head").children(
      h.div.children(
        h.div.class("inspector-kicker").children(
          `Acteur #Sourced · ${ACTOR_KIND_LABELS[actor.kind]} · ${actor.key}`
        ),
        h.h3.class("portrait-name").children(actor.label),
        h.div.class("source-chip-row").children(
          h.span.class("source-chip-label").children("Dossiers :"),
          ...actor.dossiers.map((slug) => DossierBadgeButton(h, slug))
        )
      ),
      h.div.class("claim-badges").children(
        h.span.class("badge", "badge-layer-trace").children(ACTOR_KIND_LABELS[actor.kind]),
        ...actor.camps.map((camp) => h.span.class("milestone-tag").children(camp))
      )
    ),
    h.div.class("kpi-grid").children(
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Dossiers couverts"),
        h.span.class("kpi-val").children(`${actor.dossiers.length}`)
      ),
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Phases temporelles"),
        h.span.class("kpi-val").children(`${actor.phases.length}`)
      ),
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Relations documentées"),
        h.span.class("kpi-val").children(`${actorRelations.length}`)
      ),
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Événements associés"),
        h.span.class("kpi-val").children(`${actorEvents.length}`)
      ),
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Pièces associées"),
        h.span.class("kpi-val").children(`${actor.pieceIds.length}`)
      )
    ),

    // 1. Trajectoire temporelle (#Sourced phases)
    h.div.class("sub-chart-head").children(
      h.h3.children(`Trajectoire temporelle (${actor.phases.length} phase${actor.phases.length > 1 ? "s" : ""} #Sourced)`)
    ),
    actor.phases.length === 0
      ? h.div.class("callout-plain").children(
          `Aucune phase temporelle détaillée n'est encore découpée pour cet acteur. Camp(s) statique(s) : ${actor.camps.join(" · ")}.`
        )
      : h.div.class("force-timeline").children(
          ...actor.phases.map((ph) =>
            h.article.class("card", "force-step-card").children(
              h.div.class("force-step-head").children(
                h.span.class("milestone-date").children(formatPeriod(ph.since, ph.expired)),
                h.div.class("claim-badges").children(
                  h.span.class("milestone-tag").children(ph.camp),
                  DossierBadgeButton(h, ph.dossierSlug)
                )
              ),
              h.p.class("verdict-statement").children(ph.role),
              h.div.class("source-chip-row").children(
                h.span.class("source-chip-label").children("Source #Sourced :"),
                PieceChip(h, ph.sourcePieceId, ph.locator)
              ),
              ph.previousRole !== undefined &&
                h.div.class("intrigue-box").children(
                  h.div.class("intrigue-label").children("Rectification formelle (_prev)"),
                  h.p.children(`Étiquette rectifiée / contestée : « ${ph.previousRole} »`),
                  ph.previousSource !== undefined &&
                    h.div.class("source-chip-row").children(
                      h.span.class("source-chip-label").children("Origine contestée :"),
                      PieceChip(h, ph.previousSource)
                    )
                )
            )
          )
        ),

    // 2. Relations documentées
    h.div.class("sub-chart-head").children(
      h.h3.children(`Relations documentées (${actorRelations.length})`)
    ),
    actorRelations.length === 0
      ? h.div.class("empty-state").children("Aucune relation documentée directe dans le modèle CUE.")
      : h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Période"),
                h.th.children("De → Relation → Vers"),
                h.th.children("Note d'archive"),
                h.th.children("Pièce")
              )
            ),
            h.tbody.children(
              ...actorRelations.map((rel) =>
                h.tr.children(
                  h.td.class("mono").children(formatPeriod(rel.start, rel.end)),
                  h.td.children(
                    rel.fromActor === actor.key
                      ? h.strong.children(rel.fromLabel)
                      : ActorLinkButton(h, rel.fromActor, rel.fromLabel),
                    " ",
                    h.span
                      .class("badge", relationBadgeClass(rel.kind))
                      .children(RELATION_KIND_LABELS[rel.kind] ?? rel.kind),
                    " ",
                    rel.toActor === actor.key
                      ? h.strong.children(rel.toLabel)
                      : ActorLinkButton(h, rel.toActor, rel.toLabel)
                  ),
                  h.td.children(
                    rel.note,
                    " ",
                    h.span.class("access-tag").children(`(${dossierLabel(rel.dossierSlug)})`)
                  ),
                  h.td.children(PieceChip(h, rel.pieceId))
                )
              )
            )
          )
        ),

    // 3. Événements associés
    h.div.class("sub-chart-head").children(
      h.h3.children(`Événements associés (${actorEvents.length})`)
    ),
    actorEvents.length === 0
      ? h.div.class("empty-state").children(
          "Aucun événement explicitement rattaché via actorIds pour cet acteur."
        )
      : h.div.class("verdict-list").children(
          ...actorEvents.map((ev) =>
            h.article.class("card", "milestone-card").children(
              h.div.class("milestone-head").children(
                h.span.class("milestone-date").children(formatPeriod(ev.start, ev.end)),
                h.div.class("claim-badges").children(
                  h.span
                    .class("badge", certaintyBadgeClass(ev.certainty))
                    .children(CERTAINTY_LABELS[ev.certainty]),
                  DossierBadgeButton(h, ev.dossierSlug)
                )
              ),
              h.h3.class("milestone-title").children(ev.label),
              ev.actorIds.length > 1 &&
                h.div.class("source-chip-row").children(
                  h.span.class("source-chip-label").children("Acteurs liés :"),
                  ...ev.actorIds
                    .filter((aid) => aid !== actor.key)
                    .map((aid) =>
                      h.button
                        .class("filter-pill")
                        .attrs({ type: "button" })
                        .on("click", SemanticExplorerMessage.SelectActor({ actorKey: aid }))
                        .children(ACTORS_BY_KEY.get(aid)?.label ?? aid)
                    )
                ),
              ev.evidencePieceIds.length > 0 &&
                SourceChipRow(h, ev.evidencePieceIds, (sourceId) =>
                  SemanticExplorerMessage.ClickedOpenSource({ sourceId })
                )
            )
          )
        ),

    // 4. Toutes les pièces associées
    h.div.class("sub-chart-head").children(
      h.h3.children(`Pièces associées (${actor.pieceIds.length})`)
    ),
    actor.pieceIds.length === 0
      ? h.div.class("empty-state").children("Aucune pièce rattachée à cet acteur.")
      : h.div.class("source-grid").children(
          ...actor.pieceIds.map((pid) => {
            const piece = SEMANTIC_INDEX.pieces[pid]
            if (!piece) {
              return h.article.class("card", "source-card").children(
                h.div.class("source-card-top").children(PieceChip(h, pid))
              )
            }
            return h.article.class("card", "source-card").children(
              h.div.class("source-card-top").children(
                h.span.class("source-card-id").children(piece.id),
                h.div.class("source-card-badges").children(
                  LayerBadge(h, piece.layer),
                  StatusBadge(h, piece.status)
                )
              ),
              h.h3.class("source-card-title").children(piece.title),
              h.div.class("source-card-meta").children(`${piece.date} · ${piece.depot}`),
              h.div.class("mono", "source-card-meta").children(piece.cote),
              h.div.class("source-card-actions").children(
                h.button
                  .class("btn-primary-sm")
                  .attrs({ type: "button" })
                  .on("click", SemanticExplorerMessage.ClickedOpenSource({ sourceId: piece.id }))
                  .children("Inspecter la pièce"),
                DossierBadgeButton(h, piece.dossierSlug)
              )
            )
          })
        )
  )
}

const renderActorsMode = (
  h: Html.H<SemanticExplorerMessage>,
  actorQuery: string,
  selectedActorKey: string | null
): View.Content<SemanticExplorerMessage, never> => {
  const q = actorQuery.trim().toLowerCase()
  const filteredActors = SEMANTIC_INDEX.actors.filter((a) => {
    if (q.length === 0) return true
    const phaseHay = a.phases
      .map((p) => `${p.role} ${p.camp} ${p.since} ${p.expired ?? ""} ${p.previousRole ?? ""}`)
      .join(" ")
    const hay = `${a.key} ${a.label} ${a.kind} ${ACTOR_KIND_LABELS[a.kind]} ${a.camps.join(" ")} ${a.dossiers.join(" ")} ${phaseHay}`.toLowerCase()
    return hay.includes(q)
  })

  const availableFeatured = FEATURED_ACTOR_KEYS.filter(([key]) => ACTORS_BY_KEY.has(key))
  const selectedActor =
    selectedActorKey !== null ? (ACTORS_BY_KEY.get(selectedActorKey) ?? null) : null

  return h.div.children(
    h.div.class("filter-bar").children(
      h.div.class("filter-group").children(
        h.span.class("filter-label").children("Figures phares :"),
        ...availableFeatured.map(([key, shortLabel]) =>
          h.button
            .class("filter-pill", selectedActorKey === key && "is-active")
            .attrs({ type: "button" })
            .on("click", SemanticExplorerMessage.SelectActor({ actorKey: key }))
            .children(shortLabel)
        )
      ),
      h.div.class("filter-search").children(
        h.input
          .class("search-input")
          .attrs({
            type: "search",
            placeholder: "Rechercher un acteur, camp, rôle ou dossier (ex. Banque de France, Barbie, CIC, 1943…)",
            value: actorQuery
          })
          .on("input", ({ value }) =>
            SemanticExplorerMessage.ChangedActorQuery({ query: value })
          )
      )
    ),
    h.div.class("result-count").children(
      `${filteredActors.length} acteur${filteredActors.length > 1 ? "s" : ""} sur ${SEMANTIC_INDEX.actors.length} · cliquez sur une fiche pour inspecter sa trajectoire`
    ),
    filteredActors.length === 0
      ? h.div.class("empty-state").children("Aucun acteur ne correspond à cette recherche.")
      : h.div.class("milestone-grid").children(
          ...filteredActors.map((a) => {
            const isSelected = a.key === selectedActorKey
            return h.button
              .class(
                "card",
                "milestone-card",
                isSelected ? "card-state-power" : "card-interpretation"
              )
              .attrs({
                type: "button",
                style: "text-align: left; width: 100%;"
              })
              .on("click", SemanticExplorerMessage.SelectActor({ actorKey: a.key }))
              .children(
                h.div.class("milestone-head").children(
                  h.span.class("milestone-date").children(a.key),
                  h.span
                    .class("badge", isSelected ? "badge-verdict-confirme" : "badge-layer-interpretation")
                    .children(ACTOR_KIND_LABELS[a.kind])
                ),
                h.h3.class("milestone-title").children(a.label),
                h.div.class("milestone-nature").children(a.camps.join(" · ")),
                h.div.class("access-tag").children(
                  `${a.dossiers.length} dossier${a.dossiers.length > 1 ? "s" : ""} · ${a.phases.length} phase${a.phases.length > 1 ? "s" : ""} · ${a.relationIds.length} relation${a.relationIds.length > 1 ? "s" : ""} · ${a.eventKeys.length} événement${a.eventKeys.length > 1 ? "s" : ""}`
                )
              )
          })
        ),
    selectedActor !== null && renderActorDetail(h, selectedActor)
  )
}

// ---------------------------------------------------------------------------
// Mode 2 : Date / Période
// ---------------------------------------------------------------------------

const renderTimelineMode = (
  h: Html.H<SemanticExplorerMessage>,
  dateInput: string
): View.Content<SemanticExplorerMessage, never> => {
  const win = parseDateWindow(dateInput)

  const activeActorPhases: ReadonlyArray<{
    readonly actor: SemanticActor
    readonly phases: ReadonlyArray<SemanticActorPhase>
  }> =
    win === null
      ? []
      : SEMANTIC_INDEX.actors
          .map((actor) => ({
            actor,
            phases: actor.phases.filter((ph) => phaseActiveInWindow(ph, win.qStart, win.qEnd))
          }))
          .filter((entry) => entry.phases.length > 0)

  const matchingEvents: ReadonlyArray<SemanticEvent> =
    win === null
      ? []
      : SEMANTIC_INDEX.events.filter((ev) =>
          rangeOverlapsWindow(ev.start, ev.end, win.qStart, win.qEnd)
        )

  const matchingRelations: ReadonlyArray<SemanticRelation> =
    win === null
      ? []
      : SEMANTIC_INDEX.relations.filter((rel) =>
          rangeOverlapsWindow(rel.start, rel.end, win.qStart, win.qEnd)
        )

  return h.div.children(
    h.div.class("filter-bar").children(
      h.div.class("filter-group").children(
        h.span.class("filter-label").children("Dates clés :"),
        ...TIMELINE_SHORTCUTS.map((sc) =>
          h.button
            .class("filter-pill", dateInput.trim() === sc && "is-active")
            .attrs({ type: "button" })
            .on("click", SemanticExplorerMessage.ChangedDateInput({ dateInput: sc }))
            .children(sc)
        )
      ),
      h.div.class("filter-search").children(
        h.input
          .class("search-input")
          .attrs({
            type: "search",
            placeholder: "Année (1943), mois (1943-06), jour (1943-06-21) ou plage (1800-1806)",
            value: dateInput
          })
          .on("input", ({ value }) =>
            SemanticExplorerMessage.ChangedDateInput({ dateInput: value })
          )
      )
    ),
    win === null
      ? h.div.class("empty-state").children(
          "Saisissez une date ou plage valide : année (1943), mois (1943-06), jour ISO (1943-06-21) ou plage (1800-1806)."
        )
      : h.div.children(
          h.div.class("callout-plain").children(
            h.strong.children(`Fenêtre résolue : ${win.label}`),
            ` — ${activeActorPhases.length} acteur(s) en phase active · ${matchingEvents.length} événement(s) · ${matchingRelations.length} relation(s) documentée(s)`
          ),

          // 1. Acteurs actifs à cette date
          h.div.class("sub-chart-head").children(
            h.h3.children(`1. Acteurs actifs à cette date (${activeActorPhases.length})`)
          ),
          activeActorPhases.length === 0
            ? h.div.class("empty-state").children(
                "Aucune phase temporelle d'acteur (#ActorPhase) ne couvre cette fenêtre."
              )
            : h.div.class("milestone-grid").children(
                ...activeActorPhases.map(({ actor, phases }) =>
                  h.article.class("card", "card-state-power").children(
                    h.div.class("milestone-head").children(
                      h.span.class("milestone-date").children(ACTOR_KIND_LABELS[actor.kind]),
                      h.button
                        .class("btn-link-sm")
                        .attrs({ type: "button" })
                        .on("click", SemanticExplorerMessage.SelectActor({ actorKey: actor.key }))
                        .children("Fiche complète →")
                    ),
                    h.h3.class("milestone-title").children(actor.label),
                    ...phases.map((ph) =>
                      h.div.class("tl-box", "tl-box-bank", "mt-16").children(
                        h.div.class("milestone-head").children(
                          h.span.class("mono").children(formatPeriod(ph.since, ph.expired)),
                          h.span.class("milestone-tag").children(ph.camp)
                        ),
                        h.p.children(ph.role),
                        h.div.class("source-chip-row").children(
                          PieceChip(h, ph.sourcePieceId, ph.locator),
                          DossierBadgeButton(h, ph.dossierSlug)
                        ),
                        ph.previousRole !== undefined &&
                          h.div.class("access-tag", "mt-16").children(
                            `Rectifié (_prev) : « ${ph.previousRole} »`
                          )
                      )
                    )
                  )
                )
              ),

          // 2. Événements chevauchant cette date
          h.div.class("sub-chart-head").children(
            h.h3.children(`2. Événements chevauchant cette date (${matchingEvents.length})`)
          ),
          matchingEvents.length === 0
            ? h.div.class("empty-state").children("Aucun événement modélisé ne chevauche cette fenêtre.")
            : h.div.class("verdict-list").children(
                ...matchingEvents.map((ev) =>
                  h.article.class("card", "milestone-card").children(
                    h.div.class("milestone-head").children(
                      h.span.class("milestone-date").children(formatPeriod(ev.start, ev.end)),
                      h.div.class("claim-badges").children(
                        h.span
                          .class("badge", certaintyBadgeClass(ev.certainty))
                          .children(CERTAINTY_LABELS[ev.certainty]),
                        DossierBadgeButton(h, ev.dossierSlug)
                      )
                    ),
                    h.h3.class("milestone-title").children(ev.label),
                    ev.actorIds.length > 0 &&
                      h.div.class("source-chip-row").children(
                        h.span.class("source-chip-label").children("Acteurs :"),
                        ...ev.actorIds.map((aid) =>
                          h.button
                            .class("filter-pill")
                            .attrs({ type: "button" })
                            .on("click", SemanticExplorerMessage.SelectActor({ actorKey: aid }))
                            .children(ACTORS_BY_KEY.get(aid)?.label ?? aid)
                        )
                      ),
                    ev.evidencePieceIds.length > 0 &&
                      SourceChipRow(h, ev.evidencePieceIds, (sourceId) =>
                        SemanticExplorerMessage.ClickedOpenSource({ sourceId })
                      )
                  )
                )
              ),

          // 3. Relations documentées actives à cette date
          h.div.class("sub-chart-head").children(
            h.h3.children(`3. Relations documentées actives (${matchingRelations.length})`)
          ),
          matchingRelations.length === 0
            ? h.div.class("empty-state").children("Aucune relation documentée active dans cette fenêtre.")
            : h.div.class("table-scroll").children(
                h.table.class("data-table").children(
                  h.thead.children(
                    h.tr.children(
                      h.th.children("Période"),
                      h.th.children("Acteur source"),
                      h.th.children("Relation"),
                      h.th.children("Acteur cible"),
                      h.th.children("Note"),
                      h.th.children("Pièce")
                    )
                  ),
                  h.tbody.children(
                    ...matchingRelations.map((rel) =>
                      h.tr.children(
                        h.td.class("mono").children(formatPeriod(rel.start, rel.end)),
                        h.td.children(ActorLinkButton(h, rel.fromActor, rel.fromLabel)),
                        h.td.children(
                          h.span
                            .class("badge", relationBadgeClass(rel.kind))
                            .children(RELATION_KIND_LABELS[rel.kind] ?? rel.kind)
                        ),
                        h.td.children(ActorLinkButton(h, rel.toActor, rel.toLabel)),
                        h.td.children(rel.note),
                        h.td.children(PieceChip(h, rel.pieceId))
                      )
                    )
                  )
                )
              )
        )
  )
}

// ---------------------------------------------------------------------------
// Mode 3 : Relations documentées
// ---------------------------------------------------------------------------

const renderRelationsMode = (
  h: Html.H<SemanticExplorerMessage>,
  relationKind: RelationKindFilter,
  relationQuery: string
): View.Content<SemanticExplorerMessage, never> => {
  const q = relationQuery.trim().toLowerCase()
  const filtered = SEMANTIC_INDEX.relations.filter((rel) => {
    if (relationKind !== "all" && rel.kind !== relationKind) return false
    if (q.length > 0) {
      const hay = `${rel.id} ${rel.kind} ${RELATION_KIND_LABELS[rel.kind] ?? ""} ${rel.fromActor} ${rel.fromLabel} ${rel.toActor} ${rel.toLabel} ${rel.start} ${rel.end} ${rel.pieceId} ${rel.note} ${rel.dossierSlug} ${rel.dossierTitle}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  return h.div.children(
    h.div.class("filter-bar").children(
      h.div.class("filter-group").children(
        h.span.class("filter-label").children("Type :"),
        ...RELATION_KIND_OPTIONS.map((kind) => {
          const count =
            kind === "all"
              ? SEMANTIC_INDEX.relations.length
              : SEMANTIC_INDEX.relations.filter((r) => r.kind === kind).length
          return h.button
            .class("filter-pill", relationKind === kind && "is-active")
            .attrs({ type: "button" })
            .on("click", SemanticExplorerMessage.SetRelationKind({ kind }))
            .children(`${RELATION_KIND_LABELS[kind] ?? kind} (${count})`)
        })
      ),
      h.div.class("filter-search").children(
        h.input
          .class("search-input")
          .attrs({
            type: "search",
            placeholder: "Filtrer par acteur, note, cote ou date (ex. Barbie, Frenay, Trésor, 1943…)",
            value: relationQuery
          })
          .on("input", ({ value }) =>
            SemanticExplorerMessage.ChangedRelationQuery({ query: value })
          )
      )
    ),
    h.div.class("result-count").children(
      `${filtered.length} relation${filtered.length > 1 ? "s" : ""} documentée${filtered.length > 1 ? "s" : ""} sur ${SEMANTIC_INDEX.relations.length}`
    ),
    filtered.length === 0
      ? h.div.class("empty-state").children("Aucune relation documentée ne correspond à ces critères.")
      : h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Période"),
                h.th.children("Acteur source"),
                h.th.children("Relation"),
                h.th.children("Acteur cible"),
                h.th.children("Dossier & note d'archive"),
                h.th.children("Pièce")
              )
            ),
            h.tbody.children(
              ...filtered.map((rel) =>
                h.tr.children(
                  h.td.class("mono").children(formatPeriod(rel.start, rel.end)),
                  h.td.children(ActorLinkButton(h, rel.fromActor, rel.fromLabel)),
                  h.td.children(
                    h.span
                      .class("badge", relationBadgeClass(rel.kind))
                      .children(RELATION_KIND_LABELS[rel.kind] ?? rel.kind)
                  ),
                  h.td.children(ActorLinkButton(h, rel.toActor, rel.toLabel)),
                  h.td.children(
                    h.div.children(rel.note),
                    h.div.class("lr-note-loc").children(dossierLabel(rel.dossierSlug))
                  ),
                  h.td.children(PieceChip(h, rel.pieceId))
                )
              )
            )
          )
        )
  )
}

// ---------------------------------------------------------------------------
// Mode 4 : Rectifications #Sourced / _prev
// ---------------------------------------------------------------------------

const renderRevisionsMode = (
  h: Html.H<SemanticExplorerMessage>,
  revisionQuery: string
): View.Content<SemanticExplorerMessage, never> => {
  const q = revisionQuery.trim().toLowerCase()
  const filtered: ReadonlyArray<SemanticRevision> = SEMANTIC_INDEX.revisions.filter((rev) => {
    if (q.length === 0) return true
    const hay = `${rev.dossierSlug} ${rev.dossierTitle} ${rev.entityKind} ${rev.entityId} ${rev.entityLabel} ${rev.field} ${rev.currentValue} ${rev.currentSource} ${rev.locator ?? ""} ${rev.previousValue} ${rev.previousSource}`.toLowerCase()
    return hay.includes(q)
  })

  return h.div.children(
    h.div.class("callout-plain").children(
      "Le pattern CUE #Sourced attache une pièce justificative (_source) et, en cas d'erreur factuelle ou de révision historiographique, l'ancienne valeur contestée (_prev) directement sur les dates et rôles du modèle. Aucune rectification n'efface sa trace."
    ),
    h.div.class("filter-bar").children(
      h.div.class("filter-search").children(
        h.input
          .class("search-input")
          .attrs({
            type: "search",
            placeholder: "Filtrer les rectifications (entité, valeur, pièce source…)",
            value: revisionQuery
          })
          .on("input", ({ value }) =>
            SemanticExplorerMessage.ChangedRevisionQuery({ query: value })
          )
      )
    ),
    h.div.class("result-count").children(
      `${filtered.length} rectification${filtered.length > 1 ? "s" : ""} formelle${filtered.length > 1 ? "s" : ""} sur ${SEMANTIC_INDEX.revisions.length}`
    ),
    filtered.length === 0
      ? h.div.class("empty-state").children(
          SEMANTIC_INDEX.revisions.length === 0
            ? "Aucune rectification _prev exportée dans l'index courant."
            : "Aucune rectification ne correspond à cette recherche."
        )
      : h.div.class("claim-stack").children(
          ...filtered.map((rev) => {
            const currentPiece = SEMANTIC_INDEX.pieces[rev.currentSource]
            const prevPiece = SEMANTIC_INDEX.pieces[rev.previousSource]
            return h.article.class("card", "claim-card", "claim-verdict-tronque").children(
              h.div.class("claim-head").children(
                h.div.class("claim-author-block").children(
                  rev.entityKind === "actor"
                    ? ActorLinkButton(h, rev.entityId, rev.entityLabel)
                    : h.strong.children(rev.entityLabel),
                  h.span.class("claim-work").children(
                    `${rev.entityKind === "actor" ? "Acteur" : "Événement"} (${rev.entityId}) · Champ : ${REVISION_FIELD_LABELS[rev.field] ?? rev.field}`
                  )
                ),
                h.div.class("claim-badges").children(
                  h.span.class("badge", "badge-verdict-tronque").children(`Rectifié · ${rev.field}`),
                  DossierBadgeButton(h, rev.dossierSlug)
                )
              ),
              h.div.class("claim-columns").children(
                h.div.children(
                  h.div.class("col-kicker").children("Valeur rectifiée / contestée (_prev)"),
                  h.blockquote.class("claim-quote").children(rev.previousValue),
                  h.div.class("source-chip-row").children(
                    h.span.class("source-chip-label").children("Pièce d'origine :"),
                    PieceChip(h, rev.previousSource)
                  ),
                  prevPiece !== undefined &&
                    h.div.class("lr-note-loc").children(`${prevPiece.title} (${prevPiece.date})`)
                ),
                h.div.children(
                  h.div.class("col-kicker").children("Valeur retenue (#Sourced)"),
                  h.p.class("verdict-statement").children(rev.currentValue),
                  h.div.class("source-chip-row").children(
                    h.span.class("source-chip-label").children("Pièce retenue :"),
                    PieceChip(h, rev.currentSource, rev.locator)
                  ),
                  currentPiece !== undefined &&
                    h.div.class("lr-note-loc").children(`${currentPiece.title} (${currentPiece.date})`)
                )
              )
            )
          })
        )
  )
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

const defaultActorKey = (): string | null => {
  if (ACTORS_BY_KEY.has("banque_de_france")) return "banque_de_france"
  return SEMANTIC_INDEX.actors[0]?.key ?? null
}

export const SemanticExplorerView = SemanticExplorerDef.make({
  init: () => ({
    mode: "actors" as ExplorerMode,
    actorQuery: "",
    selectedActorKey: defaultActorKey(),
    dateInput: "1943-06",
    relationKind: "all" as RelationKindFilter,
    relationQuery: "",
    revisionQuery: ""
  }),
  update: {
    SetMode: ($, { mode }) => $.evolve({ mode }),
    ChangedActorQuery: ($, { query }) => $.evolve({ actorQuery: query }),
    SelectActor: ($, { actorKey }) =>
      $.evolve({ mode: "actors" as ExplorerMode, selectedActorKey: actorKey }),
    ChangedDateInput: ($, { dateInput }) => $.evolve({ dateInput }),
    SetRelationKind: ($, { kind }) => $.evolve({ relationKind: kind }),
    ChangedRelationQuery: ($, { query }) => $.evolve({ relationQuery: query }),
    ChangedRevisionQuery: ($, { query }) => $.evolve({ revisionQuery: query }),
    ClickedOpenSource: ($, { sourceId }) =>
      $.emit(SemanticExplorerEvents.RequestedOpenSource({ sourceId })),
    ClickedOpenDossier: ($, { dossierId }) =>
      $.emit(SemanticExplorerEvents.RequestedOpenDossier({ dossierId }))
  },
  view: (h, model) => {
    const pieceCount = Object.keys(SEMANTIC_INDEX.pieces).length
    const totalPhases = SEMANTIC_INDEX.actors.reduce((acc, a) => acc + a.phases.length, 0)

    const modes: ReadonlyArray<readonly [ExplorerMode, string, string]> = [
      [
        "actors",
        "Par personnage / institution",
        `${SEMANTIC_INDEX.actors.length} acteurs · ${totalPhases} phases`
      ],
      [
        "timeline",
        "Par date / période",
        `${SEMANTIC_INDEX.events.length} événements datés`
      ],
      [
        "relations",
        "Par relation",
        `${SEMANTIC_INDEX.relations.length} liens documentés`
      ],
      [
        "revisions",
        "Rectifications #Sourced / _prev",
        `${SEMANTIC_INDEX.revisions.length} révision${SEMANTIC_INDEX.revisions.length > 1 ? "s" : ""}`
      ]
    ]

    return h.div.class("view-semantic-explorer").children(
      h.header.class("hero").children(
        h.div.class("wrap").children(
          h.div.class("kicker").children(
            "συκοφάντης · Index sémantique inter-dossiers (CUE #Sourced + Datalog)"
          ),
          h.h1.class("hero-title").children("Explorateur sémantique"),
          h.p.class("hero-sub").children(
            "Interrogez transversalement les acteurs, leurs phases temporelles sourcées, les événements datés, les relations documentées et les rectifications formelles (_prev) sur l'ensemble des dossiers vérifiés."
          ),
          h.div.class("kpi-grid", "mt-16").children(
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Acteurs unifiés"),
              h.span.class("kpi-val").children(`${SEMANTIC_INDEX.actors.length}`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Phases #Sourced"),
              h.span.class("kpi-val").children(`${totalPhases}`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Événements datés"),
              h.span.class("kpi-val").children(`${SEMANTIC_INDEX.events.length}`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Relations documentées"),
              h.span.class("kpi-val").children(`${SEMANTIC_INDEX.relations.length}`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Rectifications _prev"),
              h.span.class("kpi-val", "kpi-accent").children(`${SEMANTIC_INDEX.revisions.length}`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Pièces indexées"),
              h.span.class("kpi-val").children(`${pieceCount}`)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("lens-tabs").attrs({ role: "tablist" }).children(
          ...modes.map(([id, title, sub]) => {
            const active = model.mode === id
            return h.button
              .class("lens-tab", active && "is-active")
              .attrs({
                type: "button",
                role: "tab",
                "aria-selected": active ? "true" : "false"
              })
              .on("click", SemanticExplorerMessage.SetMode({ mode: id }))
              .children(
                h.div.children(title),
                h.div.class("access-tag").children(sub)
              )
          })
        ),
        model.mode === "actors" &&
          renderActorsMode(h, model.actorQuery, model.selectedActorKey),
        model.mode === "timeline" && renderTimelineMode(h, model.dateInput),
        model.mode === "relations" &&
          renderRelationsMode(h, model.relationKind, model.relationQuery),
        model.mode === "revisions" && renderRevisionsMode(h, model.revisionQuery)
      )
    )
  }
})
