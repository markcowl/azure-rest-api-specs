# Coverage and validation

Pinned source: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`. Discovered 507 ARM projects from 624 repository TypeSpec configurations, including 128 ARM projects outside resource-manager folders.

Primary report: 498 main-bearing projects attempted, 0 failed/timed-out/blocked, and 9 client-only entrypoints skipped by the standard workflow.

Supplemental client-context report: 9 aggregate entrypoints attempted, 0 failed/timed-out/blocked, 0 context diagnostic(s). Combined successful compilation-context coverage: 507/507. Aggregate contexts overlap imported services and are not disjoint API inventories.

The primary report contains 79 raw diagnostics and 79 project-qualified findings in 16 projects. These correspond to 79 distinct authored operation/location/variant identities across primary projects. Source links, stable IDs, report hashes, arithmetic, relative links, and exact discovery reconciliation were checked. Existing suppressions for this rule: 0.

## Commands and outcomes

- `mise exec node@26.13.0 pnpm@12.6.0 -- pnpm --dir eng\tools\typespec-arm-resource-data run check` — passed: build/type-check, lint, formatting, and common-tool regression tests with coverage. One existing runtime-dependent test was skipped; the LRO positive/negative fixture ran.
- `node eng\tools\typespec-validation\cmd\tsv.js --all --dry-run` — passed: 624 repository project configurations discovered. This is inventory discovery, not a claim that full normal TSV validation passed.
- `node eng\tools\typespec-arm-resource-data\cmd\typespec-arm-resource-data.js --rule lro-response-mismatch --source-ref cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5 --tool-source-commit 36d4c122cbb8204791e9a3c21307eabdec8620cc --report-directory Report_20261209_lro-response-mismatch --concurrency 4 --timeout 300` — report generated; per-project outcomes are preserved in the manifest.
- `node documentation\typespec-arm-resource-data\Report_20261209_lro-response-mismatch\client-contexts.mjs` — supplemental report generated using common workers, with 300-second timeout and one 600-second retry for timeouts.
- Released ARM package SHA-512 and installed rule byte comparison — passed; see package-provenance.json.
- Locked package-version-set comparison — passed: no package versions added, removed, or upgraded; one report-tool workspace importer added.
- Same-input API Management recompilation with the pinned source/tool commits — passed: all per-project output hashes were identical, with the full 507-project aggregate inventory retained.
- Final rendering preserves Markdown hard breaks as `<br>` without trailing whitespace, then recomputes project/aggregate hashes and invokes the common report validator.
- Normal all-rule validation, SDK generation, and emitted-API comparison — not run for this read-only diagnostic report. No API inputs changed and emitters were disabled. These checks are required for later service fixes and final enablement.

## Reproduction

Run the primary README command, then client-contexts.mjs, then this finalize.mjs wrapper. The wrappers use the common discovery, compiler-worker, report-generation, and report-validation APIs. Do not mix outputs from different source snapshots or package/tool hashes.

## Limitations

Every discovered configuration was compiled through its main or supplemental client entrypoint; no failed, timed-out, or blocked compilation contexts remain.

This is not an all-version projection audit or proof that unregistered/unrecognized LRO patterns satisfy the policy. Suggested fixes have not been applied to service specs or verified against service runtime contracts.
