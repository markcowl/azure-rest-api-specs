# Operation decorator migration report

**321 authored operations in 115 files need review.** The primary scan compiled 371 main-bearing projects; a separate pass compiled all 9 legacy client-only aggregators. Together these cover all 380 discovered ARM projects with no failed or timed-out compilation.

The primary scan reported 321 diagnostic instances and the supplemental pass reported 72. Aggregator imports and multiple diagnostic variants can repeat the same authored operation; the operation count above is deduplicated using parsed declaration locations, not project counts.

## Findings and proposed fixes

[Full primary project index and finding details](README.md) · [Supplemental client-only coverage](CLIENT-COVERAGE.md) · [Concrete fix experiments](FIX-PROTOTYPES.md) · [Machine-readable operation inventory](operation-inventory.json)

Each finding detail retains its exact diagnostic, immutable authored-source link, semantic correlation result, and conditional remediation. Unmatched resource correlations are retained: a route or operation name alone is not proof of the correct resource association.

| Primary instances | Supplemental instances | Diagnostic |
| ---: | ---: | --- |
| 240 | 71 | missing-resource-decorator |
| 9 | 0 | missing-provider-decorator |
| 4 | 1 | invalid-provider-verb |
| 68 | 0 | invalid-operation-type |

Recommended remediation order:

1. **Register the correct resource operation.** For example, [Advisor configuration PUT](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39) can be annotated with `@armResourceCreateOrUpdate(ConfigData)`, and its list operation with `@armResourceList(ConfigData)`, only after confirming the resource model and scope. The experiments clear the lint warning and preserve generated OpenAPI, but ConfigData remains unregistered; this is not a complete resource-model migration.
2. **Register genuine provider operations without changing the verb.** For [Advisor generation-status polling](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L138), `@armResourceCollectionAction` clears the warning with identical projected documents. Provider classification still needs service-owner confirmation. The pinned release does not expose a public `@providerOperation` decorator; do not propose an unavailable decorator as an immediately usable fix.
3. **Correct generic operation metadata.** Use the kind matching the published verb; HEAD requires `operationType: "checkExistence"`. Review every generic decorator on the operation, including one alongside an otherwise valid public decorator.
4. **Review provider verb conflicts as contract decisions.** The rule permits GET/POST provider operations. Do not automatically convert an existing PUT/PATCH/DELETE/HEAD API to GET/POST or relabel a resource operation as provider just to silence lint.

Six representative Advisor edits cleared their target diagnostic with zero compiler/emitter errors, unchanged HTTP fingerprints for 39 authored operations, and identical complete OpenAPI hashes across five versions. A provider-decorated PUT negative control correctly retained a diagnostic. These experiments do not establish resource-registration correctness or SDK equivalence; consult the full conditions in the linked evidence before applying a fix.

## Rule and toolchain provenance

- Source snapshot: [Azure/azure-rest-api-specs 4cc015901d05fa33f72a4c24f0fcd6b1ba441e64](https://github.com/Azure/azure-rest-api-specs/commit/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64).
- Rule PR: [Azure/typespec-azure#5895](https://github.com/Azure/typespec-azure/pull/5895), targeting `release/december-2026`; the exact analyzed implementation is [a679959957692c8dcd7244e9ee177b2fcd9c8603](https://github.com/Azure/typespec-azure/commit/a679959957692c8dcd7244e9ee177b2fcd9c8603).
- Shared report tool: [463089a06815cea83d7f4acf9cecedcccb31af29](https://github.com/markcowl/azure-rest-api-specs/commit/463089a06815cea83d7f4acf9cecedcccb31af29), version 1.6.0.
- The rule was explicitly enabled: ARM `all` now disables it by default. This is measured compiler lint output, not a text search for missing decorators.
- Analysis uses the exact locally packed ARM/Azure.Core 0.75.0 and compatible compiler/HTTP/OpenAPI 1.19.0, REST/versioning/streams 0.89.0. The source snapshot declares ARM 0.74.0/compiler 1.18.0. Analysis-only dependency overrides and lock changes are not service changes and must not enter the suppression PR.
- Source lock SHA-256: `747027dc2897a40a07b85bd4030b8f9a91490a6fdb43c87bc24edd22178f94d6`. Analysis lock SHA-256: `b7e108264a8db553a12f6485bfc793c54a8e8eedca688eb8ab8190c10b574c03`.
- [Package provenance](toolchain-provenance.json) verifies installed package bytes against all eight pinned tarballs and records their hashes and source commits; no mutable preview package was substituted.

## Scope and limitations

The nine default client-only skips are covered by explicit supplemental compilation, not represented as primary successes. Every main-bearing client.tsp was also checked for a direct main.tsp import; none required a separate alternate-entrypoint pass.

Coverage is the pinned rule's implementation scope. Operations deliberately ignored by that implementation, including certain standalone/global and template operations, are not proven theoretically compliant. This is a snapshot assessment, not a claim about later upstream revisions.

A separate suppression-only PR preserves current contracts while owners evaluate migrations. Narrow declaration-level suppressions are debt tracking, not evidence that these conditional fixes have been adopted.

## Reproduction

Use the [shared regeneration skill](https://github.com/markcowl/azure-rest-api-specs/blob/reusable-arm-tools/.github/skills/use-operation-decorator-report/SKILL.md) and its scripts in an isolated checkout of the source snapshot. Restore the report tool from its exact commit above and reproduce the pinned package graph before running. The primary manifest records tool/source hashes and per-project input/output hashes.

```text
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --rule use-operation-decorator --report-directory Report_20261211_use-operation-decorator --source-ref 4cc015901d05fa33f72a4c24f0fcd6b1ba441e64 --tool-source-commit 463089a06815cea83d7f4acf9cecedcccb31af29 --arm-library-package-version 0.75.0 --arm-library-package-sha256 c205b3432beb609eeffbdd650625e094b82bade32288ff3197d4e1a0d91ff76b --arm-library-source-commit a679959957692c8dcd7244e9ee177b2fcd9c8603 --concurrency 4 --timeout 300
```
