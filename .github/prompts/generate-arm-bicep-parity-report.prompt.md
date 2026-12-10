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
