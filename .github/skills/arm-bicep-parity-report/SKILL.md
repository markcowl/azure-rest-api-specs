---
name: arm-bicep-parity-report
description: "Take a new snapshot of the TypeSpec ↔ Bicep parity report: compare resolveArmResources metadata for azure-rest-api-specs TypeSpec projects with bicep-types-az generated types, diagnose each difference, and publish the report, burndown plan, history and dashboard. Use for 'bicep parity report', 'refresh the bicep parity snapshot', 'update the bicep burndown', or tracking TypeSpec metadata fixes needed for Bicep."
---

# ARM TypeSpec ↔ Bicep parity report

Follow [`.github/prompts/generate-arm-bicep-parity-report.prompt.md`](../../prompts/generate-arm-bicep-parity-report.prompt.md).
The tool is [`eng/tools/typespec-bicep-parity`](../../../eng/tools/typespec-bicep-parity/README.md).

## Rules

- This is an assessment. Do not edit specs or change the tool's categories while taking a snapshot.
  Fix tool bugs in a separate commit on the shared tools branch, then regenerate.
- Keep tools, prompts and this skill on the shared tools branch (`reusable-arm-tools`); the report itself goes on
  the report branch (`bicep-parity-report`).
- Pin every link to the commits in `manifest.json`. Every issue must link to its TypeSpec project,
  its primary TypeSpec source, and its Bicep folder.
- Report style: an executive summary that links to detail pages, narrow tables, no truncated text,
  a source link for every finding, sizes instead of time estimates. The only dates are the burndown plan's
  (`burndown.md`), from its stated assumptions; keep its baseline (`burndown-plan.json`) unless asked to re-plan.
- Use the npm registry configured on the machine for installs.

## Refresh

1. Make sure the PORO lint report (`categories.json`) is for the same specs commit; otherwise regenerate it
   (prompt section *Refreshing the PORO lint report*).
2. Run:

   ```powershell
   pwsh eng/tools/typespec-bicep-parity/scripts/refresh.ps1 `
     -Specs <azure-rest-api-specs> -Bicep <bicep-types-az> -Work <work> `
     -ReportBranch <report-branch checkout> -Lint <categories.json> -UpdateRepos
   ```

   Add `-Date yyyy-MM-dd` to name a snapshot, `-Replan` / `-PlanStart` only when asked to re-plan.
   To correlate ARM linter rules, pass `-Rules <rule,...>` with exactly the rules the user names (or the rules the
   named PRs add or correct; never guess). For an unreleased ARM library, use a dedicated specs clone and
   `scripts/install-arm-build.ps1` first, then pass `-ArmLibrary` and `-ArmLibraryCommit` (prompt section
   *Unreleased ARM library and new rules*).
   Each snapshot is its own `Report_<yyyyMMdd>_arm-bicep-parity` directory; keep earlier ones side by side and update
   the branch root `README.md` index (one line per report with a brief description).
3. Resolve every `check` warning (extract failures, lint commit mismatch, unexplained PORO gaps, untracked
   library/design issues). File untracked issues with [references/issue-filing.md](references/issue-filing.md).
4. Do the manual review in the prompt (spot checks, 20% deltas), then rerun with `-Publish`.
5. Reply with the summary the prompt describes, linking the README, breakdown, burndown and dashboard.

Individual stages (`inventory`, `extract`, `compare`, `report`, `check`) can be run with
`node eng/tools/typespec-bicep-parity/cmd/typespec-bicep-parity.js <stage> ...`; rerun only `report` and `check`
after changing report or diagnosis code.
