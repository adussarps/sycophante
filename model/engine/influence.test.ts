import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  evaluateDatalog,
  parseDatalog,
  stratifyProgram,
  type Tuple,
} from "./datalog.ts";

const ENGINE_DIR = path.dirname(fileURLToPath(import.meta.url));
const RULES_PATH = path.resolve(ENGINE_DIR, "..", "schema", "rules.dl");
const RULES_PROGRAM = parseDatalog(readFileSync(RULES_PATH, "utf8"));

function tuples(res: Map<string, Array<Tuple>>, pred: string): Array<Tuple> {
  return res.get(pred) ?? [];
}

describe("Influence rules (influence_case / influence_link)", () => {
  test("stratifies the new predicates without a negative cycle", () => {
    const strat = stratifyProgram(RULES_PROGRAM);
    expect(strat.strata.get("influence_trace")).toBe(0);
    expect(strat.strata.get("covered_influence_role")).toBe(0);
    expect(strat.strata.get("influence_gap")).toBe(1);
  });

  test("a fully documented part_budget case yields no gap", () => {
    const out = evaluateDatalog(RULES_PROGRAM, {
      piece: [
        ["P-V", "trace", "lu", "primary_record", "FR"],
        ["P-B", "trace", "confronte", "primary_record", "FR"],
        ["P-A", "trace", "lu", "primary_record", "FR"],
      ],
      claim: [["C-OK", "confirme"]],
      claim_piece: [["C-OK", "P-V"], ["C-OK", "P-B"], ["C-OK", "P-A"]],
      influence_case: [["C-OK", "part_budget"]],
      influence_link: [
        ["C-OK", "o1", "P-V", "versement"],
        ["C-OK", "o2", "P-B", "budget"],
        ["C-OK", "o3", "P-A", "attribution"],
      ],
    });
    expect(tuples(out, "influence_trace")).toEqual([
      ["C-OK", "o1", "P-V", "versement"],
      ["C-OK", "o2", "P-B", "budget"],
      ["C-OK", "o3", "P-A", "attribution"],
    ]);
    expect(tuples(out, "influence_gap")).toEqual([]);
  });

  test("reports each missing required role for an influence case", () => {
    const out = evaluateDatalog(RULES_PROGRAM, {
      piece: [["P-D", "trace", "lu", "primary_record", "FR"]],
      claim: [["C-INF", "tronque"]],
      claim_piece: [["C-INF", "P-D"]],
      influence_case: [["C-INF", "influence"]],
      influence_link: [["C-INF", "o1", "P-D", "demande"]],
    });
    expect(tuples(out, "influence_gap")).toEqual([
      ["C-INF", "decision"],
      ["C-INF", "effet"],
    ]);
  });

  test("no cross-claim leakage: a link or piece on another claim covers nothing", () => {
    const out = evaluateDatalog(RULES_PROGRAM, {
      piece: [["P-V", "trace", "lu", "primary_record", "FR"]],
      claim: [["C-1", "confirme"], ["C-2", "confirme"]],
      claim_piece: [["C-2", "P-V"]],
      influence_case: [["C-1", "part_budget"], ["C-2", "part_budget"]],
      influence_link: [["C-2", "o1", "P-V", "versement"]],
    });
    // C-2 covers "versement"; C-1 does not inherit it.
    expect(tuples(out, "influence_trace")).toEqual([["C-2", "o1", "P-V", "versement"]]);
    expect(tuples(out, "influence_gap")).toEqual([
      ["C-1", "attribution"],
      ["C-1", "budget"],
      ["C-1", "versement"],
      ["C-2", "attribution"],
      ["C-2", "budget"],
    ]);

    // Same piece read and linked on both claims but claim_piece only on C-2:
    // C-1's link is not "directly linked" and stays a gap for that role.
    const out2 = evaluateDatalog(RULES_PROGRAM, {
      piece: [["P-V", "trace", "lu", "primary_record", "FR"]],
      claim: [["C-1", "confirme"], ["C-2", "confirme"]],
      claim_piece: [["C-2", "P-V"]],
      influence_case: [["C-1", "part_budget"], ["C-2", "part_budget"]],
      influence_link: [
        ["C-1", "o0", "P-V", "versement"],
        ["C-2", "o1", "P-V", "versement"],
      ],
    });
    expect(tuples(out2, "influence_trace")).toEqual([["C-2", "o1", "P-V", "versement"]]);
    expect(tuples(out2, "influence_gap")).toContainEqual(["C-1", "versement"]);
    expect(tuples(out2, "influence_gap")).not.toContainEqual(["C-2", "versement"]);
  });

  test("absent, unopened or secondary pieces never satisfy a required role", () => {
    const out = evaluateDatalog(RULES_PROGRAM, {
      piece: [
        ["P-SEC", "interpretation", "lu", "historiography", "FR"],
        ["P-LOC", "trace", "localise", "primary_record", "FR"],
      ],
      claim: [["C-X", "confirme"]],
      claim_piece: [
        ["C-X", "P-SEC"],
        ["C-X", "P-LOC"],
        ["C-X", "P-GHOST"], // no piece fact at all
      ],
      influence_case: [["C-X", "influence"]],
      influence_link: [
        ["C-X", "o1", "P-SEC", "demande"],   // read but secondary layer
        ["C-X", "o2", "P-LOC", "decision"],  // trace layer but unopened
        ["C-X", "o3", "P-GHOST", "effet"],   // linked piece absent
      ],
    });
    expect(tuples(out, "influence_trace")).toEqual([]);
    expect(tuples(out, "influence_gap")).toEqual([
      ["C-X", "decision"],
      ["C-X", "demande"],
      ["C-X", "effet"],
    ]);
  });

  test("financement and other contextual roles are never substitutes", () => {
    const out = evaluateDatalog(RULES_PROGRAM, {
      piece: [
        ["P-F", "trace", "lu", "primary_record", "FR"],
        ["P-C", "trace", "lu", "primary_record", "FR"],
      ],
      claim: [["C-FIN", "confirme"]],
      claim_piece: [["C-FIN", "P-F"], ["C-FIN", "P-C"]],
      influence_case: [["C-FIN", "part_budget"], ["C-FIN", "influence"]],
      influence_link: [
        ["C-FIN", "o1", "P-F", "financement"],
        ["C-FIN", "o2", "P-C", "controle"],
        ["C-FIN", "o3", "P-C", "convergence"],
      ],
    });
    // Contextual roles still produce traces (they are documented), but
    // every required role remains a gap: no control inference, no substitute.
    expect(tuples(out, "influence_trace")).toEqual([
      ["C-FIN", "o1", "P-F", "financement"],
      ["C-FIN", "o2", "P-C", "controle"],
      ["C-FIN", "o3", "P-C", "convergence"],
    ]);
    expect(tuples(out, "influence_gap")).toEqual([
      ["C-FIN", "attribution"],
      ["C-FIN", "budget"],
      ["C-FIN", "decision"],
      ["C-FIN", "demande"],
      ["C-FIN", "effet"],
      ["C-FIN", "versement"],
    ]);
    // The program derives no verdict or ratio predicates.
    expect(out.has("controle_infered")).toBe(false);
    expect(tuples(out, "claim").length).toBeGreaterThan(0);
  });

  test("counterexample: an unlinked read trace on the claim covers no role", () => {
    // A read trace attached to the claim but carrying no influence_link
    // for the role must not close the gap.
    const out = evaluateDatalog(RULES_PROGRAM, {
      piece: [["P-R", "trace", "lu", "primary_record", "FR"]],
      claim: [["C-CEX", "confirme"]],
      claim_piece: [["C-CEX", "P-R"]],
      influence_case: [["C-CEX", "influence"]],
      influence_link: [["C-CEX", "o1", "P-R", "contact"]],
    });
    expect(tuples(out, "influence_trace")).toEqual([["C-CEX", "o1", "P-R", "contact"]]);
    expect(tuples(out, "influence_gap")).toEqual([
      ["C-CEX", "decision"],
      ["C-CEX", "demande"],
      ["C-CEX", "effet"],
    ]);
  });
});
