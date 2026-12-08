# Categorized ARM operation findings

- Spec: `specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Wrong resource (1)

### AUDIT-3F86149FCE0FFD70 — Wrong resource

**Operation:** [`Nginx.NginxPlus.NginxDeployments.wafPolicyList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/NginxDeployment.tsp#L87)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `NginxDeploymentWafPolicy` instead of parent `NginxDeployment`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `NginxDeployment` (`Nginx.NginxPlus/nginxDeployments`).
- Matching registered resource: `NginxDeploymentWafPolicy` (`Nginx.NginxPlus/nginxDeployments/wafPolicies`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/NginxDeploymentWafPolicy.tsp#L16
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Nginx.NginxPlus.NginxDeploymentWafPolicyListResponse` (resource-list).

## Wrong operation decorator (1)

### AUDIT-3F86149FCE0FFD70 — Wrong operation decorator

**Operation:** [`Nginx.NginxPlus.NginxDeployments.wafPolicyList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/NginxDeployment.tsp#L87)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `NginxDeploymentWafPolicy` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `NginxDeployment` (`Nginx.NginxPlus/nginxDeployments`).
- Matching registered resource: `NginxDeploymentWafPolicy` (`Nginx.NginxPlus/nginxDeployments/wafPolicies`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/NginxDeploymentWafPolicy.tsp#L16
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Nginx.NginxPlus.NginxDeploymentWafPolicyListResponse` (resource-list).
