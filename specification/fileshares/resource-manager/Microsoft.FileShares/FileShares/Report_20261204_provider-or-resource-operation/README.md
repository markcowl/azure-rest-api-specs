# provider-or-resource-operation details

- Spec: `specification/fileshares/resource-manager/Microsoft.FileShares/FileShares`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-F26201AF89369F5C

**Operation:** [`Microsoft.FileShares.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/fileshares/resource-manager/Microsoft.FileShares/FileShares/fileshares.tsp#L485)  
**Location:** [`specification/fileshares/resource-manager/Microsoft.FileShares/FileShares/fileshares.tsp:485:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/fileshares/resource-manager/Microsoft.FileShares/FileShares/fileshares.tsp#L485)  
**HTTP:** `GET /providers/Microsoft.FileShares/operations`  
**Diagnostic (warning, unregistered-resource):** The resource "OperationListResult" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `OperationListResult` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.FileShares/operations`.
- The diagnostic names the referenced model `OperationListResult`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
