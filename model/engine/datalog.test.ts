import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  DatalogParseError,
  DatalogSafetyError,
  DatalogStratificationError,
  evaluateDatalog,
  parseDatalog,
  stratifyProgram,
  type Tuple,
} from "./datalog.ts";
import {
  buildDossierReport,
  type CueDossier,
  parseFrontmatter,
  projectDossierToEdb,
  verifyAllDossiers,
  verifyPieceFrontmatters,
} from "./verify-model.ts";

const ENGINE_DIR = path.dirname(fileURLToPath(import.meta.url));
const MODEL_DIR = path.resolve(ENGINE_DIR, "..");
const RULES_PATH = path.join(MODEL_DIR, "schema", "rules.dl");
const RULES_SOURCE = readFileSync(RULES_PATH, "utf8");
const RULES_PROGRAM = parseDatalog(RULES_SOURCE);

function tuples(res: Map<string, Array<Tuple>>, pred: string): Array<Tuple> {
  return res.get(pred) ?? [];
}

// ---------------------------------------------------------------------------
// 1. Datalog parser & stratification unit tests
// ---------------------------------------------------------------------------

describe("Datalog parser and stratification", () => {
  test("parses comments, facts, escaped strings, multi-line rules, wildcards, and all comparators", () => {
    const src = `
      % Leading comment with % inside
      label("a", "hello \\"world\\"\\\\line\\nend").
      score("a", "10").
      score("b", "20").
      score("c", "20").

      % Multi-line rule with wildcards, negation, and comparators
      pair_lt(X, Y) :-
        score(X, S1),
        score(Y, S2),
        X != Y,
        S1 < S2.

      pair_le(X, Y) :- score(X, S1), score(Y, S2), S1 <= S2, X != Y.
      pair_gt(X, Y) :- score(X, S1), score(Y, S2), S1 > S2.
      pair_ge(X, Y) :- score(X, S1), score(Y, S2), S1 >= S2, X != Y.
      same_score(X, Y) :- score(X, S1), score(Y, S2), S1 = S2, X != Y.
      has_any(X) :- label(X, _).
      no_label(X) :- score(X, _), not has_any(X).
    `;

    const program = parseDatalog(src);
    expect(program.facts.length).toBe(4);
    expect(program.facts[0]?.args[1]).toBe('hello "world"\\line\nend');
    expect(program.rules.length).toBe(7);

    const out = evaluateDatalog(program);
    expect(tuples(out, "pair_lt")).toEqual([
      ["a", "b"],
      ["a", "c"],
    ]);
    expect(tuples(out, "pair_gt")).toEqual([
      ["b", "a"],
      ["c", "a"],
    ]);
    expect(tuples(out, "same_score")).toEqual([
      ["b", "c"],
      ["c", "b"],
    ]);
    expect(tuples(out, "pair_le")).toEqual([
      ["a", "b"],
      ["a", "c"],
      ["b", "c"],
      ["c", "b"],
    ]);
    expect(tuples(out, "pair_ge")).toEqual([
      ["b", "a"],
      ["b", "c"],
      ["c", "a"],
      ["c", "b"],
    ]);
    expect(tuples(out, "no_label")).toEqual([["b"], ["c"]]);
  });

  test("rejects syntax errors and unsafe rules", () => {
    expect(() => parseDatalog(`bad(X).`)).toThrow(DatalogParseError);
    expect(() => parseDatalog(`bad("unterminated).`)).toThrow(DatalogParseError);
    expect(() => parseDatalog(`bad(_foo) :- a(_foo).`)).toThrow(DatalogParseError);
    expect(() => parseDatalog(`bad(_) :- a("x").`)).toThrow(DatalogParseError);
    expect(() => parseDatalog(`bad(X, Y) :- a(X).`)).toThrow(DatalogSafetyError);
    expect(() => parseDatalog(`bad(X) :- a(X), not b(Y).`)).toThrow(DatalogSafetyError);
  });

  test("stratifies model/schema/rules.dl cleanly", () => {
    const strat = stratifyProgram(RULES_PROGRAM);
    expect(strat.strata.get("depends_on")).toBe(0);
    expect(strat.strata.get("has_upstream")).toBe(0);
    expect(strat.strata.get("root_piece")).toBe(1);
    expect(strat.strata.get("thesis_has_two_roots")).toBe(1);
    expect(strat.strata.get("thesis_single_root_echo")).toBe(2);
    expect(strat.strata.get("claim_weak_backing")).toBe(1);
  });

  test("detects unstratifiable cycles passing through negation", () => {
    const direct = parseDatalog(`
      dom("x").
      p(X) :- dom(X), not p(X).
    `);
    expect(() => evaluateDatalog(direct)).toThrow(DatalogStratificationError);

    const indirect = parseDatalog(`
      dom("x").
      a(X) :- dom(X), not b(X).
      b(X) :- a(X).
    `);
    expect(() => evaluateDatalog(indirect)).toThrow(DatalogStratificationError);
  });

  test("handles existential wildcard inside negated literal", () => {
    const prog = parseDatalog(`
      leaf(P) :- node(P), not edge(P, _).
    `);
    const out = evaluateDatalog(prog, {
      node: [["A"], ["B"], ["C"]],
      edge: [
        ["A", "B"],
        ["B", "C"],
      ],
    });
    expect(tuples(out, "leaf")).toEqual([["C"]]);
  });
});

// ---------------------------------------------------------------------------
// 2. Domain rules (model/schema/rules.dl)
// ---------------------------------------------------------------------------

describe("Epistemic Datalog rules (model/schema/rules.dl)", () => {
  test("computes transitive closure and detects citation cycles without infinite loop", () => {
    const acyclic = evaluateDatalog(RULES_PROGRAM, {
      piece: [
        ["P-001", "trace", "lu", "primary_record", "FR"],
        ["P-002", "interpretation", "lu", "historiography", "FR"],
        ["P-003", "memoire", "lu", "memoir", "FR"],
      ],
      cites: [
        ["P-003", "P-002"],
        ["P-002", "P-001"],
      ],
    });
    expect(tuples(acyclic, "depends_on")).toEqual([
      ["P-002", "P-001"],
      ["P-003", "P-001"],
      ["P-003", "P-002"],
    ]);
    expect(tuples(acyclic, "citation_cycle")).toEqual([]);

    const cyclic = evaluateDatalog(RULES_PROGRAM, {
      piece: [
        ["P-001", "interpretation", "lu", "press", "FR"],
        ["P-002", "interpretation", "lu", "press", "FR"],
        ["P-003", "interpretation", "lu", "press", "FR"],
      ],
      cites: [
        ["P-001", "P-002"],
        ["P-002", "P-003"],
        ["P-003", "P-001"],
      ],
    });
    const cycles = tuples(cyclic, "citation_cycle");
    expect(cycles).toContainEqual(["P-001", "P-002"]);
    expect(cycles).toContainEqual(["P-002", "P-003"]);
    expect(cycles).toContainEqual(["P-003", "P-001"]);
    expect(tuples(cyclic, "root_piece")).toEqual([]);
  });

  test("identifies root_piece, thesis_single_root_echo, and claim_weak_backing via stratified negation", () => {
    const out = evaluateDatalog(RULES_PROGRAM, {
      piece: [
        ["R-001", "memoire", "lu", "memoir", "FR"],
        ["R-002", "trace", "confronte", "primary_record", "FR"],
        ["S-001", "interpretation", "lu", "press", "FR"],
        ["S-002", "interpretation", "lu", "historiography", "FR"],
        ["S-003", "interpretation", "lu", "historiography", "FR"],
      ],
      cites: [
        ["S-001", "R-001"],
        ["S-002", "S-001"],
        ["S-003", "R-002"],
      ],
      claim: [
        ["CL-01", "confirme"],
        ["CL-02", "confirme"],
        ["CL-03", "tronque"],
      ],
      claim_piece: [
        ["CL-01", "S-001"], // interpretation lu only -> weak backing
        ["CL-02", "R-002"], // trace confronte -> strong backing
        ["CL-03", "R-001"], // verdict tronque -> not flagged by claim_weak_backing
      ],
      thesis: [
        ["TH-01", "unproven"],
        ["TH-02", "consensus"],
      ],
      thesis_supports: [
        ["TH-01", "S-001"],
        ["TH-01", "S-002"], // both collapse to R-001 -> echo chamber!
        ["TH-02", "S-001"],
        ["TH-02", "S-003"], // roots R-001 and R-002 -> independent roots
      ],
    });

    expect(tuples(out, "root_piece")).toEqual([["R-001"], ["R-002"]]);
    expect(tuples(out, "piece_root")).toEqual([
      ["R-001", "R-001"],
      ["R-002", "R-002"],
      ["S-001", "R-001"],
      ["S-002", "R-001"],
      ["S-003", "R-002"],
    ]);
    expect(tuples(out, "thesis_single_root_echo")).toEqual([["TH-01", "R-001"]]);
    expect(tuples(out, "thesis_root")).toEqual([
      ["TH-01", "R-001"],
      ["TH-02", "R-001"],
      ["TH-02", "R-002"],
    ]);
    expect(tuples(out, "claim_weak_backing")).toEqual([["CL-01"]]);
    expect(tuples(out, "thesis_no_read_trace")).toEqual([["TH-01"], ["TH-02"]]);
  });

  test("detects causal anachronisms on ISO dates", () => {
    const out = evaluateDatalog(RULES_PROGRAM, {
      event: [
        ["ev_early", "1943-06-09", "1943-06-09", "established"],
        ["ev_late", "1943-06-21", "1943-06-21", "established"],
        ["ev_same", "1943-06-21", "1943-06-25", "established"],
      ],
      thesis: [["TH-01", "refuted"]],
      alleges_causes: [
        ["TH-01", "ev_late", "ev_early"], // 1943-06-21 > 1943-06-09 -> ANACHRONISM
        ["TH-01", "ev_early", "ev_late"], // 1943-06-09 <= 1943-06-21 -> OK
        ["TH-01", "ev_same", "ev_late"], // 1943-06-21 <= 1943-06-21 -> OK (boundary)
      ],
    });

    expect(tuples(out, "causal_anachronism")).toEqual([
      ["TH-01", "ev_late", "ev_early", "1943-06-21", "1943-06-09"],
    ]);
  });

  test("detects overlapping alliance_contradiction and post_alliance_hostility symmetrically", () => {
    const out = evaluateDatalog(RULES_PROGRAM, {
      thesis: [["TH-01", "refuted"]],
      alleges_alliance: [["TH-01", "actor_a", "actor_b", "1943-01-01", "1943-06-30"]],
      documented_relation: [
        // Reversed actor order, overlaps alliance window -> alliance_contradiction
        ["targets_for_arrest", "actor_b", "actor_a", "1943-05-01", "1943-06-15", "P-001"],
        // Strictly after alliance window -> post_alliance_hostility
        ["hunts", "actor_a", "actor_b", "1943-08-01", "1943-09-01", "P-002"],
        // Strictly before alliance window -> neither
        ["opposes", "actor_a", "actor_b", "1941-01-01", "1942-12-31", "P-003"],
        // Non-hostile relation overlapping window -> neither
        ["finances", "actor_a", "actor_b", "1943-03-01", "1943-04-01", "P-004"],
      ],
    });

    expect(tuples(out, "alliance_contradiction")).toEqual([
      ["TH-01", "actor_a", "actor_b", "targets_for_arrest", "1943-05-01", "1943-06-15", "P-001"],
    ]);
    expect(tuples(out, "post_alliance_hostility")).toEqual([
      ["TH-01", "actor_a", "actor_b", "hunts", "1943-08-01", "1943-09-01", "P-002"],
    ]);
  });

  test("identifies reading_room_claim_dep, reading_room_thesis_blocker, and org_primary_proof", () => {
    const out = evaluateDatalog(RULES_PROGRAM, {
      piece: [
        ["P-001", "trace", "localise", "police_report", "FR"],
        ["P-002", "trace", "a_localiser", "court_file", "FR"],
        ["P-003", "interpretation", "lu", "historiography", "FR"],
        ["P-004", "trace", "lu", "founding_act", "FR"],
        ["P-005", "trace", "localise", "member_register", "FR"],
      ],
      cites: [["P-003", "P-001"]],
      claim: [
        ["C-01", "tronque"],
        ["C-02", "confirme"],
      ],
      claim_piece: [
        ["C-01", "P-003"], // depends transitively on unopened P-001
        ["C-02", "P-002"], // directly depends on unopened P-002
      ],
      thesis: [
        ["TH-01", "open_hypothesis"],
        ["TH-02", "open_hypothesis"],
      ],
      thesis_requires_unopened: [
        ["TH-01", "P-001"],
        ["TH-02", "P-001"],
        ["TH-02", "P-004"], // already lu -> not a blocker
      ],
    });

    expect(tuples(out, "reading_room_claim_dep")).toEqual([
      ["P-001", "C-01"],
      ["P-002", "C-02"],
    ]);
    expect(tuples(out, "reading_room_thesis_blocker")).toEqual([
      ["P-001", "TH-01"],
      ["P-001", "TH-02"],
    ]);
    // Only P-004 is read_trace AND founding_act; P-005 is unopened
    expect(tuples(out, "org_primary_proof")).toEqual([["P-004"]]);
  });

  test("builds deterministic DossierEpistemicReport with priority-sorted readingRoomPivots", () => {
    const dossier: CueDossier = {
      slug: "99-synthetic",
      title: "Synthetic Dossier",
      question: "Test?",
      pieces: {
        "SYN-001": {
          id: "SYN-001",
          title: "Unopened high-impact piece",
          cote: "AN F/7/1",
          depot: "AN",
          date: "1943",
          layer: "trace",
          status: "localise",
          role: "police_report",
          country: "FR",
          excerptCount: 0,
          hasLocalMirror: false,
          cites: [],
        },
        "SYN-002": {
          id: "SYN-002",
          title: "Unopened claim-only piece",
          cote: "AN F/7/2",
          depot: "AN",
          date: "1943",
          layer: "trace",
          status: "a_localiser",
          role: "court_file",
          country: "FR",
          excerptCount: 0,
          hasLocalMirror: false,
          cites: [],
        },
        "SYN-003": {
          id: "SYN-003",
          title: "Unopened unused piece",
          cote: "AN F/7/3",
          depot: "AN",
          date: "1943",
          layer: "trace",
          status: "localise",
          role: "press",
          country: "FR",
          excerptCount: 0,
          hasLocalMirror: false,
          cites: [],
        },
        "SYN-004": {
          id: "SYN-004",
          title: "Read interpretation citing SYN-001",
          cote: "Book p. 12",
          depot: "BnF",
          date: "1990",
          layer: "interpretation",
          status: "lu",
          role: "historiography",
          country: "FR",
          excerptCount: 1,
          hasLocalMirror: false,
          cites: ["SYN-001"],
        },
      },
      events: {},
      actors: {},
      documentedRelations: [],
      claims: {
        "C-01": {
          id: "C-01",
          author: "Author",
          text: "Claim 1",
          verdict: "confirme",
          pieceIds: ["SYN-004"],
          note: "note",
        },
        "C-02": {
          id: "C-02",
          author: "Author",
          text: "Claim 2",
          verdict: "tronque",
          pieceIds: ["SYN-002"],
          note: "note",
        },
      },
      theses: {
        "TH-01": {
          id: "TH-01",
          title: "Thesis 1",
          authors: "Author",
          status: "open_hypothesis",
          supportingPieceIds: ["SYN-004"],
          refutingPieceIds: [],
          allegesCauses: [],
          allegesAlliances: [],
          requiresUnopenedPieceIds: ["SYN-001"],
        },
      },
    };

    const edb = projectDossierToEdb(dossier);
    const derived = evaluateDatalog(RULES_PROGRAM, edb);
    const report = buildDossierReport(dossier, derived, "2026-01-01T00:00:00.000Z");

    expect(report.counts.unopenedPieces).toBe(3);
    expect(report.weakClaims).toEqual([
      { claimId: "C-01", text: "Claim 1", verdict: "confirme" },
    ]);
    // SYN-001: 1 claim + 1 blocked thesis * 2 = score 3; SYN-002: 1 claim = score 1; SYN-003: score 0 (excluded)
    expect(report.readingRoomPivots.map((p) => [p.pieceId, p.priorityScore])).toEqual([
      ["SYN-001", 3],
      ["SYN-002", 1],
    ]);
  });
});

// ---------------------------------------------------------------------------
// 3. Frontmatter cross-check tests
// ---------------------------------------------------------------------------

describe("Frontmatter parsing and cross-check", () => {
  test("parses quoted and unquoted YAML frontmatter fields", () => {
    const fm = parseFrontmatter(`---\nid: "MOU-001"\nlayer: "trace"\nstatus: localise # pending\n---\n# Body`);
    expect(fm.id).toBe("MOU-001");
    expect(fm.layer).toBe("trace");
    expect(fm.status).toBe("localise");
  });

  test("flags missing files and layer/status mismatches as errors", () => {
    const tmpDir = mkdtempSync(path.join(os.tmpdir(), "sycophante-fm-"));
    try {
      writeFileSync(
        path.join(tmpDir, "TST-001.md"),
        `---\nid: "TST-001"\nlayer: "memoire"\nstatus: "localise"\n---\n`,
        "utf8",
      );
      const dossier: CueDossier = {
        slug: "00-test",
        title: "Test",
        question: "Q",
        pieces: {
          "TST-001": {
            id: "TST-001",
            title: "P1",
            cote: "C1",
            depot: "D1",
            date: "1943",
            layer: "trace",
            status: "lu",
            role: "primary_record",
            country: "FR",
            excerptCount: 1,
            hasLocalMirror: false,
            cites: [],
          },
          "TST-002": {
            id: "TST-002",
            title: "P2",
            cote: "C2",
            depot: "D2",
            date: "1943",
            layer: "trace",
            status: "localise",
            role: "primary_record",
            country: "FR",
            excerptCount: 0,
            hasLocalMirror: false,
            cites: [],
          },
        },
        events: {},
        actors: {},
        documentedRelations: [],
        claims: {},
        theses: {},
      };

      const errors = verifyPieceFrontmatters(dossier, tmpDir);
      expect(errors.length).toBe(3); // layer mismatch, status mismatch, missing TST-002.md
      expect(errors.some((e) => e.includes("layer mismatch"))).toBe(true);
      expect(errors.some((e) => e.includes("status mismatch"))).toBe(true);
      expect(errors.some((e) => e.includes("missing archive file"))).toBe(true);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});

// ---------------------------------------------------------------------------
// 4. CUE invariant negative & positive tests (`cue vet`) in /tmp
// ---------------------------------------------------------------------------

describe("CUE epistemic invariants (cue vet)", () => {
  let tmpWorkspace = "";

  beforeAll(() => {
    tmpWorkspace = mkdtempSync(path.join(os.tmpdir(), "sycophante-cue-"));
    cpSync(path.join(MODEL_DIR, "cue.mod"), path.join(tmpWorkspace, "cue.mod"), { recursive: true });
    cpSync(path.join(MODEL_DIR, "schema"), path.join(tmpWorkspace, "schema"), { recursive: true });
    mkdirSync(path.join(tmpWorkspace, "dossiers"), { recursive: true });
  });

  afterAll(() => {
    if (tmpWorkspace) {
      rmSync(tmpWorkspace, { recursive: true, force: true });
    }
  });

  function vetFixture(name: string, content: string): { status: number | null; output: string } {
    const rel = path.posix.join("dossiers", `${name}.cue`);
    writeFileSync(path.join(tmpWorkspace, rel), content, "utf8");
    const proc = spawnSync("cue", ["vet", "-c", rel], {
      cwd: tmpWorkspace,
      encoding: "utf8",
    });
    return {
      status: proc.status,
      output: `${proc.stdout ?? ""}\n${proc.stderr ?? ""}`.trim(),
    };
  }

  test("rejects status: 'lu' with excerptCount: 0 and hasLocalMirror: false", () => {
    const res = vetFixture(
      "neg_no_evidence",
      `package dossiers

import "sycophante.local/model/schema"

dossier: schema.#DossierModel & {
	slug:     "00-neg-evidence"
	title:    "Negative test 1"
	question: "Does CUE reject lu without evidence?"
	pieces: {
		"TST-001": {
			title:          "Pièce prétendument lue sans preuve"
			cote:           "AN F/7/001"
			depot:          "Archives nationales"
			date:           "1943"
			layer:          "trace"
			status:         "lu"
			role:           "primary_record"
			country:        "FR"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
	}
	events: {}
	actors: {}
	documentedRelations: []
	claims: {}
	theses: {}
}
`,
    );
    expect(res.status).not.toBe(0);
    expect(res.output).toContain("_hasEvidence");
  });

  test("rejects claim verdict: 'confirme' citing only layer: 'memoire'", () => {
    const res = vetFixture(
      "neg_only_memoire",
      `package dossiers

import "sycophante.local/model/schema"

dossier: schema.#DossierModel & {
	slug:     "00-neg-memoire"
	title:    "Negative test 2"
	question: "Does CUE reject confirme backed only by memoire?"
	pieces: {
		"TST-001": {
			title:          "Mémoires tardifs"
			cote:           "Éd. 1975"
			depot:          "BnF"
			date:           "1975"
			layer:          "memoire"
			status:         "lu"
			role:           "memoir"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
	}
	events: {}
	actors: {}
	documentedRelations: []
	claims: {
		"CL-01": {
			author:   "Témoin"
			text:     "Affirmation reposant sur un seul mémoire"
			verdict:  "confirme"
			pieceIds: ["TST-001"]
			note:     "Doit échouer CUE"
		}
	}
	theses: {}
}
`,
    );
    expect(res.status).not.toBe(0);
    expect(res.output).toContain("_mustNotBeOnlyMemory");
  });

  test("rejects event with start > end", () => {
    const res = vetFixture(
      "neg_bad_dates",
      `package dossiers

import "sycophante.local/model/schema"

dossier: schema.#DossierModel & {
	slug:     "00-neg-dates"
	title:    "Negative test 3"
	question: "Does CUE reject inverted event dates?"
	pieces: {}
	events: {
		"ev_bad": {
			label:            "Événement inversé"
			start:            "1943-06-21"
			end:              "1943-06-09"
			certainty:        "established"
			evidencePieceIds: []
		}
	}
	actors: {}
	documentedRelations: []
	claims: {}
	theses: {}
}
`,
    );
    expect(res.status).not.toBe(0);
    expect(res.output).toContain("_validRange");
  });

  test("accepts a minimal valid dossier", () => {
    const res = vetFixture(
      "pos_valid_minimal",
      `package dossiers

import "sycophante.local/model/schema"

dossier: schema.#DossierModel & {
	slug:     "00-valid-minimal"
	title:    "Dossier minimal valide"
	question: "Un dossier minimal respecte-t-il tous les invariants CUE ?"
	pieces: {
		"TST-001": {
			title:          "Procès-verbal original"
			cote:           "AN F/7/1234"
			depot:          "Archives nationales"
			date:           "1943-06-21"
			layer:          "trace"
			status:         "lu"
			role:           "police_report"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
	}
	events: {
		"ev_arrest": {
			label:            "Arrestation documentée"
			start:            "1943-06-21"
			end:              "1943-06-21"
			certainty:        "established"
			evidencePieceIds: ["TST-001"]
		}
	}
	actors: {
		"actor_a": {
			label: "Acteur A"
			kind:  "person"
			camp:  "resistance"
		}
	}
	documentedRelations: []
	claims: {
		"CL-01": {
			author:   "Audit"
			text:     "Fait établi par trace lue"
			verdict:  "confirme"
			pieceIds: ["TST-001"]
			note:     "Conforme"
		}
	}
	theses: {
		"TH-01": {
			title:                    "Thèse de référence"
			authors:                  "Historiens"
			status:                   "consensus"
			supportingPieceIds:       ["TST-001"]
			refutingPieceIds:         []
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
	}
}
`,
    );
    expect(res.status).toBe(0);
  });

  test("verifyAllDossiers handles empty dossiers directory gracefully", () => {
    const emptyRepo = mkdtempSync(path.join(os.tmpdir(), "sycophante-empty-"));
    try {
      const emptyModel = path.join(emptyRepo, "model");
      cpSync(path.join(MODEL_DIR, "cue.mod"), path.join(emptyModel, "cue.mod"), { recursive: true });
      cpSync(path.join(MODEL_DIR, "schema"), path.join(emptyModel, "schema"), { recursive: true });
      mkdirSync(path.join(emptyModel, "dossiers"), { recursive: true });

      const reports = verifyAllDossiers({
        modelDir: emptyModel,
        repoRoot: emptyRepo,
        writeOutputs: true,
        silent: true,
      });
      expect(reports).toEqual({});
      expect(readFileSync(path.join(emptyModel, "report.json"), "utf8").trim()).toBe("{}");
      expect(
        readFileSync(path.join(emptyRepo, "app", "src", "generated", "epistemicReport.ts"), "utf8"),
      ).toContain("export const EPISTEMIC_REPORTS");
    } finally {
      rmSync(emptyRepo, { recursive: true, force: true });
    }
  });

  test("verifyAllDossiers runs full CUE + frontmatter + Datalog pipeline and fails on frontmatter drift", () => {
    const tmpRepo = mkdtempSync(path.join(os.tmpdir(), "sycophante-e2e-"));
    try {
      const tmpModel = path.join(tmpRepo, "model");
      const tmpPieces = path.join(tmpRepo, "archives", "pieces");
      cpSync(path.join(MODEL_DIR, "cue.mod"), path.join(tmpModel, "cue.mod"), { recursive: true });
      cpSync(path.join(MODEL_DIR, "schema"), path.join(tmpModel, "schema"), { recursive: true });
      mkdirSync(path.join(tmpModel, "dossiers"), { recursive: true });
      mkdirSync(tmpPieces, { recursive: true });

      writeFileSync(
        path.join(tmpModel, "dossiers", "00-demo.cue"),
        `package dossiers

import "sycophante.local/model/schema"

dossier: schema.#DossierModel & {
	slug:     "00-demo"
	title:    "Dossier Démo"
	question: "Test end-to-end ?"
	pieces: {
		"TST-001": {
			title:          "Pièce trace lue"
			cote:           "AN F/7/100"
			depot:          "AN"
			date:           "1943-06-21"
			layer:          "trace"
			status:         "lu"
			role:           "police_report"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"TST-002": {
			title:          "Pièce non ouverte"
			cote:           "AN F/7/101"
			depot:          "AN"
			date:           "1943-06-22"
			layer:          "trace"
			status:         "localise"
			role:           "court_file"
			country:        "FR"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
	}
	events: {
		"ev_1": {
			label:            "Événement 1"
			start:            "1943-06-09"
			end:              "1943-06-09"
			certainty:        "established"
			evidencePieceIds: ["TST-001"]
		}
		"ev_2": {
			label:            "Événement 2"
			start:            "1943-06-21"
			end:              "1943-06-21"
			certainty:        "established"
			evidencePieceIds: ["TST-001"]
		}
	}
	actors: {
		"act_a": { label: "Acteur A", kind: "person", camp: "a" }
		"act_b": { label: "Acteur B", kind: "person", camp: "b" }
	}
	documentedRelations: [
		{
			id:        "rel_1"
			kind:      "targets_for_arrest"
			fromActor: "act_b"
			toActor:   "act_a"
			start:     "1943-05-01"
			end:       "1943-06-15"
			pieceId:   "TST-001"
			note:      "Mandat d'arrêt"
		}
	]
	claims: {
		"CL-01": {
			author:   "Audit"
			text:     "Affirmation confirmée"
			verdict:  "confirme"
			pieceIds: ["TST-001", "TST-002"]
			note:     "OK"
		}
	}
	theses: {
		"TH-01": {
			title:                    "Thèse contradictoire"
			authors:                  "Auteur X"
			status:                   "refuted"
			supportingPieceIds:       ["TST-001"]
			refutingPieceIds:         ["TST-001"]
			allegesCauses:            [{ causeEvent: "ev_2", effectEvent: "ev_1", note: "Ordre inversé" }]
			allegesAlliances:         [{ actorA: "act_a", actorB: "act_b", start: "1943-01-01", end: "1943-06-30", note: "Alliance alléguée" }]
			requiresUnopenedPieceIds: ["TST-002"]
		}
	}
}
`,
        "utf8",
      );

      writeFileSync(
        path.join(tmpPieces, "TST-001.md"),
        `---\nid: "TST-001"\nlayer: "trace"\nstatus: "lu"\n---\n`,
        "utf8",
      );
      writeFileSync(
        path.join(tmpPieces, "TST-002.md"),
        `---\nid: "TST-002"\nlayer: "trace"\nstatus: "localise"\n---\n`,
        "utf8",
      );

      const reports = verifyAllDossiers({
        modelDir: tmpModel,
        repoRoot: tmpRepo,
        writeOutputs: true,
        silent: true,
      });

      const rep = reports["00-demo"];
      expect(rep).toBeDefined();
      expect(rep!.counts.pieces).toBe(2);
      expect(rep!.counts.readTraces).toBe(1);
      expect(rep!.counts.unopenedPieces).toBe(1);
      expect(rep!.causalAnachronisms.length).toBe(1);
      expect(rep!.causalAnachronisms[0]?.note).toBe("Ordre inversé");
      expect(rep!.allianceContradictions.length).toBe(1);
      expect(rep!.allianceContradictions[0]?.timing).toBe("overlap");
      expect(rep!.readingRoomPivots.length).toBe(1);
      expect(rep!.readingRoomPivots[0]?.priorityScore).toBe(3);

      // Now introduce a frontmatter status drift and verify fatal error
      writeFileSync(
        path.join(tmpPieces, "TST-002.md"),
        `---\nid: "TST-002"\nlayer: "trace"\nstatus: "lu"\n---\n`,
        "utf8",
      );
      expect(() =>
        verifyAllDossiers({
          modelDir: tmpModel,
          repoRoot: tmpRepo,
          writeOutputs: false,
          silent: true,
        }),
      ).toThrow(/status mismatch/);
    } finally {
      rmSync(tmpRepo, { recursive: true, force: true });
    }
  });
});
