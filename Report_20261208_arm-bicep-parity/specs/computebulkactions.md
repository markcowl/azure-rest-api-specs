# computebulkactions

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `computebulkactions`  
**Bicep sources (log.out):** `specification/computebulkactions/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/computebulkactions/ComputeBulkActions.Management` | output-dir | 2026-02-01-preview | ok |

## Versions

- Bicep api-versions (1): 2026-02-01-preview
- TypeSpec versions (1): 2026-02-01-preview
- Compared: 2026-02-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 0 | 2 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ComputeBulkActions/locations/launchBulkInstancesOperations/virtualMachines | * | 1 operation(s) not returned by resolveArmResources: GET BulkActions.listVirtualMachines |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.ComputeBulkActions/locations/launchBulkInstancesOperations | 2026-02-01-preview | extra in typespec: location |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.ComputeBulkActions/locations/operations | 2026-02-01-preview | typespec-only resource (Tracked; ops: read) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ComputeBulkActions/locations | 2026-02-01-preview | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
