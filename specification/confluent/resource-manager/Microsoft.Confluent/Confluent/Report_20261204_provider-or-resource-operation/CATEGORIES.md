# Categorized ARM operation findings

- Spec: `specification/confluent/resource-manager/Microsoft.Confluent/Confluent`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-36D873D2534DCD02 — Provider operation

**Operation:** [`Microsoft.Confluent.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/main.tsp#L97)  
**HTTP:** `GET /providers/Microsoft.Confluent/operations`  
**Origin:** [Rule diagnostic](README.md#poro-36d873d2534dcd02)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Confluent.OperationListResult` (other).

## Needs review (2)

### PORO-2B6925810CDC008B — Needs review

**Operation:** [`Microsoft.Confluent.ValidationsOperationGroup.validateOrganization`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L61)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/validations/{organizationName}/orgvalidate`  
**Origin:** [Rule diagnostic](README.md#poro-2b6925810cdc008b)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-84A41F3766EE914B — Needs review

**Operation:** [`Microsoft.Confluent.ValidationsOperationGroup.validateOrganizationV2`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L89)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/validations/{organizationName}/orgvalidateV2`  
**Origin:** [Rule diagnostic](README.md#poro-84a41f3766ee914b)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
