# Filing tracking issues for the parity report

Library bugs, design gaps, Bicep-team discussions and emitter work are tracked in
[Azure/typespec-azure](https://github.com/Azure/typespec-azure), in the
[Bicep/Provisioning view of project 142](https://github.com/orgs/Azure/projects/142/views/121).
Keep issue bodies short: the problem, a minimal TypeSpec example, expected vs. actual, and links to the
affected spec sources and report pages. Leave issues unassigned.

| Kind | Labels | Design Status |
| --- | --- | --- |
| resolveArmResources bug | `bug`, `lib:azure-resource-manager`, `triaged:core` | — |
| Design gap / Bicep discussion | `design:needed`, `lib:azure-resource-manager`, `triaged:core` | Needs Proposal |
| Emitter work | `feature`, `triaged:core` | — |

Milestones and sprints are named after the TypeSpec release month (`[2027] January` is the early-January release,
so its work happens in December). Use the milestone and sprint the user asks for; otherwise the next release.

## Project fields

```powershell
$url = gh issue create -R Azure/typespec-azure --title "<title>" --body-file body.md --label "<labels>" --milestone "<[yyyy] Month>"
$item = (gh project item-add 142 --owner Azure --url $url --format json | ConvertFrom-Json).id
$p = 'PVT_kwDOAGhwUs4ABJ0D'
gh project item-edit --project-id $p --id $item --field-id PVTSSF_lADOAGhwUs4ABJ0DzgArJzg --single-select-option-id 7445aeff  # Status: Ready
gh project item-edit --project-id $p --id $item --field-id PVTSSF_lADOAGhwUs4ABJ0DzgDbK3U --single-select-option-id 7d08abee  # Team: TSP Core
gh project item-edit --project-id $p --id $item --field-id PVTSSF_lADOAGhwUs4ABJ0DzhTU5IM --single-select-option-id 8cf5d0fd  # Epic: TypeSpec to Client/Service E2E
gh project item-edit --project-id $p --id $item --field-id PVTSSF_lADOAGhwUs4ABJ0DzhTU7GQ --single-select-option-id 670de535  # Planning: Bicep / Provisioning Library
gh project item-edit --project-id $p --id $item --field-id PVTIF_lADOAGhwUs4ABJ0DzgAsUuw --iteration-id <sprint-id>          # Sprint
gh project item-edit --project-id $p --id $item --field-id PVTSSF_lADOAGhwUs4ABJ0DzgAxCkI --single-select-option-id b6b6c939  # Design Status: Needs Proposal (design issues only)
```

Sprint iteration ids change each release. List them with:

```powershell
gh api graphql -f query='{ node(id:"PVTIF_lADOAGhwUs4ABJ0DzgAsUuw") { ... on ProjectV2IterationField { configuration { iterations { id title } } } } }'
```

(`[2027] January` = `8aead03a`, `[2027] February` = `8c0be5b9`.)

## After filing

Add the issue to `defaultTracking` (keyed by fix type, or `api-mismatch` for the investigation issue) and
`trackingTitles` in `eng/tools/typespec-bicep-parity/src/diagnose.ts`, commit to the shared tools branch, and rerun
`report` and `check`. Library bugs with no specific issue fall back to the `api-mismatch` investigation issue.
