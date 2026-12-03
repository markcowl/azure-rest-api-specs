# no-resource-name-conflict details

- Spec: `specification/compute/resource-manager/Microsoft.Compute/Compute/Compute`
- Source commit: `5b9885a4607421359d9ee65968e7f632f8b7cb3d`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261203_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-86EEA9334B75

**Logical resource name:** `VirtualMachinesDiagnosticRunCommands`  
**Diagnostic:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp:136:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L136)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `VirtualMachinesDiagnosticRunCommandsResourceGroup`. Pass that name through the `VirtualMachineScaleSetVMDiagnosticRunCommandOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `VirtualMachineScaleSetVMDiagnosticRunCommands` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-631108EDCB83`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L136).
- It is instantiated from `VirtualMachineScaleSetVMDiagnosticRunCommandOps.Read`.
- It is declared in interface `VirtualMachineScaleSetVMDiagnosticRunCommands` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L134).
- The conflicting operation resolves to `Microsoft.Compute/virtualMachineScaleSets/virtualMachines/diagnosticRunCommands`.

**Conflicting resources and operations:**

- [`Microsoft.Compute/virtualMachines/diagnosticRunCommands`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L19)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/diagnosticRunCommands/{runCommandName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L65) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L87) — `DELETE` (delete)
    - [`diagnosticListByVirtualMachine`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L102) — `GET` (list)
    - [`getByVirtualMachine`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L50) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L74) — `PATCH` (update)
- [`Microsoft.Compute/virtualMachineScaleSets/virtualMachines/diagnosticRunCommands`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L19)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/diagnosticRunCommands/{runCommandName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L153) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L179) — `DELETE` (delete)
    - [`diagnosticList`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L194) — `GET` (list)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L136) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineDiagnosticRunCommand.tsp#L164) — `PATCH` (update)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/compute/resource-manager/Microsoft.Compute/Compute/Compute" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-1F7BAFD48789

**Logical resource name:** `VirtualMachinesRunCommands`  
**Diagnostic:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp:158:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L158)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `VirtualMachinesRunCommandsResourceGroup`. Pass that name through the `VirtualMachineScaleSetVMRunCommandOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `VirtualMachineScaleSetVMRunCommands` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-DBB87E8349B8`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L158).
- It is instantiated from `VirtualMachineScaleSetVMRunCommandOps.Read`.
- It is declared in interface `VirtualMachineScaleSetVMRunCommands` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L156).
- The conflicting operation resolves to `Microsoft.Compute/virtualMachineScaleSets/virtualMachines/runCommands`.

**Conflicting resources and operations:**

- [`Microsoft.Compute/virtualMachines/runCommands`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/runCommands/{runCommandName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L73) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L94) — `DELETE` (delete)
    - [`getByVirtualMachine`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L59) — `GET` (read)
    - [`listByVirtualMachine`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L105) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L82) — `PATCH` (update)
- [`Microsoft.Compute/virtualMachineScaleSets/virtualMachines/runCommands`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/runCommands/{runCommandName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L174) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L199) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L158) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L213) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineRunCommand.tsp#L185) — `PATCH` (update)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/compute/resource-manager/Microsoft.Compute/Compute/Compute" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`
