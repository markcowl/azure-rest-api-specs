# Categorized ARM operation findings

- Spec: `specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-B582670CA3F54A79 — Provider operation

**Operation:** [`Microsoft.ResourceHealth.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/main.tsp#L65)  
**HTTP:** `GET /providers/Microsoft.ResourceHealth/operations`  
**Origin:** [Rule diagnostic](README.md#poro-b582670ca3f54a79)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.ResourceHealth.operationListResult` (other).

## Needs review (6)

### PORO-057953479C053D76 — Needs review

**Operation:** [`Microsoft.ResourceHealth.AvailabilityStatuses.getByResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L37)  
**HTTP:** `GET /{resourceUri}/providers/Microsoft.ResourceHealth/availabilityStatuses/current`  
**Origin:** [Rule diagnostic](README.md#poro-057953479c053d76)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.ResourceHealth.AvailabilityStatus` (resource).

### PORO-EDB3DDFAE89A0C5A — Needs review

**Operation:** [`Microsoft.ResourceHealth.AvailabilityStatuses.listBySubscriptionId`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L65)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/availabilityStatuses`  
**Origin:** [Rule diagnostic](README.md#poro-edb3ddfae89a0c5a)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.ResourceHealth.availabilityStatusListResult` (resource-list).

### PORO-0EFE94A5925EF537 — Needs review

**Operation:** [`Microsoft.ResourceHealth.AvailabilityStatuses.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L90)  
**HTTP:** `GET /{resourceUri}/providers/Microsoft.ResourceHealth/availabilityStatuses`  
**Origin:** [Rule diagnostic](README.md#poro-0efe94a5925ef537)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.ResourceHealth.availabilityStatusListResult` (resource-list).

### PORO-ED09AEB4B7E583B1 — Needs review

**Operation:** [`Microsoft.ResourceHealth.AvailabilityStatuses.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L118)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceHealth/availabilityStatuses`  
**Origin:** [Rule diagnostic](README.md#poro-ed09aeb4b7e583b1)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.ResourceHealth.availabilityStatusListResult` (resource-list).

### PORO-B47A6E5A4046A494 — Needs review

**Operation:** [`Microsoft.ResourceHealth.ChildAvailabilityStatuses.getByResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L148)  
**HTTP:** `GET /{resourceUri}/providers/Microsoft.ResourceHealth/childAvailabilityStatuses/current`  
**Origin:** [Rule diagnostic](README.md#poro-b47a6e5a4046a494)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.ResourceHealth.AvailabilityStatus` (resource).

### PORO-A0641665E3934A8E — Needs review

**Operation:** [`Microsoft.ResourceHealth.ChildAvailabilityStatuses.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L176)  
**HTTP:** `GET /{resourceUri}/providers/Microsoft.ResourceHealth/childAvailabilityStatuses`  
**Origin:** [Rule diagnostic](README.md#poro-a0641665e3934a8e)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.ResourceHealth.availabilityStatusListResult` (resource-list).
