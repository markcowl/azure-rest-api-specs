# lro-response-mismatch report

## Source, rule, and tool metadata

- Repository: `Azure/azure-rest-api-specs`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Source timestamp: `2026-12-09T17:00:31-05:00`
- Generation timestamp: `2026-12-09T23:06:46.133Z`
- Report ID: `Report_20261209_lro-response-mismatch_client-contexts`
- Source lock SHA-256: `747027dc2897a40a07b85bd4030b8f9a91490a6fdb43c87bc24edd22178f94d6`
- Report-branch lock SHA-256: `6f14a20f3e9bfac7ec26b15208d5f0aa0f5112e95540b0321b7b38493d355466`
- Report tool: `@azure-tools/typespec-arm-resource-data-report@1.5.0`
- Report tool reference commit: `e031a833499cbff6878ebd81c10f44fd1bfb6afc`
- Report tool source ref: `36d4c122cbb8204791e9a3c21307eabdec8620cc` (uncommitted tool changes are represented by the source hash)
- Report tool source SHA-256: `3d38b2d2583a8998fc023a772f9390b580011d108940b8960bd918b29d7cc8ee`
- Node.js: `v26.13.0`
- pnpm: `12.6.0`
- TypeSpec compiler: `@typespec/compiler@1.18.0`
- ARM library: `@azure-tools/typespec-azure-resource-manager@0.74.0`
- Ruleset: `@azure-tools/typespec-azure-rulesets@0.74.0`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Rule documentation: https://azure.github.io/typespec-azure/docs/libraries/azure-resource-manager/rules/lro-response-mismatch
- Rule severity: `warning`
- Enabled by the installed ARM `all` ruleset: `true`
- Rule behavior verification commit: `3ca9cfcd3f84aa567a879c8f018d229a02aef56c`
- Selected rule source commit: `3ca9cfcd3f84aa567a879c8f018d229a02aef56c` (rule-baseline)
- Operation correlation mode: `semantic-operation-identity`
- Linter execution: `selected-rule-only`; configured ruleset validated without running its other rules.
- ARM package provenance: independently verified after evaluation; see [release-byte evidence](../Report_20261209_lro-response-mismatch/package-provenance.json).

## Rule contract

This warning checks registered ARM resource POST actions and PUT/PATCH/DELETE lifecycle operations, plus registered provider POST actions with LRO metadata. PUT/PATCH final results must match the registered resource; DELETE must return void. POST final results must match the 200 body, void for a bodyless/204 response, or the immediate Azure.ResourceManager.ActionAsync Response parameter for 202-only operations. A body-bearing 200 together with 204 is a separate conflict. Named models/scalars compare namespace-qualified names case-sensitively before bidirectional structural assignability. Operations without recognizable LRO metadata/response patterns are skipped by the rule. This is a declaration-graph check, not an all-API-version projection audit.

One finding identifies project + rule + exact authored operation location + qualified operation + verb/path + message variant. Project-qualified counts may repeat shared declarations; raw diagnostic counts are retained separately. Existing TypeSpec suppressions remain honored and are inventoried separately. No specifications, production rulesets, or suppression-gating rules were changed.

## Executive summary

The selected rule emitted 0 diagnostics, retained as 0 findings across 0 affected projects, including any findings captured before a project failed.

Correlation matched 0 findings, partially matched 0, and left 0 unmatched.

| Spec | Findings | Details |
| --- | ---: | --- |

### Diagnostic variants


## Coverage

- Discovered projects: 9
- Attempted projects: 9
- Succeeded with findings: 0
- Succeeded clean: 9
- Zero-resource: 0
- Failed compilation or analysis: 0
- Timed out: 0
- Skipped client-only: 0
- Blocked because the installed toolchain lacks the rule: 0
- Discovered projects not included in this report: 0
- Validation inventory projects missing from report discovery: 0
- Resolved resources: 196
- Resolved operations: 865
- Correlated resource records: 0

Validation inventory found 624 total TypeSpec projects and 9 ARM projects; Git-backed report discovery found 9.

Supplemental evaluation of client-only aggregate entrypoints using the same common isolated compiler workers and selected rule. These contexts import services also represented in the primary report; their diagnostics are context evidence, not additional independent service violations. Input hashes cover the pinned Git subtree. The primary report retains its original skipped-client-only records.

## Affected specs

- None

## Unmatched or partially matched diagnostics

- None

## Failed and timed-out projects

- None

## Zero-resource projects

- None

## Skipped client-only projects

- None

## Machine-readable report

- [Manifest](manifest.json)

## Reproduction

```powershell
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --root . --source-ref cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5 --tool-source-commit 36d4c122cbb8204791e9a3c21307eabdec8620cc --report-directory Report_20261209_lro-response-mismatch_client-contexts --rule @azure-tools/typespec-azure-resource-manager/lro-response-mismatch --timeout 300 --concurrency 4 --resume
```

## Limitations

Every discovered project was assessed; no failed, timed-out, skipped, or blocked projects remain.

Suggested fixes are derived from semantic LRO metadata and HTTP responses, not text-search detection. They have not been applied or validated against service runtime behavior. Preserve shipped contracts and polling headers; conflicting 200/204 responses require owner/policy review. Resource correlations use exact semantic operation identity; provider-only operations can lack resource associations without invalidating the diagnostic. Compilation success does not imply every API version or every LRO is checked.

The generation timestamp is the only intentionally time-varying field in a rerun at the same source, lockfile, tool source, and installed package versions.
