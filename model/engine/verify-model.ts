import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { parseBodySections, parseFrontmatter as parsePieceHeader, readTable } from "../../scripts/corpus-input.ts";
import { checkConversion, conversionReports, type MetalConversion } from "./conversion.ts";
import {
  type DatalogProgram,
  type DatalogResult,
  evaluateDatalog,
  parseDatalog,
  type Tuple,
} from "./datalog.ts";
import { checkMarkers, genealogyReports, type Genealogy } from "./genealogy.ts";
import { influenceReports, type Influence } from "./influence.ts";
import { type LegalProof, resolveLegalProofs } from "./legal-proof.ts";
import { powerReport, type PowerInquiry } from "./power.ts";

// ---------------------------------------------------------------------------
// Types mirroring model/schema/epistemic.cue
// ---------------------------------------------------------------------------

export interface CuePiece {
  readonly id: string;
  readonly ownerSlug?: string;
  readonly title: string;
  readonly cote: string;
  readonly depot: string;
  readonly date: string;
  readonly layer: "trace" | "interpretation" | "memoire";
  readonly status: "a_localiser" | "localise" | "lu" | "confronte";
  readonly role: string;
  readonly country: string;
  readonly excerptCount: number;
  readonly numericNoteCount?: number;
  readonly hasLocalMirror: boolean;
  readonly cites: ReadonlyArray<string>;
}

export interface CueEvent {
  readonly reading?: {
    readonly title: string;
    readonly date: string;
    readonly limit: string;
    readonly passages: Readonly<Record<string, string>>;
  };
  readonly evidencePages?: Readonly<Record<string, number>>;
  readonly id: string;
  readonly label: string;
  readonly start: string;
  readonly end: string;
  readonly certainty: "established" | "probable" | "alleged";
  readonly evidencePieceIds: ReadonlyArray<string>;
  readonly actorIds?: ReadonlyArray<string>;
}

export interface CueActor {
  readonly id: string;
  readonly label: string;
  readonly kind: "person" | "group" | "organisation" | "state_service";
  readonly camp: string;
}

export interface CueExportedActorPhase {
  readonly actorId: string;
  readonly role: string;
  readonly camp: string;
  readonly since: string;
  readonly expired?: string;
  readonly sourcePieceId: string;
  readonly locator?: string;
  readonly previousRole?: string;
  readonly previousSource?: string;
}

export interface CueExportedFieldRevision {
  readonly entityKind: "event" | "actor";
  readonly entityId: string;
  readonly field: string;
  readonly currentValue: string;
  readonly currentSource: string;
  readonly locator?: string;
  readonly previousValue: string;
  readonly previousSource: string;
}

export interface CueDocumentedRelation {
  readonly eventId?: string;
  readonly id: string;
  readonly kind: string;
  readonly fromActor: string;
  readonly toActor: string;
  readonly start: string;
  readonly end: string;
  readonly pieceId: string;
  readonly note: string;
}

export interface CueClaim {
  readonly influence?: Influence;
  readonly legalProof?: LegalProof;
  readonly id: string;
  readonly author: string;
  readonly text: string;
  readonly verdict: "confirme" | "tronque" | "erreur_factuelle" | "refute";
  readonly pieceIds: ReadonlyArray<string>;
  readonly note: string;
}

export interface CueAllegedCause {
  readonly causeEvent: string;
  readonly effectEvent: string;
  readonly note: string;
}

export interface CueAllegedAlliance {
  readonly actorA: string;
  readonly actorB: string;
  readonly start: string;
  readonly end: string;
  readonly note: string;
}

export interface CueThesis {
  readonly genealogy?: Genealogy;
  readonly id: string;
  readonly title: string;
  readonly authors: string;
  readonly status: "consensus" | "open_hypothesis" | "unproven" | "refuted";
  readonly supportingPieceIds: ReadonlyArray<string>;
  readonly refutingPieceIds: ReadonlyArray<string>;
  readonly allegesCauses: ReadonlyArray<CueAllegedCause>;
  readonly allegesAlliances: ReadonlyArray<CueAllegedAlliance>;
  readonly requiresUnopenedPieceIds: ReadonlyArray<string>;
}

export interface CueDossier {
  readonly power?: PowerInquiry;
  readonly conversions?: Readonly<Record<string, MetalConversion>>;
  readonly slug: string;
  readonly title: string;
  readonly question: string;
  readonly pieces: Readonly<Record<string, CuePiece>>;
  readonly events: Readonly<Record<string, CueEvent>>;
  readonly actors: Readonly<Record<string, CueActor>>;
  readonly documentedRelations: ReadonlyArray<CueDocumentedRelation>;
  readonly claims: Readonly<Record<string, CueClaim>>;
  readonly theses: Readonly<Record<string, CueThesis>>;
  readonly exportedActorPhases?: ReadonlyArray<CueExportedActorPhase>;
  readonly exportedRevisions?: ReadonlyArray<CueExportedFieldRevision>;
}

// ---------------------------------------------------------------------------
// Semantic cross-dossier index types (mirrored in app/src/generated/semanticIndex.ts)
// ---------------------------------------------------------------------------

export interface SemanticActorPhase {
  readonly dossierSlug: string;
  readonly role: string;
  readonly camp: string;
  readonly since: string;
  readonly expired?: string;
  readonly sourcePieceId: string;
  readonly locator?: string;
  readonly previousRole?: string;
  readonly previousSource?: string;
}

export interface SemanticActor {
  readonly key: string;
  readonly label: string;
  readonly kind: CueActor["kind"];
  readonly camps: ReadonlyArray<string>;
  readonly dossiers: ReadonlyArray<string>;
  readonly phases: ReadonlyArray<SemanticActorPhase>;
  readonly pieceIds: ReadonlyArray<string>;
  readonly eventKeys: ReadonlyArray<string>;
  readonly relationIds: ReadonlyArray<string>;
}

export interface SemanticEvent {
  readonly reading?: CueEvent["reading"];
  readonly evidencePages?: Readonly<Record<string, number>>;
  readonly key: string;
  readonly id: string;
  readonly dossierSlug: string;
  readonly dossierTitle: string;
  readonly label: string;
  readonly start: string;
  readonly end: string;
  readonly certainty: "established" | "probable" | "alleged";
  readonly actorIds: ReadonlyArray<string>;
  readonly evidencePieceIds: ReadonlyArray<string>;
}

export interface SemanticRelation {
  readonly eventKey?: string;
  readonly id: string;
  readonly dossierSlug: string;
  readonly dossierTitle: string;
  readonly kind: string;
  readonly fromActor: string;
  readonly fromLabel: string;
  readonly toActor: string;
  readonly toLabel: string;
  readonly start: string;
  readonly end: string;
  readonly pieceId: string;
  readonly note: string;
}

export interface SemanticRevision {
  readonly dossierSlug: string;
  readonly dossierTitle: string;
  readonly entityKind: "event" | "actor";
  readonly entityId: string;
  readonly entityLabel: string;
  readonly field: string;
  readonly currentValue: string;
  readonly currentSource: string;
  readonly locator?: string;
  readonly previousValue: string;
  readonly previousSource: string;
}

export interface SemanticPieceRef {
  readonly cites: ReadonlyArray<string>;
  readonly id: string;
  readonly dossierSlug: string;
  readonly title: string;
  readonly cote: string;
  readonly depot: string;
  readonly date: string;
  readonly layer: "trace" | "interpretation" | "memoire";
  readonly status: "a_localiser" | "localise" | "lu" | "confronte";
  readonly role: string;
  readonly country: string;
}

export interface SemanticIndex {
  readonly generatedAt: string;
  readonly actors: ReadonlyArray<SemanticActor>;
  readonly events: ReadonlyArray<SemanticEvent>;
  readonly relations: ReadonlyArray<SemanticRelation>;
  readonly revisions: ReadonlyArray<SemanticRevision>;
  readonly pieces: Readonly<Record<string, SemanticPieceRef>>;
}

// ---------------------------------------------------------------------------
// Output report types (mirrored in app/src/generated/epistemicReport.ts)
// ---------------------------------------------------------------------------

export interface DossierEpistemicCounts {
  readonly pieces: number;
  readonly events: number;
  readonly actors: number;
  readonly documentedRelations: number;
  readonly claims: number;
  readonly theses: number;
  readonly readTraces: number;
  readonly unopenedPieces: number;
  readonly orgPrimaryProofs: number;
}

export interface CitationCycleEntry {
  readonly a: string;
  readonly b: string;
}

export interface EchoChamberThesisEntry {
  readonly thesisId: string;
  readonly thesisTitle: string;
  readonly singleRootId: string;
  readonly rootTitle: string;
  readonly supportCount: number;
}

export interface ThesisRootEntry {
  readonly thesisId: string;
  readonly thesisTitle: string;
  readonly status: string;
  readonly roots: ReadonlyArray<string>;
  readonly hasReadTrace: boolean;
}

export interface CausalAnachronismEntry {
  readonly thesisId: string;
  readonly thesisTitle: string;
  readonly causeEvent: string;
  readonly causeLabel: string;
  readonly causeStart: string;
  readonly effectEvent: string;
  readonly effectLabel: string;
  readonly effectEnd: string;
  readonly note: string;
}

export interface AllianceContradictionEntry {
  readonly thesisId: string;
  readonly thesisTitle: string;
  readonly actorA: string;
  readonly actorB: string;
  readonly kind: string;
  readonly docStart: string;
  readonly docEnd: string;
  readonly pieceId: string;
  readonly timing: "overlap" | "post_alliance";
}

export interface WeakClaimEntry {
  readonly claimId: string;
  readonly text: string;
  readonly verdict: string;
}

export interface ReadingRoomPivotEntry {
  readonly pieceId: string;
  readonly title: string;
  readonly cote: string;
  readonly depot: string;
  readonly status: string;
  readonly dependentClaims: ReadonlyArray<string>;
  readonly blockedTheses: ReadonlyArray<string>;
  readonly priorityScore: number;
}

export interface LayerStatusBreakdown {
  readonly traceRead: number;
  readonly traceUnopened: number;
  readonly interpretationRead: number;
  readonly interpretationUnopened: number;
  readonly memoire: number;
}

export interface EpistemicGraphNode {
  readonly id: string;
  readonly label: string;
  readonly kind: "root" | "derived" | "thesis";
  readonly layer?: "trace" | "interpretation" | "memoire";
  readonly status: string;
  readonly isEcho?: boolean;
  readonly hasAnachronism?: boolean;
  readonly hasContradiction?: boolean;
}

export interface EpistemicGraphEdge {
  readonly from: string;
  readonly to: string;
  readonly kind: "cites" | "supports" | "refutes";
}

export interface EpistemicProvenanceGraph {
  readonly nodes: ReadonlyArray<EpistemicGraphNode>;
  readonly edges: ReadonlyArray<EpistemicGraphEdge>;
}

export interface DossierEpistemicReport {
  readonly readTraceIds: ReadonlyArray<string>;
  readonly sharedEventRoots: ReadonlyArray<{ eventId: string; left: string; right: string; root: string }>;
  readonly power?: ReturnType<typeof powerReport>;
  readonly influence?: ReturnType<typeof influenceReports>;
  readonly genealogies?: ReturnType<typeof genealogyReports>;
  readonly conversions?: ReturnType<typeof conversionReports>;
  readonly decisiveLinks?: ReadonlyArray<{ claimId: string; observation: string; pieceId: string }>;
  readonly slug: string;
  readonly title: string;
  readonly generatedAt: string;
  readonly counts: DossierEpistemicCounts;
  readonly layerStatusBreakdown: LayerStatusBreakdown;
  readonly provenanceGraph: EpistemicProvenanceGraph;
  readonly citationCycles: ReadonlyArray<CitationCycleEntry>;
  readonly echoChamberTheses: ReadonlyArray<EchoChamberThesisEntry>;
  readonly thesisRoots: ReadonlyArray<ThesisRootEntry>;
  readonly causalAnachronisms: ReadonlyArray<CausalAnachronismEntry>;
  readonly allianceContradictions: ReadonlyArray<AllianceContradictionEntry>;
  readonly weakClaims: ReadonlyArray<WeakClaimEntry>;
  readonly readingRoomPivots: ReadonlyArray<ReadingRoomPivotEntry>;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function compareStrings(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

function shortenLabel(text: string, maxLen = 28): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function unquoteYamlScalar(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.length >= 2 && trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return trimmed
      .slice(1, -1)
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, "\\");
  }
  if (trimmed.length >= 2 && trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'");
  }
  // Unquoted scalar: strip inline comment if preceded by whitespace
  const commentIdx = trimmed.search(/\s+#/);
  return (commentIdx >= 0 ? trimmed.slice(0, commentIdx) : trimmed).trim();
}

export function parseFrontmatter(markdown: string): Record<string, string> {
  const content = markdown.replace(/^\uFEFF/, "");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    throw new Error("Missing or malformed YAML frontmatter (expected leading --- ... --- block)");
  }

  const fields: Record<string, string> = {};
  const lines = match[1]!.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === "" || trimmed.startsWith("#")) continue;
    const colonIdx = line.indexOf(":");
    if (colonIdx <= 0) continue;
    const key = line.slice(0, colonIdx).trim();
    const rawVal = line.slice(colonIdx + 1);
    fields[key] = unquoteYamlScalar(rawVal);
  }
  return fields;
}

export function verifyPieceFrontmatters(
  dossier: CueDossier,
  piecesDir: string,
): Array<string> {
  const errors: Array<string> = [];
  const pieceIds = Object.keys(dossier.pieces).sort(compareStrings);
  const records = new Map<string, string>();

  for (const pieceId of pieceIds) {
    const piece = dossier.pieces[pieceId]!;
    const mdPath = path.join(piecesDir, `${pieceId}.md`);
    if (!existsSync(mdPath)) {
      errors.push(
        `[${dossier.slug}] Piece "${pieceId}": missing archive file ${mdPath}`,
      );
      continue;
    }

    let fm: Record<string, string>;
    try {
      const content = readFileSync(mdPath, "utf8");
      records.set(pieceId, content);
      fm = parseFrontmatter(content);
      if (piece.numericNoteCount !== undefined) {
        const { numericNotes, verbatimExcerpts } = parseBodySections(content);
        if (numericNotes.length !== piece.numericNoteCount || verbatimExcerpts.length !== piece.excerptCount) {
          errors.push(`[${dossier.slug}] ${pieceId}: décompte des relevés ou transcriptions incompatible`);
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(`[${dossier.slug}] Piece "${pieceId}" (${mdPath}): ${msg}`);
      continue;
    }

    if (fm.layer !== piece.layer) {
      errors.push(
        `[${dossier.slug}] Piece "${pieceId}": layer mismatch — CUE="${piece.layer}" vs ${mdPath} frontmatter="${fm.layer ?? "<missing>"}"`,
      );
    }
    if (piece.ownerSlug && piece.ownerSlug !== fm.dossier) {
      errors.push(`[${dossier.slug}] ${pieceId}: dossier propriétaire différent de la fiche`);
    }

    if (fm.status !== piece.status) {
      errors.push(
        `[${dossier.slug}] Piece "${pieceId}": status mismatch — CUE="${piece.status}" vs ${mdPath} frontmatter="${fm.status ?? "<missing>"}"`,
      );
    }
  }

  for (const event of Object.values(dossier.events)) {
    for (const [id, page] of Object.entries(event.evidencePages ?? {})) {
      const raw = records.get(id) ?? "";
      const { media } = parsePieceHeader(raw);
      const excerpts = parseBodySections(raw).verbatimExcerpts.filter((e) => e.page === page);
      const targets = new Set(excerpts.map((e) => e.media));
      if (targets.size !== 1 || !media.some((m) => targets.has(m.id) && m.kind === "pdf")) {
        errors.push(`[${dossier.slug}/${event.id}] ${id}: extrait PDF absent ou ambigu, vue ${page}`);
      }
    }
  }
  const read = (id: string) => records.get(id) ?? "";
  return [...errors, ...checkEventPassages(dossier, read), ...checkEvidenceMarkers(dossier, read)];
}

export const checkEventPassages = (dossier: CueDossier, read: (id: string) => string) => {
  const errors: string[] = [];
  for (const event of Object.values(dossier.events)) {
    for (const [id, text] of Object.entries(event.reading?.passages ?? {})) {
      const page = event.evidencePages?.[id];
      const matches = parseBodySections(read(id)).verbatimExcerpts.filter(
        (excerpt) => excerpt.page === page && excerpt.quote.includes(text),
      );
      if (matches.length !== 1) {
        errors.push(`[${dossier.slug}/${event.id}] ${id}: passage absent ou ambigu à la localisation indiquée`);
      }
    }
  }
  return errors;
};

const _checkPower = ({ estimate, cases, atlas }: PowerInquiry, read: (id: string) => string) => {
  const errors: string[] = [];
  for (const entry of atlas) {
    const raw = read(entry.pieceId);
    const { synthesis, verbatimExcerpts } = parseBodySections(raw);
    // All participants must belong to one passage, not just the same register.
    const texts = entry.kind === "titres_rapportes" ? [synthesis] : verbatimExcerpts
      .filter((e) => entry.page === undefined || (e.page === entry.page &&
        parsePieceHeader(raw).media.some((m) => m.id === e.media && m.kind === "pdf")))
      .map((e) => `${e.heading}\n${e.quote}`);
    const matches = texts.filter((text) => entry.participants.every(({ marker }) =>
      marker.trim() && text.split(marker).length === 2));
    const ref = `atlas/${entry.pieceId}/${entry.start}`;
    if (matches.length !== 1) {
      errors.push(`${ref} : participants sans passage commun unique`);
      continue;
    }
    if (entry.kind === "nomination") {
      const [regents, censors] = matches[0]!.split("CENSEURS MM.");
      for (const { name, marker, occupation, role } of entry.participants) {
        const section = role === "régent" ? regents : censors;
        const literal = marker.toLocaleLowerCase("fr");
        if (!section?.includes(marker) || !occupation || !literal.startsWith(`${name.toLocaleLowerCase("fr")}, ${occupation}`)) {
          errors.push(`${ref} : nomination ou profession incompatible pour ${name}`);
        }
      }
    }
  }
  const { pieceId, holders, members, shares, represented } = estimate;
  const notes = parseBodySections(read(pieceId)).numericNotes;
  const figures = notes.flatMap(({ body }) => body.replaceAll(/(?<=\d)[ \u00a0\u202f](?=\d)/g, "").match(/\d+/g) ?? []);
  if (figures.join("/") !== [holders, 1895, members, shares, represented].join("/")) {
    errors.push(`${pieceId} : effectifs ou titres incompatibles avec le relevé de Neymarck`);
  }
  for (const [id, { links }] of Object.entries(cases)) {
    for (const link of links) {
      const raw = read(link.pieceId);
      const { numericNotes, synthesis, verbatimExcerpts } = parseBodySections(raw);
      const texts = link.role === "piste" ? [synthesis]
        : link.role === "compte" ? numericNotes.map((note) => note.body)
        : verbatimExcerpts.filter((e) => e.page === link.page &&
          (link.page === undefined || parsePieceHeader(raw).media.some((m) => m.id === e.media && m.kind === "pdf"))
        ).map((e) => e.quote);
      if (!link.marker.trim() || texts.reduce((n, text) => n + text.split(link.marker).length - 1, 0) !== 1) {
        errors.push(`${id}/${link.pieceId} : fragment absent ou ambigu pour ce support et cette page`);
      }
    }
  }
  return errors;
};

export const checkEvidenceMarkers = (dossier: CueDossier, readPiece: (id: string) => string) => {
  const errors = checkMarkers(dossier, readPiece);
  if (dossier.power) errors.push(..._checkPower(dossier.power, readPiece));
  for (const { id, influence } of Object.values(dossier.claims)) {
    if (!influence) continue;
    for (const [key, { marker, pieceId, page }] of Object.entries(influence.observations)) {
      const raw = readPiece(pieceId);
      const source = dossier.pieces[pieceId]!;
      const ref = `${dossier.slug}/${id}/${key} (${pieceId})`;
      if (!marker.trim() || raw.split(marker).length !== 2) {
        errors.push(`${ref} : fragment absent ou ambigu`);
        continue;
      }
      const excerpts = parseBodySections(raw).verbatimExcerpts;
      const excerpt = excerpts.find((e) => e.quote.includes(marker));
      if (page !== excerpt?.page) errors.push(`${ref} : vue différente de la transcription`);
      if ((source.status === "lu" || source.status === "confronte") && !excerpt) {
        errors.push(`${ref} : passage absent des transcriptions de la pièce lue`);
      }
      if (influence.rebattet && key === "rebattet") {
        const { usFunds, spending, priorFunds } = influence.rebattet;
        const amounts = [...(excerpt?.quote ?? "").matchAll(/£([\d,]+)/g)].map((m) => Number(m[1]!.replaceAll(",", "")));
        if (amounts.length !== 3 || amounts[0] !== spending || amounts[1] !== usFunds || amounts[2] !== priorFunds) {
          errors.push(`${ref} : montants incompatibles avec le passage cité`);
        }
      }
    }
  }
  return errors;
};

export const verifyConversions = (dossier: CueDossier, root: string) => {
  if (!dossier.conversions) return;
  const rows = readTable(path.join(root, "archives/series/biens-nationaux-1791-1798.csv"));
  const analysis = readFileSync(path.join(root, "enquetes", dossier.slug,
    "analyses/02-caisse-escompte-et-assignats-1776-1797.md"), "utf8");
  for (const calculation of Object.values(dossier.conversions)) {
    checkConversion({ calculation, rows, analysis });
  }
};

export function projectDossierToEdb(dossier: CueDossier): Map<string, Array<Tuple>> {
  const edb = new Map<string, Array<Tuple>>([
    ["piece", []],
    ["cites", []],
    ["event", []],
    ["event_evidence", []],
    ["documented_relation", []],
    ["claim", []],
    ["claim_piece", []],
    ["legal_link", []],
    ["influence_case", []],
    ["power_case", []],
    ["power_link", []],
    ["influence_link", []],
    ["conversion", []],
    ["conversion_input", []],
    ["observation", []],
    ["withdraw", []],
    ["borrows", []],
    ["account_of", []],
    ["thesis", []],
    ["thesis_supports", []],
    ["thesis_refutes", []],
    ["alleges_causes", []],
    ["alleges_alliance", []],
    ["thesis_requires_unopened", []],
  ]);

  const push = (pred: string, tuple: Tuple): void => {
    edb.get(pred)!.push(tuple);
  };

  for (const [key, { links }] of Object.entries(dossier.power?.cases ?? {})) {
    push("power_case", [key]);
    for (const link of links) push("power_link", [key, link.role, link.pieceId]);
  }

  for (const pid of Object.keys(dossier.pieces).sort(compareStrings)) {
    const p = dossier.pieces[pid]!;
    push("piece", [p.id, p.layer, p.status, p.role, p.country]);
    for (const target of p.cites ?? []) {
      push("cites", [p.id, target]);
    }
  }

  for (const eid of Object.keys(dossier.events).sort(compareStrings)) {
    const e = dossier.events[eid]!;
    push("event", [e.id, e.start, e.end, e.certainty]);
    for (const pid of e.evidencePieceIds ?? []) {
      push("event_evidence", [e.id, pid]);
    }
  }

  for (const r of dossier.documentedRelations ?? []) {
    push("documented_relation", [
      r.kind,
      r.fromActor,
      r.toActor,
      r.start,
      r.end,
      r.pieceId,
    ]);
  }

  for (const cid of Object.keys(dossier.claims).sort(compareStrings)) {
    const c = dossier.claims[cid]!;
    push("claim", [c.id, c.verdict]);
    if (c.influence) {
      push("influence_case", [c.id, c.influence.kind]);
      for (const [key, obs] of Object.entries(c.influence.observations)) {
        push("influence_link", [c.id, key, obs.pieceId, obs.role]);
      }
    }
    for (const pid of c.pieceIds ?? []) {
      push("claim_piece", [c.id, pid]);
    }
    for (const [observation, link] of Object.entries(c.legalProof?.links ?? {})) {
      push("legal_link", [c.id, observation, link.pieceId, link.direction]);
    }
  }

  for (const [id, calc] of Object.entries(dossier.conversions ?? {})) {
    push("conversion", [id, calc.department, calc.rateDepartment]);
    for (const [role, input] of Object.entries(calc.inputs)) {
      push("conversion_input", [id, role, input.pieceId, input.status]);
    }
  }

  for (const tid of Object.keys(dossier.theses).sort(compareStrings)) {
    const t = dossier.theses[tid]!;
    push("thesis", [t.id, t.status]);
    if (t.genealogy) {
      push("withdraw", [t.id, t.genealogy.exclude]);
      for (const [id, obs] of Object.entries(t.genealogy.observations)) {
        push("observation", [t.id, id, obs.pieceId, obs.kind]);
        if (obs.parent) push("borrows", [t.id, id, obs.parent]);
        if (obs.account) push("account_of", [t.id, id, obs.account.recordEvent, obs.account.subjectEvent]);
      }
    }
    for (const pid of t.supportingPieceIds ?? []) {
      push("thesis_supports", [t.id, pid]);
    }
    for (const pid of t.refutingPieceIds ?? []) {
      push("thesis_refutes", [t.id, pid]);
    }
    for (const ac of t.allegesCauses ?? []) {
      push("alleges_causes", [t.id, ac.causeEvent, ac.effectEvent]);
    }
    for (const al of t.allegesAlliances ?? []) {
      push("alleges_alliance", [t.id, al.actorA, al.actorB, al.start, al.end]);
    }
    for (const pid of t.requiresUnopenedPieceIds ?? []) {
      push("thesis_requires_unopened", [t.id, pid]);
    }
  }

  return edb;
}

export function buildDossierReport(
  dossier: CueDossier,
  derived: DatalogResult,
  generatedAt: string,
): DossierEpistemicReport {
  const get = (pred: string): ReadonlyArray<Tuple> => derived.get(pred) ?? [];

  // Counts
  const counts: DossierEpistemicCounts = {
    pieces: Object.keys(dossier.pieces).length,
    events: Object.keys(dossier.events).length,
    actors: Object.keys(dossier.actors).length,
    documentedRelations: (dossier.documentedRelations ?? []).length,
    claims: Object.keys(dossier.claims).length,
    theses: Object.keys(dossier.theses).length,
    readTraces: get("read_trace").length,
    unopenedPieces: get("unopened_piece").length,
    orgPrimaryProofs: get("org_primary_proof").length,
  };

  // Citation cycles: deduplicate symmetric (A, B) / (B, A) pairs and only include (A, A) for direct self-citations
  const directSelfLoops = new Set<string>();
  for (const p of Object.values(dossier.pieces)) {
    if ((p.cites ?? []).includes(p.id)) {
      directSelfLoops.add(p.id);
    }
  }
  const citationCycles: Array<CitationCycleEntry> = [];
  for (const [a, b] of get("citation_cycle")) {
    if (a === undefined || b === undefined) continue;
    if (a < b || (a === b && directSelfLoops.has(a))) {
      citationCycles.push({ a, b });
    }
  }

  // Echo chamber theses
  const echoChamberTheses: Array<EchoChamberThesisEntry> = [];
  for (const [thesisId, singleRootId] of get("thesis_single_root_echo")) {
    if (thesisId === undefined || singleRootId === undefined) continue;
    const thesis = dossier.theses[thesisId];
    const root = dossier.pieces[singleRootId];
    if (!thesis || !root) continue;
    echoChamberTheses.push({
      thesisId,
      thesisTitle: thesis.title,
      singleRootId,
      rootTitle: root.title,
      supportCount: (thesis.supportingPieceIds ?? []).length,
    });
  }

  // Thesis roots
  const rootsByThesis = new Map<string, Set<string>>();
  for (const [thesisId, rootId] of get("thesis_root")) {
    if (thesisId === undefined || rootId === undefined) continue;
    let set = rootsByThesis.get(thesisId);
    if (!set) {
      set = new Set();
      rootsByThesis.set(thesisId, set);
    }
    set.add(rootId);
  }
  const thesesWithReadTrace = new Set<string>();
  for (const [thesisId] of get("thesis_has_read_trace")) {
    if (thesisId !== undefined) thesesWithReadTrace.add(thesisId);
  }
  const thesisRoots: Array<ThesisRootEntry> = Object.keys(dossier.theses)
    .sort(compareStrings)
    .map((tid) => {
      const thesis = dossier.theses[tid]!;
      const roots = Array.from(rootsByThesis.get(tid) ?? []).sort(compareStrings);
      return {
        thesisId: thesis.id,
        thesisTitle: thesis.title,
        status: thesis.status,
        roots,
        hasReadTrace: thesesWithReadTrace.has(tid),
      };
    });

  // Causal anachronisms
  const causalAnachronisms: Array<CausalAnachronismEntry> = [];
  for (const [thesisId, causeEvent, effectEvent, causeStart, effectEnd] of get(
    "causal_anachronism",
  )) {
    if (
      thesisId === undefined ||
      causeEvent === undefined ||
      effectEvent === undefined ||
      causeStart === undefined ||
      effectEnd === undefined
    ) {
      continue;
    }
    const thesis = dossier.theses[thesisId];
    const causeEv = dossier.events[causeEvent];
    const effectEv = dossier.events[effectEvent];
    if (!thesis || !causeEv || !effectEv) continue;
    const notes = Array.from(
      new Set(
        (thesis.allegesCauses ?? [])
          .filter((ac) => ac.causeEvent === causeEvent && ac.effectEvent === effectEvent)
          .map((ac) => ac.note)
          .filter((n) => n.length > 0),
      ),
    );
    causalAnachronisms.push({
      thesisId,
      thesisTitle: thesis.title,
      causeEvent,
      causeLabel: causeEv.label,
      causeStart,
      effectEvent,
      effectLabel: effectEv.label,
      effectEnd,
      note: notes.join("; "),
    });
  }

  // Alliance contradictions (overlap + post_alliance)
  const allianceContradictions: Array<AllianceContradictionEntry> = [];
  const collectAlliance = (
    pred: string,
    timing: "overlap" | "post_alliance",
  ): void => {
    for (const [thesisId, actorA, actorB, kind, docStart, docEnd, pieceId] of get(pred)) {
      if (
        thesisId === undefined ||
        actorA === undefined ||
        actorB === undefined ||
        kind === undefined ||
        docStart === undefined ||
        docEnd === undefined ||
        pieceId === undefined
      ) {
        continue;
      }
      const thesis = dossier.theses[thesisId];
      if (!thesis) continue;
      allianceContradictions.push({
        thesisId,
        thesisTitle: thesis.title,
        actorA,
        actorB,
        kind,
        docStart,
        docEnd,
        pieceId,
        timing,
      });
    }
  };
  collectAlliance("alliance_contradiction", "overlap");
  collectAlliance("post_alliance_hostility", "post_alliance");
  allianceContradictions.sort((x, y) => {
    return (
      compareStrings(x.thesisId, y.thesisId) ||
      compareStrings(x.timing, y.timing) ||
      compareStrings(x.docStart, y.docStart) ||
      compareStrings(x.actorA, y.actorA) ||
      compareStrings(x.actorB, y.actorB) ||
      compareStrings(x.kind, y.kind) ||
      compareStrings(x.pieceId, y.pieceId)
    );
  });

  // Weak claims
  const weakClaims: Array<WeakClaimEntry> = [];
  for (const [claimId] of get("claim_weak_backing")) {
    if (claimId === undefined) continue;
    const claim = dossier.claims[claimId];
    if (!claim) continue;
    weakClaims.push({
      claimId: claim.id,
      text: claim.text,
      verdict: claim.verdict,
    });
  }

  // Reading room pivots
  const claimsByPiece = new Map<string, Set<string>>();
  for (const [pieceId, claimId] of get("reading_room_claim_dep")) {
    if (pieceId === undefined || claimId === undefined) continue;
    let set = claimsByPiece.get(pieceId);
    if (!set) {
      set = new Set();
      claimsByPiece.set(pieceId, set);
    }
    set.add(claimId);
  }

  const thesesByPiece = new Map<string, Set<string>>();
  for (const [pieceId, thesisId] of get("reading_room_thesis_blocker")) {
    if (pieceId === undefined || thesisId === undefined) continue;
    let set = thesesByPiece.get(pieceId);
    if (!set) {
      set = new Set();
      thesesByPiece.set(pieceId, set);
    }
    set.add(thesisId);
  }

  const pivotPieceIds = new Set<string>([
    ...claimsByPiece.keys(),
    ...thesesByPiece.keys(),
  ]);

  const readingRoomPivots: Array<ReadingRoomPivotEntry> = [];
  for (const pieceId of pivotPieceIds) {
    const piece = dossier.pieces[pieceId];
    if (!piece) continue;
    const dependentClaims = Array.from(claimsByPiece.get(pieceId) ?? []).sort(compareStrings);
    const blockedTheses = Array.from(thesesByPiece.get(pieceId) ?? []).sort(compareStrings);
    const priorityScore = dependentClaims.length + blockedTheses.length * 2;
    if (priorityScore <= 0) continue;
    readingRoomPivots.push({
      pieceId: piece.id,
      title: piece.title,
      cote: piece.cote,
      depot: piece.depot,
      status: piece.status,
      dependentClaims,
      blockedTheses,
      priorityScore,
    });
  }
  readingRoomPivots.sort((x, y) => {
    if (y.priorityScore !== x.priorityScore) {
      return y.priorityScore - x.priorityScore;
    }
    return compareStrings(x.pieceId, y.pieceId);
  });

  // Layer × status breakdown
  let traceRead = 0;
  let traceUnopened = 0;
  let interpretationRead = 0;
  let interpretationUnopened = 0;
  let memoire = 0;
  for (const piece of Object.values(dossier.pieces)) {
    const isRead = piece.status === "lu" || piece.status === "confronte";
    if (piece.layer === "trace") {
      if (isRead) traceRead++;
      else traceUnopened++;
    } else if (piece.layer === "interpretation") {
      if (isRead) interpretationRead++;
      else interpretationUnopened++;
    } else {
      memoire++;
    }
  }
  const layerStatusBreakdown: LayerStatusBreakdown = {
    traceRead,
    traceUnopened,
    interpretationRead,
    interpretationUnopened,
    memoire,
  };

  // Provenance graph (3 columns: root -> derived -> thesis)
  const rootPieceIds = new Set<string>();
  for (const [pid] of get("root_piece")) {
    if (pid !== undefined) rootPieceIds.add(pid);
  }
  const echoThesisIds = new Set(echoChamberTheses.map((e) => e.thesisId));
  const anachronismThesisIds = new Set(causalAnachronisms.map((a) => a.thesisId));
  const contradictionThesisIds = new Set(allianceContradictions.map((c) => c.thesisId));

  const includedPieceIds = new Set<string>();
  const queue: Array<string> = [];
  const enqueuePiece = (pid: string): void => {
    if (dossier.pieces[pid] !== undefined && !includedPieceIds.has(pid)) {
      includedPieceIds.add(pid);
      queue.push(pid);
    }
  };

  const sortedThesisIds = Object.keys(dossier.theses).sort(compareStrings);
  for (const tid of sortedThesisIds) {
    const thesis = dossier.theses[tid]!;
    for (const pid of thesis.supportingPieceIds ?? []) enqueuePiece(pid);
    for (const pid of thesis.refutingPieceIds ?? []) enqueuePiece(pid);
  }

  while (queue.length > 0) {
    const curId = queue.shift()!;
    const piece = dossier.pieces[curId];
    if (!piece) continue;
    for (const citedId of piece.cites ?? []) {
      enqueuePiece(citedId);
    }
  }

  const sortedIncludedPieceIds = Array.from(includedPieceIds).sort(compareStrings);
  const rootNodes: Array<EpistemicGraphNode> = [];
  const derivedNodes: Array<EpistemicGraphNode> = [];
  for (const pid of sortedIncludedPieceIds) {
    const piece = dossier.pieces[pid]!;
    const node: EpistemicGraphNode = {
      id: piece.id,
      label: shortenLabel(piece.title),
      kind: rootPieceIds.has(pid) ? "root" : "derived",
      layer: piece.layer,
      status: piece.status,
    };
    if (node.kind === "root") {
      rootNodes.push(node);
    } else {
      derivedNodes.push(node);
    }
  }

  const thesisNodes: Array<EpistemicGraphNode> = sortedThesisIds.map((tid) => {
    const thesis = dossier.theses[tid]!;
    return {
      id: thesis.id,
      label: shortenLabel(thesis.title),
      kind: "thesis",
      status: thesis.status,
      ...(echoThesisIds.has(thesis.id) ? { isEcho: true } : {}),
      ...(anachronismThesisIds.has(thesis.id) ? { hasAnachronism: true } : {}),
      ...(contradictionThesisIds.has(thesis.id) ? { hasContradiction: true } : {}),
    };
  });

  const graphEdges: Array<EpistemicGraphEdge> = [];
  const seenEdges = new Set<string>();
  const addEdge = (from: string, to: string, kind: EpistemicGraphEdge["kind"]): void => {
    const key = `${kind}|${from}|${to}`;
    if (seenEdges.has(key)) return;
    seenEdges.add(key);
    graphEdges.push({ from, to, kind });
  };

  // Orient cites left-to-right: upstream cited root/source -> downstream citing piece
  for (const citingId of sortedIncludedPieceIds) {
    const piece = dossier.pieces[citingId]!;
    for (const citedId of piece.cites ?? []) {
      if (includedPieceIds.has(citedId)) {
        addEdge(citedId, citingId, "cites");
      }
    }
  }

  for (const tid of sortedThesisIds) {
    const thesis = dossier.theses[tid]!;
    for (const pid of thesis.supportingPieceIds ?? []) {
      if (includedPieceIds.has(pid)) {
        addEdge(pid, thesis.id, "supports");
      }
    }
    for (const pid of thesis.refutingPieceIds ?? []) {
      if (includedPieceIds.has(pid)) {
        addEdge(pid, thesis.id, "refutes");
      }
    }
  }

  graphEdges.sort(
    (a, b) =>
      compareStrings(a.kind, b.kind) ||
      compareStrings(a.from, b.from) ||
      compareStrings(a.to, b.to),
  );

  const provenanceGraph: EpistemicProvenanceGraph = {
    nodes: [...rootNodes, ...derivedNodes, ...thesisNodes],
    edges: graphEdges,
  };

  const decisiveLinks = get("decisive_link").map(([claimId, observation, pieceId]) => ({
    claimId: claimId!, observation: observation!, pieceId: pieceId!,
  }));
  const genealogies = genealogyReports(dossier, derived);
  const influence = influenceReports(dossier.claims, derived);
  return {
    slug: dossier.slug,
    title: dossier.title,
    generatedAt,
    readTraceIds: get("read_trace").map(([id]) => id!),
    sharedEventRoots: get("event_shared_root").map(([eventId, left, right, root]) => ({
      eventId: eventId!, left: left!, right: right!, root: root!,
    })),
    ...(dossier.conversions && { conversions: conversionReports(dossier.conversions, derived) }),
    ...(decisiveLinks.length && { decisiveLinks }),
    ...(genealogies.length && { genealogies }),
    ...(influence.length && { influence }),
    ...(dossier.power && { power: powerReport(dossier.power, derived) }),
    counts,
    layerStatusBreakdown,
    provenanceGraph,
    citationCycles,
    echoChamberTheses,
    thesisRoots,
    causalAnachronisms,
    allianceContradictions,
    weakClaims,
    readingRoomPivots,
  };
}

export function runCue(args: ReadonlyArray<string>, cwd: string): { ok: boolean; stdout: string; stderr: string } {
  const proc = spawnSync("cue", args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
  if (proc.error) {
    throw new Error(`Failed to execute "cue ${args.join(" ")}": ${proc.error.message}`);
  }
  return {
    ok: proc.status === 0,
    stdout: proc.stdout ?? "",
    stderr: proc.stderr ?? "",
  };
}

export function renderEpistemicReportTs(
  reports: Readonly<Record<string, DossierEpistemicReport>>,
): string {
  const serialized = JSON.stringify(reports, null, 2);
  return `// AUTO-GENERATED by model/engine/verify-model.ts — DO NOT EDIT MANUALLY.
import type { conversionReports } from "../../../model/engine/conversion.ts";
import type { genealogyReports } from "../../../model/engine/genealogy.ts";
import type { influenceReports } from "../../../model/engine/influence.ts";
import type { powerReport } from "../../../model/engine/power.ts";

export interface DossierEpistemicCounts {
  readonly pieces: number;
  readonly events: number;
  readonly actors: number;
  readonly documentedRelations: number;
  readonly claims: number;
  readonly theses: number;
  readonly readTraces: number;
  readonly unopenedPieces: number;
  readonly orgPrimaryProofs: number;
}

export interface CitationCycleEntry {
  readonly a: string;
  readonly b: string;
}

export interface EchoChamberThesisEntry {
  readonly thesisId: string;
  readonly thesisTitle: string;
  readonly singleRootId: string;
  readonly rootTitle: string;
  readonly supportCount: number;
}

export interface ThesisRootEntry {
  readonly thesisId: string;
  readonly thesisTitle: string;
  readonly status: string;
  readonly roots: ReadonlyArray<string>;
  readonly hasReadTrace: boolean;
}

export interface CausalAnachronismEntry {
  readonly thesisId: string;
  readonly thesisTitle: string;
  readonly causeEvent: string;
  readonly causeLabel: string;
  readonly causeStart: string;
  readonly effectEvent: string;
  readonly effectLabel: string;
  readonly effectEnd: string;
  readonly note: string;
}

export interface AllianceContradictionEntry {
  readonly thesisId: string;
  readonly thesisTitle: string;
  readonly actorA: string;
  readonly actorB: string;
  readonly kind: string;
  readonly docStart: string;
  readonly docEnd: string;
  readonly pieceId: string;
  readonly timing: "overlap" | "post_alliance";
}

export interface WeakClaimEntry {
  readonly claimId: string;
  readonly text: string;
  readonly verdict: string;
}

export interface ReadingRoomPivotEntry {
  readonly pieceId: string;
  readonly title: string;
  readonly cote: string;
  readonly depot: string;
  readonly status: string;
  readonly dependentClaims: ReadonlyArray<string>;
  readonly blockedTheses: ReadonlyArray<string>;
  readonly priorityScore: number;
}

export interface LayerStatusBreakdown {
  readonly traceRead: number;
  readonly traceUnopened: number;
  readonly interpretationRead: number;
  readonly interpretationUnopened: number;
  readonly memoire: number;
}

export interface EpistemicGraphNode {
  readonly id: string;
  readonly label: string;
  readonly kind: "root" | "derived" | "thesis";
  readonly layer?: "trace" | "interpretation" | "memoire";
  readonly status: string;
  readonly isEcho?: boolean;
  readonly hasAnachronism?: boolean;
  readonly hasContradiction?: boolean;
}

export interface EpistemicGraphEdge {
  readonly from: string;
  readonly to: string;
  readonly kind: "cites" | "supports" | "refutes";
}

export interface EpistemicProvenanceGraph {
  readonly nodes: ReadonlyArray<EpistemicGraphNode>;
  readonly edges: ReadonlyArray<EpistemicGraphEdge>;
}

export interface DossierEpistemicReport {
  readonly readTraceIds: ReadonlyArray<string>;
  readonly sharedEventRoots: ReadonlyArray<{ eventId: string; left: string; right: string; root: string }>;
  readonly power?: ReturnType<typeof powerReport>;
  readonly influence?: ReturnType<typeof influenceReports>;
  readonly genealogies?: ReturnType<typeof genealogyReports>;
  readonly conversions?: ReturnType<typeof conversionReports>;
  readonly decisiveLinks?: ReadonlyArray<{ claimId: string; observation: string; pieceId: string }>;
  readonly slug: string;
  readonly title: string;
  readonly generatedAt: string;
  readonly counts: DossierEpistemicCounts;
  readonly layerStatusBreakdown: LayerStatusBreakdown;
  readonly provenanceGraph: EpistemicProvenanceGraph;
  readonly citationCycles: ReadonlyArray<CitationCycleEntry>;
  readonly echoChamberTheses: ReadonlyArray<EchoChamberThesisEntry>;
  readonly thesisRoots: ReadonlyArray<ThesisRootEntry>;
  readonly causalAnachronisms: ReadonlyArray<CausalAnachronismEntry>;
  readonly allianceContradictions: ReadonlyArray<AllianceContradictionEntry>;
  readonly weakClaims: ReadonlyArray<WeakClaimEntry>;
  readonly readingRoomPivots: ReadonlyArray<ReadingRoomPivotEntry>;
}

export const EPISTEMIC_REPORTS: Readonly<Record<string, DossierEpistemicReport>> = ${serialized} as const;
`;
}

export function buildSemanticIndex(
  dossiers: ReadonlyArray<CueDossier>,
  generatedAt: string,
): SemanticIndex {
  const sortedDossiers = [...dossiers].sort((a, b) => compareStrings(a.slug, b.slug));
  const owners = new Map(sortedDossiers.map((d) => [d.slug, d.pieces]));

  interface ActorAccumulator {
    readonly key: string;
    readonly label: string;
    readonly kind: CueActor["kind"];
    readonly camps: Set<string>;
    readonly dossiers: Set<string>;
    readonly phases: Array<SemanticActorPhase>;
    readonly pieceIds: Set<string>;
    readonly eventKeys: Set<string>;
    readonly relationIds: Set<string>;
  }

  const actorMap = new Map<string, ActorAccumulator>();
  const allPiecesUnsorted: Array<SemanticPieceRef> = [];
  const allEvents: Array<SemanticEvent> = [];
  const eventByKey = new Map<string, SemanticEvent>();
  const allRelations: Array<SemanticRelation> = [];
  const allRevisions: Array<SemanticRevision> = [];

  for (const dossier of sortedDossiers) {
    // 1. Pieces
    for (const pid of Object.keys(dossier.pieces).sort(compareStrings)) {
      const p = dossier.pieces[pid]!;
      if (p.ownerSlug && !isDeepStrictEqual(p, owners.get(p.ownerSlug)?.[pid])) {
        throw new Error(`${pid}: définition absente ou divergente dans ${p.ownerSlug}`);
      }
      allPiecesUnsorted.push({
        cites: p.cites ?? [],
        id: p.id,
        dossierSlug: p.ownerSlug ?? dossier.slug,
        title: p.title,
        cote: p.cote,
        depot: p.depot,
        date: p.date,
        layer: p.layer,
        status: p.status,
        role: p.role,
        country: p.country,
      });
    }

    // 2. Actors (merged across dossiers by actorId)
    for (const aid of Object.keys(dossier.actors).sort(compareStrings)) {
      const ac = dossier.actors[aid]!;
      let acc = actorMap.get(aid);
      if (acc && (acc.kind !== ac.kind || (ac.kind === "person" && acc.label !== ac.label))) {
        throw new Error(`${aid}: identité incompatible dans ${dossier.slug} (${ac.label}, ${ac.kind})`);
      }
      if (!acc) {
        acc = {
          key: aid,
          label: ac.label,
          kind: ac.kind,
          camps: new Set<string>(),
          dossiers: new Set<string>(),
          phases: [],
          pieceIds: new Set<string>(),
          eventKeys: new Set<string>(),
          relationIds: new Set<string>(),
        };
        actorMap.set(aid, acc);
      }
      acc.camps.add(ac.camp);
      acc.dossiers.add(dossier.slug);
    }

    // 3. Exported actor phases (#Sourced)
    for (const ph of dossier.exportedActorPhases ?? []) {
      const acc = actorMap.get(ph.actorId);
      if (!acc) continue;
      const phase: SemanticActorPhase = {
        dossierSlug: dossier.slug,
        role: ph.role,
        camp: ph.camp,
        since: ph.since,
        ...(ph.expired !== undefined ? { expired: ph.expired } : {}),
        sourcePieceId: ph.sourcePieceId,
        ...(ph.locator !== undefined ? { locator: ph.locator } : {}),
        ...(ph.previousRole !== undefined ? { previousRole: ph.previousRole } : {}),
        ...(ph.previousSource !== undefined ? { previousSource: ph.previousSource } : {}),
      };
      acc.phases.push(phase);
      acc.camps.add(ph.camp);
      acc.pieceIds.add(ph.sourcePieceId);
      if (ph.previousSource !== undefined) {
        acc.pieceIds.add(ph.previousSource);
      }
    }

    // 4. Events
    for (const eid of Object.keys(dossier.events).sort(compareStrings)) {
      const ev = dossier.events[eid]!;
      const key = `${dossier.slug}:${ev.id}`;
      const actorIds = Array.from(new Set(ev.actorIds ?? []));
      const evidencePieceIds = Array.from(new Set(ev.evidencePieceIds ?? []));
      const semEv: SemanticEvent = {
        key,
        id: ev.id,
        dossierSlug: dossier.slug,
        dossierTitle: dossier.title,
        label: ev.label,
        start: ev.start,
        end: ev.end,
        certainty: ev.certainty,
        actorIds,
        evidencePieceIds,
        ...(ev.evidencePages && { evidencePages: ev.evidencePages }),
        ...(ev.reading && { reading: ev.reading }),
      };
      allEvents.push(semEv);
      eventByKey.set(key, semEv);

      for (const aid of actorIds) {
        const acc = actorMap.get(aid);
        if (!acc) continue;
        acc.eventKeys.add(key);
        for (const pid of evidencePieceIds) {
          acc.pieceIds.add(pid);
        }
      }
    }

    // 5. Documented relations
    for (const rel of dossier.documentedRelations ?? []) {
      const fromLabel = dossier.actors[rel.fromActor]?.label ?? rel.fromActor;
      const toLabel = dossier.actors[rel.toActor]?.label ?? rel.toActor;
      allRelations.push({
        id: rel.id,
        ...(rel.eventId && { eventKey: `${dossier.slug}:${rel.eventId}` }),
        dossierSlug: dossier.slug,
        dossierTitle: dossier.title,
        kind: rel.kind,
        fromActor: rel.fromActor,
        fromLabel,
        toActor: rel.toActor,
        toLabel,
        start: rel.start,
        end: rel.end,
        pieceId: rel.pieceId,
        note: rel.note,
      });

      const fromAcc = actorMap.get(rel.fromActor);
      if (fromAcc) {
        fromAcc.relationIds.add(rel.id);
        fromAcc.pieceIds.add(rel.pieceId);
      }
      const toAcc = actorMap.get(rel.toActor);
      if (toAcc) {
        toAcc.relationIds.add(rel.id);
        toAcc.pieceIds.add(rel.pieceId);
      }
    }

    // 6. Exported field revisions (#Sourced / _prev)
    for (const rev of dossier.exportedRevisions ?? []) {
      const entityLabel =
        rev.entityKind === "event"
          ? (dossier.events[rev.entityId]?.label ?? rev.entityId)
          : (dossier.actors[rev.entityId]?.label ?? rev.entityId);
      allRevisions.push({
        dossierSlug: dossier.slug,
        dossierTitle: dossier.title,
        entityKind: rev.entityKind,
        entityId: rev.entityId,
        entityLabel,
        field: rev.field,
        currentValue: rev.currentValue,
        currentSource: rev.currentSource,
        ...(rev.locator !== undefined ? { locator: rev.locator } : {}),
        previousValue: rev.previousValue,
        previousSource: rev.previousSource,
      });
    }
  }

  // Deterministic ordering
  allPiecesUnsorted.sort(
    (a, b) => compareStrings(a.id, b.id) || compareStrings(a.dossierSlug, b.dossierSlug),
  );
  const pieces: Record<string, SemanticPieceRef> = {};
  for (const p of allPiecesUnsorted) {
    if (pieces[p.id] && !isDeepStrictEqual(pieces[p.id], p)) {
      throw new Error(`${p.id}: les dossiers donnent des définitions incompatibles de la même fiche`);
    }
    pieces[p.id] = p;
  }

  allEvents.sort(
    (a, b) =>
      compareStrings(a.start, b.start) ||
      compareStrings(a.end, b.end) ||
      compareStrings(a.key, b.key),
  );

  allRelations.sort(
    (a, b) =>
      compareStrings(a.start, b.start) ||
      compareStrings(a.end, b.end) ||
      compareStrings(a.dossierSlug, b.dossierSlug) ||
      compareStrings(a.id, b.id),
  );

  allRevisions.sort(
    (a, b) =>
      compareStrings(a.dossierSlug, b.dossierSlug) ||
      compareStrings(a.entityKind, b.entityKind) ||
      compareStrings(a.entityId, b.entityId) ||
      compareStrings(a.field, b.field) ||
      compareStrings(a.currentValue, b.currentValue),
  );

  const actors: Array<SemanticActor> = Array.from(actorMap.values())
    .sort((a, b) => compareStrings(a.key, b.key))
    .map((acc) => {
      const sortedPhases = [...acc.phases].sort(
        (a, b) =>
          compareStrings(a.since, b.since) ||
          compareStrings(a.expired ?? "9999-12-31", b.expired ?? "9999-12-31") ||
          compareStrings(a.dossierSlug, b.dossierSlug) ||
          compareStrings(a.role, b.role),
      );
      const sortedEventKeys = Array.from(acc.eventKeys).sort((ka, kb) => {
        const ea = eventByKey.get(ka);
        const eb = eventByKey.get(kb);
        if (ea && eb) {
          return (
            compareStrings(ea.start, eb.start) ||
            compareStrings(ea.end, eb.end) ||
            compareStrings(ka, kb)
          );
        }
        return compareStrings(ka, kb);
      });
      return {
        key: acc.key,
        label: acc.label,
        kind: acc.kind,
        camps: Array.from(acc.camps).sort(compareStrings),
        dossiers: Array.from(acc.dossiers).sort(compareStrings),
        phases: sortedPhases,
        pieceIds: Array.from(acc.pieceIds).sort(compareStrings),
        eventKeys: sortedEventKeys,
        relationIds: Array.from(acc.relationIds).sort(compareStrings),
      };
    });

  return {
    generatedAt,
    actors,
    events: allEvents,
    relations: allRelations,
    revisions: allRevisions,
    pieces,
  };
}

export function renderSemanticIndexTs(index: SemanticIndex): string {
  const serialized = JSON.stringify(index, null, 2);
  return `// AUTO-GENERATED by model/engine/verify-model.ts — DO NOT EDIT MANUALLY.

export interface SemanticActorPhase {
  readonly dossierSlug: string;
  readonly role: string;
  readonly camp: string;
  readonly since: string;
  readonly expired?: string;
  readonly sourcePieceId: string;
  readonly locator?: string;
  readonly previousRole?: string;
  readonly previousSource?: string;
}

export interface SemanticActor {
  readonly key: string;
  readonly label: string;
  readonly kind: "person" | "group" | "organisation" | "state_service";
  readonly camps: ReadonlyArray<string>;
  readonly dossiers: ReadonlyArray<string>;
  readonly phases: ReadonlyArray<SemanticActorPhase>;
  readonly pieceIds: ReadonlyArray<string>;
  readonly eventKeys: ReadonlyArray<string>;
  readonly relationIds: ReadonlyArray<string>;
}

export interface SemanticEvent {
  readonly reading?: {
    readonly title: string;
    readonly date: string;
    readonly limit: string;
    readonly passages: Readonly<Record<string, string>>;
  };
  readonly evidencePages?: Readonly<Record<string, number>>;
  readonly key: string;
  readonly id: string;
  readonly dossierSlug: string;
  readonly dossierTitle: string;
  readonly label: string;
  readonly start: string;
  readonly end: string;
  readonly certainty: "established" | "probable" | "alleged";
  readonly actorIds: ReadonlyArray<string>;
  readonly evidencePieceIds: ReadonlyArray<string>;
}

export interface SemanticRelation {
  readonly eventKey?: string;
  readonly id: string;
  readonly dossierSlug: string;
  readonly dossierTitle: string;
  readonly kind: string;
  readonly fromActor: string;
  readonly fromLabel: string;
  readonly toActor: string;
  readonly toLabel: string;
  readonly start: string;
  readonly end: string;
  readonly pieceId: string;
  readonly note: string;
}

export interface SemanticRevision {
  readonly dossierSlug: string;
  readonly dossierTitle: string;
  readonly entityKind: "event" | "actor";
  readonly entityId: string;
  readonly entityLabel: string;
  readonly field: string;
  readonly currentValue: string;
  readonly currentSource: string;
  readonly locator?: string;
  readonly previousValue: string;
  readonly previousSource: string;
}

export interface SemanticPieceRef {
  readonly cites: ReadonlyArray<string>;
  readonly id: string;
  readonly dossierSlug: string;
  readonly title: string;
  readonly cote: string;
  readonly depot: string;
  readonly date: string;
  readonly layer: "trace" | "interpretation" | "memoire";
  readonly status: "a_localiser" | "localise" | "lu" | "confronte";
  readonly role: string;
  readonly country: string;
}

export interface SemanticIndex {
  readonly generatedAt: string;
  readonly actors: ReadonlyArray<SemanticActor>;
  readonly events: ReadonlyArray<SemanticEvent>;
  readonly relations: ReadonlyArray<SemanticRelation>;
  readonly revisions: ReadonlyArray<SemanticRevision>;
  readonly pieces: Readonly<Record<string, SemanticPieceRef>>;
}

export const SEMANTIC_INDEX: SemanticIndex = ${serialized} as const;
`;
}

function printDossierSummary(report: DossierEpistemicReport): void {
  const c = report.counts;
  console.log(`\n=== ${report.slug} — ${report.title} ===`);
  console.log(
    `  Inventaire : ${c.pieces} pièces (${c.readTraces} traces lues, ${c.unopenedPieces} non ouvertes, ${c.orgPrimaryProofs} preuves org.), ${c.events} événements, ${c.actors} acteurs, ${c.documentedRelations} relations, ${c.claims} affirmations, ${c.theses} thèses`,
  );
  console.log(
    `  Datalog    : ${report.citationCycles.length} cycle(s) de citation | ${report.echoChamberTheses.length} thèse(s) chambre d'écho | ${report.causalAnachronisms.length} anachronisme(s) causal(aux) | ${report.allianceContradictions.length} contradiction(s) d'alliance | ${report.weakClaims.length} claim(s) faible(s)`,
  );
  for (const { id, gaps } of report.power?.cases ?? []) {
    console.log(`    [pouvoir] ${id} · rôles sans trace lue : ${gaps.join(", ") || "aucun"}`);
  }
  for (const { claimId, gaps } of report.influence ?? []) {
    console.log(`    [influence] ${claimId} · rôles sans trace lue : ${gaps.join(", ") || "aucun"}`);
  }
  for (const { thesisId, exclude, before, after } of report.genealogies ?? []) {
    console.log(`    [sans ${exclude}] ${thesisId} : ${before.observations} -> ${after.observations} observations | ${before.pieces.length} -> ${after.pieces.length} fiches | ${after.readTraces.length} trace(s) lue(s) restante(s)`);
  }
  for (const { claimId, observation, pieceId } of report.decisiveLinks ?? []) {
    console.log(`    [passage décisif] ${claimId} -> ${pieceId} / ${observation}`);
  }
  for (const [id, calc] of Object.entries(report.conversions ?? {})) {
    const [low, high] = calc.periods[calc.mainPeriod]!.bounds;
    console.log(`    [simulation] ${id} : ${low.metal}–${high.metal} livres métal${calc.proxy ? " (barème d’un autre département)" : ""}`);
    for (const question of new Set(calc.gaps.map((g) => g.question))) {
      const missing = calc.gaps.filter((g) => g.question === question).map((g) => g.missing);
      console.log(`      [lacune] ${question} : ${missing.join(", ")}`);
    }
  }
  if (report.echoChamberTheses.length > 0) {
    for (const ec of report.echoChamberTheses) {
      console.log(
        `    [echo] ${ec.thesisId} (${ec.supportCount} appui(s) -> racine unique ${ec.singleRootId})`,
      );
    }
  }
  if (report.causalAnachronisms.length > 0) {
    for (const an of report.causalAnachronisms) {
      console.log(
        `    [anachronisme] ${an.thesisId}: ${an.causeEvent} (${an.causeStart}) > ${an.effectEvent} (${an.effectEnd})`,
      );
    }
  }
  if (report.allianceContradictions.length > 0) {
    for (const ac of report.allianceContradictions) {
      console.log(
        `    [alliance/${ac.timing}] ${ac.thesisId}: ${ac.actorA} <-> ${ac.actorB} (${ac.kind} ${ac.docStart}..${ac.docEnd}, ${ac.pieceId})`,
      );
    }
  }
  if (report.readingRoomPivots.length > 0) {
    const top = report.readingRoomPivots.slice(0, 3);
    console.log(
      `  Top pivots salle de lecture (${report.readingRoomPivots.length} total):`,
    );
    for (const p of top) {
      console.log(
        `    [score=${p.priorityScore}] ${p.pieceId} (${p.status}) — ${p.dependentClaims.length} claim(s), ${p.blockedTheses.length} thèse(s) bloquée(s) — ${p.depot} (${p.cote})`,
      );
    }
  }
}

export interface VerifyOptions {
  readonly modelDir?: string;
  readonly repoRoot?: string;
  readonly semanticIndexOutPath?: string;
  readonly writeOutputs?: boolean;
  readonly silent?: boolean;
}

export function verifyAllDossiers(
  options: VerifyOptions = {},
): Record<string, DossierEpistemicReport> {
  const engineDir = path.dirname(fileURLToPath(import.meta.url));
  const modelDir = options.modelDir ?? path.resolve(engineDir, "..");
  const repoRoot = options.repoRoot ?? path.resolve(modelDir, "..");
  const dossiersDir = path.join(modelDir, "dossiers");
  const rulesPath = path.join(modelDir, "schema", "rules.dl");
  const piecesDir = path.join(repoRoot, "archives", "pieces");
  const generatedTsPath = path.join(repoRoot, "app", "src", "generated", "epistemicReport.ts");
  const semanticIndexPath =
    options.semanticIndexOutPath ??
    path.join(repoRoot, "app", "src", "generated", "semanticIndex.ts");
  const reportJsonPath = path.join(modelDir, "report.json");
  const writeOutputs = options.writeOutputs ?? true;
  const silent = options.silent ?? false;

  const rulesSource = readFileSync(rulesPath, "utf8");
  const program: DatalogProgram = parseDatalog(rulesSource);

  const dossierFiles: Array<string> = existsSync(dossiersDir)
    ? readdirSync(dossiersDir)
        .filter((f) => f.endsWith(".cue"))
        .sort(compareStrings)
    : [];

  const verifiedDossiers: Array<CueDossier> = [];
  const reportsUnsorted: Array<DossierEpistemicReport> = [];
  const fatalErrors: Array<string> = [];
  const generatedAt = new Date().toISOString();

  if (dossierFiles.length === 0) {
    if (!silent) {
      console.log(`Aucun dossier CUE trouvé dans ${dossiersDir} — génération d'un rapport vide.`);
    }
  } else {
    for (const fileName of dossierFiles) {
      const relativeFile = path.posix.join("dossiers", fileName);

      // a) CUE vet
      const vetRes = runCue(["vet", "-c", relativeFile], modelDir);
      if (!vetRes.ok) {
        fatalErrors.push(
          `CUE vet failed for ${relativeFile}:\n${(vetRes.stderr || vetRes.stdout).trim()}`,
        );
        continue;
      }

      // b) CUE export canonical JSON
      const exportRes = runCue(["export", relativeFile, "-e", "dossier", "--out", "json"], modelDir);
      if (!exportRes.ok) {
        fatalErrors.push(
          `CUE export failed for ${relativeFile}:\n${(exportRes.stderr || exportRes.stdout).trim()}`,
        );
        continue;
      }

      let dossier: CueDossier;
      try {
        dossier = JSON.parse(exportRes.stdout) as CueDossier;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        fatalErrors.push(`Failed to parse exported JSON for ${relativeFile}: ${msg}`);
        continue;
      }

      // c) Cross-check with archives/pieces/<id>.md frontmatter
      const fmErrors = verifyPieceFrontmatters(dossier, piecesDir);
      if (fmErrors.length > 0) {
        fatalErrors.push(...fmErrors);
        continue;
      }

      // d) Project JSON to EDB facts
      verifyConversions(dossier, repoRoot);
      const edbFacts = projectDossierToEdb(dossier);

      // e) Evaluate stratified Datalog rules
      const derived = evaluateDatalog(program, edbFacts);

      // f) Build typed report & retain verified dossier for semantic index
      const report = buildDossierReport(dossier, derived, generatedAt);
      verifiedDossiers.push(dossier);
      reportsUnsorted.push(report);
    }
  }

  if (fatalErrors.length > 0) {
    throw new Error(
      `Epistemic model verification failed with ${fatalErrors.length} error(s):\n\n${fatalErrors.join("\n\n")}`,
    );
  }

  reportsUnsorted.sort((a, b) => compareStrings(a.slug, b.slug));
  const reports: Record<string, DossierEpistemicReport> = {};
  for (const r of reportsUnsorted) {
    reports[r.slug] = r;
  }

  const semanticIndex = buildSemanticIndex(verifiedDossiers, generatedAt);
  const legalProofs = Object.fromEntries(verifiedDossiers.flatMap((dossier) =>
    resolveLegalProofs(dossier, path.join(repoRoot, "archives")).map((proof) =>
      [`${dossier.slug}/${proof.id}`, proof] as const
    )
  ));

  if (writeOutputs) {
    mkdirSync(path.dirname(generatedTsPath), { recursive: true });
    writeFileSync(
      path.join(path.dirname(generatedTsPath), "legalProofs.ts"),
      `// Généré par verify-model.ts\nexport const LEGAL_PROOFS = ${JSON.stringify(legalProofs, null, 2)} as const\n`,
      "utf8",
    );
    writeFileSync(generatedTsPath, renderEpistemicReportTs(reports), "utf8");
    mkdirSync(path.dirname(semanticIndexPath), { recursive: true });
    writeFileSync(semanticIndexPath, renderSemanticIndexTs(semanticIndex), "utf8");
    writeFileSync(reportJsonPath, `${JSON.stringify(reports, null, 2)}\n`, "utf8");
  }

  if (!silent) {
    for (const report of reportsUnsorted) {
      printDossierSummary(report);
    }
    if (writeOutputs) {
      console.log(`\nOK: ${reportsUnsorted.length} dossier(s) vérifié(s).`);
      console.log(
        `  Index sémantique : ${semanticIndex.actors.length} acteurs, ${semanticIndex.events.length} événements, ${semanticIndex.relations.length} relations, ${semanticIndex.revisions.length} rectification(s) #Sourced`,
      );
      console.log(`  -> ${generatedTsPath}`);
      console.log(`  -> ${semanticIndexPath}`);
      console.log(`  -> ${reportJsonPath}`);
    }
  }

  return reports;
}

const isDirectRun =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  try {
    verifyAllDossiers();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(msg);
    process.exit(1);
  }
}
