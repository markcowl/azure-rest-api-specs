# model-as-resource details

- Spec: `specification/management/resource-manager/Microsoft.Management/ManagementGroups`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-75EB1190AEFA1449

**Operation:** [`Microsoft.Management.ManagementGroups.getDescendants`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L140)  
**Location:** [`specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp:140:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L140)  
**HTTP:** `GET /providers/Microsoft.Management/managementGroups/{groupId}/descendants`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Management/managementGroups/{groupId}/descendants`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Management/managementGroups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L11)
  - Scope: management group scope
  - Resource instance path: `/providers/Microsoft.Management/managementGroups/{groupId}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L75) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L111) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L65) — `GET` (read)
    - [`getDescendants`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L133) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L162) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L97) — `PATCH` (update)

### MAR-319AA64861FB6072

**Operation:** [`Microsoft.Management.ManagementGroups.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L169)  
**Location:** [`specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp:169:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L169)  
**HTTP:** `GET /providers/Microsoft.Management/managementGroups/{groupId}/settings`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Management/managementGroups/{groupId}/settings`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Management/managementGroups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L11)
  - Scope: management group scope
  - Resource instance path: `/providers/Microsoft.Management/managementGroups/{groupId}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L75) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L111) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L65) — `GET` (read)
    - [`getDescendants`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L133) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L162) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L97) — `PATCH` (update)

### MAR-29277E1A6CCB5089

**Operation:** [`Microsoft.Management.ManagementGroupsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/routes.tsp#L113)  
**Location:** [`specification/management/resource-manager/Microsoft.Management/ManagementGroups/routes.tsp:113:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/routes.tsp#L113)  
**HTTP:** `GET /providers/Microsoft.Management/managementGroups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Management/managementGroups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
