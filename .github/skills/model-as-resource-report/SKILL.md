---
name: model-as-resource-report
description: Assess ARM model-as-resource diagnostics with the shared semantic report tool and prepare evidence-backed, contract-preserving remediation guidance.
---

# Model-as-resource report

Follow `.github/prompts/generate-arm-linter-rule-report.prompt.md` and the
`typespec-linter-rule-enablement` skill's suppression and publication safeguards.
This is an assessment workflow; it does not authorize edits to service specs.

## Inputs

- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`.
- Package: `@azure-tools/typespec-azure-resource-manager`.
- Documentation:
  <https://azure.github.io/typespec-azure/docs/libraries/azure-resource-manager/rules/model-as-resource/>.
- Correlation: exact semantic `Operation` identity.
- Rule source: resolve and record the exact commit on
  `Azure/typespec-azure:release/december-2026`; do not substitute `main` or an older package.
- Tool: the committed `eng/tools/typespec-arm-resource-data` implementation that supports
  `--rule model-as-resource`.
- Spec source: an immutable, freshly fetched `Azure/azure-rest-api-specs` revision.

Before scanning, inspect the target release branch's rule implementation, tests, registration,
ruleset behavior, and changelog. Confirm the rule's actual diagnostic severity and exact
message, then validate one positive and one negative fixture against the package built from that
same source. Explicitly enable only this rule; it may be disabled in ARM's `all` ruleset.
The positive fixture must return a real ARM resource model, such as `ProxyResource` with
`ResourceNameParameter`, not only a plain model with `id`, `name`, and `type` properties.

## Diagnostic and recommendation contract

The rule reports GET, PUT, PATCH, and DELETE operations whose route and response shape appear
resource-like but which are not associated with an appropriate ARM resource-operation decorator
or standard template. A GET diagnostic recommends either `@armResourceRead` or
`@armResourceList`; the rule's exact message distinguishes them. Other expected mappings are:

| Verb                | Suggested decorator          |
| ------------------- | ---------------------------- |
| GET instance read   | `@armResourceRead`           |
| GET collection list | `@armResourceList`           |
| PUT                 | `@armResourceCreateOrUpdate` |
| PATCH               | `@armResourceUpdate`         |
| DELETE              | `@armResourceDelete`         |

Use the shared CLI with `--rule model-as-resource`, a unique
`--report-directory`, `--source-ref`, and `--tool-source-commit`. Record the exact rule source
commit and package version/hash as local package provenance when no published package contains
the rule. Keep compiler, HTTP, REST, versioning, and Azure.Core versions and commits together
when an alternate compatible toolchain is necessary.

## Analysis safeguards

- Keep every diagnostic, including multiple diagnostics on one operation. Unknown message
  variants remain raw and unmatched; do not infer violations from routes, CSV rows, or missing
  resolver associations.
- Correlate only the diagnostic's exact semantic `Operation` target. A route or operation-name
  similarity is not evidence of identity. Preserve findings with no resolved resource association.
- Include immutable source links, exact diagnostic text, operation verb/path, resolved resource
  evidence when available, and a conditional fix recommendation for every finding.
- Confirm intended API semantics before applying a resource decorator. Route/response similarity
  is heuristic and does not establish that an action is incorrectly modeled.
- Recommend the matching decorator with the exact appropriate registered resource model, or a
  corresponding standard ARM resource-operation template, only when resource semantics are
  intended. Otherwise keep the action/resource classification question open for review.
- Do not change HTTP verbs, API versions, route shape, request/response contracts, generated
  Swagger, project linter settings, or central rulesets as an automatic fix.
- Avoid recommending spec fixes that are breaking changes (for example adding `type` to a
  response model or changing a base model) unless the user specifically authorizes them. Default
  to non-breaking remediations: a linter change, a narrow suppression, or a non-breaking
  decorator/template edit with verified identical output.
- Proposed edits are not validated fixes unless a disposable candidate is compiled and its API
  output is verified unchanged.
- Report skipped, blocked, failed, and timed-out projects separately. Incomplete coverage must
  not be described as a clean repository-wide result.

Do not create a suppression or remediation PR unless explicitly requested. If later requested,
use a separate source-only branch and the current repository PR template; preserve API contracts
and suppress only confirmed legacy debt at the narrowest declaration.

## Follow-up evidence

The original Bicep-parity gap report counts 23 resource groups containing 54 operation routes,
not 23 individual diagnostics. Compare it only after collecting real rule diagnostics:

```powershell
node .github/skills/model-as-resource-report/scripts/compare-bicep-gaps.ts <analysis-root> <manifest.json> <original-lint-correlation.md> <comparison.md>
node --test .github/skills/model-as-resource-report/scripts/compare-bicep-gaps.test.ts
```

The helper retains original source links, links matching current findings to their detailed
reports, and leaves unmatched historical operations unresolved. Its project/verb/normalized-route
comparison is only a historical crosswalk; diagnostic correlation still requires semantic
operation identity. Static singleton paths and snapshot differences must not be reported as
rule failures without checking the actual rule scope and current source.

To assess skipped client-only roots separately, reuse the existing
`use-operation-decorator-report/scripts/operation-rule-followup.mjs` in `--mode supplement`
with `--rule model-as-resource`, `--root`, `--report`, and `--output`. That mode takes
provenance from the primary manifest. Preserve the primary manifest's skipped status, publish
supplemental findings separately, and disclose possible overlap with main-bearing child projects.

## Suppression candidate

Only when requested, build a source-only candidate with the shared operation suppression
scripts. Pass `--rule model-as-resource` to `operation-rule-followup.mjs --mode suppress`; the
generated inventory records the rule code, and `verify-operation-suppressions.mjs` and
`validate-operation-suppressions.mjs` read it from there. Follow the
`use-operation-decorator-report` skill's candidate steps (dry run, `--apply`, `tsp format`,
source equivalence, projected OpenAPI comparison with the rule explicitly enabled, and the
repository suppression checker over every owning project root). Link the published report from
the PR body.

## Summary

After the scan, write the compact `SUMMARY.md` (decorator totals, fix guidance, affected-spec table and optional gap coverage):

```console
node .github/skills/model-as-resource-report/scripts/write-summary.mjs documentation/typespec-arm-resource-data/<REPORT_ID> --tool-commit <tool-sha> [--gaps gaps.json]
```

`gaps.json` is `{ "source": url, "operations": [{ "verb", "path", "operation", "reason" }] }`; operations are matched by verb and normalized path.
