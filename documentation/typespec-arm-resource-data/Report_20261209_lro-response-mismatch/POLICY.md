# Policy, interpretation, and rollout

## What this report changes

This is a report-only branch. No service TypeSpec, generated OpenAPI, central
ruleset, or suppression-gating rules were changed. Per-spec fixes and enablement
PRs are deferred until the report has been reviewed and the user requests them.

The evaluator explicitly enables only
[`@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`](https://azure.github.io/typespec-azure/docs/libraries/azure-resource-manager/rules/lro-response-mismatch).
It retains compiler/library errors and validates the configured rulesets without
executing their unrelated rules. This differs deliberately from ordinary PR
validation: it measures this rule rather than claiming the specs pass every check.

## Enforcement and policy decision

The native rule is a **warning**, enabled in the ARM library's `all` set but
explicitly disabled in the published `resource-manager` profile. The repository
[wrapper](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/eng/typespec-rulesets/index.ts#L18-L29)
does not override that disablement.
[TSV compiles with `warnAsError: true`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/eng/tools/typespec-validation/src/typespec-compiler.ts#L61-L70).
Future enablement therefore introduces a new blocking native TypeSpec check; this
is not merely preserving an already-blocking Swagger check.

No one-to-one original Swagger rule was identified in the installed OpenAPI
validator/rulesets. The related `LroStatusCodesReturnTypeSchema` is an error that
requires schemas for long-running PUT 200/201 responses, not a check of TypeSpec
final-result metadata or namespace-qualified type identity. It is not evidence
that these new TypeSpec diagnostics were already enforced. The native rule has
no staging-only flag. Its
[introduction and tests](https://github.com/Azure/typespec-azure/commit/3ca9cfcd3f84aa567a879c8f018d229a02aef56c)
describe it as a new feature, and its
[release note](https://github.com/Azure/typespec-azure/blob/3ca9cfcd3f84aa567a879c8f018d229a02aef56c/.chronus/changes/arm-post-lro-response-mismatch-2026-03-28-00-40-00.md)
calls the severity a warning.

Policy-owner agreement to promote this to blocking enforcement is still required
before the later enablement PR. Preparing this report does not imply that approval.
Enable only the ARM/resource-manager profile; the data-plane and client-sdk
profiles are not substitutes. Audit ordered, inherited profile composition again
at enablement time, since a later profile or local override can cancel an enable.
The [configuration inventory](configuration-inventory.json) records the current
resolved profiles and explicit rule overrides for every assessed ARM project.

Of the 507 assessed configurations, 505 inherit the central resource-manager
profile. Two additional direct-ARM-import candidates use data-plane/client-sdk
profiles:
[AIAgents](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/ai/data-plane/AIAgents/tspconfig.yaml)
and
[Insights](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/monitor/data-plane/Insights/tspconfig.yaml).
Both compiled with zero registered ARM resources and zero target diagnostics.
Including these conservative discovery candidates is not a recommendation to
enable this ARM rule in the data-plane profile. No assessed configuration has an
explicit enable/disable override for the target rule.

## Interpreting findings and suggested fixes

Every detail page links to the operation in the immutable source snapshot and
shows the authored declaration, observed final result, expected result, HTTP
responses, and suggested correction.

- **POST:** align `FinalResult` with the body-bearing 200 response, `void` for a
  bodyless/204 response, or the immediate `ActionAsync` response parameter for the
  supported 202-only pattern.
- **PUT/PATCH:** align the final result with the exact registered resource type,
  not a structurally similar but differently named model.
- **DELETE:** the final result must be `void`. A body in the initial 202 response
  is separate from the final polling result; do not remove a shipped response body
  merely to correct final-result metadata.
- **Conflicting POST 200-body/204:** verify the actual service contract. If both
  are intentional, treat the finding as a policy/rule review blocker rather than
  deleting a valid response to make the check pass.

Preserve the existing header kind, header intersections, polling options,
final-state-via behavior, and final-location parameters. For example, amend an
existing `FinalResult` argument rather than replacing an entire custom header
expression. The suggested fully qualified type names are semantic identities, not
a demand to change the project's naming style.

These are **suggested fixes, not applied service changes**. Positive/negative
compiler fixtures exercise the rule and prototype the standard-template
POST/PUT/PATCH/DELETE metadata corrections. Each real service fix still needs
runtime-contract confirmation, compilation, emitted-OpenAPI comparison, and
generated-SDK poller review. A change to final-result metadata can intentionally
change SDK return types even when wire operations are unchanged; assess that
impact explicitly rather than calling every fix non-breaking.

See [review blockers](REVIEW-BLOCKERS.md) for two findings where existing response
or typed-polling contracts require service/rule review before choosing a fix.

## Coverage and provenance

The common tool was imported from
[`markcowl/azure-rest-api-specs` at `fcbe8f33`](https://github.com/markcowl/azure-rest-api-specs/tree/fcbe8f33d11edd522fb5777fa607e20180e502a8/eng/tools/typespec-arm-resource-data),
then extended for this rule. Discovery includes inherited ARM profiles and direct
ARM imports outside `resource-manager` folders as well as the standard layout.
The [primary manifest](manifest.json) reconciles this inventory with the repository
validation project's discovery.

The common workflow records client-only aggregate projects as skipped. Their
additional [client-context report](../Report_20261209_lro-response-mismatch_client-contexts/README.md)
uses the same isolated common compiler workers with `client.tsp` as the entrypoint.
It is a separate compilation-context dataset, not additional distinct service
violations, since these aggregates import service projects already counted in the
primary report. See the [reproduction wrapper](client-contexts.mjs).

The report uses the source snapshot's compiler and ARM package versions, not an
unreleased rule or a dependency upgrade. The report-tool integration adds one
workspace importer. Package version sets are unchanged; the pnpm-generated lock
also records CFS mirror resolution metadata. See
[package provenance](package-provenance.json) for the release integrity and
installed-rule byte verification.

There are no authored suppressions naming this rule in tracked specification
TypeSpec at the pinned source snapshot; the exact inventory is recorded in
[configuration-inventory.json](configuration-inventory.json). Existing unrelated
suppressions are preserved.

Clean compilation is not proof of every API version or LRO being checked. The rule
examines the authored declaration graph and recognized registered operations with
available LRO metadata. The rule's
[implementation](https://github.com/Azure/typespec-azure/blob/3ca9cfcd3f84aa567a879c8f018d229a02aef56c/packages/typespec-azure-resource-manager/src/rules/lro-response-mismatch.ts)
skips unrecognized POST patterns and operations without final-result metadata.
Failures, timeouts, and any unresolved coverage limitations remain visible.

## Deferred rollout

1. Review the report and confirm service contracts and policy exceptions.
2. On the user's subsequent request, prepare independent per-spec fix PRs, keeping
   API/SDK impact explicit and rule-bug candidates separate.
3. After those fixes are approved and merged, rerun against the then-current
   `main`. Resolve every remaining diagnostic or genuine rule blocker.
4. With policy-owner agreement, enable the fully qualified rule in the central
   `resource-manager` override, preserving inherited profiles and other settings.
5. Add the same full ID to the
   [TypeSpec suppression review ruleset](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/eng/tools/typespec-suppressions/check-rules.json).
   It is absent there today; do not add it in this report branch.
6. Validate the final enablement candidate with normal all-project TypeSpec
   validation, profile-composition checks, and TypeSpec suppression checks.
   Suppressions, if ultimately justified for legacy behavior, must be narrow,
   owner-reviewed, and explain the preserved contract; they are not automatic fixes.
