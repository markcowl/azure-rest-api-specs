# PORO violations: nginx › Nginx.NginxPlus/NginxPlus

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [nginx › Nginx.NginxPlus/NginxPlus](../specs/nginx__resource-manager__Nginx.NginxPlus__NginxPlus.md)

## No change to Bicep types (2)

- [AUDIT-AABB80775AC3E3C9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/NginxDeployment.tsp#L87) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies` — `wafPolicyList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-AABB80775AC3E3C9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/NginxDeployment.tsp#L87) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies` — `wafPolicyList`
  - GET on a collection path; Bicep types do not use collection operations.
