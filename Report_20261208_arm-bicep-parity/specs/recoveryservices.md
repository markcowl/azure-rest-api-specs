# recoveryservices

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `recoveryservices`  
**Bicep sources (log.out):** `specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices` | same-dir | 2025-02-01, 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01 | ok |

## Versions

- Bicep api-versions (45): 2016-06-01, 2020-02-02, 2020-10-01, 2021-01-01, 2021-02-10, 2021-03-01, 2021-04-01, 2021-06-01, 2021-07-01, 2021-08-01, 2021-11-01-preview, 2021-12-01, 2022-01-01, 2022-01-31-preview, 2022-02-01, 2022-03-01, 2022-04-01, 2022-05-01, 2022-08-01, 2022-09-10, 2022-09-30-preview, 2022-10-01, 2023-01-01, 2023-02-01, 2023-04-01, 2023-06-01, 2023-08-01, 2024-01-01, 2024-02-01, 2024-04-01, 2024-04-30-preview, 2024-09-30-preview, 2024-10-01, 2025-01-01, 2025-02-01, 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01
- TypeSpec versions (11): 2025-02-01, 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01
- Compared: 2025-02-01, 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 65 | 54 | 43 | 11 | 20 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.RecoveryServices/vaults/operationResults | 11 versions (2026-11-01…) | bicep resource has operations in TypeSpec (operation GET getOperationResult dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.RecoveryServices/vaults/operationStatus | * | 1 operation(s) not returned by resolveArmResources: GET getOperationStatus |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/registeredIdentities | * | 1 operation(s) not returned by resolveArmResources: DELETE Vaults.registeredIdentitiesDelete |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.RecoveryServices/vaults/certificates | 2025-02-01, 2025-08-01 | extra: backupstorageversion, bcdrsecuritylevel, encryption, monitoringsettings, movedetails, movestate, privateendpointconnections, privateendpointstateforbackup, privateendpointstateforsiterecovery, provisioningstate, publicnetworkaccess, redundancysettings… |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.RecoveryServices/vaults/certificates | 9 versions (2026-11-01…) | extra: backupstorageversion, bcdrsecuritylevel, costmanagementsettings, encryption, monitoringsettings, movedetails, movestate, privateendpointconnections, privateendpointstateforbackup, privateendpointstateforsiterecovery, provisioningstate, publicnetworkaccess… |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.RecoveryServices/vaults/certificates | 11 versions (2026-11-01…) | extra in typespec: etag, identity, location, sku, tags |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.RecoveryServices/locations/deletedVaults/operations | 10 versions (2026-11-01…) | typespec-only resource (Proxy; ops: read) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 34/45 bicep api-versions have no TypeSpec version (2024-04-30-preview, 2024-09-30-preview, 2024-10-01, 2025-01-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.RecoveryServices/locations | 10 versions (2026-11-01…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
