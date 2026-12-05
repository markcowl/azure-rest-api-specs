# provider-or-resource-operation details

- Spec: `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-02476E3F819353F7

**Operation:** [`Microsoft.ProviderOperations.ProviderOperationsMetadataOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp#L58)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp:58:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp#L58)  
**HTTP:** `GET /providers/Microsoft.Authorization/providerOperations/{resourceProviderNamespace}`  
**Diagnostic (warning, unregistered-resource):** The resource "ProviderOperationsMetadata" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ProviderOperationsMetadata` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Authorization/providerOperations/{resourceProviderNamespace}`.
- The diagnostic names the referenced model `ProviderOperationsMetadata`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-70FD4FF4EEB55869

**Operation:** [`Microsoft.ProviderOperations.ProviderOperationsMetadataOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp#L68)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp:68:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp#L68)  
**HTTP:** `GET /providers/Microsoft.Authorization/providerOperations`  
**Diagnostic (warning, unregistered-resource):** The resource "ProviderOperationsMetadata" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ProviderOperationsMetadata` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Authorization/providerOperations`.
- The diagnostic names the referenced model `ProviderOperationsMetadata`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
