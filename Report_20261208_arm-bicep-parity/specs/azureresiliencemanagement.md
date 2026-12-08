# azureresiliencemanagement

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `azureresiliencemanagement`  
**Bicep sources (log.out):** `specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement` | same-dir | 2025-02-01-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-06-01-preview, 2026-08-31-preview, 2026-09-30-preview, 2026-10-01, 2026-10-31-preview, 2026-11-30-preview, 2026-12-30-preview | ok |

## Versions

- Bicep api-versions (10): 2025-02-01-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-06-01-preview, 2026-08-31-preview, 2026-09-30-preview, 2026-10-01, 2026-10-31-preview, 2026-11-30-preview, 2026-12-30-preview
- TypeSpec versions (10): 2025-02-01-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-06-01-preview, 2026-08-31-preview, 2026-09-30-preview, 2026-10-01, 2026-10-31-preview, 2026-11-30-preview, 2026-12-30-preview
- Compared: 2025-02-01-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-06-01-preview, 2026-08-31-preview, 2026-09-30-preview, 2026-10-01, 2026-10-31-preview, 2026-11-30-preview, 2026-12-30-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 145 | 145 | 145 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AzureResilienceManagement/drills/addOrUpdateResourcesOld | * | 1 operation(s) not returned by resolveArmResources: POST DrillsOld.addOrUpdateResourcesOld |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AzureResilienceManagement/drills/drillRuns/failOverOld | * | 1 operation(s) not returned by resolveArmResources: POST DrillRunsOld.failOverOld |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AzureResilienceManagement/drills/drillRuns/reprotectOld | * | 1 operation(s) not returned by resolveArmResources: POST DrillRunsOld.reprotectOld |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs/cancelOld | * | 1 operation(s) not returned by resolveArmResources: POST RecoveryJobsOld.cancelOld |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs/resumeOld | * | 1 operation(s) not returned by resolveArmResources: POST RecoveryJobsOld.resumeOld |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AzureResilienceManagement/recoveryPlans/reprotectOld | * | 1 operation(s) not returned by resolveArmResources: POST RecoveryPlanActionsOld.reprotectOld |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AzureResilienceManagement/recoveryPlans/validateForReprotectOld | * | 1 operation(s) not returned by resolveArmResources: POST RecoveryPlanActionsOld.validateForReprotectOld |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
