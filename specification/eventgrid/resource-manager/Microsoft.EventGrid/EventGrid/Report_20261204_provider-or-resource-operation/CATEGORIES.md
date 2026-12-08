# Categorized ARM operation findings

- Spec: `specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (5)

### PORO-BD6ACB57CF0A630B — Unregistered resource

**Operation:** [`Microsoft.EventGrid.EventSubscriptionOperationGroup.getDeliveryAttributes`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp#L624)  
**HTTP:** `POST /{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getDeliveryAttributes`  
**Origin:** [Rule diagnostic](README.md#poro-bd6acb57cf0a630b)  
**Diagnostic:** The resource "ScopeParameter" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ScopeParameter` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ScopeParameter` is not registered.

### PORO-28E034C3BD87F5FD — Unregistered resource

**Operation:** [`Microsoft.EventGrid.EventSubscriptionOperationGroup.getFullUrl`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp#L635)  
**HTTP:** `POST /{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getFullUrl`  
**Origin:** [Rule diagnostic](README.md#poro-28e034c3bd87f5fd)  
**Diagnostic:** The resource "ScopeParameter" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ScopeParameter` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ScopeParameter` is not registered.

### PORO-9BC7F436C1E8A3CB — Unregistered resource

**Operation:** [`Microsoft.EventGrid.PrivateLinkResources.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L73)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateLinkResources/{privateLinkResourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-9bc7f436c1e8a3cb)  
**Diagnostic:** The resource "PrivateLinkResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `PrivateLinkResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `PrivateLinkResource` is not registered.

### PORO-E8E127CB560B89FC — Unregistered resource

**Operation:** [`Microsoft.EventGrid.PrivateLinkResources.listByResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L93)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateLinkResources`  
**Origin:** [Rule diagnostic](README.md#poro-e8e127cb560b89fc)  
**Diagnostic:** The resource "PrivateLinkResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `PrivateLinkResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `PrivateLinkResource` is not registered.

### PORO-7A359298C7102583 — Unregistered resource

**Operation:** [`Microsoft.EventGrid.TopicsOperationGroup.listEventTypes`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/routes.tsp#L236)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerNamespace}/{resourceTypeName}/{resourceName}/providers/Microsoft.EventGrid/eventTypes`  
**Origin:** [Rule diagnostic](README.md#poro-7a359298c7102583)  
**Diagnostic:** The resource "SimpleResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SimpleResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SimpleResource` is not registered.
