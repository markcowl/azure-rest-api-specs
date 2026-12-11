---
name: use-operation-decorator-report
description: Assess ARM use-operation-decorator diagnostics with the shared semantic report tool, propose evidence-backed fixes, and optionally prepare a separate contract-preserving suppression PR.
---

# Operation decorator report

Follow `.github/prompts/generate-arm-linter-rule-report.prompt.md` and the
`typespec-linter-rule-enablement` skill's suppression and publication safeguards.
This skill supplies the rule-specific inputs; it does not relax their coverage,
provenance, isolation, or validation requirements.

## Inputs

- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`.
- Package: `@azure-tools/typespec-azure-resource-manager`.
- Documentation:
  <https://azure.github.io/typespec-azure/docs/libraries/azure-resource-manager/rules/use-operation-decorator/>.
- Correlation: exact semantic operation identity.
- Source: an immutable, freshly fetched `Azure/azure-rest-api-specs` revision.
- Rule source: the exact requested release or PR revision, not an older installed
  rule with the same name.
- Tool: the committed `eng/tools/typespec-arm-resource-data` implementation that
  supports `--rule use-operation-decorator`.

Read the selected rule's implementation, tests, registration, and rulesets before
running. Explicitly enable only this rule: it may be disabled in ARM's `all`
ruleset. Check both a positive and a negative fixture against the actual installed
package, not just a diagnostic-message parser.

## Analysis

Use the shared CLI with `--rule use-operation-decorator`, a unique
`--report-directory`, `--source-ref`, and `--tool-source-commit`. Supply complete
published-package provenance or the local package's version, SHA-256, and source
commit as described in the tool README. Record compiler, HTTP, REST, versioning,
and Azure.Core versions and commits when a compatible alternate toolchain is
necessary. Never substitute a mutable preview without verifying its contents.

Keep all message variants, including multiple diagnostics on one operation.
Retain unknown messages and unresolved operation correlations with their raw
diagnostic and an explicit caveat. Do not infer rule violations from source text,
CSV rows, routes, or the absence of a familiar decorator.

Resource operations and provider operations have different decorator requirements.
HEAD generic resource decorators require `operationType: "checkExistence"`.
GET actions may be legitimate. Provider operations require registration and
GET/POST. Read the pinned implementation for authoritative details rather than
turning these examples into a replacement detector.

Every finding needs an immutable source link, the exact message, operation and
resource evidence, and a concrete conditional remediation. Validate proposed
decorator or operation-type edits in a disposable copy before labeling them
validated fixes. Changing an HTTP verb is a contract decision, not an automatic
fix. Mark unresolved classification or resource selection as requiring review.

## Optional suppression PR

Create this only when explicitly requested. Use a separate source-only branch and
the current control-plane PR template. Apply the full rule code at the narrowest
observed declaration with a specific `Back compat: ` reason describing the
existing operation and behavior being preserved.

Do not change API contracts, decorators, verbs, versions, generated Swagger,
dependencies, project linter settings, or central rulesets in a suppression-only
PR. Do not suppress a confirmed rule bug as legacy API debt. Recompile the final
candidate with this rule explicitly enabled, reconcile all original findings,
format changed `.tsp` files, run suppression checks, and verify API output is
unchanged. Report all blocked, failed, skipped, and timed-out projects separately;
incomplete coverage must never be described as suppressing every repository
violation.
