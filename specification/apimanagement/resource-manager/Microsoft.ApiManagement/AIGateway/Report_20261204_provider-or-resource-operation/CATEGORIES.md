# Categorized ARM operation findings

- Spec: `specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## No operation decorator (2)

### PORO-061B5F12C142C92C — No operation decorator

**Operation:** [`Microsoft.ApiManagement.AiGatewayPrivateLinkResources.listByAiGateway`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L122)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/privateLinkResources`  
**Origin:** [Rule diagnostic](README.md#poro-061b5f12c142c92c)  
**Diagnostic:** This list operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `AiGatewayResource` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `AiGatewayResource` (`Microsoft.ApiManagement/aigateways`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGateway.tsp#L83

### PORO-4B2FAED64AAE14DB — No operation decorator

**Operation:** [`Microsoft.ApiManagement.AiGatewayWorkspaceModelOperations.listByWorkspace`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L304)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/models`  
**Origin:** [Rule diagnostic](README.md#poro-4b2faed64aae14db)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Associate this operation with `AiGatewayWorkspaceResource` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `AiGatewayWorkspaceResource` (`Microsoft.ApiManagement/aigateways/workspaces`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayWorkspace.tsp#L49

## Needs review (1)

### PORO-A6BEA7D3BF9BDD11 — Needs review

**Operation:** [`Microsoft.ApiManagement.AiGatewayPrivateLinkResources.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L121)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/privateLinkResources/{privateLinkResourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-a6bea7d3bf9bdd11)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.ApiManagement.AiGatewayPrivateLinkResource` (resource).
