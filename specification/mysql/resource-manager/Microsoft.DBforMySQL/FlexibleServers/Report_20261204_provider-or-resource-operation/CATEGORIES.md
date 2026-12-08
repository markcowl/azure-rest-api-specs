# Categorized ARM operation findings

- Spec: `specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (3)

### PORO-814208CEEF751B78 — Provider operation

**Operation:** [`Microsoft.DBforMySQL.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/main.tsp#L83)  
**HTTP:** `GET /providers/Microsoft.DBforMySQL/operations`  
**Origin:** [Rule diagnostic](README.md#poro-814208ceef751b78)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.DBforMySQL.OperationListResult` (other).

### PORO-35D6DAAE3F611DD1 — Provider operation

**Operation:** [`Microsoft.DBforMySQL.OperationResults.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp#L90)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DBforMySQL/locations/{locationName}/operationResults/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-35d6daae3f611dd1)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.DBforMySQL.OperationStatusExtendedResult` (other).

### PORO-65156FB51888C2C3 — Provider operation

**Operation:** [`Microsoft.DBforMySQL.OperationProgress.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp#L108)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DBforMySQL/locations/{locationName}/operationProgress/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-65156fb51888c2c3)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.DBforMySQL.OperationProgressResult` (other).
