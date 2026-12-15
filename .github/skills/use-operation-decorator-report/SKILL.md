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

## Follow-up scripts

The `scripts` directory preserves the December 2026 report recipe. Run with the
same pinned Node and package graph as the primary report. Paths below are
arguments, not instructions to reuse another session's checkout.

| Script                                | Purpose and required inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `verify-operation-toolchain.mjs`      | Positional analysis root, tarball directory, output JSON. Verifies every packed regular file against the installed package. The package list and source commits are snapshot-specific; repin them for another rule revision.                                                                                                                                                                                                                                                                                                                   |
| `operation-rule-followup.mjs`         | `--mode supplement --root <analysis> --report <id> --output <json>` explicitly compiles the manifest's client-only projects. `--mode suppress --root <analysis> --candidate <isolated-source> --report <id> --supplemental <json> --output <inventory>` maps exact diagnostics to parsed operation nodes. Default is dry-run; `--apply` writes only after all files pass preflight. `--rule <name>` selects the rule (`use-operation-decorator` by default, or `model-as-resource`); the inventory records it for the verify/validate scripts. |
| `verify-operation-suppressions.mjs`   | `--root <candidate> --analysis-root <analysis> --inventory <applied-inventory> --output <json>` requires operation-scoped exact-code directives and canonical source equality after removing only the generated directives. This is not emitted API parity evidence.                                                                                                                                                                                                                                                                           |
| `validate-operation-suppressions.mjs` | `--root <candidate> --analysis-root <analysis> --manifest <primary-manifest> --supplemental <json> --inventory <applied-inventory> --output <json>` recompiles every primary/supplemental project with observed findings, requires zero remaining diagnostics or compiler/emitter errors, and compares complete in-memory AutoRest documents for every projected version before/after. It does not rerun projects that had no observed finding.                                                                                                |
| `operation-fix-prototypes.mjs`        | `--root <analysis> --report <output-prefix> --project <Advisor-project> --source-ref <sha>` runs conditional Advisor experiments with read-only compiler overlays. The edits are representative snapshot-specific hypotheses, not a bulk fixer.                                                                                                                                                                                                                                                                                                |
| `finalize-operation-report.mjs`       | `--root <analysis> --artifacts <evidence-directory> --report <id>` validates completed primary/supplemental coverage, hashes and links, then adds a review guide without changing the original generated manifest or aggregate hash. Uses the evidence filenames produced by this recipe.                                                                                                                                                                                                                                                      |

The final validator restores tracked example inputs from the pinned source
before emission; it refuses to overwrite modified inputs by comparing Git blob
hashes. It uses `git archive` and native `tar` rather than refreshing the entire
sparse index, and verifies all extracted bytes again. Example discovery reads
the snapshot's YAML directly and rejects top-level config inheritance; each
worker still performs full compiler configuration resolution before validation.
It also runs the real
`tsp compile` CLI with AutoRest into a disposable output directory and checks those
documents against the in-memory candidate. Both sides use the same output base
and emitter sorting so relative references are compared correctly. Only that
newly allocated output directory is cleaned up; restored source examples remain.

After integrating upstream changes, pass `--comparison-ref <immutable-sha>` to
both source and emitted-document validators. They retain the original report
source separately from the comparison revision; the emitted-document evidence
also records candidate HEAD. This does not bypass exact operation checks or
permit declaration changes.

Compiler configuration is resolved with the same disposable output overrides
as the real CLI, including templates containing `{emitter-output-dir}`.
Custom AutoRest `output-file` templates with leading parent segments are
normalized inside the disposable output folder on both comparison sides;
resolved absolute paths must stay inside that folder, and nested parent traversal
is rejected. Workers record the
validator source hash and any output-file override. This changes artifact
placement, not service source or API shape.
For multi-service aggregators, a custom filename lacking `{service-name}` gets
a service-name prefix on both sides, so same-version services cannot overwrite
one another during the real CLI check.

For the repository suppression-diff CLI, include every owning TypeSpec project,
not just nonoverlapping parent folders: it deliberately excludes nested projects
from a parent's scan. Reconcile all new directive identities against the exact
operation inventory and leave human approval required.

`finalize-operation-suppression-validation.mjs --artifacts <evidence-directory>
--root <candidate> --report-directory <existing-report-directory>
--tool-source-commit <helper-commit>` reconciles the complete affected-consumer
set against both manifests, the exact-operation inventory, source equivalence,
candidate HEAD, and normal suppression checks before writing three supplemental
validation JSON files. Supply `--retry <successful-worker-result.json>` for each
failed original worker that was revalidated after a harness correction. It keeps
those original failed attempts, replaces raw CLI logs with hashes/byte counts,
adds immutable source links, and does not change the original manifest or hashes.

For focused script regressions, set `OPERATION_ANALYSIS_ROOT` to the isolated,
pinned analysis checkout and run
`node --test .github/skills/use-operation-decorator-report/scripts/operation-suppression-scripts.test.mjs`.
The tests use disposable Git fixtures and cover duplicate diagnostics, existing
directives, wrong targets, multi-declaration lines, all-file preflight, and
rejection of accidental API edits.

After applying suppressions, run `tsp format` on every changed `.tsp` file before
source-equivalence and projected-document validation. Keep package/dependency
overrides and all generated report evidence outside the suppression-only diff.
Review the raw validation result: identical documents do not turn an invalid
resource-model hypothesis into an approved API design.

## Reusing verified snapshots

Once suppressions have been verified, retain that snapshot and its evidence.
Do not repeatedly merge target branches, restart scans, or repeat suppression
validation merely because upstream advances. Perform another assessment only
when the user requests it or relevant changed inputs require it. Keep historical
and partial results labeled with their actual revisions and runtime provenance.

For large specification repositories, fetch only required refs and use shallow,
blob-filtered independent clones with sparse paths for the required projects,
imports, and tooling. Never reuse another session's Git storage or checkout.

`scripts/operation-verify-cleared.mjs --root <candidate> --analysis-root <analysis>
--manifest <primary-manifest> --supplemental <client-manifest> --output <evidence>`
provides a lightweight no-emit check of the consumers with observed findings.
Use nonempty, reconciled manifests and require an output record with
`passed: true` and matching expected/completed counts. This checks compiler
errors and remaining selected-rule findings; it is not emitted API parity
evidence or a reason to rerun already accepted verification.
