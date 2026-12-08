# Categorized ARM operation findings

- Spec: `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (2)

### PORO-02476E3F819353F7 — Unregistered resource

**Operation:** [`Microsoft.ProviderOperations.ProviderOperationsMetadataOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp#L58)  
**HTTP:** `GET /providers/Microsoft.Authorization/providerOperations/{resourceProviderNamespace}`  
**Origin:** [Rule diagnostic](README.md#poro-02476e3f819353f7)  
**Diagnostic:** The resource "ProviderOperationsMetadata" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ProviderOperationsMetadata` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ProviderOperationsMetadata` is not registered.

### PORO-70FD4FF4EEB55869 — Unregistered resource

**Operation:** [`Microsoft.ProviderOperations.ProviderOperationsMetadataOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp#L68)  
**HTTP:** `GET /providers/Microsoft.Authorization/providerOperations`  
**Origin:** [Rule diagnostic](README.md#poro-70fd4ff4eeb55869)  
**Diagnostic:** The resource "ProviderOperationsMetadata" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ProviderOperationsMetadata` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ProviderOperationsMetadata` is not registered.
