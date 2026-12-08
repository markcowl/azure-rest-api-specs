# compute_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `compute`  
**Bicep sources (log.out):** `specification/compute/resource-manager/Microsoft.Compute/Bulkactions/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/compute/resource-manager/Microsoft.Compute/Bulkactions` | same-dir | 2026-04-06-preview, 2026-06-06, 2026-07-06-preview, 2026-08-06-preview, 2026-09-06-preview, 2026-10-06-preview, 2026-10-16 | ok |

## Versions

- Bicep api-versions (7): 2026-04-06-preview, 2026-06-06, 2026-07-06-preview, 2026-08-06-preview, 2026-09-06-preview, 2026-10-06-preview, 2026-10-16
- TypeSpec versions (7): 2026-04-06-preview, 2026-06-06, 2026-07-06-preview, 2026-08-06-preview, 2026-09-06-preview, 2026-10-06-preview, 2026-10-16
- Compared: 2026-04-06-preview, 2026-06-06, 2026-07-06-preview, 2026-08-06-preview, 2026-09-06-preview, 2026-10-06-preview, 2026-10-16

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 19 | 19 | 8 | 0 | 6 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Compute/locations/launchBulkInstancesOperations/virtualMachines | * | 1 operation(s) not returned by resolveArmResources: GET LaunchBulkInstancesOperation.listVirtualMachines |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Compute/scheduledActions/occurrences/resources | * | 1 operation(s) not returned by resolveArmResources: GET Occurrences.listResources |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Compute/scheduledActions/resources | * | 1 operation(s) not returned by resolveArmResources: GET ScheduledActions.listResources |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Compute/locations/bulkCreate | 2026-09-06-preview, 2026-10-06-preview, 2026-10-16 | extra in typespec: location |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Compute/locations/bulkCreateCustom | 5 versions (2026-10-16…) | extra in typespec: location |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Compute/locations/launchBulkInstancesOperations | 2026-04-06-preview, 2026-07-06-preview, 2026-08-06-preview | extra in typespec: location |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Compute/locations | 6 versions (2026-10-16…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
