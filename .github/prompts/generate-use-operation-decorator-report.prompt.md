---
mode: agent
---

Use `.github/skills/use-operation-decorator-report/SKILL.md` to generate a
reproducible report for
`@azure-tools/typespec-azure-resource-manager/use-operation-decorator`.

Use the common `typespec-arm-resource-data` tool and its semantic operation
correlation. Pin the source repository and rule implementation independently.
Explicitly enable the rule even when ARM's default ruleset disables it.

Include source-linked findings, conditional suggested fixes, validation evidence,
and complete discovery/coverage accounting. Prototype proposed fixes separately;
do not change service contracts while generating the report.

Only when requested, prepare a separate draft PR containing narrow, justified
suppressions and no dependency, rule-enablement, or API-contract changes. Preserve
all existing directives and validate the final candidate against the same pinned
rule. Publish the report and reusable tooling independently of the suppression PR.
