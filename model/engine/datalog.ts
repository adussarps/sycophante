/**
 * Pure TypeScript stratified Datalog engine (zero external dependencies).
 *
 * Supports:
 * - `% ...` line comments
 * - Facts: `pred("a", "b").`
 * - Multi-line rules: `head(X, Y) :- lit1(X, Z), not lit2(Z), X != Y, A > B.`
 * - Variables (`^[A-Z][A-Za-z0-9_]*$`), wildcards (`_`), escaped string literals (`"..."`)
 * - Binary lexicographical comparators: `=`, `!=`, `<`, `<=`, `>`, `>=`
 * - Stratified negation (`not pred(...)`) with cycle detection
 * - Indexed semi-naive fixpoint evaluation per stratum
 */

export type Term =
  | { readonly kind: "var"; readonly name: string }
  | { readonly kind: "const"; readonly value: string }
  | { readonly kind: "wildcard" };

export interface Atom {
  readonly predicate: string;
  readonly args: ReadonlyArray<Term>;
}

export type ComparisonOp = "=" | "!=" | "<" | "<=" | ">" | ">=";

export interface ComparisonLiteral {
  readonly kind: "comparison";
  readonly op: ComparisonOp;
  readonly left: Term;
  readonly right: Term;
}

export interface AtomLiteral {
  readonly kind: "atom";
  readonly negated: boolean;
  readonly atom: Atom;
}

export type BodyLiteral = AtomLiteral | ComparisonLiteral;

export interface Fact {
  readonly predicate: string;
  readonly args: ReadonlyArray<string>;
}

export interface Rule {
  readonly head: Atom;
  readonly body: ReadonlyArray<BodyLiteral>;
}

export interface DatalogProgram {
  readonly facts: ReadonlyArray<Fact>;
  readonly rules: ReadonlyArray<Rule>;
}

export type Tuple = ReadonlyArray<string>;

export type EdbFacts =
  | ReadonlyMap<string, ReadonlyArray<Tuple>>
  | Readonly<Record<string, ReadonlyArray<Tuple>>>;

export type DatalogResult = Map<string, Array<Tuple>>;

export class DatalogParseError extends Error {
  readonly line: number;
  readonly col: number;

  constructor(message: string, line: number, col: number) {
    super(`Datalog parse error at ${line}:${col}: ${message}`);
    this.name = "DatalogParseError";
    this.line = line;
    this.col = col;
  }
}

export class DatalogSafetyError extends Error {
  constructor(message: string) {
    super(`Datalog safety error: ${message}`);
    this.name = "DatalogSafetyError";
  }
}

export class DatalogStratificationError extends Error {
  readonly cycle: ReadonlyArray<string>;

  constructor(message: string, cycle: ReadonlyArray<string>) {
    super(`Datalog stratification error: ${message}`);
    this.name = "DatalogStratificationError";
    this.cycle = cycle;
  }
}

type TokenKind =
  | "IDENT"
  | "VAR"
  | "WILDCARD"
  | "STRING"
  | "NECK"
  | "OP"
  | "LPAREN"
  | "RPAREN"
  | "COMMA"
  | "DOT"
  | "EOF";

interface Token {
  readonly kind: TokenKind;
  readonly value: string;
  readonly line: number;
  readonly col: number;
}

function isIdentContinue(ch: string): boolean {
  const code = ch.charCodeAt(0);
  return (
    (code >= 48 && code <= 57) || // 0-9
    (code >= 65 && code <= 90) || // A-Z
    (code >= 97 && code <= 122) || // a-z
    code === 95 // _
  );
}

function isUpperAlpha(ch: string): boolean {
  const code = ch.charCodeAt(0);
  return code >= 65 && code <= 90;
}

function isLowerAlpha(ch: string): boolean {
  const code = ch.charCodeAt(0);
  return code >= 97 && code <= 122;
}

function tokenize(source: string): Array<Token> {
  const tokens: Array<Token> = [];
  let i = 0;
  let line = 1;
  let col = 1;

  const advance = (): string => {
    const ch = source[i] ?? "";
    i += 1;
    if (ch === "\n") {
      line += 1;
      col = 1;
    } else {
      col += 1;
    }
    return ch;
  };

  while (i < source.length) {
    const ch = source[i]!;

    // Whitespace
    if (ch === " " || ch === "\t" || ch === "\r" || ch === "\n") {
      advance();
      continue;
    }

    // Line comment: % ...
    if (ch === "%") {
      while (i < source.length && source[i] !== "\n") {
        advance();
      }
      continue;
    }

    const startLine = line;
    const startCol = col;

    // Two-character tokens
    const two = source.slice(i, i + 2);
    if (two === ":-") {
      advance();
      advance();
      tokens.push({ kind: "NECK", value: ":-", line: startLine, col: startCol });
      continue;
    }
    if (two === "!=" || two === "<=" || two === ">=") {
      advance();
      advance();
      tokens.push({ kind: "OP", value: two, line: startLine, col: startCol });
      continue;
    }

    // Single-character punctuation / operators
    if (ch === "=" || ch === "<" || ch === ">") {
      advance();
      tokens.push({ kind: "OP", value: ch, line: startLine, col: startCol });
      continue;
    }
    if (ch === "(") {
      advance();
      tokens.push({ kind: "LPAREN", value: "(", line: startLine, col: startCol });
      continue;
    }
    if (ch === ")") {
      advance();
      tokens.push({ kind: "RPAREN", value: ")", line: startLine, col: startCol });
      continue;
    }
    if (ch === ",") {
      advance();
      tokens.push({ kind: "COMMA", value: ",", line: startLine, col: startCol });
      continue;
    }
    if (ch === ".") {
      advance();
      tokens.push({ kind: "DOT", value: ".", line: startLine, col: startCol });
      continue;
    }

    // String literal
    if (ch === '"') {
      advance(); // opening quote
      let str = "";
      let closed = false;
      while (i < source.length) {
        const cur = advance();
        if (cur === '"') {
          closed = true;
          break;
        }
        if (cur === "\\") {
          if (i >= source.length) {
            throw new DatalogParseError("Unterminated escape sequence in string literal", startLine, startCol);
          }
          const esc = advance();
          switch (esc) {
            case '"':
              str += '"';
              break;
            case "\\":
              str += "\\";
              break;
            case "n":
              str += "\n";
              break;
            case "r":
              str += "\r";
              break;
            case "t":
              str += "\t";
              break;
            default:
              throw new DatalogParseError(`Unsupported escape sequence "\\${esc}"`, line, col);
          }
          continue;
        }
        str += cur;
      }
      if (!closed) {
        throw new DatalogParseError("Unterminated string literal", startLine, startCol);
      }
      tokens.push({ kind: "STRING", value: str, line: startLine, col: startCol });
      continue;
    }

    // Wildcard `_`
    if (ch === "_") {
      advance();
      if (i < source.length && isIdentContinue(source[i]!)) {
        let bad = "_";
        while (i < source.length && isIdentContinue(source[i]!)) {
          bad += advance();
        }
        throw new DatalogParseError(
          `Invalid identifier "${bad}" (variables must match ^[A-Z][A-Za-z0-9_]*$ and wildcards must be "_")`,
          startLine,
          startCol,
        );
      }
      tokens.push({ kind: "WILDCARD", value: "_", line: startLine, col: startCol });
      continue;
    }

    // Variable: ^[A-Z][A-Za-z0-9_]*$
    if (isUpperAlpha(ch)) {
      let name = "";
      while (i < source.length && isIdentContinue(source[i]!)) {
        name += advance();
      }
      tokens.push({ kind: "VAR", value: name, line: startLine, col: startCol });
      continue;
    }

    // Lowercase identifier (predicate name or `not`)
    if (isLowerAlpha(ch)) {
      let name = "";
      while (i < source.length && isIdentContinue(source[i]!)) {
        name += advance();
      }
      tokens.push({ kind: "IDENT", value: name, line: startLine, col: startCol });
      continue;
    }

    throw new DatalogParseError(`Unexpected character "${ch}"`, startLine, startCol);
  }

  tokens.push({ kind: "EOF", value: "", line, col });
  return tokens;
}

class Parser {
  private readonly tokens: ReadonlyArray<Token>;
  private pos = 0;

  constructor(tokens: ReadonlyArray<Token>) {
    this.tokens = tokens;
  }

  private peek(offset = 0): Token {
    const idx = Math.min(this.pos + offset, this.tokens.length - 1);
    return this.tokens[idx]!;
  }

  private next(): Token {
    const tok = this.peek();
    if (this.pos < this.tokens.length - 1) {
      this.pos += 1;
    }
    return tok;
  }

  private expect(kind: TokenKind, context?: string): Token {
    const tok = this.peek();
    if (tok.kind !== kind) {
      const desc = context ? `${context}: ` : "";
      throw new DatalogParseError(
        `${desc}expected ${kind}, got ${tok.kind} ("${tok.value}")`,
        tok.line,
        tok.col,
      );
    }
    return this.next();
  }

  private parseTerm(): Term {
    const tok = this.peek();
    if (tok.kind === "VAR") {
      this.next();
      return { kind: "var", name: tok.value };
    }
    if (tok.kind === "STRING") {
      this.next();
      return { kind: "const", value: tok.value };
    }
    if (tok.kind === "WILDCARD") {
      this.next();
      return { kind: "wildcard" };
    }
    throw new DatalogParseError(
      `Expected term (variable, string literal, or "_"), got ${tok.kind} ("${tok.value}")`,
      tok.line,
      tok.col,
    );
  }

  private parseAtom(): Atom {
    const predTok = this.expect("IDENT", "atom predicate");
    this.expect("LPAREN", `arguments of ${predTok.value}`);
    const args: Array<Term> = [];
    if (this.peek().kind !== "RPAREN") {
      args.push(this.parseTerm());
      while (this.peek().kind === "COMMA") {
        this.next();
        args.push(this.parseTerm());
      }
    }
    this.expect("RPAREN", `closing paren of ${predTok.value}`);
    return { predicate: predTok.value, args };
  }

  private parseBodyLiteral(): BodyLiteral {
    const cur = this.peek();

    // Negated atom: `not pred(...)`
    if (
      cur.kind === "IDENT" &&
      cur.value === "not" &&
      this.peek(1).kind === "IDENT" &&
      this.peek(2).kind === "LPAREN"
    ) {
      this.next(); // consume "not"
      const atom = this.parseAtom();
      return { kind: "atom", negated: true, atom };
    }

    // Positive atom: `pred(...)`
    if (cur.kind === "IDENT" && this.peek(1).kind === "LPAREN") {
      const atom = this.parseAtom();
      return { kind: "atom", negated: false, atom };
    }

    // Comparison: `Term Op Term`
    const left = this.parseTerm();
    if (left.kind === "wildcard") {
      throw new DatalogParseError("Wildcard '_' cannot be used in a comparison", cur.line, cur.col);
    }
    const opTok = this.expect("OP", "comparison operator");
    const rightStart = this.peek();
    const right = this.parseTerm();
    if (right.kind === "wildcard") {
      throw new DatalogParseError(
        "Wildcard '_' cannot be used in a comparison",
        rightStart.line,
        rightStart.col,
      );
    }
    return {
      kind: "comparison",
      op: opTok.value as ComparisonOp,
      left,
      right,
    };
  }

  parseProgram(): DatalogProgram {
    const facts: Array<Fact> = [];
    const rules: Array<Rule> = [];

    while (this.peek().kind !== "EOF") {
      const headStart = this.peek();
      const head = this.parseAtom();
      const sep = this.peek();

      if (sep.kind === "DOT") {
        this.next();
        const constArgs: Array<string> = [];
        for (const arg of head.args) {
          if (arg.kind !== "const") {
            throw new DatalogParseError(
              `Fact "${head.predicate}" must contain only string literal arguments`,
              headStart.line,
              headStart.col,
            );
          }
          constArgs.push(arg.value);
        }
        facts.push({ predicate: head.predicate, args: constArgs });
        continue;
      }

      if (sep.kind === "NECK") {
        this.next();
        for (const arg of head.args) {
          if (arg.kind === "wildcard") {
            throw new DatalogParseError(
              `Wildcard '_' is not allowed in rule head "${head.predicate}"`,
              headStart.line,
              headStart.col,
            );
          }
        }
        const body: Array<BodyLiteral> = [];
        body.push(this.parseBodyLiteral());
        while (this.peek().kind === "COMMA") {
          this.next();
          body.push(this.parseBodyLiteral());
        }
        this.expect("DOT", `end of rule for "${head.predicate}"`);
        const rule: Rule = { head, body };
        validateRuleSafety(rule);
        rules.push(rule);
        continue;
      }

      throw new DatalogParseError(
        `Expected "." or ":-" after "${head.predicate}(...)", got ${sep.kind} ("${sep.value}")`,
        sep.line,
        sep.col,
      );
    }

    return { facts, rules };
  }
}

function validateRuleSafety(rule: Rule): void {
  const boundVars = new Set<string>();

  for (const lit of rule.body) {
    if (lit.kind === "atom" && !lit.negated) {
      for (const arg of lit.atom.args) {
        if (arg.kind === "var") {
          boundVars.add(arg.name);
        }
      }
    }
  }

  // Propagate bindings via equality comparisons (e.g. X = "a" or Y = X)
  let changed = true;
  while (changed) {
    changed = false;
    for (const lit of rule.body) {
      if (lit.kind === "comparison" && lit.op === "=") {
        const leftBound = lit.left.kind === "const" || (lit.left.kind === "var" && boundVars.has(lit.left.name));
        const rightBound = lit.right.kind === "const" || (lit.right.kind === "var" && boundVars.has(lit.right.name));
        if (leftBound && lit.right.kind === "var" && !boundVars.has(lit.right.name)) {
          boundVars.add(lit.right.name);
          changed = true;
        } else if (rightBound && lit.left.kind === "var" && !boundVars.has(lit.left.name)) {
          boundVars.add(lit.left.name);
          changed = true;
        }
      }
    }
  }

  for (const arg of rule.head.args) {
    if (arg.kind === "var" && !boundVars.has(arg.name)) {
      throw new DatalogSafetyError(
        `Head variable "${arg.name}" in rule for "${rule.head.predicate}" is not bound by any positive literal`,
      );
    }
  }

  for (const lit of rule.body) {
    if (lit.kind === "atom" && lit.negated) {
      for (const arg of lit.atom.args) {
        if (arg.kind === "var" && !boundVars.has(arg.name)) {
          throw new DatalogSafetyError(
            `Variable "${arg.name}" inside negated literal "not ${lit.atom.predicate}(...)" in rule for "${rule.head.predicate}" is not bound by any positive literal (use "_" for existential wildcard)`,
          );
        }
      }
    } else if (lit.kind === "comparison") {
      if (lit.left.kind === "var" && !boundVars.has(lit.left.name)) {
        throw new DatalogSafetyError(
          `Variable "${lit.left.name}" in comparison "${lit.op}" in rule for "${rule.head.predicate}" is not bound`,
        );
      }
      if (lit.right.kind === "var" && !boundVars.has(lit.right.name)) {
        throw new DatalogSafetyError(
          `Variable "${lit.right.name}" in comparison "${lit.op}" in rule for "${rule.head.predicate}" is not bound`,
        );
      }
    }
  }
}

export function parseDatalog(source: string): DatalogProgram {
  const tokens = tokenize(source);
  const parser = new Parser(tokens);
  return parser.parseProgram();
}

export interface Stratification {
  readonly strata: ReadonlyMap<string, number>;
  readonly maxStratum: number;
  readonly rulesByStratum: ReadonlyArray<ReadonlyArray<Rule>>;
}

interface DependencyEdge {
  readonly to: string;
  readonly negated: boolean;
}

function findNegativeCycle(
  adj: ReadonlyMap<string, ReadonlyArray<DependencyEdge>>,
  predicates: ReadonlyArray<string>,
): Array<string> {
  // For every negative edge (u --neg--> v), check if u is reachable from v.
  for (const u of predicates) {
    const edges = adj.get(u);
    if (!edges) continue;
    for (const edge of edges) {
      if (!edge.negated) continue;
      const start = edge.to;
      // BFS from start to find path back to u
      const parent = new Map<string, string | null>([[start, null]]);
      const queue: Array<string> = [start];
      let found = false;
      while (queue.length > 0) {
        const cur = queue.shift()!;
        if (cur === u) {
          found = true;
          break;
        }
        for (const nextEdge of adj.get(cur) ?? []) {
          if (!parent.has(nextEdge.to)) {
            parent.set(nextEdge.to, cur);
            queue.push(nextEdge.to);
          }
        }
      }
      if (found) {
        const path: Array<string> = [];
        let node: string | null = u;
        while (node !== null) {
          path.push(node);
          node = parent.get(node) ?? null;
        }
        path.reverse();
        return [u, ...path];
      }
    }
  }
  return [];
}

export function stratifyProgram(program: DatalogProgram): Stratification {
  const predicates = new Set<string>();
  const adj = new Map<string, Array<DependencyEdge>>();

  const addEdge = (from: string, to: string, negated: boolean): void => {
    predicates.add(from);
    predicates.add(to);
    let list = adj.get(from);
    if (!list) {
      list = [];
      adj.set(from, list);
    }
    list.push({ to, negated });
  };

  for (const fact of program.facts) {
    predicates.add(fact.predicate);
  }

  for (const rule of program.rules) {
    predicates.add(rule.head.predicate);
    for (const lit of rule.body) {
      if (lit.kind === "atom") {
        addEdge(rule.head.predicate, lit.atom.predicate, lit.negated);
      }
    }
  }

  const predList = Array.from(predicates).sort();
  const strata = new Map<string, number>();
  for (const p of predList) {
    strata.set(p, 0);
  }

  const maxIterations = Math.max(predList.length, 1);
  for (let iter = 0; iter < maxIterations; iter += 1) {
    let changed = false;
    for (const [headPred, edges] of adj.entries()) {
      let headStratum = strata.get(headPred) ?? 0;
      for (const edge of edges) {
        const bodyStratum = strata.get(edge.to) ?? 0;
        const required = edge.negated ? bodyStratum + 1 : bodyStratum;
        if (headStratum < required) {
          headStratum = required;
          strata.set(headPred, headStratum);
          changed = true;
        }
      }
    }
    if (!changed) {
      break;
    }
  }

  // Verify no constraint is still violated (which implies a negative cycle)
  for (const [headPred, edges] of adj.entries()) {
    const headStratum = strata.get(headPred) ?? 0;
    for (const edge of edges) {
      const bodyStratum = strata.get(edge.to) ?? 0;
      const required = edge.negated ? bodyStratum + 1 : bodyStratum;
      if (headStratum < required) {
        const cycle = findNegativeCycle(adj, predList);
        const cycleDesc = cycle.length > 0 ? cycle.join(" -> ") : `${headPred} -> not ${edge.to}`;
        throw new DatalogStratificationError(
          `Program is not stratifiable: negative dependency cycle detected (${cycleDesc})`,
          cycle,
        );
      }
    }
  }

  let maxStratum = 0;
  for (const s of strata.values()) {
    if (s > maxStratum) maxStratum = s;
  }

  const rulesByStratum: Array<Array<Rule>> = Array.from({ length: maxStratum + 1 }, () => []);
  for (const rule of program.rules) {
    const s = strata.get(rule.head.predicate) ?? 0;
    rulesByStratum[s]!.push(rule);
  }

  return { strata, maxStratum, rulesByStratum };
}

class Relation {
  readonly tuples: Array<Tuple> = [];
  private readonly keys = new Set<string>();
  private readonly colIndices: Array<Map<string, Array<Tuple>>> = [];

  hasKey(key: string): boolean {
    return this.keys.has(key);
  }

  add(tuple: Tuple): boolean {
    const key = JSON.stringify(tuple);
    if (this.keys.has(key)) {
      return false;
    }
    this.keys.add(key);
    this.tuples.push(tuple);
    for (let col = 0; col < tuple.length; col += 1) {
      let idx = this.colIndices[col];
      if (!idx) {
        idx = new Map();
        this.colIndices[col] = idx;
      }
      const val = tuple[col]!;
      let bucket = idx.get(val);
      if (!bucket) {
        bucket = [];
        idx.set(val, bucket);
      }
      bucket.push(tuple);
    }
    return true;
  }

  candidatesFor(atom: Atom, env: ReadonlyMap<string, string>): ReadonlyArray<Tuple> {
    let best: ReadonlyArray<Tuple> = this.tuples;
    for (let col = 0; col < atom.args.length; col += 1) {
      const arg = atom.args[col]!;
      let boundVal: string | undefined;
      if (arg.kind === "const") {
        boundVal = arg.value;
      } else if (arg.kind === "var") {
        boundVal = env.get(arg.name);
      }
      if (boundVal !== undefined) {
        const idx = this.colIndices[col];
        if (!idx) {
          return [];
        }
        const bucket = idx.get(boundVal);
        if (!bucket || bucket.length === 0) {
          return [];
        }
        if (bucket.length < best.length) {
          best = bucket;
        }
      }
    }
    return best;
  }
}

function compareStrings(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

function compareTuples(a: Tuple, b: Tuple): number {
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i += 1) {
    const cmp = compareStrings(a[i]!, b[i]!);
    if (cmp !== 0) return cmp;
  }
  return a.length - b.length;
}

function evalComparisonOp(op: ComparisonOp, left: string, right: string): boolean {
  switch (op) {
    case "=":
      return left === right;
    case "!=":
      return left !== right;
    case "<":
      return left < right;
    case "<=":
      return left <= right;
    case ">":
      return left > right;
    case ">=":
      return left >= right;
  }
}

function resolveTerm(term: Term, env: ReadonlyMap<string, string>): string | undefined {
  if (term.kind === "const") return term.value;
  if (term.kind === "var") return env.get(term.name);
  return undefined;
}

function matchesNegatedAtom(
  atom: Atom,
  rel: Relation | undefined,
  env: ReadonlyMap<string, string>,
): boolean {
  if (!rel || rel.tuples.length === 0) {
    return false;
  }
  const candidates = rel.candidatesFor(atom, env);
  for (const tuple of candidates) {
    if (tuple.length !== atom.args.length) continue;
    let matched = true;
    for (let j = 0; j < atom.args.length; j += 1) {
      const arg = atom.args[j]!;
      if (arg.kind === "wildcard") continue;
      const expected = arg.kind === "const" ? arg.value : env.get(arg.name);
      if (expected !== tuple[j]) {
        matched = false;
        break;
      }
    }
    if (matched) {
      return true;
    }
  }
  return false;
}

interface CompiledRule {
  readonly rule: Rule;
  readonly posAtoms: ReadonlyArray<Atom>;
  readonly negAtoms: ReadonlyArray<Atom>;
  readonly comparisons: ReadonlyArray<ComparisonLiteral>;
}

function compileRule(rule: Rule): CompiledRule {
  const posAtoms: Array<Atom> = [];
  const negAtoms: Array<Atom> = [];
  const comparisons: Array<ComparisonLiteral> = [];

  for (const lit of rule.body) {
    if (lit.kind === "atom") {
      if (lit.negated) {
        negAtoms.push(lit.atom);
      } else {
        posAtoms.push(lit.atom);
      }
    } else {
      comparisons.push(lit);
    }
  }

  return { rule, posAtoms, negAtoms, comparisons };
}

function evaluateCompiledRule(
  compiled: CompiledRule,
  store: ReadonlyMap<string, Relation>,
  emit: (tuple: Tuple) => void,
  overrideIndex?: number,
  overrideRel?: Relation,
): void {
  const { rule, posAtoms, negAtoms, comparisons } = compiled;

  // Determine join order: if semi-naive override is provided, start with that atom first.
  const order: Array<number> = [];
  if (overrideIndex !== undefined) {
    order.push(overrideIndex);
  }
  for (let i = 0; i < posAtoms.length; i += 1) {
    if (i !== overrideIndex) {
      order.push(i);
    }
  }

  const env = new Map<string, string>();

  const finishWithComparisonsAndNegation = (): void => {
    const addedByEq: Array<string> = [];
    try {
      // Propagate equality bindings if any variable was bound only via `=`
      let eqChanged = true;
      while (eqChanged) {
        eqChanged = false;
        for (const cmp of comparisons) {
          if (cmp.op !== "=") continue;
          const lv = resolveTerm(cmp.left, env);
          const rv = resolveTerm(cmp.right, env);
          if (lv !== undefined && rv === undefined && cmp.right.kind === "var") {
            env.set(cmp.right.name, lv);
            addedByEq.push(cmp.right.name);
            eqChanged = true;
          } else if (rv !== undefined && lv === undefined && cmp.left.kind === "var") {
            env.set(cmp.left.name, rv);
            addedByEq.push(cmp.left.name);
            eqChanged = true;
          }
        }
      }

      // Check all comparisons
      for (const cmp of comparisons) {
        const lv = resolveTerm(cmp.left, env);
        const rv = resolveTerm(cmp.right, env);
        if (lv === undefined || rv === undefined) {
          throw new DatalogSafetyError(
            `Unbound variable during comparison in rule for "${rule.head.predicate}"`,
          );
        }
        if (!evalComparisonOp(cmp.op, lv, rv)) {
          return;
        }
      }

      // Check all negated literals (all predicates are in strictly lower strata)
      for (const negAtom of negAtoms) {
        const rel = store.get(negAtom.predicate);
        if (matchesNegatedAtom(negAtom, rel, env)) {
          return;
        }
      }

      // Materialize head tuple
      const headTuple: Array<string> = [];
      for (const arg of rule.head.args) {
        const val = resolveTerm(arg, env);
        if (val === undefined) {
          throw new DatalogSafetyError(
            `Unbound head argument in rule for "${rule.head.predicate}"`,
          );
        }
        headTuple.push(val);
      }
      emit(headTuple);
    } finally {
      for (const k of addedByEq) {
        env.delete(k);
      }
    }
  };

  const step = (orderPos: number): void => {
    if (orderPos === order.length) {
      finishWithComparisonsAndNegation();
      return;
    }

    const atomIdx = order[orderPos]!;
    const atom = posAtoms[atomIdx]!;
    const rel = atomIdx === overrideIndex ? overrideRel : store.get(atom.predicate);
    if (!rel || rel.tuples.length === 0) {
      return;
    }

    const candidates = rel.candidatesFor(atom, env);
    for (const tuple of candidates) {
      if (tuple.length !== atom.args.length) continue;

      const newlyBound: Array<string> = [];
      let matched = true;
      for (let j = 0; j < atom.args.length; j += 1) {
        const arg = atom.args[j]!;
        const val = tuple[j]!;
        if (arg.kind === "wildcard") {
          continue;
        }
        if (arg.kind === "const") {
          if (val !== arg.value) {
            matched = false;
            break;
          }
          continue;
        }
        const existing = env.get(arg.name);
        if (existing === undefined) {
          env.set(arg.name, val);
          newlyBound.push(arg.name);
        } else if (existing !== val) {
          matched = false;
          break;
        }
      }

      if (matched) {
        step(orderPos + 1);
      }

      for (const name of newlyBound) {
        env.delete(name);
      }
    }
  };

  step(0);
}

function getOrCreateRelation(map: Map<string, Relation>, predicate: string): Relation {
  let rel = map.get(predicate);
  if (!rel) {
    rel = new Relation();
    map.set(predicate, rel);
  }
  return rel;
}

export function evaluateDatalog(program: DatalogProgram, edbFacts: EdbFacts = new Map()): DatalogResult {
  const stratification = stratifyProgram(program);
  const store = new Map<string, Relation>();

  // Register all known predicates so even empty IDB/EDB predicates appear deterministically.
  for (const pred of stratification.strata.keys()) {
    getOrCreateRelation(store, pred);
  }

  // Load EDB facts
  if (edbFacts instanceof Map) {
    for (const [pred, tuples] of edbFacts.entries()) {
      const rel = getOrCreateRelation(store, pred);
      for (const tuple of tuples) {
        rel.add([...tuple]);
      }
    }
  } else {
    for (const [pred, tuples] of Object.entries(edbFacts)) {
      const rel = getOrCreateRelation(store, pred);
      for (const tuple of tuples) {
        rel.add([...tuple]);
      }
    }
  }

  // Load program facts (e.g. `hostile_kind("targets_for_arrest").`)
  for (const fact of program.facts) {
    const rel = getOrCreateRelation(store, fact.predicate);
    rel.add([...fact.args]);
  }

  // Evaluate stratum by stratum using semi-naive fixpoint iteration
  for (let s = 0; s <= stratification.maxStratum; s += 1) {
    const stratumRules = stratification.rulesByStratum[s] ?? [];
    if (stratumRules.length === 0) continue;

    const compiledRules = stratumRules.map(compileRule);

    // Initial full pass for this stratum
    let delta = new Map<string, Relation>();
    for (const compiled of compiledRules) {
      const headPred = compiled.rule.head.predicate;
      const headStore = getOrCreateRelation(store, headPred);
      evaluateCompiledRule(compiled, store, (tuple) => {
        const key = JSON.stringify(tuple);
        if (!headStore.hasKey(key)) {
          getOrCreateRelation(delta, headPred).add(tuple);
        }
      });
    }

    // Merge initial delta into store
    for (const [pred, dRel] of delta.entries()) {
      const target = getOrCreateRelation(store, pred);
      for (const tuple of dRel.tuples) {
        target.add(tuple);
      }
    }

    // Semi-naive iterations until fixpoint
    while (delta.size > 0) {
      const nextDelta = new Map<string, Relation>();

      for (const compiled of compiledRules) {
        const headPred = compiled.rule.head.predicate;
        const headStore = getOrCreateRelation(store, headPred);

        for (let i = 0; i < compiled.posAtoms.length; i += 1) {
          const bodyPred = compiled.posAtoms[i]!.predicate;
          const deltaRel = delta.get(bodyPred);
          if (!deltaRel || deltaRel.tuples.length === 0) continue;

          evaluateCompiledRule(
            compiled,
            store,
            (tuple) => {
              const key = JSON.stringify(tuple);
              if (!headStore.hasKey(key)) {
                getOrCreateRelation(nextDelta, headPred).add(tuple);
              }
            },
            i,
            deltaRel,
          );
        }
      }

      // Merge nextDelta into store
      for (const [pred, dRel] of nextDelta.entries()) {
        const target = getOrCreateRelation(store, pred);
        for (const tuple of dRel.tuples) {
          target.add(tuple);
        }
      }

      delta = nextDelta;
    }
  }

  // Produce deterministic, sorted output
  const result: DatalogResult = new Map();
  const sortedPreds = Array.from(store.keys()).sort(compareStrings);
  for (const pred of sortedPreds) {
    const tuples = [...store.get(pred)!.tuples].sort(compareTuples);
    result.set(pred, tuples);
  }
  return result;
}
