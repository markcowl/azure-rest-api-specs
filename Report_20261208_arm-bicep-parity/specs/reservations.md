# reservations

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `reservations`  
**Bicep sources (log.out):** `specification/reservations/resource-manager/Microsoft.Capacity/Reservations/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota` | descendant | 2020-10-25 | ok |
| `specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations` | descendant | 2022-11-01 | ok |

## Versions

- Bicep api-versions (10): 2017-11-01, 2018-06-01, 2019-04-01, 2019-07-19-preview, 2020-10-01-preview, 2020-10-25, 2020-11-15-preview, 2021-07-01, 2022-03-01, 2022-11-01
- TypeSpec versions (2): 2020-10-25, 2022-11-01
- Compared: 2020-10-25, 2022-11-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 4 | 3 | 3 | 1 | 2 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests | 2020-10-25 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Capacity/appliedReservations | * | 1 operation(s) not returned by resolveArmResources: GET getAppliedReservationList |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Capacity/catalogs | * | 1 operation(s) not returned by resolveArmResources: GET getCatalog |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 8/10 bicep api-versions have no TypeSpec version (2020-10-01-preview, 2020-11-15-preview, 2021-07-01, 2022-03-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Capacity/resourceProviders | 2020-10-25 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Capacity/resourceProviders/locations | 2020-10-25 | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
