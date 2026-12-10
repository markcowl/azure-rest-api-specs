# PORO violations: migrate › Microsoft.OffAzure/OffAzure

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [migrate › Microsoft.OffAzure/OffAzure](../specs/migrate__resource-manager__Microsoft.OffAzure__OffAzure.md)

## Fixes a Bicep issue (4)

- [PORO-A7F0859C384E39E0](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L67) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/exportJobs` — `listExportjobs`
  - Resolving it fixes `Microsoft.OffAzure/importSites/exportJobs`.
  - Bicep issue: [specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure|register-resource|resource.not-recognized|Microsoft.OffAzure/importSites/exportJobs|TypeSpec declares GET `getExportjob` for `Microsoft.OffAzure/importSites/exportJobs`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/migrate__resource-manager__Microsoft.OffAzure__OffAzure.md#register-resource-1)
- [PORO-CA80F85903A026B5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L61) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/exportJobs/{jobName}` — `getExportjob`
  - Resolving it fixes `Microsoft.OffAzure/importSites/exportJobs`.
  - Bicep issue: [specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure|register-resource|resource.not-recognized|Microsoft.OffAzure/importSites/exportJobs|TypeSpec declares GET `getExportjob` for `Microsoft.OffAzure/importSites/exportJobs`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/migrate__resource-manager__Microsoft.OffAzure__OffAzure.md#register-resource-1)
- [PORO-F9A4A453B0EEA420](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L67) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/importJobs` — `listImportjobs`
  - Resolving it fixes `Microsoft.OffAzure/importSites/importJobs`.
  - Bicep issue: [specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure|register-resource|resource.not-recognized|Microsoft.OffAzure/importSites/importJobs|TypeSpec declares GET `getImportjob` for `Microsoft.OffAzure/importSites/importJobs`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/migrate__resource-manager__Microsoft.OffAzure__OffAzure.md#register-resource-2)
- [PORO-A46A21DB921880C7](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L61) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/importJobs/{jobName}` — `getImportjob`
  - Resolving it fixes `Microsoft.OffAzure/importSites/importJobs`.
  - Bicep issue: [specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure|register-resource|resource.not-recognized|Microsoft.OffAzure/importSites/importJobs|TypeSpec declares GET `getImportjob` for `Microsoft.OffAzure/importSites/importJobs`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/migrate__resource-manager__Microsoft.OffAzure__OffAzure.md#register-resource-2)

## Type/function not in Bicep (5)

- [PORO-852E18F57D895210](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/HypervSite.tsp#L250) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/hypervSites/{siteName}/operationsStatus/{operationStatusName}` — `getHypervOperationsStatus`
  - Bicep has no resource type `Microsoft.OffAzure/hypervSites/operationsStatus` in `migrate_14`.
- [PORO-666BB34988DDF5ED](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/MasterSite.tsp#L123) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/operationsStatus/{operationStatusName}` — `getVmwareOperationStatus`
  - Bicep has no resource type `Microsoft.OffAzure/masterSites/operationsStatus` in `migrate_14`.
- [PORO-B767C811EFE66783](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/SqlSite.tsp#L180) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/operationsStatus/{operationStatusName}` — `getSqlOperationStatus`
  - Bicep has no resource type `Microsoft.OffAzure/masterSites/sqlSites/operationsStatus` in `migrate_14`.
- [PORO-CDCED80CC8B9314A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ServerSiteResource.tsp#L267) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/serverSites/{siteName}/operationsStatus/{operationStatusName}` — `getServerSiteOperationsStatus`
  - Bicep has no resource type `Microsoft.OffAzure/serverSites/operationsStatus` in `migrate_14`.
- [PORO-85BDA5ED391BDF89](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/VmwareSite.tsp#L238) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/operationsStatus/{operationStatusName}` — `getVmwareOperationStatus`
  - Bicep has no resource type `Microsoft.OffAzure/vmwareSites/operationsStatus` in `migrate_14`.
