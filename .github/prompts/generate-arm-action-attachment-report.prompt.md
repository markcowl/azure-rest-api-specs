---
mode: agent
---

Generate a repository-wide report for
`@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
against freshly fetched `Azure/azure-rest-api-specs` main.

Follow `.github/skills/arm-action-attachment-report/SKILL.md` and the common
`generate-arm-linter-rule-report.prompt.md` workflow. Use the actual new lint
rule built from `Azure/typespec-azure` targeting `release/december-2026`, not
text-search approximations or the broader provider-or-resource-operation audit.

Preserve exact source, tool, and package provenance, retain all coverage failures,
and report each operation with immutable source links, full POST path, current
resource owner, and recommendations to correct the route or attach to the
terminal child resource, creating intermediate resource models as needed.
Do not modify service specs or imply recommended fixes have been validated.
Then enrich the report with `--bicep-parity` and `--bicep-parity-url` so the
executive summary has match statistics against the Bicep parity report and every
finding states whether it matches a Bicep candidate and, if not, why.
