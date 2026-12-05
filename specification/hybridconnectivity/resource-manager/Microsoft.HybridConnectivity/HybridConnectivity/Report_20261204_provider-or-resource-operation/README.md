# provider-or-resource-operation details

- Spec: `specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-69FED482C2F37FE5

**Operation:** [`Microsoft.HybridConnectivity.GenerateAwsTemplate.post`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp#L469)  
**Location:** [`specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp:469:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp#L469)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/generateAwsTemplate`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/generateAwsTemplate`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-9188E8CECC880F0C

**Operation:** [`Microsoft.HybridConnectivity.GenerateGcpTemplate.post`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp#L498)  
**Location:** [`specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp:498:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp#L498)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/generateGcpTemplate`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/generateGcpTemplate`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
