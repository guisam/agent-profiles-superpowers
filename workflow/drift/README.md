# Review upstream skill changes

This installation compares [Superpowers 7.0.2](https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7)
with [7.1.0](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195).
The comparison uses the full upstream trees plus local statements of intent.
The [manifest](skill-drift.json) records four inactive Claude Code experiments.
Its reviewed values are comparison snapshots only. They confer no approval to
ship a candidate. The [brainstorming specification](brainstorming/SPECIFICATION.md) and two
other specifications describe companion requirements. Upstream authors have
not been asked to endorse them.

## Brainstorming review

The three review targets use `SPECIFICATION.md`. The migration recalculates
path-dependent fingerprints using the previously reviewed bytes from commit
`2b509b9`. The file content hashes and candidate decisions are unchanged.
Expect `specification changed` for brainstorming until independent review.
An older checkout passed to `--base` can still use the previous filename.

Run `npm run verify:brainstorming` after installation to check the 14 requirement
mappings with the pinned CLI. This also runs during `npm test`.
Use the [manual scenarios](brainstorming/acceptance.md) to assess actual
behavior before accepting an implementation.

## Run a review

Use Node.js 24, Git and npm. Start from a clean clone or skip the first two
commands if you already have the companion. Review the lockfile before installation.

```sh
git clone https://github.com/guisam/agent-profiles-superpowers.git
cd agent-profiles-superpowers
npm ci --ignore-scripts
npm run drift
npm run drift:upstream
```

The private companion tooling is version 0.2.2. Run npm ci again when upgrading
from the pilot. It installs Agent Profiles 0.90.0 locally. No separate AP checkout,
global install, signing key, model account or configuration migration is needed.

- **Local baseline.** After installation, `npm run drift` works offline.
- **Pinned comparison.** `npm run drift:upstream` fetches only the commit in
  [upstream.txt](upstream.txt) from obra/superpowers into a temporary bare
  Git repository. It reads file contents without running upstream scripts.
  Nothing follows the latest release automatically.
- **Inspect changes.** Use `npm run drift:upstream -- --details` for excerpts
  or `npm run --silent drift:upstream -- --json` for JSON. Keep excerpts local
  when reviewing private material. Temporary trees are removed on exit.
- **Offline comparison.** Use `npm run drift -- --upstream <local-repository>`
  with an existing Git repository containing the pinned commit. Developers
  can still add `--ap <AP-source-checkout>` to test a source build.
- **GitHub.** Open Actions → Skill adaptation review → Summary for a relevant
  pull request, main push or manual run. Drift is advisory. A successful run
  means the comparison completed. Read the affected rows before deciding.

The baseline strips only the companion wrapper files `package.yaml` and
`LICENSE` from the original packages. It reads the incoming Git blobs directly
to avoid Windows line-ending conversions. Candidate hashes include their
entire package. No package, model selection, frozen evaluation or approval
changes. The private npm package versions the pilot tooling only.

## Decide what to review

- **Brainstorming, Sonnet.** Reconsider when a small fix needs a design
  document and whether an obvious one-file request needs clarification.
  Review the visual companion changes too. Keep this rejected trial inactive.
- **Systematic debugging, Sonnet.** Inspect resource examples as well as the
  main text. Check the corrected phase reference and temporary-directory
  boundary example. The candidate has no behavioral trial.
- **TDD, Sonnet and Opus.** Both are unchanged controls for this release.
  Their [prior findings](../../FINDINGS.md) remain model-specific.

The retired sequencing experiment and unpublished local variants are outside
this installation. It measures two models in one client. Cross-client evidence is
still needed.

For the next release, change [upstream.txt](upstream.txt) to a full upstream
commit and run `npm run drift:upstream`. The advisory
[workflow](../../.github/workflows/skill-drift.yml) posts filenames and
rationales in the Actions summary. For edits to a candidate or local intent,
pass `--base <clean-companion-checkout>` pointing at the previously reviewed
trees to recover excerpts. Without matching bytes the report still names
changes from the saved file index.

Security flags are prompts for review. Inspect removed code, external resources
and dependencies outside the tracked trees. For example, the 7.1.0 update
changes the test server lockfile outside the three skills. Check registry
origins and integrity independently. A clean report cannot prove safety.

Review the actual differences and the prior reason before changing a baseline.
If updating the upstream default, prepare a separate versioned package, update
the version in the runner and check provenance first. Compare the resulting
JSON and copy only approved rows' `current` values into `reviewed`. Review
manifest deletions in Git. Never refresh snapshots just to clear a warning.

## Record a maintainer trial

Before reading expected results, have a reviewer use Git alone for one task
and the report for another comparable change. Reverse the order for the next
reviewer. Use [the tracking issue](https://github.com/guisam/Agent-Profiles/issues/138)
to record sanitized outcomes. Keep setup, triage and maintenance separate.

| Trial | Setup | Time to correct model and reason | Missed / unrelated | Baseline upkeep | Used again? |
| --- | --- | --- | --- | --- | --- |
| Scoped Git diff | | | | | |
| Drift report | | | | | |

Aim for setup under five minutes and correct triage under one minute with no
missed changes or unrelated alerts. Stop before hosting if manual review is
equally useful or baseline upkeep consumes the savings.
