import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { appendFileSync, cpSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

test("shared intent affects both TDD models but a candidate edit stays local", (t) => {
  const dir = mkdtempSync(join(import.meta.dirname, "../../.review-test-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const path of ["package.json", "workflow/drift", "packages"])
    cpSync(path, join(dir, path), { recursive: true });

  // Resolve the installed CLI from the real checkout, with disposable input trees.
  const run = () => JSON.parse(execFileSync(process.execPath, [
    join(dir, "workflow/drift/report.mjs"), "--json", "--base", process.cwd(),
  ], { encoding: "utf8" }));
  const initial = run();
  const brainstorming = initial.filter(row => row.skill === "skills/brainstorming");
  assert.equal(brainstorming.length, 1);
  const spec = "workflow/drift/brainstorming/SPECIFICATION.md";
  appendFileSync(join(dir, spec), "\nAdditional review rule.\n");
  const edited = run().find(row => row.skill === "skills/brainstorming");
  assert.notEqual(edited.current.specification, brainstorming[0].current.specification);
  assert.ok(edited.reasons.includes("specification changed"));
  cpSync(spec, join(dir, spec));
  const tdd = initial.filter(row => row.skill === "skills/test-driven-development");
  assert.equal(tdd.length, 2);
  const opus = tdd.find(row => row.model === "claude-opus-5-5");
  const tddSpec = "workflow/drift/test-driven-development/SPECIFICATION.md";
  appendFileSync(join(dir, tddSpec), "\nAdditional test constraint.\n");
  const changed = reason => run().filter(row => row.reasons.includes(reason)).map(row => row.adaptation);
  const prior = initial.filter(row => row.reasons.includes("specification changed"));
  assert.deepEqual(new Set(changed("specification changed")),
    new Set([...prior, ...tdd].map(row => row.adaptation)));
  cpSync(tddSpec, join(dir, tddSpec));
  appendFileSync(join(dir, opus.adaptation, "SKILL.md"), "\nAdditional test guidance.\n");
  assert.deepEqual(changed("adaptation changed"), [opus.adaptation]);
});
