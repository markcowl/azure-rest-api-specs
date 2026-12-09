# ARM TypeSpec → Bicep types parity — 2026-12-08

Inputs: azure-rest-api-specs [`7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425) · bicep-types-az [`c2045617c3`](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f) · provider-or-resource-operation ([typespec-azure#6221](https://github.com/Azure/typespec-azure/pull/6221))

**Question:** what must change in existing TypeSpec specs so that Bicep types generated from `resolveArmResources` metadata are the *same* as today's `generated/` types?

## Summary

- **95 TypeSpec projects need changes**, 308 issues, roughly **82.9 d** of spec work (heuristic effort per fix type, see [fix guide](fix-guide.md)).
- **86 of 308 issues** are fixed by resolving a `provider-or-resource-operation` violation (Yes); 18 have a related violation with Unknown effect. [Details](lint-correlation.md).
- **11 hard issues** (Resource not in TypeSpec (still only in hand-written swagger); Resource type segment is a path parameter (not resolvable)) — see [below](#hard-items).
- **138 of 537 Bicep folders have no TypeSpec** → [list](coverage.md#no-typespec). 170 more folders have Bicep api-versions older than their TypeSpec → [list](coverage.md#missing-versions).
- **78 resource/version pairs** are out of scope because the api-version is not in the TypeSpec project that defines the resource (the folder spans several projects) → [fix guide](fix-guide.md#version-not-in-owning-project).
- The metadata is otherwise sufficient: the remaining differences are Bicep generator mapping/filter rules → [generator rules](generator.md).

## Findings by bucket

| Bucket | Specs / folders | Issues |
| --- | --- | --- |
| [🔧 Needs a TypeSpec change](#specs-needing-typespec-fixes) | 95 | 308 |
| [⏸ Out of scope for TypeSpec fixes](coverage.md) | 326 | 386 |
| [⚙️ Bicep generator rule (no spec change)](generator.md) | 87 | 210 |
| [ℹ️ No Bicep impact](generator.md#no-bicep-impact) | 84 | 273 |

- 🔧 Needs a TypeSpec change: An existing TypeSpec spec must change before it can generate the same Bicep types.
- ⏸ Out of scope for TypeSpec fixes: No TypeSpec exists for the folder, or the Bicep api-version predates the TypeSpec conversion. Bicep keeps generating these from swagger.
- ⚙️ Bicep generator rule (no spec change): The metadata is sufficient; the Bicep generator needs a mapping or filter rule.
- ℹ️ No Bicep impact: Operations the resolver drops where Bicep has no resource or function. Listed for completeness only.

## TypeSpec fixes by type

| Fix type | Specs | Issues | Effort | Lint: Yes |
| --- | --- | --- | --- | --- |
| [Register an unregistered resource](fix-guide.md#register-resource) | 37 | 80 | 30.0 d | 53 |
| [Resource not in TypeSpec (still only in hand-written swagger)](fix-guide.md#add-resource) | 2 | 5 | 7.5 d | 0 |
| [Resource name constraint differs](fix-guide.md#resource-name) | 7 | 21 | 2.6 d | 0 |
| [Deployment scopes differ](fix-guide.md#scope) | 10 | 18 | 9.0 d | 3 |
| [Resource body properties differ](fix-guide.md#properties) | 28 | 70 | 17.5 d | 0 |
| [list* function not a resource action](fix-guide.md#list-function) | 35 | 81 | 10.1 d | 15 |
| [Resource type segment is a path parameter (not resolvable)](fix-guide.md#parameterized-type) | 6 | 6 | 6.0 d | 0 |
| [Resource action missing from some TypeSpec versions](fix-guide.md#function-versioning) | 1 | 1 | 1 h | 0 |
| [Resource action fixed by registering its resource (no extra work)](fix-guide.md#fixed-by-registration) | 8 | 26 | 0 h | 15 |

<a id="hard-items"></a>
## Hard items

- **Resource not in TypeSpec (still only in hand-written swagger)** — 5 issues in 2 specs: [applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md), [security › Microsoft.Security/Security/AlertsAPI](specs/security__resource-manager__Microsoft.Security__Security__AlertsAPI.md)
- **Resource type segment is a path parameter (not resolvable)** — 6 issues in 6 specs: [dns › Microsoft.Network/Dns](specs/dns__resource-manager__Microsoft.Network__Dns.md), [applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md), [privatedns › Microsoft.Network/PrivateDns](specs/privatedns__resource-manager__Microsoft.Network__PrivateDns.md), [trafficmanager › Microsoft.Network/TrafficManager](specs/trafficmanager__resource-manager__Microsoft.Network__TrafficManager.md), [eventgrid › Microsoft.EventGrid/EventGrid](specs/eventgrid__resource-manager__Microsoft.EventGrid__EventGrid.md), [security › Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI](specs/security__resource-manager__Microsoft.Security__Security__SqlVulnerabilityAssessmentsAPI.md)

<a id="specs-needing-typespec-fixes"></a>
## Specs needing TypeSpec fixes (95)

Sorted by estimated effort. Each page lists every issue with the specific fix, source links, Bicep links and the related lint violation.

| Spec | Issues | Effort |
| --- | --- | --- |
| [securityinsights › Microsoft.SecurityInsights/SecurityInsights](specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md) | 25 | 6.1 d |
| [security › Microsoft.Security/Security/AlertsAPI](specs/security__resource-manager__Microsoft.Security__Security__AlertsAPI.md) | 4 | 6.0 d |
| [network › Microsoft.Network/Network](specs/network__resource-manager__Microsoft.Network__Network.md) | 18 | 5.1 d |
| [web › Microsoft.Web/AppService](specs/web__resource-manager__Microsoft.Web__AppService.md) | 19 | 4.8 d |
| [sql › Microsoft.Sql/SQL](specs/sql__resource-manager__Microsoft.Sql__SQL.md) | 17 | 3.4 d |
| [dataprotection › Microsoft.DataProtection/DataProtection](specs/dataprotection__resource-manager__Microsoft.DataProtection__DataProtection.md) | 9 | 2.6 d |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md) | 2 | 2.5 d |
| [trafficmanager › Microsoft.Network/TrafficManager](specs/trafficmanager__resource-manager__Microsoft.Network__TrafficManager.md) | 5 | 2.5 d |
| [cognitiveservices › Microsoft.CognitiveServices/CognitiveServices](specs/cognitiveservices__resource-manager__Microsoft.CognitiveServices__CognitiveServices.md) | 11 | 2.4 d |
| [frontdoor › Microsoft.Network/FrontDoor](specs/frontdoor__resource-manager__Microsoft.Network__FrontDoor.md) | 10 | 2.3 d |
| [resources › Microsoft.Resources/deploymentStacks](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md) | 4 | 2.0 d |
| [azure-kusto › Microsoft.Kusto/Kusto](specs/azure-kusto__resource-manager__Microsoft.Kusto__Kusto.md) | 9 | 13 h |
| [cosmos-db › Microsoft.DocumentDB/DocumentDB](specs/cosmos-db__resource-manager__Microsoft.DocumentDB__DocumentDB.md) | 4 | 13 h |
| [resources › Microsoft.Resources/resources](specs/resources__resource-manager__Microsoft.Resources__resources.md) | 3 | 12 h |
| [recoveryservices › Microsoft.RecoveryServices/RecoveryServices](specs/recoveryservices__resource-manager__Microsoft.RecoveryServices__RecoveryServices.md) | 5 | 11 h |
| [billing › Microsoft.Billing/Billing](specs/billing__resource-manager__Microsoft.Billing__Billing.md) | 3 | 10 h |
| [security › Microsoft.Security/Security/SubAssessmentsAPI](specs/security__resource-manager__Microsoft.Security__Security__SubAssessmentsAPI.md) | 3 | 10 h |
| [solutions › Microsoft.Solutions/Solutions](specs/solutions__resource-manager__Microsoft.Solutions__Solutions.md) | 8 | 10 h |
| [apimanagement › Microsoft.ApiManagement/ApiManagement](specs/apimanagement__resource-manager__Microsoft.ApiManagement__ApiManagement.md) | 3 | 9 h |
| [app › Microsoft.App/ContainerApps](specs/app__resource-manager__Microsoft.App__ContainerApps.md) | 5 | 9 h |
| [automation › Microsoft.Automation/Automation](specs/automation__resource-manager__Microsoft.Automation__Automation.md) | 6 | 9 h |
| [monitor › Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](specs/monitor__resource-manager__Microsoft.Insights__Insights__NetworkSecurityPerimeterApi.md) | 6 | 9 h |
| [dns › Microsoft.Network/Dns](specs/dns__resource-manager__Microsoft.Network__Dns.md) | 1 | 8 h |
| [eventgrid › Microsoft.EventGrid/EventGrid](specs/eventgrid__resource-manager__Microsoft.EventGrid__EventGrid.md) | 1 | 8 h |
| [privatedns › Microsoft.Network/PrivateDns](specs/privatedns__resource-manager__Microsoft.Network__PrivateDns.md) | 1 | 8 h |
| [security › Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI](specs/security__resource-manager__Microsoft.Security__Security__SqlVulnerabilityAssessmentsAPI.md) | 1 | 8 h |
| [migrate › Microsoft.Migrate/Waves](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md) | 7 | 7 h |
| [appcomplianceautomation › Microsoft.AppComplianceAutomation/AppComplianceAutomation](specs/appcomplianceautomation__resource-manager__Microsoft.AppComplianceAutomation__AppComplianceAutomation.md) | 6 | 6 h |
| [appconfiguration › Microsoft.AppConfiguration/AppConfiguration](specs/appconfiguration__resource-manager__Microsoft.AppConfiguration__AppConfiguration.md) | 3 | 6 h |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/ComponentAPIs](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__ComponentAPIs.md) | 2 | 6 h |
| [compute › Microsoft.Compute/Bulkactions](specs/compute__resource-manager__Microsoft.Compute__Bulkactions.md) | 3 | 6 h |
| [compute › Microsoft.Compute/Compute/Compute](specs/compute__resource-manager__Microsoft.Compute__Compute__Compute.md) | 2 | 6 h |
| [databoxedge › Microsoft.DataBoxEdge/DataBoxEdge](specs/databoxedge__resource-manager__Microsoft.DataBoxEdge__DataBoxEdge.md) | 3 | 6 h |
| [migrate › Microsoft.OffAzure/OffAzure](specs/migrate__resource-manager__Microsoft.OffAzure__OffAzure.md) | 2 | 6 h |
| [recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md) | 5 | 6 h |
| [security › Microsoft.Security/Security/TasksAPI](specs/security__resource-manager__Microsoft.Security__Security__TasksAPI.md) | 2 | 6 h |
| [azurestackhci › Microsoft.AzureStackHCI/StackHCI](specs/azurestackhci__resource-manager__Microsoft.AzureStackHCI__StackHCI.md) | 3 | 5 h |
| [containerinstance › Microsoft.ContainerInstance/ContainerInstance](specs/containerinstance__resource-manager__Microsoft.ContainerInstance__ContainerInstance.md) | 6 | 5 h |
| [advisor › Microsoft.Advisor/Advisor](specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md) | 2 | 4 h |
| [compute › Microsoft.Compute/Compute/ComputeGallery](specs/compute__resource-manager__Microsoft.Compute__Compute__ComputeGallery.md) | 4 | 4 h |
| [marketplace › Microsoft.Marketplace/Marketplace](specs/marketplace__resource-manager__Microsoft.Marketplace__Marketplace.md) | 1 | 4 h |
| [operationalinsights › Microsoft.OperationalInsights/OperationalInsights](specs/operationalinsights__resource-manager__Microsoft.OperationalInsights__OperationalInsights.md) | 2 | 4 h |
| [workloads › Microsoft.Workloads/SAPVirtualInstance](specs/workloads__resource-manager__Microsoft.Workloads__SAPVirtualInstance.md) | 4 | 4 h |
| [apimanagement › Microsoft.ApiManagement/AIGateway](specs/apimanagement__resource-manager__Microsoft.ApiManagement__AIGateway.md) | 1 | 3 h |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/Components](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__Components.md) | 1 | 3 h |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/Favorites](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__Favorites.md) | 1 | 3 h |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/WebTestsApi](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__WebTestsApi.md) | 1 | 3 h |
| [authorization › Microsoft.Authorization/Authorization/PrivilegedAccess](specs/authorization__resource-manager__Microsoft.Authorization__Authorization__PrivilegedAccess.md) | 1 | 3 h |
| [cdn › Microsoft.Cdn/Cdn](specs/cdn__resource-manager__Microsoft.Cdn__Cdn.md) | 3 | 3 h |
| [confluent › Microsoft.Confluent/Confluent](specs/confluent__resource-manager__Microsoft.Confluent__Confluent.md) | 1 | 3 h |
| [datadog › Microsoft.Datadog/Datadog](specs/datadog__resource-manager__Microsoft.Datadog__Datadog.md) | 1 | 3 h |
| [dell › Dell.Storage/DellStorage](specs/dell__resource-manager__Dell.Storage__DellStorage.md) | 1 | 3 h |
| [dnsresolver › Microsoft.Network/DnsResolver](specs/dnsresolver__resource-manager__Microsoft.Network__DnsResolver.md) | 3 | 3 h |
| [guestconfiguration › Microsoft.GuestConfiguration/Assignments](specs/guestconfiguration__resource-manager__Microsoft.GuestConfiguration__Assignments.md) | 1 | 3 h |
| [horizondb › Microsoft.HorizonDb/HorizonDb](specs/horizondb__resource-manager__Microsoft.HorizonDb__HorizonDb.md) | 1 | 3 h |
| [keyvault › Microsoft.KeyVault/KeyVault](specs/keyvault__resource-manager__Microsoft.KeyVault__KeyVault.md) | 1 | 3 h |
| [liftrqumulo › Qumulo.Storage/QumuloStorage](specs/liftrqumulo__resource-manager__Qumulo.Storage__QumuloStorage.md) | 1 | 3 h |
| [management › Microsoft.Management/ManagementGroups](specs/management__resource-manager__Microsoft.Management__ManagementGroups.md) | 3 | 3 h |
| [purestorage › PureStorage.Block/PureStorageBlock](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md) | 6 | 3 h |
| [reservations › Microsoft.Capacity/Reservations/Quota](specs/reservations__resource-manager__Microsoft.Capacity__Reservations__Quota.md) | 1 | 3 h |
| [resourcegraph › Microsoft.ResourceGraph/ResourceGraph/GraphQueryApi](specs/resourcegraph__resource-manager__Microsoft.ResourceGraph__ResourceGraph__GraphQueryApi.md) | 3 | 3 h |
| [security › Microsoft.Security/Security/SecuritySolutionsAPI](specs/security__resource-manager__Microsoft.Security__Security__SecuritySolutionsAPI.md) | 1 | 3 h |
| [vmware › Microsoft.AVS/AVS](specs/vmware__resource-manager__Microsoft.AVS__AVS.md) | 3 | 3 h |
| [authorization › Microsoft.Authorization/Authorization/AttributeNamespaces](specs/authorization__resource-manager__Microsoft.Authorization__Authorization__AttributeNamespaces.md) | 1 | 2 h |
| [computebulkactions/ComputeBulkActions.Management](specs/computebulkactions__ComputeBulkActions.Management.md) | 1 | 2 h |
| [computelimit › Microsoft.ComputeLimit/ComputeLimit](specs/computelimit__resource-manager__Microsoft.ComputeLimit__ComputeLimit.md) | 1 | 2 h |
| [cost-management › Microsoft.CostManagement/CostManagement](specs/cost-management__resource-manager__Microsoft.CostManagement__CostManagement.md) | 1 | 2 h |
| [databasewatcher › Microsoft.DatabaseWatcher/DatabaseWatcher](specs/databasewatcher__resource-manager__Microsoft.DatabaseWatcher__DatabaseWatcher.md) | 1 | 2 h |
| [datamigration › Microsoft.DataMigration/DataMigration](specs/datamigration__resource-manager__Microsoft.DataMigration__DataMigration.md) | 1 | 2 h |
| [devtestlabs › Microsoft.DevTestLab/DevTestLabs](specs/devtestlabs__resource-manager__Microsoft.DevTestLab__DevTestLabs.md) | 1 | 2 h |
| [iothub › Microsoft.Devices/IoTHub](specs/iothub__resource-manager__Microsoft.Devices__IoTHub.md) | 1 | 2 h |
| [resources › Microsoft.Resources/deployments](specs/resources__resource-manager__Microsoft.Resources__deployments.md) | 1 | 2 h |
| [resources › Microsoft.Resources/deploymentScripts](specs/resources__resource-manager__Microsoft.Resources__deploymentScripts.md) | 1 | 2 h |
| [security › Microsoft.Security/Security/SecurityOperatorsAPI](specs/security__resource-manager__Microsoft.Security__Security__SecurityOperatorsAPI.md) | 1 | 2 h |
| [security › Microsoft.Security/Security/ServerVulnerabilityAssessmentsSettingsAPI](specs/security__resource-manager__Microsoft.Security__Security__ServerVulnerabilityAssessmentsSettingsAPI.md) | 1 | 2 h |
| [security › Microsoft.Security/Security/SettingsAPI](specs/security__resource-manager__Microsoft.Security__Security__SettingsAPI.md) | 1 | 2 h |
| [storagecache › Microsoft.StorageCache/StorageCache](specs/storagecache__resource-manager__Microsoft.StorageCache__StorageCache.md) | 2 | 2 h |
| [storagesync › Microsoft.StorageSync/StorageSync](specs/storagesync__resource-manager__Microsoft.StorageSync__StorageSync.md) | 1 | 2 h |
| [subscription › Microsoft.Subscription/Subscription](specs/subscription__resource-manager__Microsoft.Subscription__Subscription.md) | 1 | 2 h |
| [alertsmanagement › Microsoft.AlertsManagement/PreviewAlertRule](specs/alertsmanagement__resource-manager__Microsoft.AlertsManagement__PreviewAlertRule.md) | 1 | 1 h |
| [batch › Microsoft.Batch/Batch](specs/batch__resource-manager__Microsoft.Batch__Batch.md) | 1 | 1 h |
| [botservice › Microsoft.BotService/BotService](specs/botservice__resource-manager__Microsoft.BotService__BotService.md) | 1 | 1 h |
| [confidentialledger › Microsoft.ConfidentialLedger/ConfidentialLedger](specs/confidentialledger__resource-manager__Microsoft.ConfidentialLedger__ConfidentialLedger.md) | 1 | 1 h |
| [databox › Microsoft.DataBox/DataBox](specs/databox__resource-manager__Microsoft.DataBox__DataBox.md) | 1 | 1 h |
| [developerhub › Microsoft.DevHub/DeveloperHub](specs/developerhub__resource-manager__Microsoft.DevHub__DeveloperHub.md) | 1 | 1 h |
| [education › Microsoft.Education/Education](specs/education__resource-manager__Microsoft.Education__Education.md) | 1 | 1 h |
| [elasticsan › Microsoft.ElasticSan/ElasticSan](specs/elasticsan__resource-manager__Microsoft.ElasticSan__ElasticSan.md) | 1 | 1 h |
| [eventhub › Microsoft.EventHub/Eventhub](specs/eventhub__resource-manager__Microsoft.EventHub__Eventhub.md) | 1 | 1 h |
| [hybridcompute › Microsoft.HybridCompute/HybridCompute](specs/hybridcompute__resource-manager__Microsoft.HybridCompute__HybridCompute.md) | 1 | 1 h |
| [peering › Microsoft.Peering/Peering](specs/peering__resource-manager__Microsoft.Peering__Peering.md) | 1 | 1 h |
| [recoveryservicesdatareplication › Microsoft.DataReplication/DataReplication](specs/recoveryservicesdatareplication__resource-manager__Microsoft.DataReplication__DataReplication.md) | 1 | 1 h |
| [resourcegraph › Microsoft.ResourceGraph/ResourceGraph/ResourceGraphApi](specs/resourcegraph__resource-manager__Microsoft.ResourceGraph__ResourceGraph__ResourceGraphApi.md) | 1 | 1 h |
| [resources › Microsoft.Resources/subscriptions](specs/resources__resource-manager__Microsoft.Resources__subscriptions.md) | 1 | 1 h |
| [security › Microsoft.Security/Security/ATPSettingsAPI](specs/security__resource-manager__Microsoft.Security__Security__ATPSettingsAPI.md) | 1 | 1 h |
| [security › Microsoft.Security/Security/DefenderForStorageAPI](specs/security__resource-manager__Microsoft.Security__Security__DefenderForStorageAPI.md) | 1 | 1 h |

## More

[Fix guide](fix-guide.md) · [Coverage & correlation](coverage.md) · [Generator rules](generator.md) · [Lint correlation](lint-correlation.md) · [Prevention checks](prevention.md) · [Methodology](methodology.md) · [Dashboard](dashboard/index.html) · [burndown.csv](burndown.csv) · [worklist.json](worklist.json)
