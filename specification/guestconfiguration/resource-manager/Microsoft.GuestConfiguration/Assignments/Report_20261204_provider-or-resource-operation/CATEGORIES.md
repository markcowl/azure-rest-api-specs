# Categorized ARM operation findings

- Spec: `specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (25)

### PORO-E2E602EA1F440225 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L101)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Origin:** [Rule diagnostic](README.md#poro-e2e602ea1f440225)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-00AAEB8404BF0579 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L110)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Origin:** [Rule diagnostic](README.md#poro-00aaeb8404bf0579)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-DF36FE790A6077BC — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L118)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Origin:** [Rule diagnostic](README.md#poro-df36fe790a6077bc)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-1065D2F41B26AF54 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L127)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Origin:** [Rule diagnostic](README.md#poro-1065d2f41b26af54)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-A3B7C7C0113ABC45 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.SubscriptionList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L137)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Origin:** [Rule diagnostic](README.md#poro-a3b7c7c0113abc45)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-7EBDDAE85BEE7C53 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.guestConfigurationAssignmentReportsList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L152)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`  
**Origin:** [Rule diagnostic](README.md#poro-7ebddae85bee7c53)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-8BC1A58EC675084E — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.guestConfigurationAssignmentReportsGet`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L164)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}`  
**Origin:** [Rule diagnostic](README.md#poro-8bc1a58ec675084e)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-F38E4B0C193BDCBE — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L257)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Origin:** [Rule diagnostic](README.md#poro-f38e4b0c193bdcbe)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-18DC2D41DDE941B0 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L267)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Origin:** [Rule diagnostic](README.md#poro-18dc2d41dde941b0)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-E2A744F3C2B715D3 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L278)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Origin:** [Rule diagnostic](README.md#poro-e2a744f3c2b715d3)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-1F0AD9B403EB54E2 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L289)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Origin:** [Rule diagnostic](README.md#poro-1f0ad9b403eb54e2)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-2C1AC780B8DC6A42 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.guestConfigurationHCRPAssignmentReportsList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L305)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`  
**Origin:** [Rule diagnostic](README.md#poro-2c1ac780b8dc6a42)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-9259621071281795 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.guestConfigurationHCRPAssignmentReportsGet`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L320)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}`  
**Origin:** [Rule diagnostic](README.md#poro-9259621071281795)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-876BE09C00142F57 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L381)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}`  
**Origin:** [Rule diagnostic](README.md#poro-876be09c00142f57)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-5D066B5290144C80 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L398)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}`  
**Origin:** [Rule diagnostic](README.md#poro-5d066b5290144c80)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-B51688447F2FF580 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L417)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}`  
**Origin:** [Rule diagnostic](README.md#poro-b51688447f2ff580)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-A469F0118C6CC854 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L433)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Origin:** [Rule diagnostic](README.md#poro-a469f0118c6cc854)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-99428B0CCD73CCAE — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.guestConfigurationAssignmentReportsVMSSList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L455)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports`  
**Origin:** [Rule diagnostic](README.md#poro-99428b0ccd73ccae)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-C655CC4C2B7E39BE — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.guestConfigurationAssignmentReportsVMSSGet`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L472)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports/{id}`  
**Origin:** [Rule diagnostic](README.md#poro-c655cc4c2b7e39be)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-3EACC83C607FC20C — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L561)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Origin:** [Rule diagnostic](README.md#poro-3eacc83c607fc20c)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-AA057FE98C80A970 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L569)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Origin:** [Rule diagnostic](README.md#poro-aa057fe98c80a970)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-3F75229A2BBC4467 — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L577)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Origin:** [Rule diagnostic](README.md#poro-3f75229a2bbc4467)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-1D4E2D8E16EB605B — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L585)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Origin:** [Rule diagnostic](README.md#poro-1d4e2d8e16eb605b)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-7F271BAF145E27CB — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.guestConfigurationConnectedVMwarevSphereAssignmentsReportsList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L597)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`  
**Origin:** [Rule diagnostic](README.md#poro-7f271baf145e27cb)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

### PORO-B044A514DCB1CE8A — Unregistered resource

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.guestConfigurationConnectedVMwarevSphereAssignmentsReportsGet`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L610)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}`  
**Origin:** [Rule diagnostic](README.md#poro-b044a514dcb1ce8a)  
**Diagnostic:** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GuestConfigurationAssignment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GuestConfigurationAssignment` is not registered.

## Needs review (1)

### PORO-4DB09861FFA251AE — Needs review

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsOperationGroup.rGList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/routes.tsp#L26)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Origin:** [Rule diagnostic](README.md#poro-4db09861ffa251ae)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.GuestConfiguration.GuestConfigurationAssignmentList` (resource-list).
- Successful response 204 has no body.
