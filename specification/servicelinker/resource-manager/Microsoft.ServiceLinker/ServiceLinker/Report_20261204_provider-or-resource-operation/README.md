# provider-or-resource-operation details

- Spec: `specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-A5BECFE0DDDDF300

**Operation:** [`Microsoft.ServiceLinker.LinkersOperationGroup.listDaprConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker/routes.tsp#L23)  
**Location:** [`specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker/routes.tsp:23:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker/routes.tsp#L23)  
**HTTP:** `GET /{resourceUri}/providers/Microsoft.ServiceLinker/daprConfigurations`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /{resourceUri}/providers/Microsoft.ServiceLinker/daprConfigurations`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
