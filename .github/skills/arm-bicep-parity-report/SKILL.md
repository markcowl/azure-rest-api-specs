---
name: arm-bicep-parity-report
description: "Take a new snapshot of the TypeSpec ↔ Bicep parity report: compare resolveArmResources metadata for azure-rest-api-specs TypeSpec projects with bicep-types-az generated types, diagnose each difference, and publish the report, history and dashboard. Use for 'bicep parity report', 'refresh the bicep parity snapshot', or tracking TypeSpec metadata fixes needed for Bicep."
---

# ARM TypeSpec ↔ Bicep parity report

Follow [`.github/prompts/generate-arm-bicep-parity-report.prompt.md`](../../prompts/generate-arm-bicep-parity-report.prompt.md).
The tool is [`eng/tools/typespec-bicep-parity`](../../../eng/tools/typespec-bicep-parity/README.md).

## Rules

- This is an assessment. Do not edit specs or change the tool's categories while taking a snapshot.
  Fix tool bugs in a separate commit on the shared tools branch, then regenerate.
- Pin every link to the commits in `manifest.json`. Every issue must link to its TypeSpec project,
  its primary TypeSpec source, and its Bicep folder.
- Report style: an executive summary that links to detail pages, narrow tables, no truncated text,
  a source link for every finding, sizes instead of time estimates. The only dates are the burndown plan's
  (`burndown.md`), from its stated assumptions; keep its baseline (`burndown-plan.json`) unless asked to re-plan.
- Use the user's configured npm registry for installs.

## Quick run

```powershell
node eng/tools/typespec-bicep-parity/cmd/typespec-bicep-parity.js all `
  --bicep <bicep-types-az> --specs <azure-rest-api-specs> --work <work> `
  --out <report-branch>\Report_<yyyyMMdd>_arm-bicep-parity --date <yyyy-MM-dd> `
  --history <report-branch>\history.csv --lint <categories.json>
```

Stages are `inventory`, `extract` (resumable; `--force` to redo), `compare`, `report` and `all`.
Re-run only `report` after changing report or diagnosis code.

## Checks before publishing

1. The `breakdown.md` total equals the number of `types.json` files under `generated/`.
2. Every `specs/*.md` link resolves.
3. Spot-check one issue per fix type and per verdict against the linked TypeSpec source.
4. Library bugs and design gaps have tracking issues in `defaultTracking` (`src/diagnose.ts`).
5. `poro-gaps.md` has few or no *unexplained* gaps; investigate each before publishing.
6. Compare the totals with the previous row in `history.csv`. Explain any fix type that changed by more than 20%.
