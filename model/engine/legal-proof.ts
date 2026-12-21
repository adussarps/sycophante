import { createHash } from "node:crypto"
import { readFileSync } from "node:fs"
import { basename, join } from "node:path"
import { parseBodySections, parseFrontmatter } from "../../scripts/corpus-input.ts"
import type { CueDossier } from "./verify-model.ts"

interface LegalLink {
  readonly pieceId: string
  readonly direction: "appuie" | "contredit" | "nuance" | "contexte"
  readonly focus: string
  readonly reason: string
  readonly sha256: string
}

export interface LegalProof {
  readonly scope: string
  readonly limit: string
  readonly reopenIf: string
  readonly links: Readonly<Record<string, LegalLink>>
}

// Le nom de la fiche identifie le document ; le média et son empreinte fixent l’édition.
export const resolveLegalProofs = (dossier: CueDossier, archives: string) =>
  Object.values(dossier.claims).flatMap(({ legalProof, id, text, author, note, verdict }) => {
    if (!legalProof) return []
    const { links, ...scope } = legalProof
    const observations = Object.entries(links).map(([observation, link]) => {
      const { pieceId, sha256 } = link
      const ref = `${dossier.slug}/${id}/${pieceId}/${observation}`
      const raw = readFileSync(join(archives, "pieces", `${pieceId}.md`), "utf8")
      const { scalars, media } = parseFrontmatter(raw)
      const { verbatimExcerpts } = parseBodySections(raw)
      const piece = dossier.pieces[pieceId]
      if (!piece || scalars.id !== pieceId || scalars.status !== piece.status ||
          scalars.layer !== piece.layer || !scalars.cote?.trim() || !scalars.depot?.trim()) {
        throw new Error(`${ref} : identité, lecture ou cote à vérifier`)
      }
      if (verbatimExcerpts.length !== piece.excerptCount) {
        throw new Error(`${ref} : décompte des transcriptions incohérent`)
      }
      const matches = verbatimExcerpts.filter((ex) => ex.observation === observation)
      const [excerpt] = matches
      if (!excerpt || matches.length !== 1 || !excerpt.locator.trim()) {
        throw new Error(`${ref} : transcription absente, ambiguë ou non localisée`)
      }
      const { page, printedPage, locator, quote } = excerpt
      if (!link.focus.trim() || quote.split(link.focus).length !== 2) {
        throw new Error(`${ref} : passage mis en avant absent ou ambigu dans la transcription`)
      }
      if (!page || !Number.isSafeInteger(page) || page < 1 ||
          !printedPage || !Number.isSafeInteger(printedPage) || printedPage < 1) {
        throw new Error(`${ref} : vue PDF et page imprimée requises`)
      }
      // La route #piece/<id>/p/<vue> ouvre le premier PDF, sans sélecteur de volume.
      const pdf = media.find((m) => m.kind === "pdf")
      if (!pdf?.file || basename(pdf.file) !== pdf.file || pdf.id !== excerpt.media ||
          media.filter((m) => m.id === pdf.id).length !== 1 ||
          media.some((m) => m.kind === "facsimile" && m.page === page)) {
        throw new Error(`${ref} : la liseuse ne cible pas le PDF cité`)
      }
      const bytes = readFileSync(join(archives, "pdf", pdf.file))
      if (bytes.subarray(0, 5).toString() !== "%PDF-" ||
          createHash("sha256").update(bytes).digest("hex") !== sha256) {
        throw new Error(`${ref} : copie PDF absente ou version modifiée, relecture nécessaire`)
      }
      return [observation, {
        ...link, observation, locator, quote, page, printedPage,
        cote: scalars.cote, depot: scalars.depot, edition: pdf.label,
        mediaId: pdf.id, file: pdf.file, bytes: bytes.length
      }] as const
    })
    return [{ id, text, author, verdict, note, ...scope, links: Object.fromEntries(observations) }]
  })
