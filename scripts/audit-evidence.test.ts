import { expect, test } from "bun:test"
import { compareSeine, describePiece, inspectFile, traceCoverage } from "./audit-evidence.ts"

test("une mémoire lue et une trace localisée ne constituent pas une trace lue", () => {
  const memoir = describePiece("M", `---
layer: memoire
status: lu
---
## Extraits verbatim
### Récit
- locator: "p. 7"
> J'ai vu le rapport.`)
  const police = describePiece("P", `---
layer: trace
status: localise
---
## Repères et citations rapportées (pièce non ouverte)
### Le rapport
\`\`\`text
Une citation de seconde main.
\`\`\`
*Localisation : mémoire, p. 7.*`)
  expect(police).toMatchObject({ reported: 1, excerpts: 0, numericNotes: 0 })
  expect(traceCoverage(["M", "P"], new Map([["M", memoir], ["P", police]]))).toEqual({
    readTraces: [], locatedTraces: []
  })
})

test("un relevé localisé n'est pas une transcription verbatim", () => {
  const record = describePiece("B", `---
layer: trace
status: confronte
---
## Relevés chiffrés
### Bilan
- locator: "p. XVII"
Capital : 10 millions.`)
  expect(record).toMatchObject({ excerpts: 0, numericNotes: 1, reported: 0 })
  expect(traceCoverage(["B"], new Map([["B", record]]))).toEqual({
    readTraces: ["B"], locatedTraces: ["B"]
  })
})

test("les repères de deux extraits homonymes ne sont pas interchangeables", () => {
  const record = describePiece("A", `## Extraits bruts archivés
### Entretien
\`\`\`text
Premier extrait
\`\`\`
*Localisation : ouvrage cité par Dupont, p. 114.*
### Entretien
\`\`\`text
Second extrait
\`\`\`
*Localisation : ouvrage sans pagination.*`)
  expect(record.observations).toMatchObject([
    { located: true, indirect: true, line: 2 },
    { located: false, indirect: false, line: 7 }
  ])
})

test("un pointeur LFS et un message d’erreur HTML ne sont pas des copies PDF", () => {
  const inputs = ["version https://git-lfs.github.com/spec/v1\nsize 912", "<html>Erreur</html>", "%PDF-1.7"]
  expect(inputs.map((s) => inspectFile(Buffer.from(s), "a.pdf").state)).toEqual([
    "pointeur LFS", "format inattendu", "présent"
  ])
})

test("le rapprochement conserve les deux observations et distingue une cellule vide de zéro", () => {
  const results = compareSeine({
    notes: "Chute à 23,00 l. (déc. 1794), 4,00 l. (juin 1795).",
    analysis: "| **Déc. 1794** | Abolition | — | **`24,50`** → **`23,00`** |",
    rows: [{ date: "1794-12", seine_value_100l: "23.75" }, { date: "1795-06", seine_value_100l: "" }]
  })
  expect(results).toMatchObject([
    { date: "1794-12", value: 23, seriesValue: 23.75, bounds: [24.5, 23], midpoint: 23.75 },
    { date: "1795-06", value: 4, seriesValue: null, midpoint: null }
  ])
})
