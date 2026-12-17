# PORO violations: nginx › Nginx.NginxPlus/NginxPlus

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [nginx › Nginx.NginxPlus/NginxPlus](../specs/nginx__resource-manager__Nginx.NginxPlus__NginxPlus.md)

## No change to Bicep types (2)

- [AUDIT-682C5FEE19A2EF2C](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/NginxDeployment.tsp#L87) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies` — `wafPolicyList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-682C5FEE19A2EF2C](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/NginxDeployment.tsp#L87) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies` — `wafPolicyList`
  - GET on a collection path; Bicep types do not use collection operations.
