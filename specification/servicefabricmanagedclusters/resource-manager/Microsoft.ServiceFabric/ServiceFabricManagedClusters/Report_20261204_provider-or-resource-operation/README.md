# provider-or-resource-operation details

- Spec: `specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-2137BEE403DD1968

**Operation:** [`Microsoft.ServiceFabric.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/main.tsp#L49)  
**Location:** [`specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/main.tsp:49:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/main.tsp#L49)  
**HTTP:** `GET /providers/Microsoft.ServiceFabric/operations`  
**Diagnostic (warning, unregistered-resource):** The resource "OperationListResult" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `OperationListResult` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.ServiceFabric/operations`.
- The diagnostic names the referenced model `OperationListResult`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-3C3C3C8F759D7FFF

**Operation:** [`Microsoft.ServiceFabric.ManagedClusterVersion.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L52)  
**Location:** [`specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp:52:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L52)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedClusterVersions/{clusterVersion}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedClusterVersions/{clusterVersion}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-115A5FD14E4641AC

**Operation:** [`Microsoft.ServiceFabric.ManagedClusterVersion.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L79)  
**Location:** [`specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp:79:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L79)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedClusterVersions`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedClusterVersions`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-6BF85318C85FFE7B

**Operation:** [`Microsoft.ServiceFabric.ManagedClusterVersion.getByEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L100)  
**Location:** [`specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp:100:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L100)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/managedClusterVersions/{clusterVersion}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/managedClusterVersions/{clusterVersion}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-D1C87A3DE3E03648

**Operation:** [`Microsoft.ServiceFabric.ManagedClusterVersion.listByEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L133)  
**Location:** [`specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp:133:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L133)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/managedClusterVersions`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/managedClusterVersions`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-27E4F3509E0D8EAA

**Operation:** [`Microsoft.ServiceFabric.ManagedUnsupportedVMSizes.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedVMSize.tsp#L57)  
**Location:** [`specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedVMSize.tsp:57:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedVMSize.tsp#L57)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedUnsupportedVMSizes/{vmSize}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedUnsupportedVMSizes/{vmSize}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-6A99095984E83EF1

**Operation:** [`Microsoft.ServiceFabric.ManagedUnsupportedVMSizes.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedVMSize.tsp#L86)  
**Location:** [`specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedVMSize.tsp:86:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedVMSize.tsp#L86)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedUnsupportedVMSizes`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedUnsupportedVMSizes`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-78DF42AFCFC9746E

**Operation:** [`Microsoft.ServiceFabric.OperationResults.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/Operations.tsp#L23)  
**Location:** [`specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/Operations.tsp:23:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/Operations.tsp#L23)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedClusterOperationResults/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedClusterOperationResults/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-291167D16D7AD808

**Operation:** [`Microsoft.ServiceFabric.OperationStatus.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/Operations.tsp#L51)  
**Location:** [`specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/Operations.tsp:51:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/Operations.tsp#L51)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedClusterOperations/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedClusterOperations/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
