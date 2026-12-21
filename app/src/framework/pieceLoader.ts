import {
  PIECES_INDEX,
  type CompiledPieceDocument,
  type PieceIndexEntry
} from "../generated/piecesIndex.ts"

const documentCache = new Map<string, Promise<CompiledPieceDocument>>()

export const getPieceIndexEntry = (id: string): PieceIndexEntry | undefined =>
  PIECES_INDEX[id]

const fallbackFromIndex = (entry: PieceIndexEntry): CompiledPieceDocument => ({
  id: entry.id,
  dossier: entry.dossier,
  title: entry.title,
  cote: entry.cote,
  depot: entry.depot,
  date: entry.date,
  period: entry.period,
  nature: entry.nature,
  layer: entry.layer,
  status: entry.status,
  url: entry.url,
  ...(entry.secondaryUrl ? { secondaryUrl: entry.secondaryUrl } : {}),
  ...(entry.gallicaUrl ? { gallicaUrl: entry.gallicaUrl } : {}),
  hasLocalCopy: entry.hasLocalCopy,
  supportKind: entry.supportKind,
  supportLabel: entry.supportLabel,
  defaultPage: entry.defaultPage,
  synthesis: entry.synthesis,
  ecart: entry.ecart,
  limits: entry.limits,
  media: [],
  verbatimExcerpts: entry.firstExcerpt
    ? [
        {
          heading: entry.firstExcerpt.heading,
          locator: entry.firstExcerpt.locator,
          ...(entry.firstExcerpt.page !== undefined
            ? { page: entry.firstExcerpt.page }
            : {}),
          quote: entry.firstExcerpt.quote
        }
      ]
    : [],
  numericNotes: [],
  citedIn: entry.citedIn,
  mdUrl: entry.mdUrl
})

export const loadPieceDocument = (
  id: string
): Promise<CompiledPieceDocument> => {
  const cached = documentCache.get(id)
  if (cached !== undefined) return cached

  const entry = PIECES_INDEX[id]
  const url = entry?.jsonUrl ?? `./archives/pieces-json/${id}.json`

  const promise = fetch(url)
    .then(async (res) => {
      if (!res.ok) throw new Error(`Pièce introuvable (${res.status})`)
      return (await res.json()) as CompiledPieceDocument
    })
    .catch((err) => {
      documentCache.delete(id)
      // The index only has the first excerpt and no media: it cannot serve a PDF page.
      if (entry?.supportKind === "pdf") {
        throw new Error(`Fiche PDF indisponible (${url}). Impossible de vérifier la page demandée.`, { cause: err })
      }
      if (entry !== undefined) return fallbackFromIndex(entry)
      throw err
    })

  documentCache.set(id, promise)
  return promise
}
