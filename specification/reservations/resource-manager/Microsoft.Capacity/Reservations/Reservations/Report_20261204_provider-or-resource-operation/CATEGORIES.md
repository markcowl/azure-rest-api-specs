# Categorized ARM operation findings

- Spec: `specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (2)

### PORO-84C9A1D1835D0C7E — Provider operation

**Operation:** [`Reservations.Operation.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/main.tsp#L61)  
**HTTP:** `GET /providers/Microsoft.Capacity/operations`  
**Origin:** [Rule diagnostic](README.md#poro-84c9a1d1835d0c7e)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Reservations.OperationList` (other).

### PORO-282C6892FB478AC6 — Provider operation

**Operation:** [`Reservations.getCatalog`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/routes.tsp#L79)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Capacity/catalogs`  
**Origin:** [Rule diagnostic](README.md#poro-282c6892fb478ac6)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Reservations.CatalogsResult` (other).
