# operationalinsights

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `operationalinsights`  
**Bicep sources (log.out):** `specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights` | same-dir | 2025-07-01, 2026-03-01 | ok |

## Versions

- Bicep api-versions (15): 2015-03-20, 2015-11-01-preview, 2019-08-01-preview, 2019-09-01, 2019-09-01-preview, 2020-03-01-preview, 2020-08-01, 2020-10-01, 2021-06-01, 2021-12-01-preview, 2022-10-01, 2023-09-01, 2025-02-01, 2025-07-01, 2026-03-01
- TypeSpec versions (2): 2025-07-01, 2026-03-01
- Compared: 2025-07-01, 2026-03-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 26 | 24 | 22 | 2 | 2 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.OperationalInsights/workspaces/dataSources | 2025-07-01, 2026-03-01 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.OperationalInsights/workspaces/linkedStorageAccounts | 2025-07-01, 2026-03-01 | bicep name is constrained to [Alerts, AzureWatson, CustomLogs, Ingestion, Query]; typespec resource has no @singleton or literal name |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.OperationalInsights/workspaces/gateways | * | 1 operation(s) not returned by resolveArmResources: DELETE Workspaces.gatewaysDelete |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.OperationalInsights/workspaces/intelligencePacks | 2025-07-01, 2026-03-01 | bicep function Disable on Microsoft.OperationalInsights/workspaces/intelligencePacks has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.OperationalInsights/workspaces/intelligencePacks | 2025-07-01, 2026-03-01 | bicep function Enable on Microsoft.OperationalInsights/workspaces/intelligencePacks has no POST action/list in TypeSpec resource operations |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.OperationalInsights/workspaces/operations | 2025-07-01, 2026-03-01 | typespec-only resource (Tracked; ops: read) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 13/15 bicep api-versions have no TypeSpec version (2021-12-01-preview, 2022-10-01, 2023-09-01, 2025-02-01, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Singleton name not encoded** — Put the closed set on the resource key: `@singleton("default")`, or `ResourceNameParameter<..., Type = ChannelName>` / a literal-union key type, and drop per-operation key overrides.
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
