import { expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs"
import { resolveLegalProofs } from "../model/engine/legal-proof.ts"
import { type CueDossier, runCue } from "../model/engine/verify-model.ts"
import { parseBodySections, parseFrontmatter } from "../scripts/corpus-input.ts"

const root = resolve(import.meta.dirname, "..")
const archives = join(root, "archives")
const exported = runCue(
  ["export", "dossiers/02-banque-de-france-1945-2025.cue", "-e", "dossier"],
  join(root, "model")
)
if (!exported.ok) throw new Error(exported.stderr)
const dossier: CueDossier = JSON.parse(exported.stdout)

// Le recueil emploie des capitales et des apostrophes typographiques ; le Sénat écrit « A concurrence ».
const _normalize = (text: string) =>
  text.replace(/\s+/g, " ").replace("A concurrence", "À concurrence").replace(/’/g, "'").toLowerCase()

test("Indemnisation : textes initial et modifié dans le recueil, remboursement dans le rapport de la Cour", async () => {
  for (const [id, mediaId, pages] of [
    ["MOD-001", "pdf-legislation", [304, 304, 304, 308, 310]],
    ["MOD-018", "pdf-bdf-histoire", [10]]
  ] as const) {
    const raw = readFileSync(join(archives, "pieces", `${id}.md`), "utf8")
    const media = parseFrontmatter(raw).media.find((m) => m.id === mediaId)
    if (!media?.file) throw new Error(`PDF manquant : ${id}/${mediaId}`)
    const excerpts = parseBodySections(raw).verbatimExcerpts.filter((e) => e.media === mediaId)
    expect(excerpts.map((e) => e.page)).toEqual(pages)
    const task = getDocument({ data: new Uint8Array(readFileSync(join(archives, "pdf", media.file))), verbosity: 0 })
    try {
      const pdf = await task.promise
      for (const excerpt of excerpts) {
        const page = await pdf.getPage(excerpt.page!)
        const { items } = await page.getTextContent()
        const text = _normalize(items.map((item) => "str" in item ? item.str : "").join(" ")).replaceAll("1 er", "1er")
        if (excerpt.printedPage) expect(text).toContain(`fragilise ${excerpt.printedPage} `)
        for (const part of excerpt.quote.split("[…]")) {
          if (part.trim()) expect(text).toContain(_normalize(part.trim()))
        }
      }
    } finally {
      await task.destroy()
    }
  }
})

test("1973 : chaque transcription figure sur la vue PDF citée, avec son numéro imprimé", async () => {
  const proof = resolveLegalProofs(dossier, archives).find((p) => p.id === "MOD-CL-011")
  if (!proof) throw new Error("Parcours 1973 absent")
  expect(proof.links).toMatchObject({
    "loi-1973-art19": { pieceId: "MOD-004", direction: "contexte", page: 374, printedPage: 374 },
    "convention-1973-art2": { pieceId: "MOD-005", direction: "contredit", page: 11, printedPage: 13 }
  })
  for (const link of Object.values(proof.links)) {
    const raw = readFileSync(join(archives, "pieces", `${link.pieceId}.md`), "utf8")
    const media = parseFrontmatter(raw).media.find((m) => m.id === link.mediaId)
    expect(media?.default_page).toBe(link.page)
    const task = getDocument({ data: new Uint8Array(readFileSync(join(archives, "pdf", link.file))), verbosity: 0 })
    try {
      const pdf = await task.promise
      const page = await pdf.getPage(link.page)
      const { items } = await page.getTextContent()
      const text = _normalize(items.map((item) => "str" in item ? item.str : "").join(" "))
      expect(text).toMatch(new RegExp(`^[-—] ${link.printedPage} [-—]`))
      expect(text).toContain(_normalize(link.quote))
    } finally {
      await task.destroy()
    }
  }
})

test("1973 : une autre édition ou un passage reformulé impose une nouvelle vérification", () => {
  const claim = dossier.claims["MOD-CL-011"]!
  const proof = claim.legalProof!
  const key = "convention-1973-art2"
  for (const change of [{ sha256: "0".repeat(64) }, { focus: "Le Trésor a tiré 10,5 milliards." }]) {
    const links = { ...proof.links, [key]: { ...proof.links[key]!, ...change } }
    const altered = { ...claim, legalProof: { ...proof, links } }
    expect(() => resolveLegalProofs({ ...dossier, claims: { [claim.id]: altered } }, archives))
      .toThrow(/MOD-005\/convention-1973-art2/)
  }
})
