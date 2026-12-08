# Categorized ARM operation findings

- Spec: `specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## No operation decorator (8)

### PORO-8164D21AA60AB83F — No operation decorator

**Operation:** [`Microsoft.ApiCenter.Apis.head`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Api.tsp#L31)  
**HTTP:** `HEAD /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}`  
**Origin:** [Rule diagnostic](README.md#poro-8164d21aa60ab83f)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Api` using `@armResourceCheckExistence` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `Api` (`Microsoft.ApiCenter/services/workspaces/apis`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Api.tsp#L12

### PORO-7EC9E4D1B288D84C — No operation decorator

**Operation:** [`Microsoft.ApiCenter.ApiDefinitions.head`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/ApiDefinition.tsp#L31)  
**HTTP:** `HEAD /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}/versions/{versionName}/definitions/{definitionName}`  
**Origin:** [Rule diagnostic](README.md#poro-7ec9e4d1b288d84c)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `ApiDefinition` using `@armResourceCheckExistence` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `ApiDefinition` (`Microsoft.ApiCenter/services/workspaces/apis/versions/definitions`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/ApiDefinition.tsp#L12

### PORO-FB0323A94E3E84FC — No operation decorator

**Operation:** [`Microsoft.ApiCenter.ApiSources.head`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/ApiSource.tsp#L35)  
**HTTP:** `HEAD /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apiSources/{apiSourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-fb0323a94e3e84fc)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `ApiSource` using `@armResourceCheckExistence` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `ApiSource` (`Microsoft.ApiCenter/services/workspaces/apiSources`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/ApiSource.tsp#L14

### PORO-67739239EAF0D724 — No operation decorator

**Operation:** [`Microsoft.ApiCenter.ApiVersions.head`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/ApiVersion.tsp#L31)  
**HTTP:** `HEAD /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}/versions/{versionName}`  
**Origin:** [Rule diagnostic](README.md#poro-67739239eaf0d724)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `ApiVersion` using `@armResourceCheckExistence` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `ApiVersion` (`Microsoft.ApiCenter/services/workspaces/apis/versions`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/ApiVersion.tsp#L12

### PORO-A2B8BB655CAA8431 — No operation decorator

**Operation:** [`Microsoft.ApiCenter.Deployments.head`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Deployment.tsp#L31)  
**HTTP:** `HEAD /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}/deployments/{deploymentName}`  
**Origin:** [Rule diagnostic](README.md#poro-a2b8bb655caa8431)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Deployment` using `@armResourceCheckExistence` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `Deployment` (`Microsoft.ApiCenter/services/workspaces/apis/deployments`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Deployment.tsp#L12

### PORO-FC5492B5D25296A1 — No operation decorator

**Operation:** [`Microsoft.ApiCenter.Environments.head`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Environment.tsp#L31)  
**HTTP:** `HEAD /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/environments/{environmentName}`  
**Origin:** [Rule diagnostic](README.md#poro-fc5492b5d25296a1)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Environment` using `@armResourceCheckExistence` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `Environment` (`Microsoft.ApiCenter/services/workspaces/environments`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Environment.tsp#L12

### PORO-E911C497530314DA — No operation decorator

**Operation:** [`Microsoft.ApiCenter.MetadataSchemas.head`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/MetadataSchema.tsp#L31)  
**HTTP:** `HEAD /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/metadataSchemas/{metadataSchemaName}`  
**Origin:** [Rule diagnostic](README.md#poro-e911c497530314da)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `MetadataSchema` using `@armResourceCheckExistence` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `MetadataSchema` (`Microsoft.ApiCenter/services/metadataSchemas`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/MetadataSchema.tsp#L12

### PORO-B70203A014AE0DDC — No operation decorator

**Operation:** [`Microsoft.ApiCenter.Workspaces.head`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Workspace.tsp#L31)  
**HTTP:** `HEAD /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}`  
**Origin:** [Rule diagnostic](README.md#poro-b70203a014ae0ddc)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `Workspace` using `@armResourceCheckExistence` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `Workspace` (`Microsoft.ApiCenter/services/workspaces`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Workspace.tsp#L12
