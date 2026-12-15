import { ART_MODERNE_SOURCES, getArtModerneSourceById } from "../data/artModerneData.ts"
import { getSourceById, SOURCES } from "../data/banqueDeFrance.ts"
import { getModernSourceById, MODERN_SOURCES } from "../data/banqueDeFranceModern.ts"
import { DOSSIER00_SOURCES, getDossier00SourceById } from "../data/dossier00Content.ts"
import { LACROIX_RIZ_NOTES, type LacroixRizNote } from "../data/lacroixRizNotes.ts"
import { getMoulinSourceById, MOULIN_SOURCES } from "../data/moulinData.ts"
import { getSynarchieSourceById, SYNARCHIE_SOURCES } from "../data/synarchieData.ts"
import {
  getTransatlantiqueSourceById,
  TRANSATLANTIQUE_SOURCES
} from "../data/transatlantiqueData.ts"
import { BORDEREAU_ENTRIES, type BordereauEntry } from "../generated/archiveMirrors.ts"
import type { SourcePiece, VerificationStatus } from "./types.ts"

export const STATUS_SHORT_LABELS: Readonly<Record<VerificationStatus, string>> = {
  cite: "cité",
  a_localiser: "à localiser",
  localise: "localisé",
  lu: "lu",
  confronte: "confronté"
}

const BORDEREAU_BY_ID: ReadonlyMap<string, BordereauEntry> = new Map(
  BORDEREAU_ENTRIES.map((e) => [e.id, e])
)

const LR_NOTE_BY_ID: ReadonlyMap<string, LacroixRizNote> = new Map(
  LACROIX_RIZ_NOTES.map((n) => [n.id, n])
)

const PIECE_BY_ID: ReadonlyMap<string, SourcePiece> = new Map([
  ...SOURCES.map((s) => [s.id, s] as const),
  ...DOSSIER00_SOURCES.map((s) => [s.id, s] as const),
  ...MODERN_SOURCES.map((s) => [s.id, s] as const),
  ...SYNARCHIE_SOURCES.map((s) => [s.id, s] as const),
  ...MOULIN_SOURCES.map((s) => [s.id, s] as const),
  ...ART_MODERNE_SOURCES.map((s) => [s.id, s] as const),
  ...TRANSATLANTIQUE_SOURCES.map((s) => [s.id, s] as const)
])

const bordereauToPiece = (entry: BordereauEntry): SourcePiece => ({
  id: entry.id,
  title: entry.title,
  cote: entry.cote || entry.id,
  depot: entry.depot || "Dépôt en cours de relevé",
  date: entry.date || "Date à préciser",
  period:
    entry.dossier.startsWith("00-")
      ? "1716-1797"
      : entry.dossier.startsWith("02-")
        ? "1945-1973"
        : "1800-1815",
  nature: entry.nature || "Pièce d'archive",
  layer: "trace",
  status: entry.statut,
  url: entry.url,
  summary: entry.title,
  gap: entry.ecart,
  limits:
    "Pièce inscrite au bordereau mais non encore ouverte ou transcrite en intégralité. Elle ne fonde aucune citation verbatim à ce stade.",
  excerpts: []
})

const lrNoteToPiece = (note: LacroixRizNote): SourcePiece => ({
  id: note.id,
  title: `Note ${note.noteNum} (p. ${note.pagePdf}) : ${note.cote}`,
  cote: note.cote,
  depot: note.depot,
  date: note.dateDoc || "1924–1952",
  period: "1924-1936",
  nature:
    note.category === "police"
      ? "Note d'archive policière citée par l'auteure"
      : note.category === "abf"
        ? "Note d'archive Banque de France citée par l'auteure"
        : "Référence citée dans l'appareil de notes",
  layer: note.status === "confronte" ? "trace" : "interpretation",
  status: note.status,
  url: "",
  summary: `Usage chez Annie Lacroix-Riz (2016, p. ${note.pagePdf}) : ${note.claim}. Inférence construite : ${note.inference}.`,
  gap: note.verif,
  limits:
    note.status === "cite"
      ? "Cote relevée dans l'appareil de notes d'Annie Lacroix-Riz sans consultation directe du carton. Une cote citée prouve que l'auteure l'a mentionnée ; elle ne prouve rien du document."
      : note.status === "localise"
        ? "Cote localisée dans un instrument de recherche sans lecture intégrale du document."
        : "Cote confrontée directement au procès-verbal ou au texte normatif correspondant.",
  excerpts: []
})

export const resolveSourceById = (id: string): SourcePiece | undefined => {
  const direct =
    getSourceById(id) ??
    getModernSourceById(id) ??
    getDossier00SourceById(id) ??
    getSynarchieSourceById(id) ??
    getMoulinSourceById(id) ??
    getArtModerneSourceById(id) ??
    getTransatlantiqueSourceById(id)
  if (direct !== undefined) return direct
  const bordereau = BORDEREAU_BY_ID.get(id)
  if (bordereau !== undefined) return bordereauToPiece(bordereau)
  const lrNote = LR_NOTE_BY_ID.get(id)
  if (lrNote !== undefined) return lrNoteToPiece(lrNote)
  return undefined
}

export const getSourceStatus = (id: string): VerificationStatus | undefined => {
  const piece = PIECE_BY_ID.get(id)
  if (piece !== undefined) return piece.status
  const bordereau = BORDEREAU_BY_ID.get(id)
  if (bordereau !== undefined) return bordereau.statut
  const lrNote = LR_NOTE_BY_ID.get(id)
  if (lrNote !== undefined) return lrNote.status
  return undefined
}

export const getBordereauEntryById = (id: string): BordereauEntry | undefined =>
  BORDEREAU_BY_ID.get(id)
