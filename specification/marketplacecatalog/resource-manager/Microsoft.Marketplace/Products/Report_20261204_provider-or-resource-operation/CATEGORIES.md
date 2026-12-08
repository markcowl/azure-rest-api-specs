# Categorized ARM operation findings

- Spec: `specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-692C3C14CBED6F9E — Unregistered resource

**Operation:** [`Microsoft.Marketplace.ProductList.listByTenant`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L44)  
**HTTP:** `GET /providers/Microsoft.Marketplace/products`  
**Origin:** [Rule diagnostic](README.md#poro-692c3c14cbed6f9e)  
**Diagnostic:** The resource "ProductSummary" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ProductSummary` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ProductSummary` is not registered.
