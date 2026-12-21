import { existsSync, readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import * as D6 from "../app/src/data/artModerneData.ts"
import { SOURCES } from "../app/src/data/banqueDeFrance.ts"
import {
  CENTRAL_BANK_COMPARISON,
  LAW_1973_COMPARISON,
  MODERN_ACTORS,
  MODERN_DOUBTS,
  MODERN_SOURCES
} from "../app/src/data/banqueDeFranceModern.ts"
import * as D0 from "../app/src/data/dossier00Content.ts"
import * as D1 from "../app/src/data/dossier01Content.ts"
import * as D2 from "../app/src/data/dossier02Content.ts"
import * as D6C from "../app/src/data/dossier06Content.ts"
import * as D7C from "../app/src/data/dossier07Content.ts"
import { DOSSIERS_CATALOG } from "../app/src/data/dossiersCatalog.ts"
import { LACROIX_RIZ_NOTES } from "../app/src/data/lacroixRizNotes.ts"
import * as D7 from "../app/src/data/transatlantiqueData.ts"
import type {
  DossierBridgeSpec,
  DossierEntrySpec,
  DossierNavItem,
  DossierTimelineSpec,
  FiveStepEpisodeSpec,
  PieceEvidenceBlock,
  SectionGapSpec,
  WorkfileLink
} from "../app/src/framework/dossierTemplate.ts"
import { BORDEREAU_ENTRIES } from "../app/src/generated/archiveMirrors.ts"

const ROOT = resolve(import.meta.dir, "..")

interface Violation {
  readonly scope: string
  readonly rule: string
  readonly detail: string
}

const violations: Array<Violation> = []
const warnings: Array<Violation> = []

const fail = (scope: string, rule: string, detail: string) => {
  violations.push({ scope, rule, detail })
}

const warn = (scope: string, rule: string, detail: string) => {
  warnings.push({ scope, rule, detail })
}

const BANNED_TRUTH_RE =
  /\b(vrai|vraie|vrais|vraies|vraiment|véritable|véritables)\b/iu
const BANNED_REALITE_RE = /\ben\s+réalité\b/iu
const BANNED_VS_RE = /\bvs\b/i
const BANNED_TITLE_TICS_RE = /[—~→!]/
const PROLOGUE_RE = /\bprologue\b/i
const OPAQUE_UNIT_RE =
  /(?:\b\d[\d\s,.]*\s*(?:M\s+L|Mds?\s+[LF]|L\/marc)\b|\b\d[\d\s,.]*\s+[dl]\.(?!\s*\d)|£\s*\d[\d\s,.]*\s*M\b)/u
const BARE_JARGON_HEADING_RE =
  /\b(?:réescompte|convertibilité|inconvertibilité|pair métallique|effets commerçables|encaisse métallique|dette flottante)\b/iu

const checkOpaqueUnits = (
  scope: string,
  text: string,
  severity: "fail" | "warn"
) => {
  const m = text.match(OPAQUE_UNIT_RE)
  if (!m) return
  const msg = `Unité abrégée opaque "${m[0]}" hors citation verbatim : "${text.slice(0, 120)}"`
  if (severity === "fail") {
    fail(scope, "no-opaque-unit", msg)
  } else {
    warn(scope, "opaque-unit", msg)
  }
}

const checkHeadingJargon = (
  scope: string,
  text: string,
  severity: "fail" | "warn"
) => {
  const cleaned = text.replace(/Caisse d'[Ee]scompte/gu, "")
  const m = cleaned.match(BARE_JARGON_HEADING_RE)
  if (!m) return
  const msg = `Jargon bancaire nu "${m[0]}" dans un titre ou une question : "${text.slice(0, 120)}"`
  if (severity === "fail") {
    fail(scope, "no-bare-jargon-heading", msg)
  } else {
    warn(scope, "bare-jargon-heading", msg)
  }
}

const countWords = (text: string): number =>
  text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length

const checkEditorialProse = (
  scope: string,
  text: string,
  options?: { readonly forbidPrologue?: boolean }
) => {
  if (text.includes("!")) {
    fail(scope, "no-exclamation", `Point d'exclamation interdit : "${text.slice(0, 120)}"`)
  }
  const mTruth = text.match(BANNED_TRUTH_RE)
  if (mTruth) {
    fail(scope, "no-banned-word", `Mot banni "${mTruth[0]}" : "${text.slice(0, 120)}"`)
  }
  const mReal = text.match(BANNED_REALITE_RE)
  if (mReal) {
    fail(scope, "no-en-realite", `Expression bannie "${mReal[0]}" : "${text.slice(0, 120)}"`)
  }
  const mVs = text.match(BANNED_VS_RE)
  if (mVs) {
    fail(scope, "no-vs", `Abréviation "vs" bannie : "${text.slice(0, 120)}"`)
  }
  if (options?.forbidPrologue && PROLOGUE_RE.test(text)) {
    fail(scope, "no-prologue", `Terme "prologue" banni : "${text.slice(0, 120)}"`)
  }
}

const checkTitle = (
  scope: string,
  title: string,
  maxLen: number,
  options?: { readonly forbidPrologue?: boolean }
) => {
  if (title.length > maxLen) {
    fail(
      scope,
      `title-max-${maxLen}`,
      `Titre trop long (${title.length} > ${maxLen} car.) : "${title}"`
    )
  }
  const mTic = title.match(BANNED_TITLE_TICS_RE)
  if (mTic) {
    fail(scope, "no-title-tics", `Caractère interdit "${mTic[0]}" dans le titre : "${title}"`)
  }
  checkEditorialProse(scope, title, options)
}

// 1. Catalogue d'accueil (titres <= 40 c., zéro "prologue")
for (const card of DOSSIERS_CATALOG) {
  const scope = `DOSSIERS_CATALOG[${card.code}]`
  if (PROLOGUE_RE.test(card.id)) {
    fail(scope, "no-prologue-id", `L'identifiant de dossier contient "prologue" : "${card.id}"`)
  }
  checkTitle(`${scope}.title`, card.title, 40, { forbidPrologue: true })
  checkEditorialProse(`${scope}.question`, card.question, { forbidPrologue: true })
  checkEditorialProse(`${scope}.result`, card.result, { forbidPrologue: true })
  checkEditorialProse(`${scope}.proofGap`, card.proofGap, { forbidPrologue: true })
}

// Ensemble des IDs de sources résolvables
const KNOWN_SOURCE_IDS = new Set<string>([
  ...BORDEREAU_ENTRIES.map((e) => e.id),
  ...SOURCES.map((s) => s.id),
  ...D0.DOSSIER00_SOURCES.map((s) => s.id),
  ...MODERN_SOURCES.map((s) => s.id),
  ...D6.ART_MODERNE_SOURCES.map((s) => s.id),
  ...D7.TRANSATLANTIQUE_SOURCES.map((s) => s.id),
  ...LACROIX_RIZ_NOTES.map((n) => n.id)
])

const checkSourceIds = (scope: string, ids: ReadonlyArray<string> | undefined) => {
  if (!ids) return
  for (const id of ids) {
    if (!KNOWN_SOURCE_IDS.has(id)) {
      fail(scope, "valid-source-id", `SourceId introuvable : "${id}"`)
    }
  }
}

const checkWorkfiles = (scope: string, links: ReadonlyArray<WorkfileLink>) => {
  for (const link of links) {
    checkEditorialProse(`${scope}.workfile.label`, link.label)
    const full = join(ROOT, link.repoPath)
    if (!existsSync(full)) {
      fail(scope, "workfile-exists", `Chemin d'analyse introuvable sur disque : "${link.repoPath}"`)
    }
  }
}

// 2. Entrées des 3 dossiers (bloc "Ce qui est contesté" <= 150 mots, titres <= 60 c.)
const contestedWordCount = (entry: DossierEntrySpec): number =>
  entry.contested.reduce(
    (sum, item) => sum + countWords(item.label) + countWords(item.statement),
    0
  )

const checkEntry = (
  name: string,
  entry: DossierEntrySpec,
  forbidPrologue: boolean
) => {
  checkTitle(`${name}.title`, entry.title, 60, { forbidPrologue })
  checkEditorialProse(`${name}.question`, entry.question, { forbidPrologue })
  checkEditorialProse(`${name}.answer`, entry.answer, { forbidPrologue })
  checkEditorialProse(`${name}.proofDetail`, entry.proofDetail, { forbidPrologue })
  checkEditorialProse(`${name}.firstSectionLabel`, entry.firstSectionLabel, { forbidPrologue })

  for (let i = 0; i < entry.contested.length; i++) {
    const item = entry.contested[i]!
    checkTitle(`${name}.contested[${i}].label`, item.label, 60, { forbidPrologue })
    checkEditorialProse(`${name}.contested[${i}].statement`, item.statement, { forbidPrologue })
    checkSourceIds(`${name}.contested[${i}].sourceIds`, item.sourceIds)
  }

  const words = contestedWordCount(entry)
  if (words > 150) {
    fail(
      `${name}.contested`,
      "contested-max-150-words",
      `Bloc "Ce qui est contesté" trop long (${words} > 150 mots)`
    )
  }
}

checkEntry("DOSSIER00_ENTRY", D0.DOSSIER00_ENTRY, true)
checkEntry("DOSSIER01_ENTRY", D1.DOSSIER01_ENTRY, false)
checkEntry("DOSSIER02_ENTRY", D2.DOSSIER02_ENTRY, false)
checkEntry("DOSSIER07_ENTRY", D7C.DOSSIER07_ENTRY, false)

// 3. Items de navigation des 3 dossiers (titres <= 60 c.)
for (const [label, items, forbidPrologue] of [
  ["DOSSIER00_NAV_ITEMS", D0.DOSSIER00_NAV_ITEMS, true],
  ["DOSSIER01_NAV_ITEMS", D1.DOSSIER01_NAV_ITEMS, false],
  ["DOSSIER02_NAV_ITEMS", D2.DOSSIER02_NAV_ITEMS, false],
  ["DOSSIER07_NAV_ITEMS", D7C.DOSSIER07_NAV_ITEMS, false]
] as ReadonlyArray<readonly [string, ReadonlyArray<DossierNavItem>, boolean]>) {
  for (const item of items) {
    checkTitle(`${label}[${item.id}].shortTitle`, item.shortTitle, 60, { forbidPrologue })
    if (item.question !== undefined) {
      checkEditorialProse(`${label}[${item.id}].question`, item.question, { forbidPrologue })
    }
  }
}

// 4. Sections standard et sections 2 "Ce qui est contesté" des 3 dossiers
interface GenericSectionSpec {
  readonly code: string
  readonly title: string
  readonly question: string
  readonly answer: string
  readonly fiveSteps?: FiveStepEpisodeSpec
  readonly blocks?: ReadonlyArray<PieceEvidenceBlock>
  readonly evidenceBlocks?: ReadonlyArray<PieceEvidenceBlock>
  readonly chartTitle?: string
  readonly chartCaption?: string
  readonly chartSourceIds?: ReadonlyArray<string>
  readonly noChartNote?: string
  readonly gap: SectionGapSpec
  readonly workfiles: ReadonlyArray<WorkfileLink>
}

const checkSectionSpec = (
  scope: string,
  spec: GenericSectionSpec,
  forbidPrologue: boolean,
  validTargets?: ReadonlySet<string>
) => {
  const unitSeverity: "fail" | "warn" = forbidPrologue ? "fail" : "warn"
  checkTitle(`${scope}.title`, spec.title, 60, { forbidPrologue })
  checkHeadingJargon(`${scope}.title`, spec.title, unitSeverity)
  checkEditorialProse(`${scope}.question`, spec.question, { forbidPrologue })
  checkHeadingJargon(`${scope}.question`, spec.question, unitSeverity)
  checkOpaqueUnits(`${scope}.question`, spec.question, unitSeverity)
  checkEditorialProse(`${scope}.answer`, spec.answer, { forbidPrologue })
  checkOpaqueUnits(`${scope}.answer`, spec.answer, unitSeverity)
  if (spec.chartTitle !== undefined) {
    checkTitle(`${scope}.chartTitle`, spec.chartTitle, 60, { forbidPrologue })
    checkOpaqueUnits(`${scope}.chartTitle`, spec.chartTitle, unitSeverity)
  }
  if (spec.chartCaption !== undefined) {
    checkEditorialProse(`${scope}.chartCaption`, spec.chartCaption, { forbidPrologue })
    checkOpaqueUnits(`${scope}.chartCaption`, spec.chartCaption, unitSeverity)
  }
  checkSourceIds(`${scope}.chartSourceIds`, spec.chartSourceIds)
  if (spec.noChartNote !== undefined) {
    checkEditorialProse(`${scope}.noChartNote`, spec.noChartNote, { forbidPrologue })
  }
  checkEditorialProse(`${scope}.gap`, spec.gap.text, { forbidPrologue })
  checkSourceIds(`${scope}.gap.sourceIds`, spec.gap.sourceIds)
  checkWorkfiles(scope, spec.workfiles)

  if (spec.fiveSteps !== undefined) {
    const fs = spec.fiveSteps
    if (fs.problem.length === 0) {
      fail(`${scope}.fiveSteps.problem`, "five-steps-problem", "Temps 1 (problème concret) vide")
    }
    fs.problem.forEach((p, idx) => {
      checkEditorialProse(`${scope}.fiveSteps.problem[${idx}]`, p, { forbidPrologue })
      checkOpaqueUnits(`${scope}.fiveSteps.problem[${idx}]`, p, unitSeverity)
    })
    if (fs.mechanismExample.title.trim().length < 8) {
      fail(`${scope}.fiveSteps.mechanismExample.title`, "five-steps-example", "Titre d'exemple concret manquant")
    }
    checkEditorialProse(`${scope}.fiveSteps.mechanismExample.title`, fs.mechanismExample.title, {
      forbidPrologue
    })
    checkOpaqueUnits(`${scope}.fiveSteps.mechanismExample.title`, fs.mechanismExample.title, unitSeverity)
    if (fs.mechanismExample.intro !== undefined) {
      checkEditorialProse(`${scope}.fiveSteps.mechanismExample.intro`, fs.mechanismExample.intro, {
        forbidPrologue
      })
      checkOpaqueUnits(`${scope}.fiveSteps.mechanismExample.intro`, fs.mechanismExample.intro, unitSeverity)
    }
    if (fs.mechanismExample.steps.length < 3) {
      fail(
        `${scope}.fiveSteps.mechanismExample.steps`,
        "five-steps-example-steps",
        `L'exemple concret doit comporter au moins 3 étapes (trouvé : ${fs.mechanismExample.steps.length})`
      )
    }
    fs.mechanismExample.steps.forEach((step, idx) => {
      checkEditorialProse(`${scope}.fiveSteps.mechanismExample.steps[${idx}]`, step, {
        forbidPrologue
      })
      checkOpaqueUnits(`${scope}.fiveSteps.mechanismExample.steps[${idx}]`, step, unitSeverity)
    })
    if (fs.mechanismExample.takeaway !== undefined) {
      checkEditorialProse(
        `${scope}.fiveSteps.mechanismExample.takeaway`,
        fs.mechanismExample.takeaway,
        { forbidPrologue }
      )
      checkOpaqueUnits(
        `${scope}.fiveSteps.mechanismExample.takeaway`,
        fs.mechanismExample.takeaway,
        unitSeverity
      )
    }
    if (fs.tippingPoint.length === 0) {
      fail(`${scope}.fiveSteps.tippingPoint`, "five-steps-tipping", "Temps 3 (point de bascule) vide")
    }
    fs.tippingPoint.forEach((p, idx) => {
      checkEditorialProse(`${scope}.fiveSteps.tippingPoint[${idx}]`, p, { forbidPrologue })
      checkOpaqueUnits(`${scope}.fiveSteps.tippingPoint[${idx}]`, p, unitSeverity)
    })
    if (fs.bridgeToNext !== undefined) {
      checkEditorialProse(`${scope}.fiveSteps.bridgeToNext.text`, fs.bridgeToNext.text, {
        forbidPrologue
      })
      checkOpaqueUnits(`${scope}.fiveSteps.bridgeToNext.text`, fs.bridgeToNext.text, unitSeverity)
      checkEditorialProse(
        `${scope}.fiveSteps.bridgeToNext.targetLabel`,
        fs.bridgeToNext.targetLabel,
        { forbidPrologue }
      )
      if (validTargets && !validTargets.has(fs.bridgeToNext.targetId)) {
        fail(
          `${scope}.fiveSteps.bridgeToNext.targetId`,
          "valid-target-id",
          `Cible de pont inconnue : "${fs.bridgeToNext.targetId}"`
        )
      }
    }
  }

  const blocks = spec.blocks ?? spec.evidenceBlocks ?? []
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i]!
    const bScope = `${scope}.blocks[${i}]`
    if (b.contextBefore !== undefined) {
      checkEditorialProse(`${bScope}.contextBefore`, b.contextBefore, { forbidPrologue })
      checkOpaqueUnits(`${bScope}.contextBefore`, b.contextBefore, unitSeverity)
    }
    if (b.pieceHeading !== undefined) {
      checkEditorialProse(`${bScope}.pieceHeading`, b.pieceHeading, { forbidPrologue })
    }
    if (b.pieceContext !== undefined) {
      checkEditorialProse(`${bScope}.pieceContext`, b.pieceContext, { forbidPrologue })
      checkOpaqueUnits(`${bScope}.pieceContext`, b.pieceContext, unitSeverity)
    }
    if (b.quoteTierNote !== undefined) {
      checkEditorialProse(`${bScope}.quoteTierNote`, b.quoteTierNote, { forbidPrologue })
    }
    checkEditorialProse(`${bScope}.conclusion`, b.conclusion, { forbidPrologue })
    checkOpaqueUnits(`${bScope}.conclusion`, b.conclusion, unitSeverity)
    if (b.cannotDraw !== undefined) {
      checkEditorialProse(`${bScope}.cannotDraw`, b.cannotDraw, { forbidPrologue })
      checkOpaqueUnits(`${bScope}.cannotDraw`, b.cannotDraw, unitSeverity)
    }
    checkSourceIds(`${bScope}.sourceId`, [b.sourceId])
  }
}

// 3b. Grandes frises chronologiques + rails transversaux des 3 dossiers
const checkTimelineSpec = (
  scope: string,
  timeline: DossierTimelineSpec,
  navItems: ReadonlyArray<DossierNavItem>,
  forbidPrologue: boolean
) => {
  const unitSeverity: "fail" | "warn" = forbidPrologue ? "fail" : "warn"
  const validTargets = new Set(navItems.map((n) => n.id))
  checkEditorialProse(`${scope}.stripTitle`, timeline.stripTitle, { forbidPrologue })
  checkEditorialProse(`${scope}.stripSubtitle`, timeline.stripSubtitle, { forbidPrologue })

  // Bandeau « L'histoire en 30 secondes » obligatoire (>= 3 étapes)
  if (!timeline.storyIn30s || timeline.storyIn30s.length < 3) {
    fail(
      `${scope}.storyIn30s`,
      "timeline-story-30s",
      `Le bandeau « L'histoire en 30 secondes » doit comporter au moins 3 étapes (trouvé : ${timeline.storyIn30s?.length ?? 0})`
    )
  } else {
    timeline.storyIn30s.forEach((step, idx) => {
      if (step.period.trim().length === 0 || step.text.trim().length < 20) {
        fail(
          `${scope}.storyIn30s[${idx}]`,
          "timeline-story-30s-item",
          `Étape storyIn30s incomplète à l'index ${idx}`
        )
      }
      checkEditorialProse(`${scope}.storyIn30s[${idx}].text`, step.text, { forbidPrologue })
      checkOpaqueUnits(`${scope}.storyIn30s[${idx}].text`, step.text, unitSeverity)
    })
  }

  for (let i = 0; i < timeline.stripPoints.length; i++) {
    const pt = timeline.stripPoints[i]!
    if (!validTargets.has(pt.targetId)) {
      fail(`${scope}.stripPoints[${i}]`, "valid-target-id", `Cible inconnue : "${pt.targetId}"`)
    }
  }
  if (timeline.stripSegments) {
    timeline.stripSegments.forEach((seg, si) => {
      seg.points.forEach((pt, pi) => {
        if (!validTargets.has(pt.targetId)) {
          fail(
            `${scope}.stripSegments[${si}].points[${pi}]`,
            "valid-target-id",
            `Cible inconnue : "${pt.targetId}"`
          )
        }
      })
    })
  }
  if (timeline.stripCounterpart && !validTargets.has(timeline.stripCounterpart.targetId)) {
    fail(
      `${scope}.stripCounterpart`,
      "valid-target-id",
      `Cible inconnue : "${timeline.stripCounterpart.targetId}"`
    )
  }

  let prevStartYear = -Infinity
  for (let i = 0; i < timeline.episodes.length; i++) {
    const ep = timeline.episodes[i]!
    const epScope = `${scope}.episodes[${ep.id}]`
    if (!validTargets.has(ep.id)) {
      fail(epScope, "valid-target-id", `Épisode absent de NAV_ITEMS : "${ep.id}"`)
    }
    if (!Number.isFinite(ep.startYear) || ep.startYear < prevStartYear) {
      fail(
        `${epScope}.startYear`,
        "timeline-chronological-order",
        `Ordre chronologique rompu : ${ep.startYear} précède ${prevStartYear}`
      )
    }
    prevStartYear = ep.startYear
    if (ep.whatChanges.trim().length < 20) {
      fail(`${epScope}.whatChanges`, "timeline-causal-connector", `Champ "whatChanges" manquant ou trop court`)
    }
    if (ep.triggersNext.trim().length < 20) {
      fail(`${epScope}.triggersNext`, "timeline-causal-connector", `Champ "triggersNext" manquant ou trop court`)
    }
    checkTitle(`${epScope}.title`, ep.title, 60, { forbidPrologue })
    checkHeadingJargon(`${epScope}.title`, ep.title, unitSeverity)
    checkEditorialProse(`${epScope}.question`, ep.question, { forbidPrologue })
    checkHeadingJargon(`${epScope}.question`, ep.question, unitSeverity)
    checkOpaqueUnits(`${epScope}.question`, ep.question, unitSeverity)
    checkEditorialProse(`${epScope}.summary`, ep.summary, { forbidPrologue })
    checkOpaqueUnits(`${epScope}.summary`, ep.summary, unitSeverity)
    checkEditorialProse(`${epScope}.whatChanges`, ep.whatChanges, { forbidPrologue })
    checkOpaqueUnits(`${epScope}.whatChanges`, ep.whatChanges, unitSeverity)
    checkEditorialProse(`${epScope}.triggersNext`, ep.triggersNext, { forbidPrologue })
    checkOpaqueUnits(`${epScope}.triggersNext`, ep.triggersNext, unitSeverity)
    checkSourceIds(`${epScope}.quoteSourceId`, [ep.quoteSourceId])
    if (ep.contestedTargetId !== undefined && !validTargets.has(ep.contestedTargetId)) {
      fail(`${epScope}.contestedTargetId`, "valid-target-id", `Cible inconnue : "${ep.contestedTargetId}"`)
    }
    if (ep.mirrorTargetId !== undefined && !validTargets.has(ep.mirrorTargetId)) {
      fail(`${epScope}.mirrorTargetId`, "valid-target-id", `Cible inconnue : "${ep.mirrorTargetId}"`)
    }
  }
  for (let i = 0; i < timeline.transversals.length; i++) {
    const t = timeline.transversals[i]!
    const tScope = `${scope}.transversals[${t.id}]`
    if (!validTargets.has(t.id)) {
      fail(tScope, "valid-target-id", `Volet transversal absent de NAV_ITEMS : "${t.id}"`)
    }
    checkTitle(`${tScope}.title`, t.title, 60, { forbidPrologue })
    checkEditorialProse(`${tScope}.summary`, t.summary, { forbidPrologue })
    checkOpaqueUnits(`${tScope}.summary`, t.summary, unitSeverity)
    checkSourceIds(`${tScope}.sourceIds`, t.sourceIds)
  }
  for (let i = 0; i < timeline.annexes.length; i++) {
    const a = timeline.annexes[i]!
    if (!validTargets.has(a.id)) {
      fail(`${scope}.annexes[${a.id}]`, "valid-target-id", `Annexe absente de NAV_ITEMS : "${a.id}"`)
    }
  }
}

checkTimelineSpec("DOSSIER00_TIMELINE", D0.DOSSIER00_TIMELINE, D0.DOSSIER00_NAV_ITEMS, true)
checkTimelineSpec("DOSSIER01_TIMELINE", D1.DOSSIER01_TIMELINE, D1.DOSSIER01_NAV_ITEMS, false)
checkTimelineSpec("DOSSIER02_TIMELINE", D2.DOSSIER02_TIMELINE, D2.DOSSIER02_NAV_ITEMS, false)
checkTimelineSpec("DOSSIER06_TIMELINE", D6C.DOSSIER06_TIMELINE, D6C.DOSSIER06_NAV_ITEMS, false)
checkTimelineSpec("DOSSIER07_TIMELINE", D7C.DOSSIER07_TIMELINE, D7C.DOSSIER07_NAV_ITEMS, false)

// Passerelles inter-dossiers (bandeaux de mise en contexte Dossier 06 et Dossier 07)
const checkBridge = (scope: string, bridge: DossierBridgeSpec) => {
  checkTitle(`${scope}.title`, bridge.title, 60)
  checkEditorialProse(`${scope}.kicker`, bridge.kicker)
  checkEditorialProse(`${scope}.text`, bridge.text)
  if (bridge.links.length === 0) {
    fail(scope, "bridge-links", "Passerelle inter-dossiers sans lien de navigation")
  }
  bridge.links.forEach((link, idx) => {
    checkTitle(`${scope}.links[${idx}].label`, link.label, 60)
    checkEditorialProse(`${scope}.links[${idx}].detail`, link.detail)
  })
  checkSourceIds(`${scope}.sourceIds`, bridge.sourceIds)
}
checkBridge("D6_ENTRY_BRIDGE", D6C.D6_ENTRY_BRIDGE)
checkBridge("D6_ACT2_BRIDGE", D6C.D6_ACT2_BRIDGE)
checkBridge("D7_ENTRY_BRIDGE", D7C.D7_ENTRY_BRIDGE)
checkTitle("D7_ACT2_CALLOUT.title", D7C.D7_ACT2_CALLOUT.title, 60)
checkEditorialProse("D7_ACT2_CALLOUT.text", D7C.D7_ACT2_CALLOUT.text)
checkSourceIds("D7_ACT2_CALLOUT.sourceIds", D7C.D7_ACT2_CALLOUT.sourceIds)
for (const [name, links] of [
  ["D7_ACT2_SUBLINKS", D7C.D7_ACT2_SUBLINKS],
  ["D7_ACT4_SUBLINKS", D7C.D7_ACT4_SUBLINKS]
] as const) {
  links.forEach((link, idx) => {
    checkEditorialProse(`${name}[${idx}].label`, link.label)
    checkEditorialProse(`${name}[${idx}].detail`, link.detail)
  })
}

// Contrôle éditorial du Dossier 07 (Architecture transatlantique)
for (const tier of D7.TRANSATLANTIQUE_TIERS) {
  checkTitle(`D7.TIERS[${tier.id}].title`, tier.title, 60)
  checkEditorialProse(`D7.TIERS[${tier.id}].instruments`, tier.instruments)
  checkEditorialProse(`D7.TIERS[${tier.id}].limit`, tier.limit)
  checkSourceIds(`D7.TIERS[${tier.id}].sourceIds`, tier.sourceIds)
}
for (const item of D7.TRANSATLANTIQUE_TIMELINE) {
  checkEditorialProse(`D7.TIMELINE[${item.date}].title`, item.title)
  checkEditorialProse(`D7.TIMELINE[${item.date}].detail`, item.detail)
  checkSourceIds(`D7.TIMELINE[${item.date}].sourceIds`, item.sourceIds)
}
for (const cl of D7.TRANSATLANTIQUE_CLAIMS) {
  checkEditorialProse(`D7.CLAIMS[${cl.id}].claim`, cl.claim)
  checkEditorialProse(`D7.CLAIMS[${cl.id}].whatItSays`, cl.whatItSays)
  checkEditorialProse(`D7.CLAIMS[${cl.id}].gap`, cl.gap)
  checkSourceIds(`D7.CLAIMS[${cl.id}].sourceIds`, cl.sourceIds)
}
for (const th of D7.TRANSATLANTIQUE_THESES) {
  checkEditorialProse(`D7.THESES[${th.id}].title`, th.title)
  checkEditorialProse(`D7.THESES[${th.id}].mechanism`, th.mechanism)
  checkEditorialProse(`D7.THESES[${th.id}].strengths`, th.strengths)
  checkEditorialProse(`D7.THESES[${th.id}].invalidation`, th.invalidation)
  checkSourceIds(`D7.THESES[${th.id}].sourceIds`, th.sourceIds)
}
for (const arch of D7.TRANSATLANTIQUE_ARCHIVES) {
  checkEditorialProse(`D7.ARCHIVES[${arch.archive}].what`, arch.what)
  checkSourceIds(`D7.ARCHIVES[${arch.archive}].sourceIds`, arch.sourceIds)
  for (const id of arch.sourceIds) {
    const src = D7.getTransatlantiqueSourceById(id)
    if (src === undefined || src.status !== "localise" || src.excerpts.length > 0) {
      fail(
        `D7.ARCHIVES[${arch.archive}]`,
        "reading-room-no-verbatim",
        `${id} doit rester « localise » sans extrait verbatim tant que le fonds n'est pas ouvert`
      )
    }
  }
}
const D7_EXPECTED_IDS = Array.from({ length: 25 }, (_, i) => `TRN-${String(i + 1).padStart(3, "0")}`)
const D7_BORDEREAU_BY_ID = new Map(
  BORDEREAU_ENTRIES.filter((e) => e.dossier.startsWith("07-")).map((e) => [e.id, e])
)
for (const id of D7_EXPECTED_IDS) {
  const src = D7.getTransatlantiqueSourceById(id)
  const row = D7_BORDEREAU_BY_ID.get(id)
  if (src === undefined || row === undefined) {
    fail("D7.SOURCES", "d7-source-coverage", `Pièce ${id} absente de TRANSATLANTIQUE_SOURCES ou du bordereau`)
  } else if (src.status !== row.statut) {
    fail("D7.SOURCES", "d7-source-status", `Statut divergent pour ${id} : "${src.status}" contre bordereau "${row.statut}"`)
  }
}
if (D7.TRANSATLANTIQUE_SOURCES.length !== D7_EXPECTED_IDS.length) {
  fail(
    "D7.SOURCES",
    "d7-source-count",
    `TRANSATLANTIQUE_SOURCES doit contenir 25 pièces (trouvé : ${D7.TRANSATLANTIQUE_SOURCES.length})`
  )
}

// Contrôle éditorial du Dossier 06 (Art moderne)
for (const lever of D6.ART_MODERNE_LEVERS) {
  checkEditorialProse(`D6.LEVERS[${lever.title}].mechanism`, lever.mechanism)
  checkEditorialProse(`D6.LEVERS[${lever.title}].limit`, lever.limit)
  checkSourceIds(`D6.LEVERS[${lever.title}].sourceIds`, lever.sourceIds)
}
for (const mech of D6.ART_MODERNE_PRICE_MECHANISMS) {
  checkEditorialProse(`D6.MECHANISMS[${mech.step}].detail`, mech.detail)
  checkSourceIds(`D6.MECHANISMS[${mech.step}].sourceIds`, mech.sourceIds)
}
for (const item of D6.ART_MODERNE_TIMELINE) {
  checkEditorialProse(`D6.TIMELINE[${item.date}].detail`, item.detail)
  checkSourceIds(`D6.TIMELINE[${item.date}].sourceIds`, item.sourceIds)
}
for (const cl of D6.ART_MODERNE_CLAIMS) {
  checkEditorialProse(`D6.CLAIMS[${cl.id}].claim`, cl.claim)
  checkEditorialProse(`D6.CLAIMS[${cl.id}].whatItSays`, cl.whatItSays)
  checkEditorialProse(`D6.CLAIMS[${cl.id}].gap`, cl.gap)
  checkSourceIds(`D6.CLAIMS[${cl.id}].sourceIds`, cl.sourceIds)
}
for (const th of D6.ART_MODERNE_THESES) {
  checkEditorialProse(`D6.THESES[${th.id}].title`, th.title)
  checkEditorialProse(`D6.THESES[${th.id}].mechanism`, th.mechanism)
  checkEditorialProse(`D6.THESES[${th.id}].strengths`, th.strengths)
  checkEditorialProse(`D6.THESES[${th.id}].invalidation`, th.invalidation)
  checkSourceIds(`D6.THESES[${th.id}].sourceIds`, th.sourceIds)
}
for (const arch of D6.ART_MODERNE_ARCHIVES) {
  checkEditorialProse(`D6.ARCHIVES[${arch.archive}].what`, arch.what)
  checkSourceIds(`D6.ARCHIVES[${arch.archive}].sourceIds`, arch.sourceIds)
}

const D0_TARGETS = new Set(D0.DOSSIER00_NAV_ITEMS.map((n) => n.id))
for (const [name, spec] of [
  ["D0_SECTION_1", D0.D0_SECTION_1],
  ["D0_SECTION_4", D0.D0_SECTION_4],
  ["D0_SECTION_5", D0.D0_SECTION_5],
  ["D0_SECTION_6", D0.D0_SECTION_6]
] as const) {
  checkSectionSpec(name, spec, true, D0_TARGETS)
}

for (const [name, spec] of [
  ["D1_SECTION_1", D1.SECTION_1],
  ["D1_SECTION_3", D1.SECTION_3],
  ["D1_SECTION_4", D1.SECTION_4],
  ["D1_SECTION_5", D1.SECTION_5],
  ["D1_SECTION_6", D1.SECTION_6],
  ["D1_SECTION_7", D1.SECTION_7],
  ["D1_SECTION_8", D1.SECTION_8]
] as const) {
  checkSectionSpec(name, spec, false)
}

for (const [name, spec] of [
  ["D2_SECTION_1", D2.D2_SECTION_1],
  ["D2_SECTION_3", D2.D2_SECTION_3],
  ["D2_SECTION_4", D2.D2_SECTION_4],
  ["D2_SECTION_5", D2.D2_SECTION_5],
  ["D2_SECTION_6", D2.D2_SECTION_6],
  ["D2_SECTION_7", D2.D2_SECTION_7]
] as const) {
  checkSectionSpec(name, spec, false)
}

const D6_TARGETS = new Set(D6C.DOSSIER06_NAV_ITEMS.map((n) => n.id))
for (const [name, spec] of [
  ["D6_SECTION_1", D6C.D6_SECTION_1],
  ["D6_SECTION_3", D6C.D6_SECTION_3],
  ["D6_SECTION_4", D6C.D6_SECTION_4],
  ["D6_SECTION_5", D6C.D6_SECTION_5]
] as const) {
  checkSectionSpec(name, spec, false, D6_TARGETS)
}

const D7_TARGETS = new Set(D7C.DOSSIER07_NAV_ITEMS.map((n) => n.id))
for (const [name, spec] of [
  ["D7_SECTION_1", D7C.D7_SECTION_1],
  ["D7_SECTION_3", D7C.D7_SECTION_3],
  ["D7_SECTION_4", D7C.D7_SECTION_4],
  ["D7_SECTION_5", D7C.D7_SECTION_5]
] as const) {
  checkSectionSpec(name, spec, false, D7_TARGETS)
}

// Sections 2 "Ce qui est contesté"
for (const [name, header, blocks, gap, workfiles, forbidPrologue] of [
  [
    "D0_SECTION_2",
    D0.D0_SECTION_2_HEADER,
    D0.D0_SECTION_2_BLOCKS,
    D0.D0_SECTION_2_GAP,
    D0.D0_SECTION_2_WORKFILES,
    true
  ],
  [
    "D1_SECTION_2",
    D1.SECTION_2_HEADER,
    D1.SECTION_2_BLOCKS,
    D1.SECTION_2_GAP,
    D1.SECTION_2_WORKFILES,
    false
  ],
  [
    "D2_SECTION_2",
    D2.D2_SECTION_2_HEADER,
    D2.D2_SECTION_2_BLOCKS,
    D2.D2_SECTION_2_GAP,
    D2.D2_SECTION_2_WORKFILES,
    false
  ],
  [
    "D6_SECTION_2",
    D6C.D6_SECTION_2_HEADER,
    D6C.D6_SECTION_2_BLOCKS,
    D6C.D6_SECTION_2_GAP,
    D6C.D6_SECTION_2_WORKFILES,
    false
  ],
  [
    "D7_SECTION_2",
    D7C.D7_SECTION_2_HEADER,
    D7C.D7_SECTION_2_BLOCKS,
    D7C.D7_SECTION_2_GAP,
    D7C.D7_SECTION_2_WORKFILES,
    false
  ]
] as const) {
  checkTitle(`${name}.title`, header.title, 60, { forbidPrologue })
  checkEditorialProse(`${name}.question`, header.question, { forbidPrologue })
  checkEditorialProse(`${name}.answer`, header.answer, { forbidPrologue })
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i] as {
      readonly heading: string
      readonly holds?: string
      readonly breaks?: string
      readonly bestArgument?: string
      readonly pieceLimit?: string
      readonly sourceIds: ReadonlyArray<string>
    }
    checkTitle(`${name}.blocks[${i}].heading`, b.heading, 60, { forbidPrologue })
    const leftText = b.holds ?? b.bestArgument ?? ""
    const rightText = b.breaks ?? b.pieceLimit ?? ""
    checkEditorialProse(`${name}.blocks[${i}].holds`, leftText, { forbidPrologue })
    checkEditorialProse(`${name}.blocks[${i}].breaks`, rightText, { forbidPrologue })
    checkSourceIds(`${name}.blocks[${i}].sourceIds`, b.sourceIds)
  }
  checkEditorialProse(`${name}.gap`, gap.text, { forbidPrologue })
  checkSourceIds(`${name}.gap.sourceIds`, gap.sourceIds)
  checkWorkfiles(name, workfiles)
}

// 5. Workfiles complets A1/A2/A3 + tableaux annexes
checkWorkfiles("D0_A3_WORKFILES", D0.D0_A3_WORKFILES)
checkWorkfiles("D1_ALL_WORKFILES", D1.A3_WORKFILES)
checkWorkfiles("D2_ALL_WORKFILES", D2.D2_ALL_WORKFILES)
checkWorkfiles("D7_ALL_WORKFILES", D7C.D7_ALL_WORKFILES)

for (const row of D0.D0_A1_CLAIMS) {
  checkEditorialProse(`D0_A1_CLAIMS[${row.id}].claim`, row.claim, { forbidPrologue: true })
  checkEditorialProse(`D0_A1_CLAIMS[${row.id}].verdictLabel`, row.verdictLabel, {
    forbidPrologue: true
  })
  checkEditorialProse(`D0_A1_CLAIMS[${row.id}].evidenceGap`, row.evidenceGap, {
    forbidPrologue: true
  })
  checkSourceIds(`D0_A1_CLAIMS[${row.id}]`, row.sourceIds)
}

for (const row of D1.A1_CLAIMS) {
  checkEditorialProse(`D1_A1_CLAIMS[${row.id}].quote`, row.quote)
  checkEditorialProse(`D1_A1_CLAIMS[${row.id}].verdictLabel`, row.verdictLabel)
  checkEditorialProse(`D1_A1_CLAIMS[${row.id}].ecart`, row.ecart)
  checkSourceIds(`D1_A1_CLAIMS[${row.id}]`, row.sourceIds)
}

for (const row of D1.A1_SEVEN_SCHOOLS) {
  checkEditorialProse(`D1_A1_SEVEN_SCHOOLS[${row.id}].name`, row.name)
  checkEditorialProse(`D1_A1_SEVEN_SCHOOLS[${row.id}].thesis`, row.thesis)
  checkEditorialProse(`D1_A1_SEVEN_SCHOOLS[${row.id}].confirmed`, row.confirmed)
  checkEditorialProse(`D1_A1_SEVEN_SCHOOLS[${row.id}].limited`, row.limited)
  checkSourceIds(`D1_A1_SEVEN_SCHOOLS[${row.id}]`, row.sourceIds)
}

for (const row of D2.D2_A1_SCHOOLS) {
  checkEditorialProse(`D2_A1_SCHOOLS[${row.id}].school`, row.school)
  checkEditorialProse(`D2_A1_SCHOOLS[${row.id}].holds`, row.holds)
  checkEditorialProse(`D2_A1_SCHOOLS[${row.id}].gap`, row.gap)
  checkSourceIds(`D2_A1_SCHOOLS[${row.id}]`, row.sourceIds)
}

for (const row of LAW_1973_COMPARISON) {
  checkEditorialProse(`LAW_1973_COMPARISON`, row.articleRef)
  checkEditorialProse(`LAW_1973_COMPARISON`, row.gap)
  checkSourceIds(`LAW_1973_COMPARISON`, row.sourceIds)
}

for (const actor of MODERN_ACTORS) {
  checkEditorialProse(`MODERN_ACTORS[${actor.id}].decisiveAct`, actor.decisiveAct)
  checkEditorialProse(`MODERN_ACTORS[${actor.id}].tension`, actor.tension)
  checkSourceIds(`MODERN_ACTORS[${actor.id}]`, actor.sourceIds)
}

for (const row of CENTRAL_BANK_COMPARISON) {
  checkEditorialProse(`CENTRAL_BANK_COMPARISON[${row.dimension}].eurosystem`, row.eurosystem)
  checkEditorialProse(`CENTRAL_BANK_COMPARISON[${row.dimension}].boe`, row.boe)
  checkEditorialProse(`CENTRAL_BANK_COMPARISON[${row.dimension}].fed`, row.fed)
  checkSourceIds(`CENTRAL_BANK_COMPARISON[${row.dimension}]`, row.sourceIds)
}

for (const d of MODERN_DOUBTS) {
  checkEditorialProse(`MODERN_DOUBTS[${d.id}].title`, d.title)
  checkEditorialProse(`MODERN_DOUBTS[${d.id}].explanation`, d.explanation)
  checkEditorialProse(`MODERN_DOUBTS[${d.id}].nextStep`, d.nextStep)
  checkSourceIds(`MODERN_DOUBTS[${d.id}]`, d.sourceIds)
}

for (const p of D1.PRIVATE_ARCHIVE_LEADS) {
  checkEditorialProse(`PRIVATE_ARCHIVE_LEADS[${p.id}].fonds`, p.fonds)
  checkEditorialProse(`PRIVATE_ARCHIVE_LEADS[${p.id}].whyItMatters`, p.whyItMatters)
  checkEditorialProse(`PRIVATE_ARCHIVE_LEADS[${p.id}].access`, p.access)
}

for (const n of LACROIX_RIZ_NOTES) {
  checkEditorialProse(`LACROIX_RIZ_NOTES[${n.id}].claim`, n.claim)
  checkEditorialProse(`LACROIX_RIZ_NOTES[${n.id}].inference`, n.inference)
  checkEditorialProse(`LACROIX_RIZ_NOTES[${n.id}].verif`, n.verif)
}

// 6. Fiches sources (métadonnées éditoriales hors extraits primaires verbatim)
for (const [group, list, forbidPrologue] of [
  ["DOSSIER00_SOURCES", D0.DOSSIER00_SOURCES, true],
  ["SOURCES", SOURCES, false],
  ["MODERN_SOURCES", MODERN_SOURCES, false]
] as const) {
  for (const s of list) {
    checkEditorialProse(`${group}[${s.id}].summary`, s.summary, { forbidPrologue })
    if (s.gap !== undefined) {
      checkEditorialProse(`${group}[${s.id}].gap`, s.gap, { forbidPrologue })
    }
    if (s.limits !== undefined) {
      checkEditorialProse(`${group}[${s.id}].limits`, s.limits, { forbidPrologue })
    }
    if (s.facsimile !== undefined) {
      checkEditorialProse(`${group}[${s.id}].facsimile.caption`, s.facsimile.caption, {
        forbidPrologue
      })
    }
  }
}

// 7. Vérification que Dossier 00 n'utilise plus jamais le terme "prologue" dans ses vues
for (const rel of [
  "app/src/data/dossier00Content.ts",
  "app/src/components/Dossier00View.ts",
  "app/src/components/Dossier00Charts.ts"
]) {
  const raw = readFileSync(join(ROOT, rel), "utf8")
  if (PROLOGUE_RE.test(raw)) {
    fail(rel, "no-prologue-in-d0", `Occurrence de "prologue" trouvée dans ${rel}`)
  }
}

// 8. Rattachement strict de BF-027 au Dossier 00
const bf027Entries = BORDEREAU_ENTRIES.filter((e) => e.id === "BF-027")
if (bf027Entries.length !== 1) {
  fail(
    "BORDEREAU_ENTRIES[BF-027]",
    "bf027-single-owner",
    `BF-027 doit apparaître exactement 1 fois dans les bordereaux (trouvé : ${bf027Entries.length})`
  )
} else if (!bf027Entries[0]!.dossier.startsWith("00-")) {
  fail(
    "BORDEREAU_ENTRIES[BF-027]",
    "bf027-in-d0",
    `BF-027 doit appartenir au Dossier 00 (trouvé : ${bf027Entries[0]!.dossier})`
  )
}

// Rapport final
if (warnings.length > 0) {
  console.warn(`[check-editorial] ${warnings.length} avertissement(s) didactique(s) non bloquant(s) (D01/D02) :`)
  for (const w of warnings) {
    console.warn(`  ~ [${w.rule}] ${w.scope}: ${w.detail}`)
  }
}

if (violations.length > 0) {
  console.error(`[check-editorial] ${violations.length} violation(s) détectée(s) :`)
  for (const v of violations) {
    console.error(`  - [${v.rule}] ${v.scope}: ${v.detail}`)
  }
  process.exit(1)
}

const d0Words = contestedWordCount(D0.DOSSIER00_ENTRY)
const d1Words = contestedWordCount(D1.DOSSIER01_ENTRY)
const d2Words = contestedWordCount(D2.DOSSIER02_ENTRY)
const d7Words = contestedWordCount(D7C.DOSSIER07_ENTRY)

console.log(
  `[check-editorial] OK — 0 violation · ${warnings.length} avertissement(s) non bloquant(s) · ` +
    `cartes accueil=${DOSSIERS_CATALOG.length} · ` +
    `blocs contestés=${d0Words}/${d1Words}/${d2Words}/${d7Words} mots (<=150) · ` +
    `bordereaux=${BORDEREAU_ENTRIES.length} pièces · BF-027 -> Dossier 00`
)
