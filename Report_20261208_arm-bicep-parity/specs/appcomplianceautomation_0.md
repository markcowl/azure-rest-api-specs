# appcomplianceautomation_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `appcomplianceautomation`  
**Bicep sources (log.out):** `specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation` | same-dir | 2024-06-27 | ok |

## Versions

- Bicep api-versions (2): 2022-11-16-preview, 2024-06-27
- TypeSpec versions (1): 2024-06-27
- Compared: 2024-06-27

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 5 | 5 | 5 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AppComplianceAutomation/checkNameAvailability | * | 1 operation(s) not returned by resolveArmResources: POST ProviderActions.checkNameAvailability |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AppComplianceAutomation/getCollectionCount | * | 1 operation(s) not returned by resolveArmResources: POST ProviderActions.getCollectionCount |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AppComplianceAutomation/getOverviewStatus | * | 1 operation(s) not returned by resolveArmResources: POST ProviderActions.getOverviewStatus |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AppComplianceAutomation/listInUseStorageAccounts | * | 1 operation(s) not returned by resolveArmResources: POST ProviderActions.listInUseStorageAccounts |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AppComplianceAutomation/onboard | * | 1 operation(s) not returned by resolveArmResources: POST ProviderActions.onboard |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AppComplianceAutomation/triggerEvaluation | * | 1 operation(s) not returned by resolveArmResources: POST ProviderActions.triggerEvaluation |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 1/2 bicep api-versions have no TypeSpec version (2022-11-16-preview) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
