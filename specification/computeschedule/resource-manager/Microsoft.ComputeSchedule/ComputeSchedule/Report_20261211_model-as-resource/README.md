# model-as-resource details

- Spec: `specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-24D466ACF97B4811

**Operation:** [`Microsoft.ComputeSchedule.ScheduledActions.listResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L252)  
**Location:** [`specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp:252:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L252)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/resources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/resources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.ComputeSchedule/scheduledActions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/scheduledactionmodels.tsp#L198)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}`
  - Operations:
    - [`attachResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L258) — `POST` (action)
    - [`cancelNextOccurrence`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L287) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L224) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L238) — `DELETE` (delete)
    - [`detachResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L265) — `POST` (action)
    - [`disable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L279) — `POST` (action)
    - [`enable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L283) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L221) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L241) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L244) — `GET` (list)
    - [`listResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L247) — `GET` (action)
    - [`patchResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L272) — `POST` (action)
    - [`triggerManualOccurrence`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L294) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/routes.tsp#L227) — `PATCH` (update)
