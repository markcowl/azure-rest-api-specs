# no-resource-name-conflict details

- Spec: `specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory`
- Source commit: `5b9885a4607421359d9ee65968e7f632f8b7cb3d`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261203_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-16349D3BEC17

**Logical resource name:** `ExternalResourceApplication`  
**Diagnostic:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp:226:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L226)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `ExternalResourceApplicationResourceGroup`. Pass that name through the `Azure.ResourceManager.Extension.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ArcApplications` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-017BD1CEE9E5`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L226).
- It is instantiated from `Azure.ResourceManager.Extension.Read`.
- It is declared in interface `ArcApplications` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L224).
- The conflicting operation resolves to `Microsoft.GuestConfiguration/applications`.

**Conflicting resources and operations:**

- [`Microsoft.GuestConfiguration/applications`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L568)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/applications/{applicationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L54) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L63) — `GET` (list)
- [`Microsoft.GuestConfiguration/applications`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L568)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/applications/{applicationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L226) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L235) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-47B4FA8E1671

**Logical resource name:** `ExternalResourceCertificate`  
**Diagnostic:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp:247:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L247)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `ExternalResourceCertificateResourceGroup`. Pass that name through the `Azure.ResourceManager.Extension.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ArcCertificates` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-0FF0C101035C`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L247).
- It is instantiated from `Azure.ResourceManager.Extension.Read`.
- It is declared in interface `ArcCertificates` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L245).
- The conflicting operation resolves to `Microsoft.GuestConfiguration/certificates`.

**Conflicting resources and operations:**

- [`Microsoft.GuestConfiguration/certificates`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L585)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/certificates/{certificateName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L75) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L84) — `GET` (list)
- [`Microsoft.GuestConfiguration/certificates`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L585)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/certificates/{certificateName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L247) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L256) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-F86B63FDB89D

**Logical resource name:** `ExternalResourceWindowsRole`  
**Diagnostic:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp:268:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L268)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `ExternalResourceWindowsRoleResourceGroup`. Pass that name through the `Azure.ResourceManager.Extension.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ArcWindowsRoles` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-16844CA8D03C`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L268).
- It is instantiated from `Azure.ResourceManager.Extension.Read`.
- It is declared in interface `ArcWindowsRoles` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L266).
- The conflicting operation resolves to `Microsoft.GuestConfiguration/windowsRoles`.

**Conflicting resources and operations:**

- [`Microsoft.GuestConfiguration/windowsRoles`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L636)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/windowsRoles/{windowsRoleName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L96) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L105) — `GET` (list)
- [`Microsoft.GuestConfiguration/windowsRoles`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L636)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/windowsRoles/{windowsRoleName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L268) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L277) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-702954012656

**Logical resource name:** `ExternalResourceUser`  
**Diagnostic:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp:289:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L289)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `ExternalResourceUserResourceGroup`. Pass that name through the `Azure.ResourceManager.Extension.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ArcUsers` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-2212F18B7D05`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L289).
- It is instantiated from `Azure.ResourceManager.Extension.Read`.
- It is declared in interface `ArcUsers` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L287).
- The conflicting operation resolves to `Microsoft.GuestConfiguration/users`.

**Conflicting resources and operations:**

- [`Microsoft.GuestConfiguration/users`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L653)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/users/{userName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L117) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L126) — `GET` (list)
- [`Microsoft.GuestConfiguration/users`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L653)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/users/{userName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L289) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L298) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-5C6A1D07EAF4

**Logical resource name:** `ExternalResourceService`  
**Diagnostic:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp:310:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L310)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `ExternalResourceServiceResourceGroup`. Pass that name through the `Azure.ResourceManager.Extension.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ArcServices` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-0C07E4214763`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L310).
- It is instantiated from `Azure.ResourceManager.Extension.Read`.
- It is declared in interface `ArcServices` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L308).
- The conflicting operation resolves to `Microsoft.GuestConfiguration/services`.

**Conflicting resources and operations:**

- [`Microsoft.GuestConfiguration/services`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L669)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/services/{serviceName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L138) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L147) — `GET` (list)
- [`Microsoft.GuestConfiguration/services`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L669)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/services/{serviceName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L310) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L319) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-18E59C389215

**Logical resource name:** `ExternalResourceGroup`  
**Diagnostic:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp:331:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L331)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `ExternalResourceGroupResourceGroup`. Pass that name through the `Azure.ResourceManager.Extension.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ArcGroups` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-351AB82D0D18`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L331).
- It is instantiated from `Azure.ResourceManager.Extension.Read`.
- It is declared in interface `ArcGroups` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L329).
- The conflicting operation resolves to `Microsoft.GuestConfiguration/groups`.

**Conflicting resources and operations:**

- [`Microsoft.GuestConfiguration/groups`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L685)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/groups/{groupName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L159) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L168) — `GET` (list)
- [`Microsoft.GuestConfiguration/groups`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L685)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/groups/{groupName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L331) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L340) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-C5BAEC959571

**Logical resource name:** `ExternalResourceDeviceInfo`  
**Diagnostic:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp:352:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L352)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `ExternalResourceDeviceInfoResourceGroup`. Pass that name through the `Azure.ResourceManager.Extension.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ArcDeviceInfos` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-47D1C0F72A5E`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L352).
- It is instantiated from `Azure.ResourceManager.Extension.Read`.
- It is declared in interface `ArcDeviceInfos` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L350).
- The conflicting operation resolves to `Microsoft.GuestConfiguration/deviceInfos`.

**Conflicting resources and operations:**

- [`Microsoft.GuestConfiguration/deviceInfos`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L602)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/deviceInfos/{deviceInfoName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L180) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L189) — `GET` (list)
- [`Microsoft.GuestConfiguration/deviceInfos`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L602)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/deviceInfos/{deviceInfoName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L352) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L361) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-5360F1BC2BD5

**Logical resource name:** `ExternalResourceFirmwareResource`  
**Diagnostic:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp:373:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L373)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `ExternalResourceFirmwareResourceResourceGroup`. Pass that name through the `Azure.ResourceManager.Extension.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ArcFirmwareResources` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-D03C718E42A7`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L373).
- It is instantiated from `Azure.ResourceManager.Extension.Read`.
- It is declared in interface `ArcFirmwareResources` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L371).
- The conflicting operation resolves to `Microsoft.GuestConfiguration/firmwareResources`.

**Conflicting resources and operations:**

- [`Microsoft.GuestConfiguration/firmwareResources`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L619)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/firmwareResources/{firmwareResourceName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L201) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L210) — `GET` (list)
- [`Microsoft.GuestConfiguration/firmwareResources`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/models.tsp#L619)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/firmwareResources/{firmwareResourceName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L373) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/resources.tsp#L382) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`
