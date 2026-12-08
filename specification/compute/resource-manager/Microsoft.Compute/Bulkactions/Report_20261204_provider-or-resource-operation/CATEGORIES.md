# Categorized ARM operation findings

- Spec: `specification/compute/resource-manager/Microsoft.Compute/Bulkactions`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (3)

### PORO-9C75661E442011D0 — Unregistered resource

**Operation:** [`Microsoft.Compute.LaunchBulkInstancesOperation.listVirtualMachines`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L414)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/launchBulkInstancesOperations/{name}/virtualMachines`  
**Origin:** [Rule diagnostic](README.md#poro-9c75661e442011d0)  
**Diagnostic:** The resource "VirtualMachine" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachine` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachine` is not registered.

### PORO-E2F8518AF0705641 — Unregistered resource

**Operation:** [`Microsoft.Compute.ScheduledActions.listResources`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L837)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/resources`  
**Origin:** [Rule diagnostic](README.md#poro-e2f8518af0705641)  
**Diagnostic:** The resource "ScheduledActionResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ScheduledActionResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ScheduledActionResource` is not registered.

### PORO-74BF63CD17DB15F8 — Unregistered resource

**Operation:** [`Microsoft.Compute.Occurrences.listResources`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L973)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/occurrences/{occurrenceId}/resources`  
**Origin:** [Rule diagnostic](README.md#poro-74bf63cd17db15f8)  
**Diagnostic:** The resource "OccurrenceResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OccurrenceResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OccurrenceResource` is not registered.

## No operation decorator (11)

### PORO-C0DF71D17854748A — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkDeallocate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L111)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkDeallocate`  
**Origin:** [Rule diagnostic](README.md#poro-c0df71d17854748a)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

### PORO-939B0E7DA0750B12 — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkHibernate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L126)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkHibernate`  
**Origin:** [Rule diagnostic](README.md#poro-939b0e7da0750b12)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

### PORO-D6879087A3F54AFC — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkStart`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L142)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkStart`  
**Origin:** [Rule diagnostic](README.md#poro-d6879087a3f54afc)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

### PORO-501C7506E49B5974 — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkCreate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L161)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkCreate`  
**Origin:** [Rule diagnostic](README.md#poro-501c7506e49b5974)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

### PORO-AC876082EC757A1B — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkVdiFlexCreate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L180)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkVdiFlexCreate`  
**Origin:** [Rule diagnostic](README.md#poro-ac876082ec757a1b)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

### PORO-70259AE9D6763E5F — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkDelete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L196)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkDelete`  
**Origin:** [Rule diagnostic](README.md#poro-70259ae9d6763e5f)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

### PORO-228C7E79149ECFC0 — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkGetOperationsStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L212)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkGetOperationStatus`  
**Origin:** [Rule diagnostic](README.md#poro-228c7e79149ecfc0)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

### PORO-F596DD4A96C6AEB1 — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkCancel`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L228)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkCancel`  
**Origin:** [Rule diagnostic](README.md#poro-f596dd4a96c6aeb1)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

### PORO-520061E2C032BE15 — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkReimage`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L251)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkReimage`  
**Origin:** [Rule diagnostic](README.md#poro-520061e2c032be15)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

### PORO-8229ECA5BDB4F4FB — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkListOperationErrors`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L271)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/listBulkOperationErrors`  
**Origin:** [Rule diagnostic](README.md#poro-8229eca5bdb4f4fb)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

### PORO-88352E380E522C26 — No operation decorator

**Operation:** [`Microsoft.Compute.VirtualMachineBulkOperations.bulkAcknowledgeOperationErrors`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L291)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/acknowledgeBulkOperationErrors`  
**Origin:** [Rule diagnostic](README.md#poro-88352e380e522c26)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Location` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Location` (`Microsoft.Compute/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263

## Provider operation (1)

### PORO-12DA94FE5FF5E16C — Provider operation

**Operation:** [`Microsoft.Compute.ScheduledActionOperationStatus.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L934)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/scheduledActionsOperationStatuses/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-12da94fe5ff5e16c)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).

## Needs review (3)

### PORO-CE7A75901EB8C654 — Needs review

**Operation:** [`Microsoft.Compute.BulkCreate.getAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/bulkCreate.tsp#L227)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/bulkCreate/asyncOperations/{asyncOperationId}`  
**Origin:** [Rule diagnostic](README.md#poro-ce7a75901eb8c654)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).

### PORO-2117802FE1ADA435 — Needs review

**Operation:** [`Microsoft.Compute.BulkCreateCustom.getAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/bulkCreateCustom.tsp#L340)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/bulkCreateCustom/asyncOperations/{asyncOperationId}`  
**Origin:** [Rule diagnostic](README.md#poro-2117802fe1ada435)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).

### PORO-F17A361BE5098AA7 — Needs review

**Operation:** [`Microsoft.Compute.LaunchBulkInstancesOperation.getOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L345)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/launchBulkInstancesOperations/asyncOperations/{asyncOperationId}`  
**Origin:** [Rule diagnostic](README.md#poro-f17a361be5098aa7)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).
