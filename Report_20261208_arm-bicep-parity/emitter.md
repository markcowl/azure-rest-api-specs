# Bicep emitter changes (no spec change)

[← summary](README.md)

The metadata is sufficient; a Bicep emitter built on `resolveArmResources` needs a mapping or filter rule. No spec change.

| Rule | Issues | Specs |
| --- | --- | --- |
| [Mapping: one resource type, different schemas per scope](#generator-multi-schema) | 2 | 2 |
| [Mapping: PATCH-only resources are writable](#generator-patch-scope) | 1 | 1 |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 35 | 16 |
| [TypeSpec-only resources with no clear filter rule](#generator-filter-unclear) | 7 | 4 |
| [TypeSpec name stricter than Bicep (discuss with the Bicep team)](#generator-stricter-name) | 6 | 3 |
| [Mapping: body comes from PUT request + GET response, not the resource model](#generator-body-source) | 8 | 3 |
| [Provider namespace casing differs (case-insensitive)](#generator-casing) | 1 | 1 |
| [Function named after the operation, not the @action segment](#generator-function-name) | 1 | 1 |

<a id="generator-multi-schema"></a>
## Mapping: one resource type, different schemas per scope (2)

The same resource type is declared at several scopes with different body models. Bicep's swagger-based generator keeps a single schema per type, so the TypeSpec metadata (which is correct) disagrees with Bicep for some scopes.

**Rule:** No spec change. Emitter mapping: decide a rule (union of bodies, or per-scope types) and document it; the metadata already carries the per-scope models.

- `Microsoft.DataMigration/databaseMigrations` (datamigration › Microsoft.DataMigration/DataMigration; 2025-09-01-preview): extra in typespec: migrationstatusdetails, offlineconfiguration, sourcedatabasename, sourceservername, sourcesqlconnection, sqlserverinstanceid, tablelist, targetdatabasecollation, targetsqlconnection, backupconfiguration — [Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp#L13) · [datamigration/microsoft.datamigration/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datamigration/microsoft.datamigration/2025-09-01-preview/types.md)
- `Microsoft.Subscription/policies` (subscription › Microsoft.Subscription/Subscription; 2025-11-01-preview): extra in typespec: allowtransfers, servicetenants — [Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp#L13) · [subscription/microsoft.subscription/2025-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/subscription/microsoft.subscription/2025-11-01-preview/types.md)

<a id="generator-patch-scope"></a>
## Mapping: PATCH-only resources are writable (1)

Bicep marks a resource writable at a scope where only PATCH exists. The metadata is present; the generator needs the rule writable = PUT ∪ PATCH scopes.

**Rule:** Generator mapping rule; no spec change.

- `Microsoft.DocumentDB/databaseAccounts` (cosmos-db › Microsoft.DocumentDB/DocumentDB; 2026-03-15, 2026-04-01-preview, 2026-07-15, 2026-09-01-preview): bicep writable=ResourceGroup; typespec PUT ops derive None, PATCH derives ResourceGroup — [Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp#L13) · [_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview/types.md)

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (35)

resolveArmResources returns resources Bicep doesn't emit (no lifecycle ops, list/read-only, parameterized types). A clear filter (keep resources with a PUT, or GET-only resources Bicep keeps as `existing`) removes them.

**Rule:** Generator filter rule; no spec change.

- `/` (authorization › Microsoft.Authorization/Authorization/DenyAssignment; 2024-07-01-preview): typespec-only resource (Proxy; ops: read) — [Microsoft.Authorization/Authorization/DenyAssignment/DenyAssignment.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/DenyAssignment/DenyAssignment.tsp#L13)
- `/` (authorization › Microsoft.Authorization/Authorization/RoleAssignment; 2022-04-01): typespec-only resource (Proxy; ops: read,createOrUpdate,delete) — [Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L13)
- `Microsoft.Automation/automationAccounts/jobs/streams` (automation › Microsoft.Automation/Automation; 2024-10-23): typespec-only resource (Proxy; ops: read) — [Microsoft.Automation/Automation/Job.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L14)
- `Microsoft.Automation/automationAccounts/modules/activities` (automation › Microsoft.Automation/Automation; 2024-10-23): typespec-only resource (Tracked; ops: read) — [Microsoft.Automation/Automation/Module.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L14)
- `Microsoft.Automation/automationAccounts/nodecounts` (automation › Microsoft.Automation/Automation; 2024-10-23): typespec-only resource (Tracked; ops: read) — [Microsoft.Automation/Automation/AutomationAccount.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
- `Microsoft.Automation/automationAccounts/nodes/reports` (automation › Microsoft.Automation/Automation; 2024-10-23): typespec-only resource (Proxy; ops: read) — [Microsoft.Automation/Automation/DscNode.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L15)
- `Microsoft.Automation/automationAccounts/softwareUpdateConfigurationMachineRuns` (automation › Microsoft.Automation/Automation; 2024-10-23): typespec-only resource (Tracked; ops: read) — [Microsoft.Automation/Automation/AutomationAccount.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
- `Microsoft.Automation/automationAccounts/softwareUpdateConfigurationRuns` (automation › Microsoft.Automation/Automation; 2024-10-23): typespec-only resource (Tracked; ops: read) — [Microsoft.Automation/Automation/AutomationAccount.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
- `Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs/streams` (automation › Microsoft.Automation/Automation; 2024-10-23): typespec-only resource (Proxy; ops: read) — [Microsoft.Automation/Automation/SourceControl.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14)
- `Microsoft.ComputeBulkActions/locations/operations` (computebulkactions/ComputeBulkActions.Management; 2026-02-01-preview): typespec-only resource (Tracked; ops: read) — [specification/computebulkactions/ComputeBulkActions.Management/models.tsp:330](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/computebulkactions/ComputeBulkActions.Management/models.tsp#L330)
- `Microsoft.DocumentDB/cassandraClusters/backups` (cosmos-db › Microsoft.DocumentDB/DocumentDB; 2026-04-01-preview, 2026-09-01-preview): typespec-only resource (Tracked; ops: read) — [Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15)
- `Microsoft.DocumentDB/cassandraClusters/commands` (cosmos-db › Microsoft.DocumentDB/DocumentDB; 2026-04-01-preview, 2026-09-01-preview): typespec-only resource (Tracked; ops: read) — [Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15)
- `Microsoft.DataProtection/backupVaults/operationStatus` (dataprotection › Microsoft.DataProtection/DataProtection; 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview): typespec-only resource (Tracked; ops: read) — [Microsoft.DataProtection/DataProtection/BackupVaultResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/BackupVaultResource.tsp#L14)
- `Microsoft.DevHub/locations/githuboauth` (developerhub › Microsoft.DevHub/DeveloperHub; 2025-03-01-preview): typespec-only resource (Proxy; ops: read,list,action) — [Microsoft.DevHub/DeveloperHub/GitHubOAuthResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/GitHubOAuthResponse.tsp#L13)
- `Microsoft.Devices/provisioningServices/operationresults` (deviceprovisioningservices › Microsoft.Devices/DeviceProvisioningServices; 2025-02-01-preview, 2026-03-01-preview, 2026-06-01-preview, 2026-08-31, 2026-11-01): typespec-only resource (Tracked; ops: read) — [Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L13)
- `Microsoft.HDInsight/clusters/applications/azureasyncoperations` (hdinsight › Microsoft.HDInsight/HDInsight; 2025-01-15-preview): typespec-only resource (Proxy; ops: read) — [Microsoft.HDInsight/HDInsight/Application.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L14)
- `Microsoft.HDInsight/clusters/azureasyncoperations` (hdinsight › Microsoft.HDInsight/HDInsight; 2025-01-15-preview): typespec-only resource (Tracked; ops: read) — [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
- `Microsoft.HDInsight/clusters/extensions/azureAsyncOperations` (hdinsight › Microsoft.HDInsight/HDInsight; 2025-01-15-preview): typespec-only resource (Tracked; ops: read) — [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
- `Microsoft.HDInsight/clusters/scriptExecutionHistory` (hdinsight › Microsoft.HDInsight/HDInsight; 2025-01-15-preview): typespec-only resource (Tracked; ops: read,action) — [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
- `Microsoft.Devices/IotHubs/jobs` (iothub › Microsoft.Devices/IoTHub; 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01): typespec-only resource (Tracked; ops: read) — [Microsoft.Devices/IoTHub/IotHubDescription.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L13)
- `Microsoft.OperationalInsights/workspaces/operations` (operationalinsights › Microsoft.OperationalInsights/OperationalInsights; 2025-07-01, 2026-03-01): typespec-only resource (Tracked; ops: read) — [Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L15)
- `Microsoft.RecoveryServices/locations/deletedVaults/operations` (recoveryservices › Microsoft.RecoveryServices/RecoveryServices; 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01): typespec-only resource (Proxy; ops: read) — [Microsoft.RecoveryServices/RecoveryServices/models.tsp:1764](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/models.tsp#L1764)
- `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/recoveryPointOperationResults` (recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup; 2026-08-31-preview, 2026-10-31-preview): typespec-only resource (Tracked; ops: read) — [Microsoft.RecoveryServices/RecoveryServicesBackup/RecoveryPointResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/RecoveryPointResource.tsp#L14)
- `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupValidateOperationResults` (recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup; 2026-03-31-preview, 2026-05-31-preview, 2026-08-31-preview, 2026-10-31-preview): typespec-only resource (Proxy; ops: read) — [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L24)
- `Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/operationsStatus` (recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup; 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01): typespec-only resource (Tracked; ops: read) — [Microsoft.RecoveryServices/RecoveryServicesBackup/ProtectedItemResource.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/ProtectedItemResource.tsp#L15)
- `Microsoft.RecoveryServices/vaults/backupJobs/operationResults` (recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup; 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01): typespec-only resource (Tracked; ops: read) — [Microsoft.RecoveryServices/RecoveryServicesBackup/JobResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/JobResource.tsp#L12)
- `Microsoft.RecoveryServices/vaults/backupstorageconfig/operationResults` (recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup; 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01): typespec-only resource (Tracked; ops: read) — [Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp#L12)
- `Microsoft.RecoveryServices/vaults/backupstorageconfig/operationStatus` (recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup; 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01): typespec-only resource (Tracked; ops: read) — [Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp#L12)
- `Microsoft.RecoveryServices/vaults/privateEndpointConnections/operationsStatus` (recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup; 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01): typespec-only resource (Tracked; ops: read) — [Microsoft.RecoveryServices/RecoveryServicesBackup/PrivateEndpointConnectionResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/PrivateEndpointConnectionResource.tsp#L12)
- `/` (resources › Microsoft.Resources/resources; 2025-04-01): typespec-only resource (Tracked; ops: read,createOrUpdate,update,delete,checkExistence) — [Microsoft.Resources/resources/GenericResource.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/GenericResource.tsp#L16)
- `Microsoft.Sql/servers/databases/maintenanceWindowOptions` (sql › Microsoft.Sql/SQL; 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview): typespec-only resource (Proxy; ops: read) — [Microsoft.Sql/SQL/MaintenanceWindowOptions.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/MaintenanceWindowOptions.tsp#L14)
- `Microsoft.Sql/servers/sqlVulnerabilityAssessments/scans` (sql › Microsoft.Sql/SQL; 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview): typespec-only resource (Proxy; ops: read,list) — [Microsoft.Sql/SQL/SqlVulnerabilityAssessmentScanRecord.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/SqlVulnerabilityAssessmentScanRecord.tsp#L14)
- `Microsoft.Sql/servers/sqlVulnerabilityAssessments/scans/scanResults` (sql › Microsoft.Sql/SQL; 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview): typespec-only resource (Proxy; ops: read,list) — [Microsoft.Sql/SQL/SqlVulnerabilityAssessmentScanResults.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/SqlVulnerabilityAssessmentScanResults.tsp#L15)
- `Microsoft.Web/sites/slots/workflows` (web › Microsoft.Web/AppService; 2025-03-01): typespec-only resource (Proxy; ops: read,list) — [Microsoft.Web/AppService/WorkflowEnvelope.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/WorkflowEnvelope.tsp#L14)
- `Microsoft.Web/sites/workflows` (web › Microsoft.Web/AppService; 2025-03-01): typespec-only resource (Proxy; ops: read,list) — [Microsoft.Web/AppService/WorkflowEnvelope.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/WorkflowEnvelope.tsp#L14)

<a id="generator-filter-unclear"></a>
## TypeSpec-only resources with no clear filter rule (7)

TypeSpec has GET and PUT for a resource Bicep doesn't emit for that version. No simple filter explains it; the Bicep generator may exclude it explicitly, or Bicep's readme tag omits it.

**Rule:** Confirm the Bicep exclusion; the generator may need an explicit exclusion list.

- `Microsoft.HDInsight/clusters/configurations` (hdinsight › Microsoft.HDInsight/HDInsight; 2025-01-15-preview): typespec-only resource (Tracked; ops: read,createOrUpdate) — [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
- `Microsoft.HDInsight/clusters/extensions` (hdinsight › Microsoft.HDInsight/HDInsight; 2025-01-15-preview): typespec-only resource (Tracked; ops: read,createOrUpdate,delete) — [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
- `Microsoft.Maintenance/applyUpdates` (maintenance › Microsoft.Maintenance/Maintenance; 2023-10-01-preview, 2025-10-01-preview): typespec-only resource (Proxy; ops: read,createOrUpdate) — [Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L13)
- `Microsoft.Search/searchServices/createQueryKey` (search › Microsoft.Search/Search; 2025-05-01, 2026-03-01-preview, 2026-09-01-preview, 2026-11-01): typespec-only resource (Tracked; ops: createOrUpdate) — [Microsoft.Search/Search/SearchService.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L13)
- `Microsoft.Sql/servers/databases/maintenanceWindows` (sql › Microsoft.Sql/SQL; 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview): typespec-only resource (Proxy; ops: read,createOrUpdate) — [Microsoft.Sql/SQL/MaintenanceWindows.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/MaintenanceWindows.tsp#L14)
- `Microsoft.Sql/servers/sqlVulnerabilityAssessments/baselines` (sql › Microsoft.Sql/SQL; 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview): typespec-only resource (Proxy; ops: read,createOrUpdate,list) — [Microsoft.Sql/SQL/DatabaseSqlVulnerabilityAssessmentBaselineSet.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/DatabaseSqlVulnerabilityAssessmentBaselineSet.tsp#L14)
- `Microsoft.Sql/servers/sqlVulnerabilityAssessments/baselines/rules` (sql › Microsoft.Sql/SQL; 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview): typespec-only resource (Proxy; ops: read,createOrUpdate,delete,list) — [Microsoft.Sql/SQL/DatabaseSqlVulnerabilityAssessmentRuleBaseline.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/DatabaseSqlVulnerabilityAssessmentRuleBaseline.tsp#L14)

<a id="generator-stricter-name"></a>
## TypeSpec name stricter than Bicep (discuss with the Bicep team) (6)

TypeSpec constrains the resource name to literal(s) where Bicep allows any string. Bicep output would become stricter (usually more correct).

**Rule:** No spec change yet. Needs a decision with the Bicep team: accept the stricter (wire-accurate) Bicep type, or relax names in the generator. Tracked as a Bicep discussion issue.

- `Microsoft.ApiManagement/service/workspaces/notifications/recipientEmails` (apimanagement › Microsoft.ApiManagement/ApiManagement; 2025-09-01-preview): typespec constrains name to [accountclosedpublisher, bcc, newapplicationnotificationmessage, newissuepublishernotificationmessage, purchasepublishernotificationmessage, quotalimitapproachingpublishernotificationmessage, requestpublishernotificationmessage]; bicep accepts any string — [Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L14) · [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)
- `Microsoft.ApiManagement/service/workspaces/notifications/recipientUsers` (apimanagement › Microsoft.ApiManagement/ApiManagement; 2025-09-01-preview): typespec constrains name to [accountclosedpublisher, bcc, newapplicationnotificationmessage, newissuepublishernotificationmessage, purchasepublishernotificationmessage, quotalimitapproachingpublishernotificationmessage, requestpublishernotificationmessage]; bicep accepts any string — [Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L14) · [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)
- `Microsoft.Security/batchPricings` (security › Microsoft.Security/Security/BatchPricingsAPI; 2026-07-01): typespec constrains name to [global]; bicep accepts any string — [Microsoft.Security/Security/BatchPricingsAPI/BatchPricings.tsp:17](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/BatchPricingsAPI/BatchPricings.tsp#L17) · [security/microsoft.security/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2026-07-01/types.md)
- `Microsoft.Web/hostingEnvironments/workerPools` (web › Microsoft.Web/AppService; 2025-03-01): typespec constrains name to [default]; bicep accepts any string — [Microsoft.Web/AppService/WorkerPoolResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L14) · [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)
- `Microsoft.Web/sites/config/snapshots` (web › Microsoft.Web/AppService; 2025-03-01): typespec constrains name to [web]; bicep accepts any string — [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)
- `Microsoft.Web/sites/slots/config/snapshots` (web › Microsoft.Web/AppService; 2025-03-01): typespec constrains name to [web]; bicep accepts any string — [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="generator-body-source"></a>
## Mapping: body comes from PUT request + GET response, not the resource model (8)

Bicep has no body for this resource (the swagger PUT has no request body and there is no instance GET), while the TypeSpec resource model has properties. The generator must take the body from the PUT request / GET response, not from the resource model.

**Rule:** No spec change. Generator mapping: Bicep body = PUT request body ∪ instance GET response; when both are absent, emit no body.

- `Microsoft.ApiManagement/service/groups/users` (apimanagement › Microsoft.ApiManagement/ApiManagement; 2025-09-01-preview): bicep has no body for this type; typespec has no instance GET and the PUT has no request body, but the resolved resource model is `Microsoft.ApiManagement.GroupContract` — [Microsoft.ApiManagement/ApiManagement/GroupContract.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L14) · [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)
- `Microsoft.ApiManagement/service/products/apis` (apimanagement › Microsoft.ApiManagement/ApiManagement; 2025-09-01-preview): bicep has no body for this type; typespec has no instance GET and the PUT has no request body, but the resolved resource model is `Microsoft.ApiManagement.ProductContract` — [Microsoft.ApiManagement/ApiManagement/ProductContract.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L14) · [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)
- `Microsoft.ApiManagement/service/products/groups` (apimanagement › Microsoft.ApiManagement/ApiManagement; 2025-09-01-preview): bicep has no body for this type; typespec has no instance GET and the PUT has no request body, but the resolved resource model is `Microsoft.ApiManagement.ProductContract` — [Microsoft.ApiManagement/ApiManagement/ProductContract.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L14) · [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)
- `Microsoft.ApiManagement/service/workspaces/groups/users` (apimanagement › Microsoft.ApiManagement/ApiManagement; 2025-09-01-preview): bicep has no body for this type; typespec has no instance GET and the PUT has no request body, but the resolved resource model is `Microsoft.ApiManagement.GroupContract` — [Microsoft.ApiManagement/ApiManagement/GroupContract.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L14) · [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)
- `Microsoft.ApiManagement/service/workspaces/notifications/recipientEmails` (apimanagement › Microsoft.ApiManagement/ApiManagement; 2025-09-01-preview): bicep has no body for this type; typespec has no instance GET and the PUT has no request body, but the resolved resource model is `Microsoft.ApiManagement.NotificationContract` — [Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L14) · [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)
- `Microsoft.ApiManagement/service/workspaces/notifications/recipientUsers` (apimanagement › Microsoft.ApiManagement/ApiManagement; 2025-09-01-preview): bicep has no body for this type; typespec has no instance GET and the PUT has no request body, but the resolved resource model is `Microsoft.ApiManagement.NotificationContract` — [Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L14) · [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)
- `Microsoft.Sql/servers/databases/extensions` (sql › Microsoft.Sql/SQL; 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview): extra in typespec: bloburi, databasename, errormessage, lastmodifiedtime, privateendpointconnections, queuedtime, requestid, requesttype, servername, status — [Microsoft.Sql/SQL/ImportExportExtensionsOperationResult.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/ImportExportExtensionsOperationResult.tsp#L14) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)
- `Microsoft.StorageSync/storageSyncServices/syncGroups` (storagesync › Microsoft.StorageSync/StorageSync; 2022-09-01, 2025-12-01): extra in typespec: syncgroupstatus, uniqueid — [Microsoft.StorageSync/StorageSync/SyncGroup.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/SyncGroup.tsp#L14) · [storagesync/microsoft.storagesync/2025-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync/microsoft.storagesync/2025-12-01/types.md)

<a id="generator-casing"></a>
## Provider namespace casing differs (case-insensitive) (1)

Only the casing of the provider namespace differs between the TypeSpec type and the Bicep type (Bicep takes the casing from the published swagger path; TypeSpec uses `@armProviderNamespace`). ARM types are case-insensitive.

**Rule:** No spec change. The generator either keeps the published Bicep casing for existing types or accepts the canonical `@armProviderNamespace` casing.

- `microsoft.insights/components/linkedStorageAccounts` (applicationinsights › Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi; 2020-03-01-preview): bicep 'microsoft.insights/components/linkedStorageAccounts' vs typespec 'Microsoft.Insights/components/linkedStorageAccounts': only the provider namespace casing differs (the published swagger path uses `microsoft.insights`). — [Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi/ComponentLinkedStorageAccounts.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi/ComponentLinkedStorageAccounts.tsp#L15) · [applicationinsights/microsoft.insights/2020-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2020-03-01-preview/types.md)

<a id="generator-function-name"></a>
## Function named after the operation, not the @action segment (1)

The action exists in TypeSpec, but its `@action("…")` path segment differs from the operation name. Bicep (from swagger) names the function after the operation (operationId suffix), so comparing by path segment misses it.

**Rule:** No spec change. Generator mapping: name Bicep functions after the operation name, which is in the operation metadata.

- `Microsoft.Network` (dns › Microsoft.Network/Dns; 2023-07-01-preview): Bicep function `getByTargetResources` on `Microsoft.Network`: TypeSpec has no POST `getByTargetResources` under that resource path. TypeSpec declares it as operation `getByTargetResources` with `@action("getDnsResourceReference")`, so the action segment is `getDnsResourceReference`; Bicep names the function after the operation (`getByTargetResources`). — [Microsoft.Network/Dns/routes.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dns/resource-manager/Microsoft.Network/Dns/routes.tsp#L24) · [_tsp/dns/microsoft.network/2023-07-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/dns/microsoft.network/2023-07-01-preview/types.md)

<a id="no-bicep-impact"></a>
## ℹ️ No Bicep impact (248)

Operations resolveArmResources drops or can't associate, where Bicep has no corresponding resource or function. They don't affect Bicep parity.

| Spec | Findings |
| --- | --- |
| apimanagement › Microsoft.ApiManagement/ApiManagement | 48 |
| web › Microsoft.Web/AppService | 14 |
| recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup | 11 |
| compute › Microsoft.Compute/Compute/ComputeGallery | 10 |
| azure-kusto › Microsoft.Kusto/Kusto | 8 |
| azureresiliencemanagement › Microsoft.AzureResilienceManagement/AzureResilienceManagement | 7 |
| containerinstance › Microsoft.ContainerInstance/ContainerInstance | 7 |
| dataprotection › Microsoft.DataProtection/DataProtection | 7 |
| migrate › Microsoft.Migrate/Waves | 7 |
| appcomplianceautomation › Microsoft.AppComplianceAutomation/AppComplianceAutomation | 6 |
| eventgrid › Microsoft.EventGrid/EventGrid | 6 |
| network › Microsoft.Network/Network | 6 |
| securityinsights › Microsoft.SecurityInsights/SecurityInsights | 6 |
| migrate › Microsoft.OffAzure/OffAzure | 5 |
| purestorage › PureStorage.Block/PureStorageBlock | 5 |
| workloads › Microsoft.Workloads/SAPVirtualInstance | 4 |
| cdn › Microsoft.Cdn/Cdn | 3 |
| cognitiveservices › Microsoft.CognitiveServices/CognitiveServices | 3 |
| compute › Microsoft.Compute/Bulkactions | 3 |
| dnsresolver › Microsoft.Network/DnsResolver | 3 |
| hdinsight › Microsoft.HDInsight/HDInsight | 3 |
| management › Microsoft.Management/ManagementGroups | 3 |
| monitor › Microsoft.Insights/Insights/NetworkSecurityPerimeterApi | 3 |
| recoveryservicesdatareplication › Microsoft.DataReplication/DataReplication | 3 |
| vmware › Microsoft.AVS/AVS | 3 |
| advisor › Microsoft.Advisor/Advisor | 2 |
| app › Microsoft.App/ContainerApps | 2 |
| authorization › Microsoft.Authorization/Authorization/RoleDefinitions | 2 |
| automation › Microsoft.Automation/Automation | 2 |
| confluent › Microsoft.Confluent/Confluent | 2 |
| desktopvirtualization › Microsoft.DesktopVirtualization/DesktopVirtualization | 2 |
| education › Microsoft.Education/Education | 2 |
| hybridcompute › Microsoft.HybridCompute/HybridCompute | 2 |
| marketplace › Microsoft.Marketplace/Marketplace | 2 |
| monitor › Microsoft.Insights/Insights/TenantActionGroups | 2 |
| recoveryservices › Microsoft.RecoveryServices/RecoveryServices | 2 |
| recoveryservicessiterecovery › Microsoft.RecoveryServices/SiteRecovery | 2 |
| reservations › Microsoft.Capacity/Reservations/Reservations | 2 |
| resourcegraph › Microsoft.ResourceGraph/ResourceGraph/ResourceChanges | 2 |
| storagecache › Microsoft.StorageCache/StorageCache | 2 |
| alertsmanagement › Microsoft.AlertsManagement/PreviewAlertRule | 1 |
| appconfiguration › Microsoft.AppConfiguration/AppConfiguration | 1 |
| applicationinsights › Microsoft.Insights/ApplicationInsights/Components | 1 |
| authorization › Microsoft.Authorization/Authorization/ProviderOperations | 1 |
| azuredatatransfer › Microsoft.AzureDataTransfer/AzureDataTransfer | 1 |
| azurestackhci › Microsoft.AzureStackHCI/StackHCI | 1 |
| batch › Microsoft.Batch/Batch | 1 |
| computebulkactions/ComputeBulkActions.Management | 1 |
| computeschedule › Microsoft.ComputeSchedule/ComputeSchedule | 1 |
| confidentialledger › Microsoft.ConfidentialLedger/ConfidentialLedger | 1 |
| databox › Microsoft.DataBox/DataBox | 1 |
| developerhub › Microsoft.DevHub/DeveloperHub | 1 |
| elasticsan › Microsoft.ElasticSan/ElasticSan | 1 |
| eventhub › Microsoft.EventHub/Eventhub | 1 |
| fileshares › Microsoft.FileShares/FileShares | 1 |
| iothub › Microsoft.Devices/IoTHub | 1 |
| managednetworkfabric › Microsoft.ManagedNetworkFabric/ManagedNetworkFabric | 1 |
| netapp › Microsoft.NetApp/NetApp | 1 |
| networkcloud › Microsoft.NetworkCloud/NetworkCloud | 1 |
| operationalinsights › Microsoft.OperationalInsights/OperationalInsights | 1 |
| peering › Microsoft.Peering/Peering | 1 |
| redhatopenshift › Microsoft.RedHatOpenShift/hcpopenshiftclusters | 1 |
| resourcegraph › Microsoft.ResourceGraph/ResourceGraph/ResourceGraphApi | 1 |
| resourcegraph › Microsoft.ResourceGraph/ResourceGraph/ResourceHistory | 1 |
| resources › Microsoft.Authorization/policy | 1 |
| resources › Microsoft.Resources/resources | 1 |
| resources › Microsoft.Resources/subscriptions | 1 |
| resources › Microsoft.Resources/deployments | 1 |
| search › Microsoft.Search/Search | 1 |
| security › Microsoft.Security/Security/GovernanceAPI | 1 |
| security › Microsoft.Security/Security/SecurityConnectorsDevOpsAPI | 1 |
| serialconsole › Microsoft.SerialConsole/SerialConsole | 1 |
| servicefabricmanagedclusters › Microsoft.ServiceFabric/ServiceFabricManagedClusters | 1 |
| storagesync › Microsoft.StorageSync/StorageSync | 1 |
