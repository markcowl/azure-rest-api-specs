---
mode: agent
---

Generate a dated TypeSpec ↔ Bicep type parity snapshot with the
`eng/tools/typespec-bicep-parity` tool. Publish it on a report branch, and update the burndown history
and the dashboard.

This is an assessment task. Do not edit service specs or the tool's categories while taking a
snapshot. If a finding looks like a false positive, record it in `methodology.md` under
known limitations and open a follow-up for the tool instead.

## Inputs and defaults

| Input | Default |
| --- | --- |
| Bicep repository | `Azure/bicep-types-az` at latest `main` |
| Specs commit | the azure-rest-api-specs commit recorded in bicep-types-az's latest generation (see `generated/**/log.out` or the generation PR). Use `upstream/main` only for a "forward-looking" snapshot. |
| Report ID | `Report_<UTC yyyyMMdd>_arm-bicep-parity` |
| Report branch | `bicep-parity-report` in the user's fork (one directory per snapshot) |
| History file | `history.csv` at the root of the `bicep-parity-report` branch |
| Concurrency / timeout | 8 / 600 seconds |
| Lint report | the latest `provider-or-resource-operation` report `categories.json` (generate one with the shared lint tooling if none matches the specs commit) |

## Steps

1. Create or update the checkouts: azure-rest-api-specs at the specs commit (its dependencies are installed by the
   script, using the npm registry configured on the machine), bicep-types-az at `main`, and the report branch.
2. Make sure the PORO lint report matches the specs commit (see [Refreshing the PORO lint report](#refreshing-the-poro-lint-report)).
   `check` warns when it does not.
3. Run the whole snapshot:
   `pwsh eng/tools/typespec-bicep-parity/scripts/refresh.ps1 -Specs <specs> -Bicep <bicep> -Work <work> -ReportBranch <report-branch> -Lint <categories.json> [-UpdateRepos]`.
   It reruns cached extracts when the specs commit changed, retries failed extracts once with a 1200-second timeout,
   writes `Report_<yyyyMMdd>_arm-bicep-parity`, appends `history.csv`, and runs `check`, which fails on a breakdown
   total that does not match bicep-types-az, a broken link, or a missing history row. Resolve every `check` warning
   before publishing.
4. Sanity-check the results:
   - Compare the README totals (specs, issues, PORO relation counts, ready folders/pairs) and `burndown.csv` with the
     previous snapshot. Investigate any fix type that changed by more than 20% before publishing.
   - Spot-check at least one issue for each fix type and each verdict: the TypeSpec project link and the
     source link resolve to the declaration, the registration details (segment, key, parent) match the model,
     and no text is truncated.
   - Re-verify each library-bug verdict against its tracking issue (`defaultTracking` in `src/diagnose.ts`).
     File new issues in Azure/typespec-azure for untracked library bugs and design gaps following
     [the issue-filing reference](../skills/arm-bicep-parity-report/references/issue-filing.md), then add each to
     `defaultTracking` and `trackingTitles` in `src/diagnose.ts`, commit the tool change, and rerun `report`.
   - Review `poro-gaps.md`: spot-check one operation per silence reason against the PORO rule source. An
     *unexplained* gap usually means the extract missed an ARM operation decorator or the join failed; fix the tool
     before reporting it as a rule gap.
5. Publish with `refresh.ps1 -Publish` (or commit the report directory, `history.csv` and `burndown-plan.json` to the
   report branch yourself), removing files from earlier snapshot layouts. Copy `dashboard/` to the dashboard location. Record the bicep-types-az, specs,
   and tool commits, all of which are in `manifest.json`.
6. Publish a short summary:
   - The number of specs needing TypeSpec changes, the issue count, and the size mix. Give dates only from the burndown
     plan (`burndown.md`), with its assumptions; do not make other time estimates.
   - The verdict counts, the PORO relation counts (fixed / related / rule gap / Bicep-specific), ready-now folders
     and pairs, and the needs-consultation lists (breaking change, library, service team).
   - The PORO coverage gaps by silence reason, with the proposed rule changes.
   - The burndown delta: specs remaining per bucket against the baseline in `burndown-plan.json`. Keep the baseline;
     pass `--replan` only when the user asks to re-plan.
   - Links to the README, the breakdown, the fix guide, and the dashboard.

## Refreshing the PORO lint report

The PORO join needs a `provider-or-resource-operation` report (`categories.json`) for the same specs commit.
Generate one with [`generate-arm-linter-rule-report.prompt.md`](generate-arm-linter-rule-report.prompt.md):

- `RULE_CODE`: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- `RULE_SOURCE_REF`: the rule's source commit. Until the rule ships, use the head of
  [Azure/typespec-azure#6221](https://github.com/Azure/typespec-azure/pull/6221) built as a local package, and record
  it as the ARM library provenance (the 2026-12-08 run used `7258d2c4b20b3213437edb14b42803dd32398a11`).
- `SOURCE_REF`: the specs commit of this snapshot.

Pass its `categories.json` with `-Lint`. When the rule changes (for example to close gaps listed in `poro-gaps.md`),
regenerate the lint report and the parity report together so the coverage-gap counts reflect the new rule.

## Unreleased ARM library and new rules

To evaluate ARM library changes before they are released (for example new linter rules that are disabled by default):

1. Identify the rules from the PRs the user names: rules a PR adds (new `src/rules/*.ts`) and existing rules it
   corrects. Do not add rules the PRs don't touch.
2. Make dedicated clones (never worktrees): azure-rest-api-specs at the snapshot commit, and typespec-azure at the
   branch with the changes. Install the specs dependencies (CFS registry), then
   `pwsh eng/tools/typespec-bicep-parity/scripts/install-arm-build.ps1 -TypeSpecAzure <typespec-azure> -Specs <specs>`.
   The specs checkout's compiler must be the version the typespec-azure branch's `core` submodule targets.
3. Build a library baseline: install the released package over the build (`npm pack` it from the CFS registry and copy
   `dist`, `lib` and `package.json` into the installed package directory), run `extract` into a separate `-Work`
   without rules, run `report` into a scratch directory with the same `--lint`, then reinstall the build.
   Run `refresh.ps1` with a new `-Work`, `-Rules <rule,...>`, `-ArmLibrary "<version> (<branch> @ <sha>)"`,
   `-ArmLibraryCommit <sha>` and `-LibraryBaseline <scratch report>`; `changes.md` then separates the library's effect
   from the change since the previous snapshot. The PORO lint report can be regenerated against the same install so `lint-correlation.md`
   and `poro-gaps.md` use the new rule (see *Refreshing the PORO lint report*).
4. Review `rules.md`: encoding issues each rule flags, the zero-resource specs, encoding issues no rule flags (candidate
   rule changes), and findings with no parity issue (spot-check a few for false positives).
5. Copy the PORO lint run's `categories.json` and `manifest.json` into the report's `poro-lint/` directory.
6. Add the report to the branch root `README.md` index with a brief description, including the library build, and
   an at-a-glance table (previous snapshot, released library, new build).
7. The lint tool calls `pnpm`; if the global pnpm can't switch to the version the specs repo pins, put a `pnpm.cmd` shim
   first on `PATH` that sets the CFS registry (`pnpm_config_registry`) and runs `npx -y pnpm@<pinned version> %*`.
   If `pnpm-lock.yaml` changes, restore it before continuing.