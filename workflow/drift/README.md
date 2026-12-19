# Review upstream skill changes

This pilot compares [Superpowers 7.0.2](https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7)
with [7.1.0](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195).
The comparison uses the full upstream trees plus local statements of intent.
The [manifest](skill-drift.json) records four inactive Claude Code experiments.
Its reviewed values are comparison snapshots only. They confer no approval to
ship a candidate. The three North Stars are companion proposals for review,
not statements by the upstream authors.

## Reproduce the report

Use Node 24, Git and npm. From the companion repository root, choose unused
directories for the two read-only inputs. This PowerShell example fetches
pinned commits and installs the AP runtime dependencies with scripts disabled.

```powershell
$ap = Join-Path $env:TEMP ("ap-" + [guid]::NewGuid())
$up = Join-Path $env:TEMP ("sp-" + [guid]::NewGuid())
git init -q $ap
git -C $ap fetch --depth 1 https://github.com/guisam/Agent-Profiles.git 2de3c7b1a190ad0a052c4ab9f90ce16d03d5b646
git -C $ap checkout --detach FETCH_HEAD
npm ci --prefix $ap --omit=dev --ignore-scripts --no-audit --no-fund
git init -q $up
git -C $up fetch --depth 1 https://github.com/obra/superpowers.git (Get-Content workflow/drift/upstream.txt)
npm run drift -- --ap $ap
npm run drift -- --ap $ap --upstream $up
npm run drift -- --ap $ap --upstream $up --details
```

The first run checks the local baseline. The second lists files and affected
models. The third includes verified excerpts. Use `node workflow/drift/report.mjs`
with the same flags and `--json` for machine-readable output. Keep excerpts
local when working with private material. Reuse the two directories for
subsequent runs. The runner removes its own temporary comparison trees.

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
this pilot. It measures two models in one client. Cross-client evidence is
still needed.

For the next release, change [upstream.txt](upstream.txt) to a full upstream
commit and fetch it into the same upstream repository. The advisory
[workflow](../../.github/workflows/skill-drift.yml) posts filenames and
rationales in the Actions summary. For edits to a candidate or local intent,
pass `--base <clean-companion-checkout>` pointing at the previously reviewed
trees to recover excerpts. Without matching bytes the report still names
changes from the saved file index.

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
