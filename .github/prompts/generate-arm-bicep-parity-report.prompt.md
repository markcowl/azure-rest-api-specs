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
| Report branch | `users/<login>/bicep-parity/report-<yyyyMMdd>` in the user's fork |
| History file | `documentation/typespec-bicep-parity/history.csv` on the `bicep-parity-reports` branch |
| Concurrency / timeout | 8 / 600 seconds |
| Lint report | the latest `provider-or-resource-operation` report `categories.json` (generate one with the shared lint tooling if none matches the specs commit) |

## Steps

1. Create a worktree of azure-rest-api-specs at the specs commit, and run `npx pnpm install` using the
   user's configured npm registry. Create or update the bicep-types-az clone.
2. Run the tool:
   `node eng/tools/typespec-bicep-parity/cmd/typespec-bicep-parity.js all --bicep <bicep> --specs <specs> --work <work> --out <report> --date <yyyy-MM-dd> --history <history.csv> --lint <categories.json>`.
3. Count extract failures (`extract/*.json` with `error`). Retry them once with
   `extract --filter <dir> --force --timeout 1200`, then run `report` again.
4. Sanity-check the results:
   - Compare the README totals (specs, issues, PORO relation counts, ready folders/pairs) and `burndown.csv` with the
     previous snapshot. Investigate any fix type that changed by more than 20% before publishing.
   - Spot-check at least one issue for each fix type: the source links resolve to the declaration,
     the registration details (segment, key, parent) match the model, and no text is truncated.
5. Commit the report directory and `history.csv` to the report branch, removing files from earlier
   snapshot layouts. Copy `dashboard/` to the dashboard location. Record the bicep-types-az, specs,
   and tool commits, all of which are in `manifest.json`.
6. Publish a short summary:
   - The number of specs needing TypeSpec changes, the issue count, and the complexity mix.
   - The PORO relation counts (fixed / related / rule gap / Bicep-specific), ready-now folders and pairs, and the blockers.
   - The burndown delta.
   - Links to the README, the fix guide, and the dashboard.
