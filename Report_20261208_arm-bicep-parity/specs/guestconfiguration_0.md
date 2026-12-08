# guestconfiguration_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `guestconfiguration`  
**Bicep sources (log.out):** `specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments` | same-dir | 2024-04-05 | ok |

## Versions

- Bicep api-versions (7): 2018-01-20-preview, 2018-06-30-preview, 2018-11-20, 2020-06-25, 2021-01-25, 2022-01-25, 2024-04-05
- TypeSpec versions (1): 2024-04-05
- Compared: 2024-04-05

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 1 | 0 | 0 | 1 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.GuestConfiguration/guestConfigurationAssignments | 2024-04-05 | bicep resource has operations in TypeSpec (provider operation GET rGList) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.GuestConfiguration/guestConfigurationAssignments/reports | * | 8 operation(s) not returned by resolveArmResources: GET GuestConfigurationAssignments.guestConfigurationAssignmentReportsList, GET GuestConfigurationAssignments.guestConfigurationAssignmentReportsGet, GET GuestConfigurationHCRPAssignments.guestConfigurationHCRPAssignmentReportsList, GET GuestConfigurationHCRPAssignments.guestConfigurationHCRPAssignmentReportsGet, … |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 6/7 bicep api-versions have no TypeSpec version (2018-11-20, 2020-06-25, 2021-01-25, 2022-01-25, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
