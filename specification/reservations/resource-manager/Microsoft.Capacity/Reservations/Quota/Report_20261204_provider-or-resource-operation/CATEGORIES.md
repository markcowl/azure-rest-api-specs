# Categorized ARM operation findings

- Spec: `specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (2)

### PORO-CDB951C5E9EC0C33 — Unregistered resource

**Operation:** [`Quota.QuotaRequestStatus.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L76)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests/{id}`  
**Origin:** [Rule diagnostic](README.md#poro-cdb951c5e9ec0c33)  
**Diagnostic:** The resource "QuotaRequestDetails" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `QuotaRequestDetails` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `QuotaRequestDetails` is not registered.

### PORO-4F3442EE2A101BB3 — Unregistered resource

**Operation:** [`Quota.QuotaRequestStatus.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L82)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests`  
**Origin:** [Rule diagnostic](README.md#poro-4f3442ee2a101bb3)  
**Diagnostic:** The resource "QuotaRequestDetails" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `QuotaRequestDetails` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `QuotaRequestDetails` is not registered.
