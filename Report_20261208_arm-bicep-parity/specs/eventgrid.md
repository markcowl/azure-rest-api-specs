# eventgrid

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `eventgrid`  
**Bicep sources (log.out):** `specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid` | same-dir | 2025-11-15-preview, 2026-06-15-preview | ok |

## Versions

- Bicep api-versions (23): 2017-06-15-preview, 2017-09-15-preview, 2018-01-01, 2018-05-01-preview, 2018-09-15-preview, 2019-01-01, 2019-02-01-preview, 2019-06-01, 2020-01-01-preview, 2020-04-01-preview, 2020-06-01, 2020-10-15-preview, 2021-06-01-preview, 2021-10-15-preview, 2021-12-01, 2022-06-15, 2023-06-01-preview, 2023-12-15-preview, 2024-06-01-preview, 2024-12-15-preview, 2025-02-15, 2025-04-01-preview, 2025-07-15-preview
- TypeSpec versions (2): 2025-11-15-preview, 2026-06-15-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.EventGrid/{parentType}/privateEndpointConnections | * | 3 operation(s) not returned by resolveArmResources: GET PrivateEndpointConnections.get, PUT PrivateEndpointConnections.update, DELETE PrivateEndpointConnections.delete |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.EventGrid/{parentType}/privateLinkResources | * | 2 operation(s) not returned by resolveArmResources: GET PrivateLinkResources.get, GET PrivateLinkResources.listByResource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.EventGrid/{resourceType}/networkSecurityPerimeterConfigurations | * | 2 operation(s) not returned by resolveArmResources: GET NetworkSecurityPerimeterConfigurations.get, GET NetworkSecurityPerimeterConfigurations.list |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.EventGrid/{resourceType}/networkSecurityPerimeterConfigurations/reconcile | * | 1 operation(s) not returned by resolveArmResources: POST NetworkSecurityPerimeterConfigurations.reconcile |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.EventGrid/eventSubscriptions/getDeliveryAttributes | * | 1 operation(s) not returned by resolveArmResources: POST EventSubscriptionOperationGroup.getDeliveryAttributes |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.EventGrid/eventSubscriptions/getFullUrl | * | 1 operation(s) not returned by resolveArmResources: POST EventSubscriptionOperationGroup.getFullUrl |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.EventGrid/eventTypes | * | 1 operation(s) not returned by resolveArmResources: GET TopicsOperationGroup.listEventTypes |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 23/23 bicep api-versions have no TypeSpec version (2024-12-15-preview, 2025-02-15, 2025-04-01-preview, 2025-07-15-preview, …) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
