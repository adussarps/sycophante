import { Command, Subscription, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { resolveIiifPage } from "../framework/iiifEngine.ts"
import { getPieceIndexEntry, loadPieceDocument } from "../framework/pieceLoader.ts"
import {
  buildPieceHash,
  supportKindClass,
  supportKindShortLabel,
  supportKindTooltip
} from "../framework/supportBadge.ts"
import type {
  CompiledPieceDocument,
  CompiledPieceExcerpt,
  CompiledPieceMedia
} from "../generated/piecesIndex.ts"
import { LayerBadge, StatusBadge } from "../components/SourceChips.ts"

const loadedDocuments = new Map<string, CompiledPieceDocument>()

const IIIF_TIMEOUT_MS = 10_000

const isHttpUrl = (url: string | undefined): url is string =>
  url !== undefined && (url.startsWith("https://") || url.startsWith("http://"))

const isGallicaUrl = (url: string | undefined): url is string =>
  isHttpUrl(url) && url.includes("gallica.bnf.fr")

const resolveGallicaRefUrl = (
  doc: CompiledPieceDocument | undefined,
  indexGallicaUrl: string | undefined,
  activeMedia: CompiledPieceMedia | undefined
): string | undefined => {
  if (isGallicaUrl(activeMedia?.externalUrl)) return activeMedia.externalUrl
  if (isGallicaUrl(doc?.gallicaUrl)) return doc.gallicaUrl
  if (isGallicaUrl(indexGallicaUrl)) return indexGallicaUrl
  if (isGallicaUrl(doc?.url)) return doc.url
  if (isGallicaUrl(doc?.secondaryUrl)) return doc.secondaryUrl
  return undefined
}

const getLocalFacsimileIndices = (
  media: ReadonlyArray<CompiledPieceMedia>
): ReadonlyArray<number> => {
  const out: Array<number> = []
  for (let i = 0; i < media.length; i++) {
    const m = media[i]!
    if (m.kind === "facsimile" && !m.lfsMissing) out.push(i)
  }
  return out
}

const chooseInitialMediaIdx = (
  { media, defaultPage: docDefaultPage, verbatimExcerpts }: CompiledPieceDocument,
  requestedPage: number | null
): number => {
  if (media.length === 0) return -1
  if (requestedPage !== null) {
    const exactFac = media.findIndex(
      (m) => m.kind === "facsimile" && !m.lfsMissing && m.page === requestedPage
    )
    if (exactFac >= 0) return exactFac
    // A page number may refer to the second PDF attached to the same fiche.
    const targets = new Set(verbatimExcerpts.filter((e) => e.page === requestedPage).map((e) => e.media))
    if (targets.size === 1) {
      const exactPdf = media.findIndex((m) => m.kind === "pdf" && !m.lfsMissing && targets.has(m.id))
      if (exactPdf >= 0) return exactPdf
    }
    const pdfIdx = media.findIndex((m) => m.kind === "pdf" && !m.lfsMissing)
    if (pdfIdx >= 0) return pdfIdx
    if (docDefaultPage !== null) {
      const defaultFac = media.findIndex(
        (m) => m.kind === "facsimile" && !m.lfsMissing && m.page === docDefaultPage
      )
      if (defaultFac >= 0) return defaultFac
    }
    const anyFac = media.findIndex((m) => m.kind === "facsimile" && !m.lfsMissing)
    if (anyFac >= 0) return anyFac
    const iiifIdx = media.findIndex((m) => m.kind === "iiif")
    if (iiifIdx >= 0) return iiifIdx
  }
  if (docDefaultPage !== null) {
    const defaultFac = media.findIndex(
      (m) => m.kind === "facsimile" && !m.lfsMissing && m.page === docDefaultPage
    )
    if (defaultFac >= 0) return defaultFac
  }
  const facIdx = media.findIndex((m) => m.kind === "facsimile" && !m.lfsMissing)
  if (facIdx >= 0) return facIdx
  const pdfIdx = media.findIndex((m) => m.kind === "pdf" && !m.lfsMissing)
  if (pdfIdx >= 0) return pdfIdx
  const iiifIdx = media.findIndex((m) => m.kind === "iiif")
  if (iiifIdx >= 0) return iiifIdx
  return 0
}

const chooseInitialPage = (
  media: CompiledPieceMedia | undefined,
  requestedPage: number | null,
  docDefaultPage: number | null
): number => {
  if (requestedPage !== null && requestedPage > 0) return requestedPage
  if (media?.defaultPage && media.defaultPage > 0) return media.defaultPage
  if (media?.page && media.page > 0) return media.page
  if (docDefaultPage && docDefaultPage > 0) return docDefaultPage
  return 1
}

const mediaTabLabel = (media: CompiledPieceMedia, idx: number): string => {
  if (media.kind === "facsimile") {
    if (media.label.toLowerCase().includes("titre")) return "Page de titre"
    return media.page ? `Planche p. ${media.page}` : `Fac-similé ${idx + 1}`
  }
  if (media.kind === "pdf") {
    const size = media.kb ? ` · ${media.kb} Ko` : ""
    return `PDF archivé${size}`
  }
  if (media.kind === "iiif") {
    if (media.provider === "gallica") return "IIIF Gallica (BnF)"
    if (media.provider === "archive") return "IIIF Internet Archive"
    if (media.provider === "erara") return "IIIF e-rara"
    return "IIIF"
  }
  if (media.kind === "normatif") return "Texte officiel"
  return "Portail externe"
}

const findMediaIdxForExcerpt = (
  media: ReadonlyArray<CompiledPieceMedia>,
  excerpt: CompiledPieceExcerpt
): number => {
  if (excerpt.facsimile) {
    const byId = media.findIndex(
      (m) => m.kind === "facsimile" && !m.lfsMissing && m.id === excerpt.facsimile
    )
    if (byId >= 0) return byId
    const clean = excerpt.facsimile.replace(/^.*\//, "")
    const byUrl = media.findIndex(
      (m) =>
        m.kind === "facsimile" && !m.lfsMissing && (m.url?.endsWith(clean) ?? false)
    )
    if (byUrl >= 0) return byUrl
  }
  if (excerpt.media) {
    const byId = media.findIndex(
      (m) => m.id === excerpt.media && !m.lfsMissing
    )
    if (byId >= 0) return byId
  }
  if (excerpt.page !== undefined) {
    const facByPage = media.findIndex(
      (m) => m.kind === "facsimile" && !m.lfsMissing && m.page === excerpt.page
    )
    if (facByPage >= 0) return facByPage
  }
  if (excerpt.media === "pdf") {
    const idx = media.findIndex((m) => m.kind === "pdf" && !m.lfsMissing)
    if (idx >= 0) return idx
  }
  if (excerpt.media === "facsimile") {
    const idx = media.findIndex((m) => m.kind === "facsimile" && !m.lfsMissing)
    if (idx >= 0) return idx
  }
  if (excerpt.page !== undefined) {
    const pdfIdx = media.findIndex((m) => m.kind === "pdf" && !m.lfsMissing)
    if (pdfIdx >= 0) return pdfIdx
    const iiifIdx = media.findIndex((m) => m.kind === "iiif")
    if (iiifIdx >= 0) return iiifIdx
  }
  if (excerpt.media === "iiif") {
    const idx = media.findIndex((m) => m.kind === "iiif")
    if (idx >= 0) return idx
  }
  return -1
}

const SyncPieceUrl = Command.make(
  "SyncPieceUrl",
  { args: { pieceId: Schema.String, page: Schema.NullOr(Schema.Number) } },
  ({ pieceId, page }) =>
    Effect.sync(() => {
      if (typeof window === "undefined") return
      const target = buildPieceHash(pieceId, page)
      if (window.location.hash !== target) {
        window.history.replaceState(null, "", target)
      }
    })
)

const CopyPermalink = Command.make(
  "CopyPermalink",
  { args: { pieceId: Schema.String, page: Schema.NullOr(Schema.Number) } },
  ({ pieceId, page }) =>
    Effect.sync(() => {
      if (typeof window === "undefined") return
      const hash = buildPieceHash(pieceId, page)
      const fullUrl = `${window.location.origin}${window.location.pathname}${hash}`
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullUrl).catch(() => {})
      }
    })
)

export const PieceReaderMessage = UiSchema.TaggedEnum({
  DocLoaded: {
    pieceId: Schema.String,
    initialPage: Schema.NullOr(Schema.Number),
    mediaIdx: Schema.Number,
    page: Schema.Number,
    totalPages: Schema.NullOr(Schema.Number)
  },
  DocFailed: { pieceId: Schema.String, error: Schema.String },
  SelectedMedia: { idx: Schema.Number },
  ChangedPage: { page: Schema.Number },
  EditedPageInput: { value: Schema.String },
  SubmittedPageInput: {},
  SteppedPage: { delta: Schema.Number },
  SteppedLocalPlate: { delta: Schema.Number },
  ZoomedBy: { delta: Schema.Number },
  ResetView: {},
  RotatedRight: {},
  ToggledContrast: {},
  PannedBy: { dx: Schema.Number, dy: Schema.Number },
  SetDragging: { dragging: Schema.Boolean },
  SelectedMobilePane: { pane: Schema.Literals(["doc", "apparatus"]) },
  JumpedToExcerpt: {
    excerptIdx: Schema.Number,
    mediaIdx: Schema.Number,
    page: Schema.NullOr(Schema.Number)
  },
  PdfStarted: {},
  PdfRendered: { numPages: Schema.Number, page: Schema.Number },
  PdfFailed: { error: Schema.String },
  IiifStarted: {},
  IiifResolved: {
    imageUrl: Schema.String,
    pageUrl: Schema.String,
    embedUrl: Schema.String,
    totalPages: Schema.NullOr(Schema.Number),
    providerLabel: Schema.String
  },
  IiifImageLoaded: {},
  IiifFailed: {},
  IiifTimedOut: {},
  RetriedIiif: {},
  ToggledIiifEmbed: {},
  ClickedCopyPermalink: {},
  ClickedBack: {},
  ClickedCitedSection: { sectionId: Schema.String }
})

export const PieceReaderEvents = UiSchema.TaggedEnum({
  RequestedBack: {},
  RequestedNavigateSection: { sectionId: Schema.String }
})

const PieceReaderDef = Html.component({
  name: "PieceReaderView",
  props: Schema.Struct({
    pieceId: Schema.String,
    initialPage: Schema.NullOr(Schema.Number),
    returnLabel: Schema.String
  }),
  model: Schema.Struct({
    loadedPieceId: Schema.NullOr(Schema.String),
    loading: Schema.Boolean,
    loadError: Schema.NullOr(Schema.String),
    activeMediaIdx: Schema.Number,
    currentPage: Schema.Number,
    pageInput: Schema.String,
    totalPages: Schema.NullOr(Schema.Number),
    pdfStatus: Schema.Literals(["idle", "loading", "ready", "error"]),
    pdfError: Schema.NullOr(Schema.String),
    iiifStatus: Schema.Literals(["idle", "loading", "ready", "error", "timeout"]),
    iiifRetryCount: Schema.Number,
    iiifImageUrl: Schema.String,
    iiifPageUrl: Schema.String,
    iiifEmbedUrl: Schema.String,
    iiifProviderLabel: Schema.String,
    iiifUseEmbed: Schema.Boolean,
    zoom: Schema.Number,
    rotation: Schema.Number,
    panX: Schema.Number,
    panY: Schema.Number,
    dragging: Schema.Boolean,
    highContrast: Schema.Boolean,
    mobilePane: Schema.Literals(["doc", "apparatus"]),
    activeExcerptIdx: Schema.NullOr(Schema.Number),
    copiedPermalink: Schema.Boolean
  }),
  message: PieceReaderMessage,
  events: PieceReaderEvents
})

export const PieceReaderView = PieceReaderDef.make({
  init: ($) => ({
    loadedPieceId: null,
    loading: true,
    loadError: null,
    activeMediaIdx: 0,
    currentPage: $.props.initialPage ?? 1,
    pageInput: String($.props.initialPage ?? 1),
    totalPages: null,
    pdfStatus: "idle",
    pdfError: null,
    iiifStatus: "idle",
    iiifRetryCount: 0,
    iiifImageUrl: "",
    iiifPageUrl: "",
    iiifEmbedUrl: "",
    iiifProviderLabel: "",
    iiifUseEmbed: false,
    zoom: 1,
    rotation: 0,
    panX: 0,
    panY: 0,
    dragging: false,
    highContrast: false,
    mobilePane: "doc",
    activeExcerptIdx: null,
    copiedPermalink: false
  }),

  update: {
    DocLoaded: ($, { pieceId, mediaIdx, page, totalPages }) =>
      $.evolve({
        loadedPieceId: pieceId,
        loading: false,
        loadError: null,
        activeMediaIdx: mediaIdx,
        currentPage: page,
        pageInput: String(page),
        totalPages,
        pdfStatus: "idle",
        pdfError: null,
        iiifStatus: "idle",
        iiifRetryCount: 0,
        iiifImageUrl: "",
        iiifPageUrl: "",
        iiifEmbedUrl: "",
        iiifUseEmbed: false,
        zoom: 1,
        rotation: 0,
        panX: 0,
        panY: 0,
        activeExcerptIdx: null,
        copiedPermalink: false
      }),

    DocFailed: ($, { error }) =>
      $.evolve({
        loading: false,
        loadError: error
      }),

    SelectedMedia: ($, { idx }) => {
      const doc = $.model.loadedPieceId
        ? loadedDocuments.get($.model.loadedPieceId)
        : undefined
      const media = doc?.media[idx]
      const nextPage = chooseInitialPage(media, null, doc?.defaultPage ?? null)
      const isPaged = media?.kind === "pdf" || media?.kind === "iiif"
      return $.evolve({
        activeMediaIdx: idx,
        currentPage: nextPage,
        pageInput: String(nextPage),
        totalPages: null,
        pdfStatus: media?.kind === "pdf" ? "loading" : "idle",
        pdfError: null,
        iiifStatus: media?.kind === "iiif" ? "loading" : "idle",
        iiifRetryCount: 0,
        iiifImageUrl: "",
        iiifUseEmbed: false,
        zoom: 1,
        rotation: 0,
        panX: 0,
        panY: 0,
        copiedPermalink: false
      }).run(
        SyncPieceUrl.make({
          pieceId: $.props.pieceId,
          page: isPaged ? nextPage : null
        }).pipe(Command.asNoop)
      )
    },

    ChangedPage: ($, { page }) => {
      const clamped = Math.max(
        1,
        $.model.totalPages !== null ? Math.min(page, $.model.totalPages) : page
      )
      return $.evolve({
        currentPage: clamped,
        pageInput: String(clamped),
        panX: 0,
        panY: 0,
        copiedPermalink: false
      }).run(
        SyncPieceUrl.make({
          pieceId: $.props.pieceId,
          page: clamped
        }).pipe(Command.asNoop)
      )
    },

    EditedPageInput: ($, { value }) => $.evolve({ pageInput: value }),

    SubmittedPageInput: ($) => {
      const parsed = Number.parseInt($.model.pageInput.trim(), 10)
      if (!Number.isFinite(parsed) || parsed < 1) {
        return $.evolve({ pageInput: String($.model.currentPage) })
      }
      const clamped =
        $.model.totalPages !== null
          ? Math.min(Math.max(1, parsed), $.model.totalPages)
          : Math.max(1, parsed)
      return $.evolve({
        currentPage: clamped,
        pageInput: String(clamped),
        panX: 0,
        panY: 0,
        copiedPermalink: false
      }).run(
        SyncPieceUrl.make({
          pieceId: $.props.pieceId,
          page: clamped
        }).pipe(Command.asNoop)
      )
    },

    SteppedPage: ($, { delta }) => {
      const raw = $.model.currentPage + delta
      const clamped = Math.max(
        1,
        $.model.totalPages !== null ? Math.min(raw, $.model.totalPages) : raw
      )
      if (clamped === $.model.currentPage) return $.model
      return $.evolve({
        currentPage: clamped,
        pageInput: String(clamped),
        panX: 0,
        panY: 0,
        copiedPermalink: false
      }).run(
        SyncPieceUrl.make({
          pieceId: $.props.pieceId,
          page: clamped
        }).pipe(Command.asNoop)
      )
    },

    SteppedLocalPlate: ($, { delta }) => {
      const doc = $.model.loadedPieceId
        ? loadedDocuments.get($.model.loadedPieceId)
        : undefined
      if (!doc) return $.model
      const localPlates = getLocalFacsimileIndices(doc.media)
      if (localPlates.length <= 1) return $.model
      const pos = localPlates.indexOf($.model.activeMediaIdx)
      if (pos < 0) return $.model
      const nextPos = Math.min(localPlates.length - 1, Math.max(0, pos + delta))
      if (nextPos === pos) return $.model
      const nextIdx = localPlates[nextPos]!
      const nextMedia = doc.media[nextIdx]
      const nextPage = nextMedia?.page ?? $.model.currentPage
      return $.evolve({
        activeMediaIdx: nextIdx,
        currentPage: nextPage,
        pageInput: String(nextPage),
        zoom: 1,
        rotation: 0,
        panX: 0,
        panY: 0,
        copiedPermalink: false
      })
    },

    ZoomedBy: ($, { delta }) => {
      const next = Math.round(Math.min(4, Math.max(0.5, $.model.zoom + delta)) * 100) / 100
      return $.evolve({ zoom: next })
    },

    ResetView: ($) =>
      $.evolve({ zoom: 1, rotation: 0, panX: 0, panY: 0 }),

    RotatedRight: ($) =>
      $.evolve({ rotation: ($.model.rotation + 90) % 360 }),

    ToggledContrast: ($) =>
      $.evolve({ highContrast: !$.model.highContrast }),

    PannedBy: ($, { dx, dy }) =>
      $.evolve({ panX: $.model.panX + dx, panY: $.model.panY + dy }),

    SetDragging: ($, { dragging }) => $.evolve({ dragging }),

    SelectedMobilePane: ($, { pane }) => $.evolve({ mobilePane: pane }),

    JumpedToExcerpt: ($, { excerptIdx, mediaIdx, page }) => {
      const nextMediaIdx = mediaIdx >= 0 ? mediaIdx : $.model.activeMediaIdx
      const nextPage = page && page > 0 ? page : $.model.currentPage
      return $.evolve({
        activeExcerptIdx: excerptIdx,
        activeMediaIdx: nextMediaIdx,
        currentPage: nextPage,
        pageInput: String(nextPage),
        mobilePane: "doc",
        panX: 0,
        panY: 0,
        copiedPermalink: false
      }).run(
        SyncPieceUrl.make({
          pieceId: $.props.pieceId,
          page: page && page > 0 ? page : null
        }).pipe(Command.asNoop)
      )
    },

    PdfStarted: ($) => $.evolve({ pdfStatus: "loading", pdfError: null }),

    PdfRendered: ($, { numPages, page }) =>
      $.evolve({
        pdfStatus: "ready",
        pdfError: null,
        totalPages: numPages,
        currentPage: page,
        pageInput: String(page)
      }),

    PdfFailed: ($, { error }) =>
      $.evolve({ pdfStatus: "error", pdfError: error }),

    IiifStarted: ($) => $.evolve({ iiifStatus: "loading" }),

    IiifResolved: (
      $,
      { imageUrl, pageUrl, embedUrl, totalPages, providerLabel }
    ) =>
      $.evolve({
        iiifImageUrl: imageUrl,
        iiifPageUrl: pageUrl,
        iiifEmbedUrl: embedUrl,
        totalPages: totalPages ?? $.model.totalPages,
        iiifProviderLabel: providerLabel,
        iiifStatus: imageUrl ? "loading" : "error"
      }),

    IiifImageLoaded: ($) => $.evolve({ iiifStatus: "ready" }),

    IiifFailed: ($) => $.evolve({ iiifStatus: "error" }),

    IiifTimedOut: ($) =>
      $.model.iiifStatus === "loading"
        ? $.evolve({ iiifStatus: "timeout" })
        : $.model,

    RetriedIiif: ($) =>
      $.evolve({
        iiifStatus: "loading",
        iiifImageUrl: "",
        iiifRetryCount: $.model.iiifRetryCount + 1
      }),

    ToggledIiifEmbed: ($) => $.evolve({ iiifUseEmbed: !$.model.iiifUseEmbed }),

    ClickedCopyPermalink: ($) => {
      const doc = $.model.loadedPieceId
        ? loadedDocuments.get($.model.loadedPieceId)
        : undefined
      const activeMedia = doc?.media[$.model.activeMediaIdx]
      const isPaged =
        activeMedia?.kind === "pdf" || activeMedia?.kind === "iiif"
      return $.evolve({ copiedPermalink: true }).run(
        CopyPermalink.make({
          pieceId: $.props.pieceId,
          page: isPaged ? $.model.currentPage : null
        }).pipe(Command.asNoop)
      )
    },

    ClickedBack: ($) => $.emit(PieceReaderEvents.RequestedBack()),

    ClickedCitedSection: ($, { sectionId }) =>
      $.emit(PieceReaderEvents.RequestedNavigateSection({ sectionId }))
  },

  subscriptions: ($) => {
    const doc = $.model.loadedPieceId
      ? loadedDocuments.get($.model.loadedPieceId)
      : undefined
    const activeMedia =
      doc && $.model.activeMediaIdx >= 0
        ? doc.media[$.model.activeMediaIdx]
        : undefined

    const loadDocSub = Subscription.direct<
      undefined,
      typeof PieceReaderMessage.Type
    >(
      "LoadPieceDoc",
      [$.props.pieceId, $.props.initialPage ?? -1],
      undefined,
      (_ctx, controls) => {
        let cancelled = false
        const targetId = $.props.pieceId
        const reqPage = $.props.initialPage
        loadPieceDocument(targetId)
          .then((loaded) => {
            if (cancelled) return
            loadedDocuments.set(targetId, loaded)
            const mediaIdx = chooseInitialMediaIdx(loaded, reqPage)
            const chosen = mediaIdx >= 0 ? loaded.media[mediaIdx] : undefined
            const page = chooseInitialPage(chosen, reqPage, loaded.defaultPage)
            controls.emit(
              PieceReaderMessage.DocLoaded({
                pieceId: targetId,
                initialPage: reqPage,
                mediaIdx,
                page,
                totalPages: null
              })
            )
          })
          .catch((err) => {
            if (cancelled) return
            controls.emit(
              PieceReaderMessage.DocFailed({
                pieceId: targetId,
                error:
                  err instanceof Error
                    ? err.message
                    : "Erreur de chargement de la pièce"
              })
            )
          })
        return () => {
          cancelled = true
        }
      }
    )

    const pdfSub =
      activeMedia &&
      activeMedia.kind === "pdf" &&
      activeMedia.url &&
      !activeMedia.lfsMissing
        ? Subscription.direct<undefined, typeof PieceReaderMessage.Type>(
            "RenderPdfPage",
            [
              $.model.loadedPieceId ?? "",
              activeMedia.url,
              $.model.currentPage,
              $.model.zoom,
              $.model.rotation,
              $.model.mobilePane
            ],
            undefined,
            (_ctx, controls) => {
              const controller = new AbortController()
              const { signal } = controller
              const pdfUrl = activeMedia.url!
              const page = $.model.currentPage
              const zoom = $.model.zoom
              const rotation = $.model.rotation
              controls.emit(PieceReaderMessage.PdfStarted())

              const renderWhenMounted = (attempt: number) => {
                if (signal.aborted) return
                const canvas = document.getElementById(
                  "reader-pdf-canvas"
                ) as HTMLCanvasElement | null
                if (!canvas) {
                  if (attempt < 15) {
                    window.requestAnimationFrame(() =>
                      renderWhenMounted(attempt + 1)
                    )
                  }
                  return
                }
                const textLayer = document.getElementById(
                  "reader-pdf-text-layer"
                )
                const viewportEl = document.getElementById(
                  "reader-stage-viewport"
                )
                const availableWidth = viewportEl
                  ? Math.max(260, viewportEl.clientWidth - 28)
                  : 680
                const baseScale = Math.min(
                  1.35,
                  Math.max(0.45, availableWidth / 620)
                )

                import("../framework/pdfEngine.ts")
                  .then(({ renderPdfPageToCanvas }) =>
                    renderPdfPageToCanvas({
                      url: pdfUrl,
                      page,
                      scale: baseScale * zoom,
                      rotation,
                      canvas,
                      signal,
                      textLayer
                    })
                  )
                  .then((res) => {
                    if (signal.aborted) return
                    controls.emit(
                      PieceReaderMessage.PdfRendered({
                        numPages: res.numPages,
                        page: res.page
                      })
                    )
                  })
                  .catch((err) => {
                    if (signal.aborted) return
                    controls.emit(
                      PieceReaderMessage.PdfFailed({
                        error:
                          err instanceof Error
                            ? err.message
                            : "Impossible de rendre le PDF"
                      })
                    )
                  })
              }

              window.requestAnimationFrame(() => renderWhenMounted(0))

              return () => controller.abort()
            }
          )
        : false

    const iiifSub =
      activeMedia && activeMedia.kind === "iiif"
        ? Subscription.direct<undefined, typeof PieceReaderMessage.Type>(
            "ResolveIiifPage",
            [
              $.model.loadedPieceId ?? "",
              activeMedia.provider ?? "",
              activeMedia.ark ?? activeMedia.iaId ?? activeMedia.eraraId ?? "",
              $.model.currentPage,
              $.model.iiifRetryCount
            ],
            undefined,
            (_ctx, controls) => {
              let cancelled = false
              controls.emit(PieceReaderMessage.IiifStarted())
              resolveIiifPage(activeMedia, $.model.currentPage)
                .then((resolved) => {
                  if (cancelled) return
                  controls.emit(
                    PieceReaderMessage.IiifResolved({
                      imageUrl: resolved.imageUrl,
                      pageUrl: resolved.pageUrl,
                      embedUrl: resolved.embedUrl ?? "",
                      totalPages: resolved.totalPages ?? null,
                      providerLabel: resolved.providerLabel
                    })
                  )
                })
                .catch(() => {
                  if (cancelled) return
                  controls.emit(PieceReaderMessage.IiifFailed())
                })
              return () => {
                cancelled = true
              }
            }
          )
        : false

    const iiifTimeoutSub =
      activeMedia &&
      activeMedia.kind === "iiif" &&
      $.model.iiifStatus === "loading" &&
      !$.model.iiifUseEmbed
        ? Subscription.direct<undefined, typeof PieceReaderMessage.Type>(
            "IiifTimeout",
            [
              $.model.loadedPieceId ?? "",
              $.model.currentPage,
              $.model.iiifRetryCount
            ],
            undefined,
            (_ctx, controls) => {
              if (typeof window === "undefined") return () => {}
              const timer = window.setTimeout(() => {
                controls.emit(PieceReaderMessage.IiifTimedOut())
              }, IIIF_TIMEOUT_MS)
              return () => {
                window.clearTimeout(timer)
              }
            }
          )
        : false

    const localFacCount = doc ? getLocalFacsimileIndices(doc.media).length : 0
    const pointerAndKeysSub = Subscription.direct<
      undefined,
      typeof PieceReaderMessage.Type
    >(
      "ReaderPointerAndKeys",
      [$.model.loadedPieceId ?? "", activeMedia?.kind ?? "none", localFacCount],
      undefined,
      (_ctx, controls) => {
        if (typeof window === "undefined") return () => {}
        let isPanning = false
        let lastX = 0
        let lastY = 0
        const isImageStage =
          activeMedia?.kind === "facsimile" || activeMedia?.kind === "iiif"
        const isPaged =
          activeMedia?.kind === "pdf" || activeMedia?.kind === "iiif"
        const isMultiPlateFac =
          activeMedia?.kind === "facsimile" && localFacCount > 1

        const onPointerDown = (ev: PointerEvent) => {
          if (!isImageStage || ev.button !== 0) return
          const target = ev.target as HTMLElement | null
          if (!target?.closest("#reader-stage-viewport")) return
          isPanning = true
          lastX = ev.clientX
          lastY = ev.clientY
          controls.emit(PieceReaderMessage.SetDragging({ dragging: true }))
        }

        const onPointerMove = (ev: PointerEvent) => {
          if (!isPanning) return
          const dx = ev.clientX - lastX
          const dy = ev.clientY - lastY
          lastX = ev.clientX
          lastY = ev.clientY
          if (dx !== 0 || dy !== 0) {
            controls.emit(PieceReaderMessage.PannedBy({ dx, dy }))
          }
        }

        const onPointerUp = () => {
          if (!isPanning) return
          isPanning = false
          controls.emit(PieceReaderMessage.SetDragging({ dragging: false }))
        }

        const onWheel = (ev: WheelEvent) => {
          if (!isImageStage) return
          const target = ev.target as HTMLElement | null
          if (!target?.closest("#reader-stage-viewport")) return
          ev.preventDefault()
          const delta = ev.deltaY < 0 ? 0.2 : -0.2
          controls.emit(PieceReaderMessage.ZoomedBy({ delta }))
        }

        const onKeyDown = (ev: KeyboardEvent) => {
          const tag = (ev.target as HTMLElement | null)?.tagName
          if (tag === "INPUT" || tag === "TEXTAREA") return
          if (isPaged && ev.key === "ArrowLeft") {
            ev.preventDefault()
            controls.emit(PieceReaderMessage.SteppedPage({ delta: -1 }))
          } else if (isPaged && ev.key === "ArrowRight") {
            ev.preventDefault()
            controls.emit(PieceReaderMessage.SteppedPage({ delta: 1 }))
          } else if (isMultiPlateFac && ev.key === "ArrowLeft") {
            ev.preventDefault()
            controls.emit(PieceReaderMessage.SteppedLocalPlate({ delta: -1 }))
          } else if (isMultiPlateFac && ev.key === "ArrowRight") {
            ev.preventDefault()
            controls.emit(PieceReaderMessage.SteppedLocalPlate({ delta: 1 }))
          } else if (ev.key === "+" || ev.key === "=") {
            controls.emit(PieceReaderMessage.ZoomedBy({ delta: 0.25 }))
          } else if (ev.key === "-") {
            controls.emit(PieceReaderMessage.ZoomedBy({ delta: -0.25 }))
          } else if (ev.key === "0") {
            controls.emit(PieceReaderMessage.ResetView())
          }
        }

        window.addEventListener("pointerdown", onPointerDown)
        window.addEventListener("pointermove", onPointerMove)
        window.addEventListener("pointerup", onPointerUp)
        window.addEventListener("pointercancel", onPointerUp)
        window.addEventListener("wheel", onWheel, { passive: false })
        window.addEventListener("keydown", onKeyDown)

        return () => {
          window.removeEventListener("pointerdown", onPointerDown)
          window.removeEventListener("pointermove", onPointerMove)
          window.removeEventListener("pointerup", onPointerUp)
          window.removeEventListener("pointercancel", onPointerUp)
          window.removeEventListener("wheel", onWheel)
          window.removeEventListener("keydown", onKeyDown)
        }
      }
    )

    return [loadDocSub, pdfSub, iiifSub, iiifTimeoutSub, pointerAndKeysSub]
  },

  view: (h, model) => {
    const pieceId = h.props.pieceId
    const indexEntry = getPieceIndexEntry(pieceId)
    const doc =
      model.loadedPieceId === pieceId ? loadedDocuments.get(pieceId) : undefined

    const title = doc?.title ?? indexEntry?.title ?? `Pièce ${pieceId}`
    const layer = doc?.layer ?? indexEntry?.layer ?? "trace"
    const status = doc?.status ?? indexEntry?.status ?? "localise"
    const supportKind = doc?.supportKind ?? indexEntry?.supportKind ?? "salle"
    const cote = doc?.cote ?? indexEntry?.cote ?? "—"
    const depot = doc?.depot ?? indexEntry?.depot ?? "—"
    const date = doc?.date ?? indexEntry?.date ?? "—"
    const nature = doc?.nature ?? indexEntry?.nature ?? "—"
    const mediaList = doc?.media ?? []
    const activeMedia =
      model.activeMediaIdx >= 0 ? mediaList[model.activeMediaIdx] : undefined

    const isVisualStage =
      activeMedia?.kind === "facsimile" ||
      activeMedia?.kind === "pdf" ||
      activeMedia?.kind === "iiif"
    const isPaged =
      activeMedia?.kind === "pdf" || activeMedia?.kind === "iiif"
    const localFacIndices = getLocalFacsimileIndices(mediaList)
    const activeLocalFacPos =
      activeMedia?.kind === "facsimile"
        ? localFacIndices.indexOf(model.activeMediaIdx)
        : -1
    const isMultiLocalFac = activeLocalFacPos >= 0 && localFacIndices.length > 1
    const zoomPct = Math.round(model.zoom * 100)

    const fallbackLocalIdx = mediaList.findIndex(
      (m) => (m.kind === "facsimile" || m.kind === "pdf") && !m.lfsMissing
    )

    const gallicaRefUrl = resolveGallicaRefUrl(
      doc,
      indexEntry?.gallicaUrl,
      activeMedia
    )

    const externalHref =
      activeMedia?.kind === "iiif" && model.iiifPageUrl
        ? model.iiifPageUrl
        : activeMedia?.kind === "pdf" && activeMedia.url
          ? `${activeMedia.url}#page=${model.currentPage}`
          : gallicaRefUrl ??
            activeMedia?.externalUrl ??
            (isHttpUrl(doc?.url) ? doc.url : undefined)

    const excerpts = doc?.verbatimExcerpts ?? []
    const numericNotes = doc?.numericNotes ?? []
    const citedIn = doc?.citedIn ?? indexEntry?.citedIn ?? []

    const renderLeftPaneBody = () => {
      if (model.loading && doc === undefined) {
        return h.div.class("reader-notice-card").children(
          h.span.class("reader-notice-eyebrow").children("Chargement"),
          h.h2.class("reader-notice-title").children("Ouverture de la pièce..."),
          h.p.class("reader-notice-body").children(
            "Chargement de la fiche normalisée et des supports associés."
          )
        )
      }

      if (model.loadError !== null) {
        return h.div.class("reader-notice-card").children(
          h.span.class("reader-notice-eyebrow").children("Erreur de chargement"),
          h.h2.class("reader-notice-title").children(`Pièce ${pieceId} introuvable`),
          h.p.class("reader-notice-body").children(model.loadError)
        )
      }

      // Mode 1 : Local WebP Facsimile
      if (activeMedia?.kind === "facsimile") {
        if (activeMedia.lfsMissing || !activeMedia.url) {
          return h.div.class("reader-notice-card").children(
            h.span.class("reader-notice-eyebrow").children("Fac-similé non hydraté"),
            h.h2.class("reader-notice-title").children(
              "Fichier binaire absent de ce déploiement"
            ),
            h.p.class("reader-notice-body").children(
              "Le fac-similé référencé est suivi par Git LFS mais n'a pas été récupéré lors de la compilation."
            ),
            isHttpUrl(doc?.url) &&
              h.div.class("reader-notice-actions").children(
                h.a
                  .class("btn-primary")
                  .attrs({
                    href: doc.url,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Consulter la source d'origine ↗")
              )
          )
        }

        const transform = `translate(${model.panX}px, ${model.panY}px) scale(${model.zoom}) rotate(${model.rotation}deg)`
        return h.div.class("reader-doc-body-wrap").style({ display: "contents" }).children(
          h.div
            .class(
              "reader-stage-viewport",
              model.dragging && "reader-stage-viewport--grabbing"
            )
            .attrs({
              id: "reader-stage-viewport",
              "aria-label": "Zone d'affichage du fac-similé (glisser pour déplacer, molette pour zoomer)"
            })
            .children(
              h.div
                .class("reader-stage-transform")
                .style({ transform })
                .children(
                  h.img
                    .class(
                      "reader-stage-img",
                      model.highContrast && "reader-contrast-boost"
                    )
                    .attrs({
                      src: activeMedia.url,
                      alt: activeMedia.caption ?? title
                    })
                )
            ),
          isMultiLocalFac &&
            h.div
              .class("reader-plate-strip")
              .attrs({
                role: "tablist",
                "aria-label": "Navigation entre les planches locales"
              })
              .children(
                ...localFacIndices.map((mediaIdx, platePos) => {
                  const plate = mediaList[mediaIdx]!
                  const isActive = mediaIdx === model.activeMediaIdx
                  const shortName = plate.label.toLowerCase().includes("titre")
                    ? "Titre"
                    : plate.page
                      ? `p. ${plate.page}`
                      : `Planche ${platePos + 1}`
                  return h.button
                    .class(
                      "reader-plate-thumb",
                      isActive && "reader-plate-thumb--active"
                    )
                    .attrs({
                      type: "button",
                      role: "tab",
                      "aria-selected": isActive ? "true" : "false",
                      title: plate.label
                    })
                    .on("click", PieceReaderMessage.SelectedMedia({ idx: mediaIdx }))
                    .children(
                      (plate.thumbUrl ?? plate.url) &&
                        h.img
                          .class("reader-plate-thumb-img")
                          .attrs({
                            src: plate.thumbUrl ?? plate.url ?? "",
                            alt: plate.label,
                            loading: "lazy"
                          }),
                      h.span.class("reader-plate-thumb-label").children(shortName)
                    )
                })
              ),
          h.div.class("reader-stage-caption").children(
            h.span.children(
              activeMedia.caption ??
                `Fac-similé local${activeMedia.page ? ` · page ${activeMedia.page}` : ""}`
            ),
            h.div.class("reader-caption-links").children(
              gallicaRefUrl &&
                h.a
                  .class("reader-secondary-link")
                  .attrs({
                    href: gallicaRefUrl,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Référence originale sur Gallica (BnF) ↗"),
              h.span.class("mono").children("Glisser · Molette · +/- · 0")
            )
          )
        )
      }

      // Mode 2 : Local PDF via dynamic pdfjs-dist
      if (activeMedia?.kind === "pdf") {
        if (activeMedia.lfsMissing || !activeMedia.url) {
          return h.div.class("reader-notice-card").children(
            h.span.class("reader-notice-eyebrow").children("PDF Git LFS non hydraté"),
            h.h2.class("reader-notice-title").children(
              "Archive PDF absente du build local"
            ),
            h.p.class("reader-notice-body").children(
              "Le PDF archivé n'a pas été récupéré depuis Git LFS. Les extraits verbatim lus sur pièce restent consultables dans le panneau de droite."
            ),
            isHttpUrl(doc?.url) &&
              h.div.class("reader-notice-actions").children(
                h.a
                  .class("btn-primary")
                  .attrs({
                    href: doc.url,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Consulter la source externe ↗")
              )
          )
        }

        return h.div.style({ display: "contents" }).children(
          h.div
            .class("reader-stage-viewport", "reader-stage-viewport--pdf")
            .attrs({
              id: "reader-stage-viewport",
              "aria-label": `Lecteur PDF page ${model.currentPage}`
            })
            .children(
              h.div
                .class(
                  "reader-pdf-frame",
                  model.highContrast && "reader-contrast-boost"
                )
                .children(
                  h.canvas
                    .class("reader-pdf-canvas")
                    .attrs({ id: "reader-pdf-canvas" }),
                  h.div
                    .class("reader-pdf-text-layer")
                    .attrs({ id: "reader-pdf-text-layer" })
                    .children()
                ),
              h.div
                .class(
                  "reader-stage-status",
                  model.pdfStatus !== "loading" &&
                    model.pdfStatus !== "error" &&
                    "reader-stage-status--hidden"
                )
                .children(
                  model.pdfStatus === "loading" &&
                    h.span.class("mono").children(
                      `Rendu de la page ${model.currentPage} (PDF.js)...`
                    ),
                  model.pdfStatus === "error" &&
                    h.div.class("reader-notice-actions").children(
                      h.span.children(
                        model.pdfError ?? "Impossible de rendre cette page PDF."
                      ),
                      h.a
                        .class("btn-primary")
                        .attrs({
                          href: `${activeMedia.url}#page=${model.currentPage}`,
                          target: "_blank",
                          rel: "noopener noreferrer"
                        })
                        .children(`Ouvrir le PDF natif (p. ${model.currentPage}) ↗`)
                    )
                )
            ),
          h.div.class("reader-stage-caption").children(
            h.span.children(
              activeMedia.caption ??
                `PDF archivé · page ${model.currentPage}${model.totalPages ? ` / ${model.totalPages}` : ""}`
            ),
            h.div.class("reader-caption-links").children(
              gallicaRefUrl &&
                h.a
                  .class("reader-secondary-link")
                  .attrs({
                    href: gallicaRefUrl,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Référence originale sur Gallica (BnF) ↗"),
              h.a
                .class("reader-secondary-link")
                .attrs({
                  href: `${activeMedia.url}#page=${model.currentPage}`,
                  target: "_blank",
                  rel: "noopener noreferrer"
                })
                .children(`Ouvrir le PDF natif (#page=${model.currentPage}) ↗`)
            )
          )
        )
      }

      // Mode 3 : IIIF (Gallica / Internet Archive / e-rara)
      if (activeMedia?.kind === "iiif") {
        if (model.iiifUseEmbed && model.iiifEmbedUrl) {
          return h.div.style({ display: "contents" }).children(
            h.iframe
              .class("reader-iiif-iframe")
              .attrs({
                src: model.iiifEmbedUrl,
                title: `${title} — Internet Archive BookReader`,
                loading: "lazy"
              })
              .children(),
            h.div.class("reader-stage-caption").children(
              h.span.children(
                `${model.iiifProviderLabel} · Vue intégrée (page ${model.currentPage})`
              ),
              h.button
                .class("reader-tool-btn")
                .attrs({ type: "button" })
                .on("click", PieceReaderMessage.ToggledIiifEmbed())
                .children("Revenir au mode image IIIF")
            )
          )
        }

        if (model.iiifStatus === "error" || model.iiifStatus === "timeout") {
          const isTimeout = model.iiifStatus === "timeout"
          const providerName =
            model.iiifProviderLabel ||
            (activeMedia.provider === "gallica" ? "Gallica (BnF)" : "IIIF")
          const targetPageUrl =
            model.iiifPageUrl ||
            gallicaRefUrl ||
            activeMedia.externalUrl ||
            (isHttpUrl(doc?.url) ? doc.url : "")
          const localSynthesis = doc?.synthesis || indexEntry?.synthesis || ""

          return h.div.class("reader-notice-card", "reader-iiif-fallback").children(
            h.span.class("reader-notice-eyebrow").children(
              isTimeout
                ? `Délai de réponse dépassé — ${providerName}`
                : `Serveur distant indisponible — ${providerName}`
            ),
            h.h2.class("reader-notice-title").children(
              isTimeout
                ? `${providerName} ne répond pas pour le feuillet ${model.currentPage}`
                : `Le serveur distant (${providerName}) n'a pas renvoyé le feuillet ${model.currentPage}`
            ),
            h.p.class("reader-notice-body").children(
              isTimeout
                ? `Le chargement depuis ${providerName} a dépassé le délai de ${Math.round(IIIF_TIMEOUT_MS / 1000)} s (panne ponctuelle ou saturation fréquente de la BnF). La transcription et les métadonnées locales restent disponibles ci-dessous sans attendre le serveur distant.`
                : `${providerName} est temporairement indisponible ou bloque les requêtes d'image IIIF directes (pare-feu anti-robot BnF). Les éléments archivés localement restent immédiatement consultables ci-dessous.`
            ),
            h.div.class("reader-notice-actions").children(
              h.button
                .class("btn-secondary")
                .attrs({ type: "button" })
                .on("click", PieceReaderMessage.RetriedIiif())
                .children("Réessayer le chargement"),
              isHttpUrl(targetPageUrl) &&
                h.a
                  .class("btn-primary")
                  .attrs({
                    href: targetPageUrl,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children(
                    `Ouvrir le feuillet ${model.currentPage} sur ${providerName} ↗`
                  ),
              isHttpUrl(doc?.secondaryUrl) &&
                h.a
                  .class("btn-secondary")
                  .attrs({
                    href: doc.secondaryUrl,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Miroir / extrait complémentaire ↗"),
              model.iiifEmbedUrl &&
                h.button
                  .class("btn-secondary")
                  .attrs({ type: "button" })
                  .on("click", PieceReaderMessage.ToggledIiifEmbed())
                  .children("Essayer le lecteur intégré"),
              fallbackLocalIdx >= 0 &&
                h.button
                  .class("btn-secondary")
                  .attrs({ type: "button" })
                  .on(
                    "click",
                    PieceReaderMessage.SelectedMedia({ idx: fallbackLocalIdx })
                  )
                  .children("Basculer sur la copie locale archivée")
            ),
            excerpts.length > 0 &&
              h.div.class("reader-normative-sheet").children(
                ...excerpts.map((ex) =>
                  h.article.class("reader-normative-article").children(
                    h.h4.children(
                      ex.locator && ex.locator !== ex.heading
                        ? `${ex.heading} — ${ex.locator}`
                        : ex.heading
                    ),
                    h.blockquote.children(ex.quote)
                  )
                )
              ),
            excerpts.length === 0 &&
              localSynthesis.length > 0 &&
              h.div.class("reader-normative-sheet").children(
                h.article.class("reader-normative-article").children(
                  h.h4.children("Synthèse locale embarquée"),
                  h.p.class("reader-prose").children(localSynthesis)
                )
              ),
            h.div.class("reader-notice-grid").children(
              h.div.class("reader-notice-kv").children(
                h.span.children("Cote"),
                h.strong.class("mono").children(cote)
              ),
              h.div.class("reader-notice-kv").children(
                h.span.children("Dépôt"),
                h.strong.children(depot)
              )
            )
          )
        }

        const transform = `translate(${model.panX}px, ${model.panY}px) scale(${model.zoom}) rotate(${model.rotation}deg)`
        return h.div.style({ display: "contents" }).children(
          h.div
            .class(
              "reader-stage-viewport",
              model.dragging && "reader-stage-viewport--grabbing"
            )
            .attrs({
              id: "reader-stage-viewport",
              "aria-label": `Visionneuse IIIF ${model.iiifProviderLabel} page ${model.currentPage}`
            })
            .children(
              model.iiifStatus === "loading" &&
                h.div.class("reader-stage-status").children(
                  h.span.class("mono").children(
                    `Chargement du feuillet ${model.currentPage} depuis ${model.iiifProviderLabel || "IIIF"}...`
                  )
                ),
              model.iiifImageUrl !== "" &&
                h.div
                  .class("reader-stage-transform")
                  .style({ transform })
                  .children(
                    h.img
                      .class(
                        "reader-stage-img",
                        model.highContrast && "reader-contrast-boost"
                      )
                      .attrs({
                        src: model.iiifImageUrl,
                        alt: `${title} — ${model.iiifProviderLabel} feuillet ${model.currentPage}`
                      })
                      .on("load", PieceReaderMessage.IiifImageLoaded())
                      .on("error", PieceReaderMessage.IiifFailed())
                  )
            ),
          h.div.class("reader-stage-caption").children(
            h.span.children(
              `${model.iiifProviderLabel || "IIIF"} · feuillet ${model.currentPage}${model.totalPages ? ` / ${model.totalPages}` : ""}${activeMedia.caption ? ` — ${activeMedia.caption}` : ""}`
            ),
            h.div.class("reader-toolbar-group").children(
              model.iiifEmbedUrl &&
                h.button
                  .class("reader-tool-btn")
                  .attrs({ type: "button" })
                  .on("click", PieceReaderMessage.ToggledIiifEmbed())
                  .children("Lecteur intégré"),
              model.iiifPageUrl &&
                h.a
                  .class("reader-secondary-link")
                  .attrs({
                    href: model.iiifPageUrl,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children(
                    activeMedia.provider === "gallica"
                      ? "Référence originale sur Gallica (BnF) ↗"
                      : "Feuillet d'origine ↗"
                  )
            )
          )
        )
      }

      // Mode 4 : Normative official HTML text (Légifrance, CC, EUR-Lex, BVerfG)
      if (activeMedia?.kind === "normatif" || supportKind === "normatif") {
        const excerpts = doc?.verbatimExcerpts ?? []
        return h.div.class("reader-notice-card").children(
          h.span.class("reader-notice-eyebrow").children(
            "Texte normatif officiel archivé"
          ),
          h.h2.class("reader-notice-title").children(title),
          h.p.class("reader-notice-body").children(
            "Les portails juridiques officiels (Légifrance, Conseil constitutionnel, EUR-Lex, BVerfG) interdisent l'intégration en cadre externe. Les dispositions exactes lues sur le texte officiel sont reproduites verbatim ci-dessous avec un lien direct vers la publication officielle."
          ),
          excerpts.length > 0 &&
            h.div.class("reader-normative-sheet").children(
              ...excerpts.map((ex) =>
                h.article.class("reader-normative-article").children(
                  h.h4.children(
                    ex.locator ? `${ex.heading} — ${ex.locator}` : ex.heading
                  ),
                  h.blockquote.children(ex.quote)
                )
              )
            ),
          h.div.class("reader-notice-actions").children(
            isHttpUrl(activeMedia?.externalUrl ?? doc?.url) &&
              h.a
                .class("btn-primary")
                .attrs({
                  href: activeMedia?.externalUrl ?? doc?.url ?? "",
                  target: "_blank",
                  rel: "noopener noreferrer"
                })
                .children("Consulter le texte officiel sur le portail ↗"),
            isHttpUrl(doc?.secondaryUrl) &&
              h.a
                .class("btn-secondary")
                .attrs({
                  href: doc.secondaryUrl,
                  target: "_blank",
                  rel: "noopener noreferrer"
                })
                .children("Miroir / source secondaire ↗")
          )
        )
      }

      // Mode 5 : Salle de lecture (localise) or External archive portal (e.g. PVCG BdF anti-bot)
      const isLocalise = status === "localise"
      return h.div.class("reader-notice-card").children(
        h.span.class("reader-notice-eyebrow").children(
          isLocalise
            ? "Notice de localisation — salle de lecture"
            : "Portail d'archives externe"
        ),
        h.h2.class("reader-notice-title").children(
          isLocalise
            ? "Document physique non numérisé (palier localisé)"
            : "Original hébergé sur un portail d'archives externe"
        ),
        h.p.class("reader-notice-body").children(
          isLocalise
            ? "Cette cote est identifiée dans l'instrument de recherche du dépôt, mais la pièce originale n'a pas encore été ouverte. Conformément à la règle de preuve de la méthode, aucun extrait verbatim ni fac-similé n'est affiché à ce palier."
            : "L'original est consultable sur le portail institutionnel ci-dessous (les registres numérisés de la Banque de France et de certains fonds publics étant protégés par filtrage anti-robot). Les extraits verbatim relevés sur pièce figurent intégralement dans le panneau de droite."
        ),
        h.div.class("reader-notice-grid").children(
          h.div.class("reader-notice-kv").children(
            h.span.children("Cote"),
            h.strong.class("mono").children(cote)
          ),
          h.div.class("reader-notice-kv").children(
            h.span.children("Dépôt"),
            h.strong.children(depot)
          ),
          h.div.class("reader-notice-kv").children(
            h.span.children("Date"),
            h.strong.children(date)
          ),
          h.div.class("reader-notice-kv").children(
            h.span.children("Nature"),
            h.strong.children(nature)
          )
        ),
        h.div.class("reader-notice-actions").children(
          isHttpUrl(activeMedia?.externalUrl ?? doc?.url) &&
            h.a
              .class("btn-primary")
              .attrs({
                href: activeMedia?.externalUrl ?? doc?.url ?? "",
                target: "_blank",
                rel: "noopener noreferrer"
              })
              .children(
                isLocalise
                  ? "Ouvrir l'instrument de recherche ↗"
                  : "Ouvrir le document sur le portail d'origine ↗"
              ),
          isHttpUrl(doc?.secondaryUrl) &&
            h.a
              .class("btn-secondary")
              .attrs({
                href: doc.secondaryUrl,
                target: "_blank",
                rel: "noopener noreferrer"
              })
              .children("Ressource complémentaire ↗")
        )
      )
    }

    return h.section
      .class("reader-shell")
      .attrs({ "aria-label": `Liseuse — Pièce ${pieceId}` })
      .children(
        // Barre supérieure de la liseuse
        h.header.class("reader-header").children(
          h.div.class("reader-header-left").children(
            h.button
              .class("reader-back-btn")
              .attrs({ type: "button" })
              .on("click", PieceReaderMessage.ClickedBack())
              .children(`← ${h.props.returnLabel}`),
            h.div.class("reader-title-block").children(
              h.div.class("reader-title-meta").children(
                h.span.class("reader-piece-id").children(pieceId),
                LayerBadge(h, layer),
                StatusBadge(h, status),
                h.span
                  .class(supportKindClass(supportKind))
                  .attrs({ title: supportKindTooltip(supportKind) })
                  .children(supportKindShortLabel(supportKind))
              ),
              h.h1.class("reader-title").children(title)
            )
          ),
          h.div.class("reader-header-actions").children(
            h.button
              .class(
                "reader-copy-btn",
                model.copiedPermalink && "reader-copy-btn--copied"
              )
              .attrs({
                type: "button",
                title: "Copier l'URL exacte de cette pièce et de cette page"
              })
              .on("click", PieceReaderMessage.ClickedCopyPermalink())
              .children(
                model.copiedPermalink ? "Lien copié ✓" : "Copier le permalien"
              )
          )
        ),

        // Onglets mobiles (<= 960px)
        h.div
          .class("reader-mobile-tabs")
          .attrs({ role: "tablist", "aria-label": "Volets de la liseuse" })
          .children(
            h.button
              .class(
                "reader-mobile-tab",
                model.mobilePane === "doc" && "active"
              )
              .attrs({
                type: "button",
                role: "tab",
                "aria-selected": model.mobilePane === "doc" ? "true" : "false"
              })
              .on(
                "click",
                PieceReaderMessage.SelectedMobilePane({ pane: "doc" })
              )
              .children("Document original"),
            h.button
              .class(
                "reader-mobile-tab",
                model.mobilePane === "apparatus" && "active"
              )
              .attrs({
                type: "button",
                role: "tab",
                "aria-selected":
                  model.mobilePane === "apparatus" ? "true" : "false"
              })
              .on(
                "click",
                PieceReaderMessage.SelectedMobilePane({ pane: "apparatus" })
              )
              .children(`Transcription (${excerpts.length})`)
          ),

        // Corps split-pane
        h.div.class("reader-split").children(
          // Volet gauche — Document original
          h.div
            .class(
              "reader-doc-pane",
              model.mobilePane !== "doc" && "reader-pane--mobile-hidden"
            )
            .children(
              mediaList.length > 1 &&
                h.div
                  .class("reader-media-tabs")
                  .attrs({
                    role: "tablist",
                    "aria-label": "Supports disponibles pour cette pièce"
                  })
                  .children(
                    ...mediaList.map((m, idx) =>
                      h.button
                        .class(
                          "reader-media-tab",
                          model.activeMediaIdx === idx && "active"
                        )
                        .attrs({
                          type: "button",
                          role: "tab",
                          "aria-selected":
                            model.activeMediaIdx === idx ? "true" : "false"
                        })
                        .on("click", PieceReaderMessage.SelectedMedia({ idx }))
                        .children(mediaTabLabel(m, idx))
                    )
                  ),

              isVisualStage &&
                h.div.class("reader-toolbar").children(
                  h.div.class("reader-toolbar-group").children(
                    h.button
                      .class("reader-tool-btn")
                      .attrs({ type: "button", title: "Zoom arrière (-)" })
                      .on("click", PieceReaderMessage.ZoomedBy({ delta: -0.25 }))
                      .children("−"),
                    h.button
                      .class("reader-tool-btn")
                      .attrs({
                        type: "button",
                        title: "Réinitialiser le zoom et le cadrage (0)"
                      })
                      .on("click", PieceReaderMessage.ResetView())
                      .children(`${zoomPct} %`),
                    h.button
                      .class("reader-tool-btn")
                      .attrs({ type: "button", title: "Zoom avant (+)" })
                      .on("click", PieceReaderMessage.ZoomedBy({ delta: 0.25 }))
                      .children("+"),
                    h.button
                      .class("reader-tool-btn")
                      .attrs({ type: "button", title: "Pivoter de 90°" })
                      .on("click", PieceReaderMessage.RotatedRight())
                      .children("↻ 90°"),
                    h.button
                      .class(
                        "reader-tool-btn",
                        model.highContrast && "active"
                      )
                      .attrs({
                        type: "button",
                        title: "Renforcer le contraste pour encres pâles"
                      })
                      .on("click", PieceReaderMessage.ToggledContrast())
                      .children("Contraste")
                  ),

                  h.div.class("reader-toolbar-group").children(
                    isMultiLocalFac &&
                      h.button
                        .class("reader-tool-btn")
                        .attrs({
                          type: "button",
                          ...(activeLocalFacPos <= 0 ? { disabled: "" } : {}),
                          title: "Planche précédente (←)"
                        })
                        .on(
                          "click",
                          PieceReaderMessage.SteppedLocalPlate({ delta: -1 })
                        )
                        .children("◀"),
                    isMultiLocalFac &&
                      h.span.class("reader-plate-counter").children(
                        `Planche ${activeLocalFacPos + 1} / ${localFacIndices.length}`
                      ),
                    isMultiLocalFac &&
                      h.button
                        .class("reader-tool-btn")
                        .attrs({
                          type: "button",
                          ...(activeLocalFacPos >= localFacIndices.length - 1
                            ? { disabled: "" }
                            : {}),
                          title: "Planche suivante (→)"
                        })
                        .on(
                          "click",
                          PieceReaderMessage.SteppedLocalPlate({ delta: 1 })
                        )
                        .children("▶"),
                    isPaged &&
                      h.button
                        .class("reader-tool-btn")
                        .attrs({
                          type: "button",
                          ...(model.currentPage <= 1 ? { disabled: "" } : {}),
                          title: "Page précédente (←)"
                        })
                        .on("click", PieceReaderMessage.SteppedPage({ delta: -1 }))
                        .children("◀"),
                    isPaged &&
                      h.div.class("reader-page-form").children(
                        h.span.children("p."),
                        h.input
                          .class("reader-page-input")
                          .attrs({
                            type: "text",
                            inputmode: "numeric",
                            value: model.pageInput,
                            "aria-label": "Numéro de page"
                          })
                          .on("input", ({ value }) =>
                            PieceReaderMessage.EditedPageInput({ value })
                          )
                          .on("keydown", ({ key }) =>
                            key === "Enter"
                              ? PieceReaderMessage.SubmittedPageInput()
                              : PieceReaderMessage.EditedPageInput({
                                  value: model.pageInput
                                })
                          ),
                        model.totalPages !== null &&
                          h.span.children(`/ ${model.totalPages}`),
                        h.button
                          .class("reader-tool-btn")
                          .attrs({ type: "button", title: "Aller à cette page" })
                          .on("click", PieceReaderMessage.SubmittedPageInput())
                          .children("OK")
                      ),
                    isPaged &&
                      h.button
                        .class("reader-tool-btn")
                        .attrs({
                          type: "button",
                          ...(model.totalPages !== null &&
                          model.currentPage >= model.totalPages
                            ? { disabled: "" }
                            : {}),
                          title: "Page suivante (→)"
                        })
                        .on("click", PieceReaderMessage.SteppedPage({ delta: 1 }))
                        .children("▶"),
                    externalHref &&
                      h.a
                        .class("reader-tool-btn")
                        .attrs({
                          href: externalHref,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          title: isGallicaUrl(externalHref)
                            ? "Référence originale sur Gallica (BnF)"
                            : "Ouvrir la source dans un nouvel onglet"
                        })
                        .children(
                          isGallicaUrl(externalHref) ? "Gallica (BnF) ↗" : "Source ↗"
                        )
                  )
                ),

              renderLeftPaneBody()
            ),

          // Volet droit — Transcription & apparat critique
          h.aside
            .class(
              "reader-apparatus-pane",
              model.mobilePane !== "apparatus" && "reader-pane--mobile-hidden"
            )
            .attrs({ "aria-label": "Transcription et apparat critique" })
            .children(
              // 1. Extraits verbatim (toujours en premier pour les pièces lues)
              status !== "localise" &&
                h.section.class("reader-card").children(
                  h.div.class("reader-card-head").children(
                    h.h2.class("reader-card-title").children("Extraits verbatim"),
                    h.span
                      .class("reader-card-count")
                      .children(String(excerpts.length))
                  ),
                  ...(excerpts.length > 0
                    ? excerpts.map((ex, idx) => {
                        const targetMediaIdx = findMediaIdxForExcerpt(
                          mediaList,
                          ex
                        )
                        const canJump =
                          targetMediaIdx >= 0 &&
                          (ex.page !== undefined || ex.facsimile !== undefined)
                        const jumpLabel =
                          ex.page !== undefined
                            ? `Aller p. ${ex.page} →`
                            : "Voir le fac-similé →"
                        return h.article
                          .class(
                            "reader-excerpt",
                            model.activeExcerptIdx === idx &&
                              "reader-excerpt--active"
                          )
                          .children(
                            h.div.class("reader-excerpt-top").children(
                              h.div.class("reader-excerpt-meta").children(
                                h.span
                                  .class("reader-excerpt-heading")
                                  .children(ex.heading),
                                ex.locator &&
                                  h.span
                                    .class("reader-excerpt-locator")
                                    .children(
                                      ex.locator,
                                      ex.printedPage !== undefined &&
                                        ` · p. imprimée ${ex.printedPage} · vue PDF ${ex.page}`
                                    )
                              ),
                              canJump &&
                                h.button
                                  .class("reader-jump-btn")
                                  .attrs({ type: "button" })
                                  .on(
                                    "click",
                                    PieceReaderMessage.JumpedToExcerpt({
                                      excerptIdx: idx,
                                      mediaIdx: targetMediaIdx,
                                      page: ex.page ?? null
                                    })
                                  )
                                  .children(jumpLabel)
                            ),
                            h.blockquote
                              .class("reader-excerpt-quote")
                              .children(ex.quote)
                          )
                      })
                    : [
                        h.p.class("reader-prose").children(
                          "Aucun extrait verbatim découpé sur cette fiche ; consulter le support d'origine dans le volet gauche."
                        )
                      ])
                ),

              // 2. Relevés chiffrés (séparés des citations verbatim)
              numericNotes.length > 0 &&
                h.section.class("reader-card").children(
                  h.div.class("reader-card-head").children(
                    h.h2.class("reader-card-title").children("Relevés chiffrés"),
                    h.span
                      .class("reader-card-count")
                      .children(String(numericNotes.length))
                  ),
                  h.ul.class("reader-numeric-list").children(
                    ...numericNotes.map((note) =>
                      h.li.children(
                        h.strong.children(`${note.heading} : `),
                        note.locator &&
                          h.span.class("mono").children(`(${note.locator}) `),
                        note.body
                      )
                    )
                  )
                ),

              // 3. Synthèse analytique
              (doc?.synthesis || indexEntry?.synthesis) &&
                h.section.class("reader-card").children(
                  h.h2.class("reader-card-title").children(
                    status === "localise"
                      ? "Objet recherché sur cette cote"
                      : "Synthèse analytique"
                  ),
                  h.p
                    .class("reader-prose")
                    .children(doc?.synthesis ?? indexEntry?.synthesis ?? "")
                ),

              // 4. Écart constaté
              (doc?.ecart || indexEntry?.ecart) &&
                h.section.class("reader-card").children(
                  h.h2.class("reader-card-title").children("Écart constaté"),
                  h.p
                    .class("reader-prose")
                    .children(doc?.ecart ?? indexEntry?.ecart ?? "")
                ),

              // 5. Limites
              (doc?.limits || indexEntry?.limits) &&
                h.section.class("reader-card").children(
                  h.h2
                    .class("reader-card-title")
                    .children("Limites : ce que la pièce ne prouve pas"),
                  h.p
                    .class("reader-prose")
                    .children(doc?.limits ?? indexEntry?.limits ?? "")
                ),

              // 6. Renvois inverses « Citée dans »
              citedIn.length > 0 &&
                h.section.class("reader-card").children(
                  h.div.class("reader-card-head").children(
                    h.h2.class("reader-card-title").children("Citée dans"),
                    h.span
                      .class("reader-card-count")
                      .children(String(citedIn.length))
                  ),
                  h.div.class("reader-cited-list").children(
                    ...citedIn.map((ref) =>
                      h.button
                        .class("reader-cited-chip")
                        .attrs({ type: "button" })
                        .on(
                          "click",
                          PieceReaderMessage.ClickedCitedSection({
                            sectionId: ref.route
                          })
                        )
                        .children(`${ref.label} →`)
                    )
                  )
                ),

              // 7. Notice archivistique & lien secondaire .md
              h.section.class("reader-card").children(
                h.h2.class("reader-card-title").children("Notice archivistique"),
                h.dl.class("reader-meta-dl").children(
                  h.dt.children("Cote"),
                  h.dd.class("mono").children(cote),
                  h.dt.children("Dépôt"),
                  h.dd.children(depot),
                  h.dt.children("Date"),
                  h.dd.children(date),
                  h.dt.children("Nature"),
                  h.dd.children(nature)
                ),
                h.div.class("reader-footer-links").children(
                  gallicaRefUrl &&
                    h.a
                      .class("reader-secondary-link")
                      .attrs({
                        href: gallicaRefUrl,
                        target: "_blank",
                        rel: "noopener noreferrer"
                      })
                      .children("Référence originale sur Gallica (BnF) ↗"),
                  isHttpUrl(doc?.url ?? indexEntry?.url) &&
                    (doc?.url ?? indexEntry?.url) !== gallicaRefUrl &&
                    h.a
                      .class("reader-secondary-link")
                      .attrs({
                        href: doc?.url ?? indexEntry?.url ?? "",
                        target: "_blank",
                        rel: "noopener noreferrer"
                      })
                      .children("Lien d'origine externe ↗"),
                  isHttpUrl(doc?.secondaryUrl) &&
                    doc.secondaryUrl !== gallicaRefUrl &&
                    h.a
                      .class("reader-secondary-link")
                      .attrs({
                        href: doc.secondaryUrl,
                        target: "_blank",
                        rel: "noopener noreferrer"
                      })
                      .children(
                        isGallicaUrl(doc.secondaryUrl)
                          ? "Second document sur Gallica (BnF) ↗"
                          : "Ressource complémentaire ↗"
                      ),
                  (doc?.mdUrl ?? indexEntry?.mdUrl) &&
                    h.a
                      .class("reader-secondary-link")
                      .attrs({
                        href: doc?.mdUrl ?? indexEntry?.mdUrl ?? "",
                        target: "_blank",
                        rel: "noopener noreferrer"
                      })
                      .children("Fiche brute (.md) ↗")
                )
              )
            )
        )
      )
  }
})
