---
name: arm-action-attachment-report
description: Scan Azure REST API specs main for ARM POST actions attached to ancestor resources and publish source-linked recommendations with the shared ARM reporting tools.
---

# ARM action attachment report

Use the common workflow in
`.github/prompts/generate-arm-linter-rule-report.prompt.md` and the
`eng/tools/typespec-arm-resource-data` scanner.

1. Fetch `Azure/azure-rest-api-specs` main and create an isolated worktree at the
   exact source commit. Materialize the shared tool from `reusable-arm-tools`
   without replacing the source snapshot's manifests. Include all compiler
   inputs; sparse checkouts must materialize referenced legacy Swagger JSON.
2. Obtain a built ARM package containing
   `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
   from `Azure/typespec-azure` targeting `release/december-2026`. Record the
   implementation commit, package version, and tarball SHA-256. Install using
   the CFS registry, with the source snapshot's Node and pnpm versions through
   mise. Ensure both the repository root and report tool resolve the same ARM
   package.
3. Run the report tool's checks and compiler-backed action attachment fixture.
   The positive fixture has a POST action on an ancestor with extra child
   `type/{name}` pairs; the negative fixture has a correctly attached action.
4. Run the scanner with only this rule enabled:

   ```text
   node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --rule arm-resource-action-attachment --source-ref <source-sha> --tool-source-commit <tool-sha> --report-directory Report_<UTC-date>_arm-resource-action-attachment --concurrency 4 --timeout 300 --arm-library-package-version <version> --arm-library-package-sha256 <sha256> --arm-library-source-commit <rule-sha>
   ```

5. Account for every discovered project, failed compile, timeout, skipped legacy
   entrypoint, and inventory discrepancy. A failed or skipped project is not
   clean. Use `--resume` only with identical source, tool, dependencies, and
   provenance.
6. Publish a narrow summary linking per-spec findings. Every finding must link
   to immutable source lines, retain the exact diagnostic and full operation
   path, identify the current registered owner and terminal child path, and
   recommend: correct the route if wrong, or register/attach to the terminal
   child resource, creating intermediate resources if needed. Prefer keeping
   published wire routes intact. Recommendations are not validated service
   fixes.
7. Compare with the Bicep parity report's "Action attached to an ancestor
   resource" candidates. Download its `manifest.json`, `poro-gaps.json`, and
   `findings.json` into a local directory and run:

   ```text
   node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --report-directory <report> --bicep-parity <local-bicep-report-dir> --bicep-parity-url https://github.com/<owner>/<repo>/blob/<commit>/<Bicep-report-dir>
   ```

   This adds summary statistics to the executive summary, a **Bicep parity**
   block to every finding, and a section explaining each unreported candidate.
   Every unreported candidate and rule-only finding must have a non-`unexplained`
   reason. Rerun it after any regeneration; a plain rerun recompiles enriched
   projects instead of reusing them.

The rule uses `resolveArmResources` and inspects registered POST actions only.
Fixed singleton `literal/literal` pairs, unrelated routes, other verbs, and
provider/collection actions are not covered. Do not equate its findings with all
57 ancestor-action candidates in the original Bicep parity report.

Keep the tools, this regeneration skill, and its prompt on `reusable-arm-tools`.
Keep generated reports on an independent report branch; do not modify service
specifications as part of this assessment.
