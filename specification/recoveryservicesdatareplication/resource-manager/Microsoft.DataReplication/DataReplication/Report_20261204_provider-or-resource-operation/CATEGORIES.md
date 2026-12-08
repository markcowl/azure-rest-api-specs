# Categorized ARM operation findings

- Spec: `specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (3)

### PORO-96C7F5664C470914 — Unregistered resource

**Operation:** [`Microsoft.DataReplication.DeploymentPreflight.post`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L47)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/deployments/{deploymentId}/preflight`  
**Origin:** [Rule diagnostic](README.md#poro-96c7f5664c470914)  
**Diagnostic:** The resource "DeploymentPreflightModel" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DeploymentPreflightModel` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DeploymentPreflightModel` is not registered.

### PORO-FE9BA84677C754E4 — Unregistered resource

**Operation:** [`Microsoft.DataReplication.OperationResults.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L75)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/operationResults/{operationId}/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-fe9ba84677c754e4)  
**Diagnostic:** The resource "ArmResponse" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ArmResponse` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ArmResponse` is not registered.

### PORO-1B8BDCBA9B18D7CA — Unregistered resource

**Operation:** [`Microsoft.DataReplication.LocationBasedOperationResults.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L92)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/locations/{location}/operationResults/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-1b8bdcba9b18d7ca)  
**Diagnostic:** The resource "ArmResponse" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ArmResponse` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ArmResponse` is not registered.

## Provider operation (1)

### PORO-1B1BAF88CF7BED7A — Provider operation

**Operation:** [`Microsoft.DataReplication.CheckNameAvailability.post`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L25)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.DataReplication/locations/{location}/checkNameAvailability`  
**Origin:** [Rule diagnostic](README.md#poro-1b1baf88cf7bed7a)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.DataReplication.CheckNameAvailabilityResponseModel` (other).
