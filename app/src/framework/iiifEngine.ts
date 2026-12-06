import type { CompiledPieceMedia } from "../generated/piecesIndex.ts"

export interface ResolvedIiifPage {
  readonly imageUrl: string
  readonly pageUrl: string
  readonly embedUrl?: string
  readonly totalPages?: number
  readonly providerLabel: string
}

interface EraraManifestCanvas {
  readonly images?: ReadonlyArray<{
    readonly resource?: {
      readonly "@id"?: string
      readonly service?: {
        readonly "@id"?: string
      }
    }
  }>
}

interface EraraManifest {
  readonly sequences?: ReadonlyArray<{
    readonly canvases?: ReadonlyArray<EraraManifestCanvas>
  }>
}

const eraraManifestCache = new Map<string, Promise<ReadonlyArray<string>>>()

const loadEraraCanvasUrls = (eraraId: string): Promise<ReadonlyArray<string>> => {
  const cached = eraraManifestCache.get(eraraId)
  if (cached !== undefined) return cached

  const url = `https://www.e-rara.ch/i3f/v20/${eraraId}/manifest`
  const promise = fetch(url)
    .then(async (res) => {
      if (!res.ok) throw new Error(`e-rara manifest HTTP ${res.status}`)
      const manifest = (await res.json()) as EraraManifest
      const canvases = manifest.sequences?.[0]?.canvases ?? []
      return canvases
        .map((c) => {
          const resObj = c.images?.[0]?.resource
          const svcId = resObj?.service?.["@id"]
          if (svcId) return `${svcId.replace(/\/$/, "")}/full/1400,/0/default.jpg`
          return resObj?.["@id"] ?? ""
        })
        .filter((u) => u.length > 0)
    })
    .catch((err) => {
      eraraManifestCache.delete(eraraId)
      throw err
    })

  eraraManifestCache.set(eraraId, promise)
  return promise
}

export const resolveIiifPage = async (
  media: CompiledPieceMedia,
  rawPage: number
): Promise<ResolvedIiifPage> => {
  const page = Math.max(1, Math.floor(rawPage || media.defaultPage || 1))

  if (media.provider === "gallica" && media.ark) {
    const cleanArk = media.ark.replace(/^\/+/, "")
    return {
      imageUrl: `https://openapi.bnf.fr/iiif/image/v3/${cleanArk}/f${page}/full/1400,/0/default.jpg`,
      pageUrl: `https://gallica.bnf.fr/${cleanArk}/f${page}.item`,
      providerLabel: "Gallica (BnF)"
    }
  }

  if (media.provider === "archive" && media.iaId) {
    const iaId = media.iaId
    return {
      imageUrl: `https://iiif.archive.org/iiif/${iaId}$${page}/full/1400,/0/default.jpg`,
      pageUrl: `https://archive.org/details/${iaId}/page/n${page}/mode/1up`,
      embedUrl: `https://archive.org/embed/${iaId}?ui=embed#page/${page}/mode/1up`,
      providerLabel: "Internet Archive"
    }
  }

  if (media.provider === "erara" && media.eraraId) {
    const urls = await loadEraraCanvasUrls(media.eraraId)
    const totalPages = urls.length
    const clampedIdx = Math.min(Math.max(0, page - 1), Math.max(0, totalPages - 1))
    const imageUrl = urls[clampedIdx] ?? ""
    return {
      imageUrl,
      pageUrl:
        media.externalUrl ??
        `https://www.e-rara.ch/zut/content/titleinfo/${media.eraraId}`,
      totalPages,
      providerLabel: "e-rara.ch"
    }
  }

  return {
    imageUrl: "",
    pageUrl: media.externalUrl ?? "",
    providerLabel: "IIIF"
  }
}
