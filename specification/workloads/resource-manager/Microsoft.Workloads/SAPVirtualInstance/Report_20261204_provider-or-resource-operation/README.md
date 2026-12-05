# provider-or-resource-operation details

- Spec: `specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-E3F63EA2F1315836

**Operation:** [`Microsoft.Workloads.SAPVirtualInstances.getSizingRecommendations`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L80)  
**Location:** [`specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:80:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L80)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSizingRecommendations`  
**Diagnostic (warning, unregistered-resource):** The resource "SubscriptionLocationResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SubscriptionLocationResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSizingRecommendations`.
- The diagnostic names the referenced model `SubscriptionLocationResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-058136EE43E664DE

**Operation:** [`Microsoft.Workloads.SAPVirtualInstances.getSapSupportedSku`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L98)  
**Location:** [`specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:98:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L98)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSapSupportedSku`  
**Diagnostic (warning, unregistered-resource):** The resource "SubscriptionLocationResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SubscriptionLocationResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSapSupportedSku`.
- The diagnostic names the referenced model `SubscriptionLocationResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-8AD2B878ACEA0B8F

**Operation:** [`Microsoft.Workloads.SAPVirtualInstances.getDiskConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L116)  
**Location:** [`specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:116:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L116)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getDiskConfigurations`  
**Diagnostic (warning, unregistered-resource):** The resource "SubscriptionLocationResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SubscriptionLocationResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getDiskConfigurations`.
- The diagnostic names the referenced model `SubscriptionLocationResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-B4CAC7F4F1C0FB9F

**Operation:** [`Microsoft.Workloads.SAPVirtualInstances.getAvailabilityZoneDetails`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L134)  
**Location:** [`specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:134:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L134)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getAvailabilityZoneDetails`  
**Diagnostic (warning, unregistered-resource):** The resource "SubscriptionLocationResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SubscriptionLocationResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getAvailabilityZoneDetails`.
- The diagnostic names the referenced model `SubscriptionLocationResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
