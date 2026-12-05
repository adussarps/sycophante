import type { PieceSupportKind } from "../generated/piecesIndex.ts"

export const buildPieceHash = (id: string, page?: number | null): string =>
  page && page > 0 ? `#piece/${id}/p/${page}` : `#piece/${id}`

export const supportKindClass = (kind: PieceSupportKind | "note"): string =>
  `support-pill support-pill--${kind}`

export const supportKindShortLabel = (kind: PieceSupportKind | "note"): string => {
  switch (kind) {
    case "facsimile":
      return "Scan"
    case "pdf":
      return "PDF"
    case "iiif":
      return "IIIF"
    case "normatif":
      return "Texte officiel"
    case "external":
      return "Portail"
    case "salle":
      return "Salle"
    case "note":
      return "Note citée"
  }
}

export const supportKindTooltip = (kind: PieceSupportKind | "note"): string => {
  switch (kind) {
    case "facsimile":
      return "Fac-similé image haute définition hébergé dans le corpus"
    case "pdf":
      return "Document PDF archivé consultable page à page dans la liseuse"
    case "iiif":
      return "Numérisation consultable en flux IIIF (Gallica, Internet Archive ou e-rara)"
    case "normatif":
      return "Texte officiel en ligne (Légifrance, Conseil constitutionnel, EUR-Lex, BVerfG)"
    case "external":
      return "Portail d'archives externe avec extraits verbatim vérifiés"
    case "salle":
      return "Cote physique localisée en salle de lecture — aucun fac-similé numérisé"
    case "note":
      return "Note bibliographique secondaire citée dans la critique"
  }
}
