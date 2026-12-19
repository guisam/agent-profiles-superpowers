import { execFileSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, "../..");
const { values } = parseArgs({
  options: {
    ap: { type: "string", default: "../Agent-Profiles" },
    upstream: { type: "string" },
    base: { type: "string" },
    json: { type: "boolean" },
    details: { type: "boolean" },
  },
});
const cli = resolve(values.ap, "bin/agent-profiles.ts");
const manifest = readFileSync(join(here, "skill-drift.json"));
const rows = JSON.parse(manifest);
const names = [
  "brainstorming",
  "systematic-debugging",
  "test-driven-development",
];
const version = "7.0.2";
const revision = readFileSync(join(here, "upstream.txt"), "utf8").trim();
if (!/^[a-f0-9]{40}$/.test(revision))
  throw new Error("Pin a full Superpowers commit");
if (Number(process.versions.node.split(".")[0]) !== 24)
  throw new Error("Use Node 24");

// Read Git blobs directly. Windows checkout filters can change hashes.
// Neither import nor execute any code from the incoming skill trees.
function incoming(skill, dest) {
  const git = (...args) =>
    execFileSync("git", ["-C", values.upstream, ...args], {
      maxBuffer: 16 * 1024 * 1024,
    });
  const entries = git("ls-tree", "-rz", revision + ":skills/" + skill)
    .toString()
    .split("\0");
  for (const entry of entries.filter(Boolean)) {
    const match = /^100(?:644|755) blob ([0-9a-f]{40})\t(.+)$/.exec(entry);
    if (
      !match ||
      match[2]
        .split("/")
        .some(
          (part) => !/^[\w.-]+$/.test(part) || part === "." || part === "..",
        )
    )
      throw new Error("Expected a portable regular skill file");
    const file = join(dest, match[2]);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, git("cat-file", "blob", match[1]), { flag: "wx" });
  }
}

function stage(dir, source, update) {
  mkdirSync(dir);
  writeFileSync(join(dir, "skill-drift.json"), manifest);
  for (const name of names) {
    const dest = join(dir, "skills", name);
    if (update) incoming(name, dest);
    else {
      const packaged = join(source, "packages", name + "-upstream", version);
      cpSync(packaged, dest, {
        recursive: true,
        filter: (file) =>
          file !== join(packaged, "package.yaml") &&
          file !== join(packaged, "LICENSE"),
      });
    }
    const star = join(source, "workflow/drift", name, "NORTH_STAR.md");
    writeFileSync(join(dest, "NORTH_STAR.md"), readFileSync(star), {
      flag: "wx",
    });
  }
  for (const { adaptation } of rows) {
    if (!/^packages\/[a-z0-9-]+\/\d+\.\d+\.\d+$/.test(adaptation))
      throw new Error("Expected a versioned candidate path");
    cpSync(join(source, adaptation), join(dir, adaptation), {
      recursive: true,
    });
  }
}

const scratch = mkdtempSync(join(tmpdir(), "ap-superpowers-"));
try {
  const current = join(scratch, "current");
  const before = join(scratch, "before");
  stage(current, repo, Boolean(values.upstream));
  stage(before, values.base ? resolve(values.base) : repo, false);
  const args = [cli, "drift", "--root", current, "--baseline", before];
  if (values.details && !values.json) {
    execFileSync(process.execPath, args, { stdio: "inherit" });
  } else {
    const report = JSON.parse(
      execFileSync(process.execPath, [...args, "--json"], {
        encoding: "utf8",
        maxBuffer: 16 * 1024 * 1024,
      }),
    );
    if (report.some((row) => !row.current))
      throw new Error("Unreadable skill or candidate. Check the pilot inputs.");
    if (values.json) console.log(JSON.stringify(report, null, 2));
    else {
      console.log(
        "Superpowers " +
          version +
          (values.upstream ? " → " + revision : " baseline"),
      );
      console.log("Advisory only. All candidates remain inactive.");
      for (const row of report) {
        console.log(
          "\n" +
            row.skill +
            " · " +
            row.model +
            " · " +
            (row.reasons.join(", ") || "unchanged"),
        );
        if (!row.reasons.length) continue;
        if (row.previousRationale)
          console.log(
            "Previous decision: " + JSON.stringify(row.previousRationale),
          );
        if (row.rationale)
          console.log(
            "Why: " +
              row.rationale.why +
              "\nPreserve: " +
              row.rationale.preserve +
              "\nEvidence: " +
              row.rationale.evidence,
          );
        if (row.unavailable) console.log(row.unavailable);
        for (const change of row.changes)
          console.log(change.status + " " + change.path);
      }
    }
  }
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
