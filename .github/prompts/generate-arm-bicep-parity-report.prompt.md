---
mode: agent
---

Generate a dated TypeSpec ↔ Bicep type parity snapshot with the
`eng/tools/typespec-bicep-parity` tool. Publish it on a report branch, and update the burndown history
and the dashboard.

This is an assessment task. Do not edit service specs or the tool's categories while taking a
snapshot. If a finding looks like a false positive, record it under "Known tool limitations" in
`analysis.md` and open a follow-up instead.

## Inputs and defaults

| Input | Default |
| --- | --- |
| Bicep repository | `Azure/bicep-types-az` at latest `main` |
| Specs commit | the azure-rest-api-specs commit recorded in bicep-types-az's latest generation (see `generated/**/log.out` or the generation PR). Use `upstream/main` only for a "forward-looking" snapshot. |
| Report ID | `Report_<UTC yyyyMMdd>_arm-bicep-parity` |
| Report branch | `users/<login>/bicep-parity/report-<yyyyMMdd>` in the user's fork |
| History file | `documentation/typespec-bicep-parity/history.csv` on the `bicep-parity-reports` branch |
| Concurrency / timeout | 8 / 600 seconds |

## Steps

1. Create a worktree of azure-rest-api-specs at the specs commit, and run `npx pnpm install` using the
   user's configured npm registry. Create or update the bicep-types-az clone.
2. Run the tool:
   `node eng/tools/typespec-bicep-parity/cmd/typespec-bicep-parity.js all --bicep <bicep> --specs <specs> --work <work> --out <report> --date <yyyy-MM-dd> --history <history.csv>`.
3. Count extract failures (`extract/*.json` with `error`). Retry them once with
   `extract --filter <dir> --force --timeout 1200`, then run `report` again.
4. Sanity-check the results:
   - Compare the totals in `metrics.json` with the previous snapshot.
   - Investigate any category that changed by more than 20% before publishing.
5. Write `analysis.md` from the previous snapshot's template:
   - Answer Q1–Q6 with numbers.
   - List blockers and the ranked issue list, and note deltas since the last snapshot.
   - Link to `README.md`, `issues.md`, `patterns.md`, and the per-spec pages rather than duplicating
     them.
6. Commit the report and `history.csv` to the report branch, and copy `dashboard/` to the
   `gh-pages`/dashboard location. Record the bicep-types-az commit, the specs commit, and the tool
   commit, all of which are in `manifest.json`.
7. Publish a short summary:
   - Headline coverage and blocker counts.
   - Burndown delta.
   - Links to the README, analysis, and dashboard.
