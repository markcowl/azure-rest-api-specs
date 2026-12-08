# horizondb_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `horizondb`  
**Bicep sources (log.out):** `specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb` | same-dir | 2026-10-01-preview | ok |

## Versions

- Bicep api-versions (3): 2026-01-20-preview, 2026-05-01-preview, 2026-10-01-preview
- TypeSpec versions (1): 2026-10-01-preview
- Compared: 2026-10-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 19 | 18 | 17 | 1 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.HorizonDb/clusters/privateEndpointConnections | 2026-10-01-preview | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.HorizonDb/clusters/authentications | 2026-10-01-preview | extra: administratorlogin, administratorloginpassword, provisioningstate, state |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.HorizonDb/clusters/authentications | 2026-10-01-preview | extra in typespec: properties |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 2/3 bicep api-versions have no TypeSpec version (2026-01-20-preview, 2026-05-01-preview) |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.HorizonDb/clusters/authentications | 2026-10-01-preview | typespec constrains name to [passwordmethod]; bicep accepts any string |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.HorizonDb/locations | 2026-10-01-preview | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
