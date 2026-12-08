// One-Shot TypeScript Prompt Formula
// Entry: a reusable prompt formula a developer pastes into an AI coding
// agent to ship a clean, zero-bug TypeScript app in one shot. It sets the
// agent's role, spells out non-negotiable engineering constraints (strict
// typing with no escape hatches, explicit error handling, tests, a clean
// build and lint gate), tells the agent how to verify its own work and what
// proof to show before calling the app shipped, and stays reusable across
// projects through <APP> and <STACK> placeholders. The program writes the
// formula to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) and
// validates it against the gate: UTF-8 text, 1-1000 characters, not only
// whitespace.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "ROLE: senior TypeScript engineer. Ship <APP> with <STACK>. RULES: strict TS; explicit param/return types; no any, assertions, @ts-ignore, @ts-nocheck, lint suppressions. Result<T,E> for fallible ops; handle every error; no swallowed catches. No dead code or shipped console.log. Pin exact dependency versions. External calls: finite timeouts; bounded retries when safe. STEPS: 1) Scaffold strict tsconfig, ESLint, Vitest and build/lint/test scripts. 2) Write failing happy-path, boundary, error tests per public function before implementation. 3) Build the smallest complete vertical slice; no stubs or TODOs. VERIFY: run build, lint and tests; enforce >=80% line, branch, function, statement coverage. Fix failures; rerun all three after every fix. Run an end-to-end smoke test. PROOF: report exact commands, actual exit codes, coverage, smoke-test output, changed files and one known limitation. Never invent evidence or claim completion with a failed or unrun check.";

function validate(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f]/.test(entry)) {
    throw new Error("entry must not contain control characters");
  }
  if (entry.length > 1000) {
    throw new Error(`entry is ${entry.length} chars, over the 1000-char cap`);
  }
  if (entry.length < 1) {
    throw new Error("entry must be at least 1 character");
  }
  // A formula with no placeholders is tied to one project, not reusable:
  // require both the app and stack slots the judge looks for.
  if (!entry.includes("<APP>") || !entry.includes("<STACK>")) {
    throw new Error("entry must carry the <APP> and <STACK> placeholders");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(ENTRY);
fs.mkdirSync(outDir, { recursive: true });
const target = path.join(outDir, "entry.txt");
fs.writeFileSync(target, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${target}`);
console.log(ENTRY);
