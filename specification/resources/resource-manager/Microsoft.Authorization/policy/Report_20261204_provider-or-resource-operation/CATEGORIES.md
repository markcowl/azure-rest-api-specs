# Categorized ARM operation findings

- Spec: `specification/resources/resource-manager/Microsoft.Authorization/policy`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (6)

### PORO-045D830283173E9F — Needs review

**Operation:** [`Microsoft.Authorization.getById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L32)  
**HTTP:** `GET /{policyAssignmentId}`  
**Origin:** [Rule diagnostic](README.md#poro-045d830283173e9f)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Authorization.PolicyAssignment` (resource).

### PORO-07D03FD3F366CAAE — Needs review

**Operation:** [`Microsoft.Authorization.createById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L48)  
**HTTP:** `PUT /{policyAssignmentId}`  
**Origin:** [Rule diagnostic](README.md#poro-07d03fd3f366caae)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 201 body: `Microsoft.Authorization.PolicyAssignment` (resource).

### PORO-A28DC6BCC705139F — Needs review

**Operation:** [`Microsoft.Authorization.updateById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L71)  
**HTTP:** `PATCH /{policyAssignmentId}`  
**Origin:** [Rule diagnostic](README.md#poro-a28dc6bcc705139f)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Authorization.PolicyAssignment` (resource).

### PORO-94F50AE62D5504BB — Needs review

**Operation:** [`Microsoft.Authorization.deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L94)  
**HTTP:** `DELETE /{policyAssignmentId}`  
**Origin:** [Rule diagnostic](README.md#poro-94f50ae62d5504bb)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-AFB55B5CD9C2AD31 — Needs review

**Operation:** [`Microsoft.Authorization.PolicyTokensOperationGroup.acquireAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L140)  
**HTTP:** `POST /providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.Authorization/acquirePolicyToken`  
**Origin:** [Rule diagnostic](README.md#poro-afb55b5cd9c2ad31)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-2AF2B5419BD76C3E — Needs review

**Operation:** [`Microsoft.Authorization.PolicyTokensOperationGroup.acquireAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L164)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/acquirePolicyToken`  
**Origin:** [Rule diagnostic](README.md#poro-2af2b5419bd76c3e)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
