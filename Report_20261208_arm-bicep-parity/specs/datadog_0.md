# datadog_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `datadog`  
**Bicep sources (log.out):** `specification/datadog/resource-manager/Microsoft.Datadog/Datadog/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/datadog/resource-manager/Microsoft.Datadog/Datadog` | same-dir | 2025-06-11, 2025-11-03-preview, 2025-12-26-preview | ok |

## Versions

- Bicep api-versions (12): 2020-02-01-preview, 2021-03-01, 2022-06-01, 2022-08-01, 2023-01-01, 2023-07-07, 2023-10-20, 2024-03-01, 2025-01-07, 2025-06-11, 2025-11-03-preview, 2025-12-26-preview
- TypeSpec versions (3): 2025-06-11, 2025-11-03-preview, 2025-12-26-preview
- Compared: 2025-06-11, 2025-11-03-preview, 2025-12-26-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 15 | 12 | 12 | 3 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Datadog/agreements | 2025-06-11, 2025-11-03-preview, 2025-12-26-preview | bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 9/12 bicep api-versions have no TypeSpec version (2023-07-07, 2023-10-20, 2024-03-01, 2025-01-07, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
