# migrate_14

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `migrate`  
**Bicep sources (log.out):** `specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure` | same-dir | 2024-12-01-preview | ok |

## Versions

- Bicep api-versions (7): 2020-01-01, 2020-07-07, 2023-06-06, 2023-10-01-preview, 2024-05-01-preview, 2024-07-01-preview, 2024-12-01-preview
- TypeSpec versions (1): 2024-12-01-preview
- Compared: 2024-12-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 44 | 42 | 42 | 2 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.OffAzure/importSites/exportJobs | 2024-12-01-preview | bicep resource has operations in TypeSpec (operation GET getExportjob dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.OffAzure/importSites/importJobs | 2024-12-01-preview | bicep resource has operations in TypeSpec (operation GET getImportjob dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.OffAzure/hypervSites/operationsStatus | * | 1 operation(s) not returned by resolveArmResources: GET HypervSites.getHypervOperationsStatus |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.OffAzure/masterSites/operationsStatus | * | 1 operation(s) not returned by resolveArmResources: GET MasterSites.getVmwareOperationStatus |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.OffAzure/masterSites/sqlSites/operationsStatus | * | 1 operation(s) not returned by resolveArmResources: GET SqlSites.getSqlOperationStatus |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.OffAzure/serverSites/operationsStatus | * | 1 operation(s) not returned by resolveArmResources: GET ServerSiteResources.getServerSiteOperationsStatus |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.OffAzure/vmwareSites/operationsStatus | * | 1 operation(s) not returned by resolveArmResources: GET VmwareSites.getVmwareOperationStatus |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 6/7 bicep api-versions have no TypeSpec version (2023-06-06, 2023-10-01-preview, 2024-05-01-preview, 2024-07-01-preview, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
