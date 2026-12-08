# Categorized ARM operation findings

- Spec: `specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (9)

### PORO-CA80F85903A026B5 — Unregistered resource

**Operation:** [`Microsoft.OffAzure.ExportImportedMachinesJobs.getExportjob`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L61)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/exportJobs/{jobName}`  
**Origin:** [Rule diagnostic](README.md#poro-ca80f85903a026b5)  
**Diagnostic:** The resource "ExportImportedMachinesJob" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ExportImportedMachinesJob` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ExportImportedMachinesJob` is not registered.

### PORO-A7F0859C384E39E0 — Unregistered resource

**Operation:** [`Microsoft.OffAzure.ExportImportedMachinesJobs.listExportjobs`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L67)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/exportJobs`  
**Origin:** [Rule diagnostic](README.md#poro-a7f0859c384e39e0)  
**Diagnostic:** The resource "ExportImportedMachinesJob" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ExportImportedMachinesJob` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ExportImportedMachinesJob` is not registered.

### PORO-852E18F57D895210 — Unregistered resource

**Operation:** [`Microsoft.OffAzure.HypervSites.getHypervOperationsStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/HypervSite.tsp#L250)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/hypervSites/{siteName}/operationsStatus/{operationStatusName}`  
**Origin:** [Rule diagnostic](README.md#poro-852e18f57d895210)  
**Diagnostic:** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationStatus` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationStatus` is not registered.

### PORO-A46A21DB921880C7 — Unregistered resource

**Operation:** [`Microsoft.OffAzure.ImportMachinesJobs.getImportjob`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L61)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/importJobs/{jobName}`  
**Origin:** [Rule diagnostic](README.md#poro-a46a21db921880c7)  
**Diagnostic:** The resource "ImportMachinesJob" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ImportMachinesJob` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ImportMachinesJob` is not registered.

### PORO-F9A4A453B0EEA420 — Unregistered resource

**Operation:** [`Microsoft.OffAzure.ImportMachinesJobs.listImportjobs`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L67)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/importJobs`  
**Origin:** [Rule diagnostic](README.md#poro-f9a4a453b0eea420)  
**Diagnostic:** The resource "ImportMachinesJob" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ImportMachinesJob` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ImportMachinesJob` is not registered.

### PORO-666BB34988DDF5ED — Unregistered resource

**Operation:** [`Microsoft.OffAzure.MasterSites.getVmwareOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/MasterSite.tsp#L123)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/operationsStatus/{operationStatusName}`  
**Origin:** [Rule diagnostic](README.md#poro-666bb34988ddf5ed)  
**Diagnostic:** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationStatus` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationStatus` is not registered.

### PORO-CDCED80CC8B9314A — Unregistered resource

**Operation:** [`Microsoft.OffAzure.ServerSiteResources.getServerSiteOperationsStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ServerSiteResource.tsp#L267)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/operationsStatus/{operationStatusName}`  
**Origin:** [Rule diagnostic](README.md#poro-cdced80cc8b9314a)  
**Diagnostic:** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationStatus` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationStatus` is not registered.

### PORO-B767C811EFE66783 — Unregistered resource

**Operation:** [`Microsoft.OffAzure.SqlSites.getSqlOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/SqlSite.tsp#L180)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/operationsStatus/{operationStatusName}`  
**Origin:** [Rule diagnostic](README.md#poro-b767c811efe66783)  
**Diagnostic:** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationStatus` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationStatus` is not registered.

### PORO-85BDA5ED391BDF89 — Unregistered resource

**Operation:** [`Microsoft.OffAzure.VmwareSites.getVmwareOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/VmwareSite.tsp#L238)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/operationsStatus/{operationStatusName}`  
**Origin:** [Rule diagnostic](README.md#poro-85bda5ed391bdf89)  
**Diagnostic:** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationStatus` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationStatus` is not registered.
