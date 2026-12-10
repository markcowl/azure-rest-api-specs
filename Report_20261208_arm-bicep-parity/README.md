# ARM TypeSpec → Bicep types parity — 2026-12-08

Inputs: azure-rest-api-specs [`7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425) · bicep-types-az [`c2045617c3`](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f) · provider-or-resource-operation ([typespec-azure#6221](https://github.com/Azure/typespec-azure/pull/6221))

**Question:** what must change so that Bicep types generated from `resolveArmResources` metadata for existing TypeSpec specs are the *same* as today's `generated/` types?

## Where every Bicep types.json stands

Each of the 3404 resource `types.json` files (402 folders) is in exactly one category; a folder is listed under every category its files fall in. Definitions and per-folder lists: [breakdown](breakdown.md).

| Category | types.json files | Folders with these files | Resource encoding issues | Operation encoding issues | Other issues |
| --- | --- | --- | --- | --- | --- |
| [✅ Matched](breakdown.md#matched) | 676 | 233 | — | — | — |
| [🔧 TypeSpec encoding issue](breakdown.md#encoding) | 184 | 59 | 126 | 75 | 11 |
| [🚫 No resources encoded](breakdown.md#no-resources) | 13 | 6 | — | — | — |
| [🧩 Library, design or breaking issue](breakdown.md#consult) | 23 | 7 | — | — | 23 |
| [➕ TypeSpec missing resources](breakdown.md#missing-apis) | 18 | 9 | — | — | — |
| [🕰️ Older versions missing TypeSpec](breakdown.md#older-versions) | 2094 | 167 | — | — | — |
| [⏳ TypeSpec versions not yet in Bicep](breakdown.md#no-overlap) | 78 | 3 | — | — | — |
| [⛔ No TypeSpec](breakdown.md#no-typespec) | 318 | 104 | — | — | — |
| **Total** | **3404** | **402** | **126** | **75** | **34** |

Only api-versions that TypeSpec describes are checked for issues; earlier api-versions are counted as [🕰️ Older versions missing TypeSpec](breakdown.md#older-versions). The 184 encoding-issue files trace to **126 resource and 75 operation encoding issues** in 66 TypeSpec projects; each issue is one TypeSpec fix that repeats across every api-version generated from it. Resource issues: registration, name, scope, properties, versioning. Operation issues: list functions, operations on the wrong model or resource type, action versioning. *Other issues* are library bugs, design gaps, breaking changes and open questions (see [needs consultation](README.md#needs-consultation)); an encoding-issue file can have these too. The 13 [🚫 No resources encoded](breakdown.md#no-resources) files are in 6 folders, one fix each. The [verdicts](README.md#verdicts) table counts 203 encoding issues: these 201 plus 2 on TypeSpec-only resources, which touch no Bicep file.

## Summary

- **74 TypeSpec projects need API-neutral encoding changes** (239 issues; one PR per spec). By complexity: 56 simple, 18 moderate, 0 complex specs.
- **65 of these issues are fixed by resolving `provider-or-resource-operation` violations**; 23 more are the same pattern but not flagged by the rule (rule gap); 16 have a related violation with unknown effect; 157 are Bicep-specific → [PORO correlation](lint-correlation.md).
- **PORO coverage gaps:** 160 of 307 operations behind encoding issues are in the rule's scope but not reported, in 30 specs; most are operations associated with a registered model whose route or verb does not match it → [PORO coverage gaps](poro-gaps.md).
- **6 library issues to file** (1 also needs a spec fix: resource model in a versioned library namespace) → [below](#library-changes).
- **39 issues need consultation** outside a spec PR (3 breaking-change, 28 library, 8 service-team) → [below](#needs-consultation). Verdicts for every issue → [below](#verdicts).
- **104 of 402 Bicep folders have no TypeSpec**; 170 more have Bicep api-versions TypeSpec doesn't describe → [missing APIs](coverage.md).
- Everything else is a Bicep emitter mapping/filter rule: the metadata is sufficient → [emitter changes](emitter.md).

## Burndown plan

- **TypeSpec encoding fixes:** 67 specs (49 easy, 18 moderate), planned completion **2027-01-20** → [burndown](burndown.md#encoding).
- **Zero-resource specs:** 6 specs, planned completion **2027-02-17** → [burndown](burndown.md#zero-resources).
- **Library fixes:** 6 tracked fixes affecting 14 specs; **emitter rules:** 6 rules in [#6327](https://github.com/Azure/typespec-azure/issues/6327); **API mismatches to investigate:** 13 issues in [#6328](https://github.com/Azure/typespec-azure/issues/6328) → [burndown](burndown.md#library).

## Ready now

Folders/api-versions whose Bicep types could be generated from TypeSpec metadata today, with no spec or library change.

|  | Folders | Folder + api-version pairs |
| --- | --- | --- |
| Ready, given the emitter rules | **120** of 298 with TypeSpec | **676** of 908 in TypeSpec (3326 in Bicep) |
| Ready with no emitter rules | 119 | 652 |

A folder is ready when it has TypeSpec for every Bicep api-version and no TypeSpec, library or missing-API issue. A pair is ready when TypeSpec has that api-version and no TypeSpec or library issue touches it. Per-folder status: [coverage](coverage.md#correlated-folders-298).

## Findings by bucket

| Bucket | Specs | Issues |
| --- | --- | --- |
| [🔧 TypeSpec encoding changes](#typespec-encoding-changes) | 74 | 261 |
| [📚 Library changes](#library-changes) | 5 | 5 |
| [⚙️ Bicep emitter changes](emitter.md) | 25 | 61 |
| [⏸ Missing APIs (not covered by TypeSpec)](coverage.md) | 293 | 367 |
| [ℹ️ No Bicep impact](emitter.md#no-bicep-impact) | 74 | 248 |

- 🔧 TypeSpec encoding changes: An existing TypeSpec spec must change (API-neutral) before it can generate the same Bicep types. One PR per spec.
- 📚 Library changes: The specs are correct; `resolveArmResources` (typespec-azure-resource-manager) must change.
- ⚙️ Bicep emitter changes: The metadata is sufficient; a Bicep emitter built on `resolveArmResources` needs a mapping or filter rule. No spec change.
- ⏸ Missing APIs (not covered by TypeSpec): TypeSpec does not describe the API: no TypeSpec project, Bicep api-versions older than the TypeSpec conversion, or a resource still only in hand-written swagger. Bicep keeps generating these from swagger until TypeSpec covers them.
- ℹ️ No Bicep impact: Operations the resolver drops where Bicep has no resource or function. Listed for completeness only.

<a id="typespec-encoding-changes"></a>
## 🔧 TypeSpec encoding changes

An existing TypeSpec spec must change (API-neutral) before it can generate the same Bicep types. One PR per spec.

### Relation to provider-or-resource-operation (PORO)

| Relation | Issues | Specs |
| --- | --- | --- |
| ✅ fixed by resolving a PORO violation | 65 | 27 |
| ❔ related PORO violation, effect unknown | 16 | 8 |
| 🕳 PORO pattern, not flagged (rule gap) | 23 | 9 |
| 🅱 Bicep-specific (outside PORO) | 157 | 49 |

Fixing the PORO violations (plus the 23 rule-gap cases) leaves 149 Bicep-specific issues needing work. [Every PORO violation and its Bicep effect](lint-correlation.md).

### By fix type

| Fix type | Issues | Specs | Complexity |
| --- | --- | --- | --- |
| [Register an unregistered resource](fix-guide.md#register-resource) | 64 | 31 | 🟢 simple |
| [Resource action fixed by registering its resource (no extra work)](fix-guide.md#fixed-by-registration) | 22 | 6 | — |
| [list* function not a resource action](fix-guide.md#list-function) | 78 | 34 | 🟢 simple |
| [Resource name constraint differs](fix-guide.md#resource-name) | 21 | 7 | 🟢 simple |
| [Deployment scopes differ](fix-guide.md#scope) | 15 | 8 | 🟢 simple |
| [Operation attached to the wrong resource model](fix-guide.md#wrong-model) | 20 | 6 | 🟢 simple |
| [Resource action missing from some TypeSpec versions](fix-guide.md#function-versioning) | 1 | 1 | 🟢 simple |
| [Resource body properties differ](fix-guide.md#properties) | 1 | 1 | 🟡 moderate |
| [Resource model declared in a library namespace (dropped by versioned resolveArmResources)](fix-guide.md#library-namespace-drop) | 1 | 1 | 🟢 simple |
| [Action attached to an ancestor resource (path has an unmodeled resource)](fix-guide.md#generator-function-owner) | 38 | 17 | 🟡 moderate |

### Specs (74)

Hardest first. Each page lists every issue with the specific fix, source links, Bicep links and the related PORO violation.

| Spec | Issues | Via PORO | Bicep-specific | Complexity |
| --- | --- | --- | --- | --- |
| [web › Microsoft.Web/AppService](specs/web__resource-manager__Microsoft.Web__AppService.md) | 19 | 3 | 16 | 🟡 moderate |
| [sql › Microsoft.Sql/SQL](specs/sql__resource-manager__Microsoft.Sql__SQL.md) | 17 | 3 | 14 | 🟡 moderate |
| [confluent › Microsoft.Confluent/Confluent](specs/confluent__resource-manager__Microsoft.Confluent__Confluent.md) | 10 | 1 | 9 | 🟡 moderate |
| [app › Microsoft.App/ContainerApps](specs/app__resource-manager__Microsoft.App__ContainerApps.md) | 6 | 2 | 4 | 🟡 moderate |
| [recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md) | 6 | 0 | 6 | 🟡 moderate |
| [datafactory › Microsoft.DataFactory/DataFactory](specs/datafactory__resource-manager__Microsoft.DataFactory__DataFactory.md) | 5 | 0 | 5 | 🟡 moderate |
| [apimanagement › Microsoft.ApiManagement/ApiManagement](specs/apimanagement__resource-manager__Microsoft.ApiManagement__ApiManagement.md) | 4 | 3 | 1 | 🟡 moderate |
| [operationalinsights › Microsoft.OperationalInsights/OperationalInsights](specs/operationalinsights__resource-manager__Microsoft.OperationalInsights__OperationalInsights.md) | 4 | 1 | 3 | 🟡 moderate |
| [iothub › Microsoft.Devices/IoTHub](specs/iothub__resource-manager__Microsoft.Devices__IoTHub.md) | 3 | 0 | 3 | 🟡 moderate |
| [datadog › Microsoft.Datadog/Datadog](specs/datadog__resource-manager__Microsoft.Datadog__Datadog.md) | 2 | 1 | 1 | 🟡 moderate |
| [hdinsight › Microsoft.HDInsight/HDInsight](specs/hdinsight__resource-manager__Microsoft.HDInsight__HDInsight.md) | 2 | 0 | 2 | 🟡 moderate |
| [marketplace › Microsoft.Marketplace/Marketplace](specs/marketplace__resource-manager__Microsoft.Marketplace__Marketplace.md) | 2 | 0 | 2 | 🟡 moderate |
| [authorization › Microsoft.Authorization/Authorization/AccessReview](specs/authorization__resource-manager__Microsoft.Authorization__Authorization__AccessReview.md) | 1 | 0 | 1 | 🟡 moderate |
| [containerservice › Microsoft.ContainerService/aks](specs/containerservice__resource-manager__Microsoft.ContainerService__aks.md) | 1 | 0 | 1 | 🟡 moderate |
| [databoxedge › Microsoft.DataBoxEdge/DataBoxEdge](specs/databoxedge__resource-manager__Microsoft.DataBoxEdge__DataBoxEdge.md) | 1 | 0 | 1 | 🟡 moderate |
| [deviceprovisioningservices › Microsoft.Devices/DeviceProvisioningServices](specs/deviceprovisioningservices__resource-manager__Microsoft.Devices__DeviceProvisioningServices.md) | 1 | 0 | 1 | 🟡 moderate |
| [devtestlabs › Microsoft.DevTestLab/DevTestLabs](specs/devtestlabs__resource-manager__Microsoft.DevTestLab__DevTestLabs.md) | 1 | 0 | 1 | 🟡 moderate |
| [providerhub › Microsoft.ProviderHub/ProviderHub](specs/providerhub__resource-manager__Microsoft.ProviderHub__ProviderHub.md) | 1 | 0 | 1 | 🟡 moderate |
| [network › Microsoft.Network/Network](specs/network__resource-manager__Microsoft.Network__Network.md) | 13 | 11 | 1 | 🟢 simple |
| [cognitiveservices › Microsoft.CognitiveServices/CognitiveServices](specs/cognitiveservices__resource-manager__Microsoft.CognitiveServices__CognitiveServices.md) | 11 | 0 | 11 | 🟢 simple |
| [dataprotection › Microsoft.DataProtection/DataProtection](specs/dataprotection__resource-manager__Microsoft.DataProtection__DataProtection.md) | 9 | 6 | 3 | 🟢 simple |
| [securityinsights › Microsoft.SecurityInsights/SecurityInsights](specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md) | 9 | 2 | 5 | 🟢 simple |
| [migrate › Microsoft.Migrate/Waves](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md) | 7 | 0 | 7 | 🟢 simple |
| [appcomplianceautomation › Microsoft.AppComplianceAutomation/AppComplianceAutomation](specs/appcomplianceautomation__resource-manager__Microsoft.AppComplianceAutomation__AppComplianceAutomation.md) | 6 | 6 | 0 | 🟢 simple |
| [purestorage › PureStorage.Block/PureStorageBlock](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md) | 6 | 0 | 6 | 🟢 simple |
| [recoveryservices › Microsoft.RecoveryServices/RecoveryServices](specs/recoveryservices__resource-manager__Microsoft.RecoveryServices__RecoveryServices.md) | 5 | 1 | 4 | 🟢 simple |
| [compute › Microsoft.Compute/Compute/ComputeGallery](specs/compute__resource-manager__Microsoft.Compute__Compute__ComputeGallery.md) | 4 | 0 | 0 | 🟢 simple |
| [cosmos-db › Microsoft.DocumentDB/DocumentDB](specs/cosmos-db__resource-manager__Microsoft.DocumentDB__DocumentDB.md) | 4 | 4 | 0 | 🟢 simple |
| [resources › Microsoft.Resources/deploymentStacks](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md) | 4 | 0 | 4 | 🟢 simple |
| [workloads › Microsoft.Workloads/SAPVirtualInstance](specs/workloads__resource-manager__Microsoft.Workloads__SAPVirtualInstance.md) | 4 | 0 | 0 | 🟢 simple |
| [automation › Microsoft.Automation/Automation](specs/automation__resource-manager__Microsoft.Automation__Automation.md) | 3 | 1 | 2 | 🟢 simple |
| [billing › Microsoft.Billing/Billing](specs/billing__resource-manager__Microsoft.Billing__Billing.md) | 3 | 2 | 1 | 🟢 simple |
| [cdn › Microsoft.Cdn/Cdn](specs/cdn__resource-manager__Microsoft.Cdn__Cdn.md) | 3 | 1 | 2 | 🟢 simple |
| [containerinstance › Microsoft.ContainerInstance/ContainerInstance](specs/containerinstance__resource-manager__Microsoft.ContainerInstance__ContainerInstance.md) | 3 | 4 | 0 | 🟢 simple |
| [dnsresolver › Microsoft.Network/DnsResolver](specs/dnsresolver__resource-manager__Microsoft.Network__DnsResolver.md) | 3 | 0 | 3 | 🟢 simple |
| [management › Microsoft.Management/ManagementGroups](specs/management__resource-manager__Microsoft.Management__ManagementGroups.md) | 3 | 0 | 3 | 🟢 simple |
| [monitor › Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](specs/monitor__resource-manager__Microsoft.Insights__Insights__NetworkSecurityPerimeterApi.md) | 3 | 6 | 0 | 🟢 simple |
| [resourcegraph › Microsoft.ResourceGraph/ResourceGraph/GraphQueryApi](specs/resourcegraph__resource-manager__Microsoft.ResourceGraph__ResourceGraph__GraphQueryApi.md) | 3 | 0 | 3 | 🟢 simple |
| [resources › Microsoft.Resources/resources](specs/resources__resource-manager__Microsoft.Resources__resources.md) | 3 | 0 | 3 | 🟢 simple |
| [vmware › Microsoft.AVS/AVS](specs/vmware__resource-manager__Microsoft.AVS__AVS.md) | 3 | 0 | 3 | 🟢 simple |
| [advisor › Microsoft.Advisor/Advisor](specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md) | 2 | 1 | 1 | 🟢 simple |
| [appconfiguration › Microsoft.AppConfiguration/AppConfiguration](specs/appconfiguration__resource-manager__Microsoft.AppConfiguration__AppConfiguration.md) | 2 | 3 | 0 | 🟢 simple |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/ComponentAPIs](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__ComponentAPIs.md) | 2 | 2 | 0 | 🟢 simple |
| [azure-kusto › Microsoft.Kusto/Kusto](specs/azure-kusto__resource-manager__Microsoft.Kusto__Kusto.md) | 2 | 9 | 0 | 🟢 simple |
| [compute › Microsoft.Compute/Compute/Compute](specs/compute__resource-manager__Microsoft.Compute__Compute__Compute.md) | 2 | 2 | 0 | 🟢 simple |
| [migrate › Microsoft.OffAzure/OffAzure](specs/migrate__resource-manager__Microsoft.OffAzure__OffAzure.md) | 2 | 2 | 0 | 🟢 simple |
| [storagecache › Microsoft.StorageCache/StorageCache](specs/storagecache__resource-manager__Microsoft.StorageCache__StorageCache.md) | 2 | 0 | 2 | 🟢 simple |
| [alertsmanagement › Microsoft.AlertsManagement/PreviewAlertRule](specs/alertsmanagement__resource-manager__Microsoft.AlertsManagement__PreviewAlertRule.md) | 1 | 1 | 0 | 🟢 simple |
| [apimanagement › Microsoft.ApiManagement/AIGateway](specs/apimanagement__resource-manager__Microsoft.ApiManagement__AIGateway.md) | 1 | 1 | 0 | 🟢 simple |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/Components](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__Components.md) | 1 | 1 | 0 | 🟢 simple |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/Favorites](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__Favorites.md) | 1 | 1 | 0 | 🟢 simple |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/WebTestsApi](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__WebTestsApi.md) | 1 | 1 | 0 | 🟢 simple |
| [authorization › Microsoft.Authorization/Authorization/PrivilegedAccess](specs/authorization__resource-manager__Microsoft.Authorization__Authorization__PrivilegedAccess.md) | 1 | 1 | 0 | 🟢 simple |
| [azurestackhci › Microsoft.AzureStackHCI/StackHCI](specs/azurestackhci__resource-manager__Microsoft.AzureStackHCI__StackHCI.md) | 1 | 0 | 0 | 🟢 simple |
| [batch › Microsoft.Batch/Batch](specs/batch__resource-manager__Microsoft.Batch__Batch.md) | 1 | 0 | 1 | 🟢 simple |
| [botservice › Microsoft.BotService/BotService](specs/botservice__resource-manager__Microsoft.BotService__BotService.md) | 1 | 0 | 1 | 🟢 simple |
| [confidentialledger › Microsoft.ConfidentialLedger/ConfidentialLedger](specs/confidentialledger__resource-manager__Microsoft.ConfidentialLedger__ConfidentialLedger.md) | 1 | 0 | 1 | 🟢 simple |
| [databox › Microsoft.DataBox/DataBox](specs/databox__resource-manager__Microsoft.DataBox__DataBox.md) | 1 | 0 | 1 | 🟢 simple |
| [developerhub › Microsoft.DevHub/DeveloperHub](specs/developerhub__resource-manager__Microsoft.DevHub__DeveloperHub.md) | 1 | 0 | 0 | 🟢 simple |
| [education › Microsoft.Education/Education](specs/education__resource-manager__Microsoft.Education__Education.md) | 1 | 0 | 1 | 🟢 simple |
| [elasticsan › Microsoft.ElasticSan/ElasticSan](specs/elasticsan__resource-manager__Microsoft.ElasticSan__ElasticSan.md) | 1 | 0 | 1 | 🟢 simple |
| [eventhub › Microsoft.EventHub/Eventhub](specs/eventhub__resource-manager__Microsoft.EventHub__Eventhub.md) | 1 | 0 | 1 | 🟢 simple |
| [horizondb › Microsoft.HorizonDb/HorizonDb](specs/horizondb__resource-manager__Microsoft.HorizonDb__HorizonDb.md) | 1 | 1 | 0 | 🟢 simple |
| [hybridcompute › Microsoft.HybridCompute/HybridCompute](specs/hybridcompute__resource-manager__Microsoft.HybridCompute__HybridCompute.md) | 1 | 0 | 1 | 🟢 simple |
| [keyvault › Microsoft.KeyVault/KeyVault](specs/keyvault__resource-manager__Microsoft.KeyVault__KeyVault.md) | 1 | 1 | 0 | 🟢 simple |
| [peering › Microsoft.Peering/Peering](specs/peering__resource-manager__Microsoft.Peering__Peering.md) | 1 | 0 | 1 | 🟢 simple |
| [recoveryservicesdatareplication › Microsoft.DataReplication/DataReplication](specs/recoveryservicesdatareplication__resource-manager__Microsoft.DataReplication__DataReplication.md) | 1 | 0 | 0 | 🟢 simple |
| [reservations › Microsoft.Capacity/Reservations/Quota](specs/reservations__resource-manager__Microsoft.Capacity__Reservations__Quota.md) | 1 | 1 | 0 | 🟢 simple |
| [resourcegraph › Microsoft.ResourceGraph/ResourceGraph/ResourceGraphApi](specs/resourcegraph__resource-manager__Microsoft.ResourceGraph__ResourceGraph__ResourceGraphApi.md) | 1 | 0 | 1 | 🟢 simple |
| [resources › Microsoft.Resources/subscriptions](specs/resources__resource-manager__Microsoft.Resources__subscriptions.md) | 1 | 0 | 1 | 🟢 simple |
| [security › Microsoft.Security/Security/ATPSettingsAPI](specs/security__resource-manager__Microsoft.Security__Security__ATPSettingsAPI.md) | 1 | 0 | 1 | 🟢 simple |
| [security › Microsoft.Security/Security/DefenderForStorageAPI](specs/security__resource-manager__Microsoft.Security__Security__DefenderForStorageAPI.md) | 1 | 0 | 1 | 🟢 simple |
| [security › Microsoft.Security/Security/LocationsAPI](specs/security__resource-manager__Microsoft.Security__Security__LocationsAPI.md) | 1 | 1 | 0 | 🟢 simple |
| [security › Microsoft.Security/Security/SecuritySolutionsAPI](specs/security__resource-manager__Microsoft.Security__Security__SecuritySolutionsAPI.md) | 1 | 1 | 0 | 🟢 simple |

*Issues* excludes resource actions that are fixed automatically by registering their resource. *Via PORO* counts PORO-fixed and rule-gap issues.

<a id="library-changes"></a>
## 📚 Library changes (6)

The specs are correct; `resolveArmResources` (typespec-azure-resource-manager) must change.

- **[Versioned resolveArmResources drops resource models in an `@armLibraryNamespace`](fix-guide.md#library-namespace-drop)** (also counted as a spec fix) — [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#library-namespace-drop-6)
- **[Resource type segment is an enum-valued path parameter (needs library/emitter design)](fix-guide.md#parameterized-type)** — [`Microsoft.Network/dnsZones/{recordType}`](specs/dns__resource-manager__Microsoft.Network__Dns.md#parameterized-type-1), [`microsoft.insights/components/{scopePath}`](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md#parameterized-type-1), [`Microsoft.Network/privateDnsZones/{recordType}`](specs/privatedns__resource-manager__Microsoft.Network__PrivateDns.md#parameterized-type-1), [`Microsoft.EventGrid/{parentType}/privateEndpointConnections`](specs/eventgrid__resource-manager__Microsoft.EventGrid__EventGrid.md#parameterized-type-1), [`Microsoft.Security/sqlVulnerabilityAssessments/scans/{operationId}`](specs/security__resource-manager__Microsoft.Security__Security__SqlVulnerabilityAssessmentsAPI.md#parameterized-type-1)

## ⚙️ Bicep emitter changes (61)

The metadata is sufficient; a Bicep emitter built on `resolveArmResources` needs a mapping or filter rule. No spec change.

| Rule | Issues |
| --- | --- |
| [Mapping: one resource type, different schemas per scope](emitter.md#generator-multi-schema) | 2 |
| [Mapping: PATCH-only resources are writable](emitter.md#generator-patch-scope) | 1 |
| [TypeSpec-only resources removed by a clear filter rule](emitter.md#generator-filter) | 35 |
| [TypeSpec-only resources with no clear filter rule](emitter.md#generator-filter-unclear) | 7 |
| [TypeSpec name stricter than Bicep (discuss with the Bicep team)](emitter.md#generator-stricter-name) | 6 |
| [Mapping: body comes from PUT request + GET response, not the resource model](emitter.md#generator-body-source) | 8 |
| [Provider namespace casing differs (case-insensitive)](emitter.md#generator-casing) | 1 |
| [Function named after the operation, not the @action segment](emitter.md#generator-function-name) | 1 |

## ⏸ Missing APIs (367)

104 folders have no TypeSpec; 170 folders have older api-versions not in TypeSpec. Not actionable as TypeSpec encoding fixes → [coverage](coverage.md).

<a id="schema-differences"></a>
## Schema (body property) differences explained

If the swagger is generated from TypeSpec, why would body properties differ? The root causes found:

| Root cause | Issues | Bucket |
| --- | --- | --- |
| The operation is attached to another resource's model, so the resolver reports that model's body. | 20 | 🔧 TypeSpec encoding changes |
| Bicep for that api-version is generated from a hand-written swagger, not the TypeSpec output. | 4 | ⏸ Missing APIs (not covered by TypeSpec) |
| Library phantom resource entries or one type with different schemas per scope; see each issue. | 2 | undefined |
| Resource body properties differ | 1 | 🔧 TypeSpec encoding changes |
| Read-only / visibility properties that Bicep includes or drops differently. | 1 | ⚙️ Bicep emitter changes |
| Bicep builds the body from operation request/response bodies (e.g. PUT-only when GET has no body), not the declared resource model. | 1 | ⚙️ Bicep emitter changes |

<a id="verdicts"></a>
## Verdicts

Every issue is diagnosed from the operation's ARM decorators, resource registration, interface, the PORO findings and the generated (versioned) swagger. *Encoding* means an API-neutral spec fix; *resolveArmResources bug* means the encoding is correct but the metadata is wrong.

| Verdict | Issues | Specs | Fix types |
| --- | --- | --- | --- |
| TypeSpec encoding (API-neutral) | 203 | 67 | [Deployment scopes differ](fix-guide.md#scope) (5), [Register an unregistered resource](fix-guide.md#register-resource) (64), [list* function not a resource action](fix-guide.md#list-function) (55), [Action attached to an ancestor resource (path has an unmodeled resource)](fix-guide.md#generator-function-owner) (38), [Operation attached to the wrong resource model](fix-guide.md#wrong-model) (20), [Resource name constraint differs](fix-guide.md#resource-name) (18), [Resource body properties differ](fix-guide.md#properties) (1), [TypeSpec-only resources with no clear filter rule](fix-guide.md#generator-filter-unclear) (2) |
| Wire-API change (needs breaking-change approval) | 3 | 2 | [Resource name constraint differs](fix-guide.md#resource-name) (3) |
| resolveArmResources bug (correct encoding) | 23 | 6 | [list* function not a resource action](fix-guide.md#list-function) (19), [Resource model declared in a library namespace (dropped by versioned resolveArmResources)](fix-guide.md#library-namespace-drop) (1), [Deployment scopes differ](fix-guide.md#scope) (2), [Resource action missing from some TypeSpec versions](fix-guide.md#function-versioning) (1) |
| Library / emitter design needed | 5 | 5 | [Resource type segment is an enum-valued path parameter (needs library/emitter design)](fix-guide.md#parameterized-type) (5) |
| Discuss with the Bicep team | 6 | 3 | [TypeSpec name stricter than Bicep (discuss with the Bicep team)](fix-guide.md#generator-stricter-name) (6) |
| Bicep emitter mapping (metadata sufficient) | 48 | 22 | [Mapping: PATCH-only resources are writable](fix-guide.md#generator-patch-scope) (1), [TypeSpec-only resources removed by a clear filter rule](fix-guide.md#generator-filter) (35), [Function named after the operation, not the @action segment](fix-guide.md#generator-function-name) (1), [Mapping: body comes from PUT request + GET response, not the resource model](fix-guide.md#generator-body-source) (8), [Provider namespace casing differs (case-insensitive)](fix-guide.md#generator-casing) (1), [Mapping: one resource type, different schemas per scope](fix-guide.md#generator-multi-schema) (2) |
| API not in TypeSpec | 374 | 294 | [Bicep api-versions not in TypeSpec](fix-guide.md#version-not-in-typespec) (170), [No TypeSpec project](fix-guide.md#no-typespec) (104), [Version not in the TypeSpec project that defines the resource](fix-guide.md#version-not-in-owning-project) (78), [Resource not in TypeSpec (still only in hand-written swagger)](fix-guide.md#add-resource) (5), [TypeSpec registers no resources: Bicep generates from swagger](fix-guide.md#swagger-fallback) (6), [list* function not a resource action](fix-guide.md#list-function) (4), [Deployment scopes differ](fix-guide.md#scope) (3), [Bicep version generated from hand-written swagger, not TypeSpec output](fix-guide.md#handwritten-swagger) (4) |
| Needs further research | 10 | 6 | [TypeSpec-only resources with no clear filter rule](fix-guide.md#generator-filter-unclear) (5), [Deployment scopes differ](fix-guide.md#scope) (5) |
| No work | 270 | 74 | [Resource action fixed by registering its resource (no extra work)](fix-guide.md#fixed-by-registration) (22), [Operations dropped by resolveArmResources with no Bicep resource/function](fix-guide.md#no-bicep-impact) (248) |

### Encoding causes and the lint that catches them

| Cause | Issues | Specs | Rule |
| --- | --- | --- | --- |
| Resource registration (see the fix type) | 84 | 34 | PORO `unregistered-resource` (#5842) |
| Action path has resource segments between the decorated resource and the action | 40 | 17 | proposed: action-path-matches-resource |
| Operation's resource model is not a registered ARM resource | 19 | 7 | PORO `unregistered-resource` (#5842) |
| Fixed resource names are in the wire API but not modeled as singleton/literal names | 18 | 5 | proposed: enum-name-parameter-is-singleton |
| ARM operation declared at namespace scope, outside any interface | 17 | 12 | `use-interface` (exists; suppressed in these specs) |
| Operation has no ARM operation decorator | 8 | 6 | PORO `no-operation-decorator` (#5842) |
| ARM operation decorator does not match the HTTP verb | 6 | 6 | operation-verb-agreement (#5843) |
| ARM operation in an interface without `@armResourceOperations` | 5 | 2 | `arm-resource-interface-requires-decorator` (exists; suppressed in these specs) |
| Operation attached to a resource whose instance path does not prefix the operation path | 5 | 3 | PORO `wrong-resource` (#5842, #6198) |
| Resource name constraint is not in the wire API | 3 | 2 | — |
| Resource-instance action declared as a provider or collection action | 1 | 1 | PORO `wrong-operation-decorator` (#5842) |

Rules marked *proposed* are new checks → [prevention](prevention.md).

<a id="needs-consultation"></a>
## Needs consultation (39)

These cannot be fixed in a spec PR alone. Everything else is an API-neutral encoding fix, an emitter rule or no work.

### Breaking wire-API changes (need breaking-change approval) (3)

- [`Microsoft.App/containerApps/detectorProperties`](specs/app__resource-manager__Microsoft.App__ContainerApps.md#resource-name-4) — [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps) ([issues](specs/app__resource-manager__Microsoft.App__ContainerApps.md)) · [Microsoft.App/ContainerApps/ContainerApp.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L13) — Constraining the name to Bicep's values changes the wire API's name parameter.
- [`Microsoft.App/managedEnvironments/detectorProperties`](specs/app__resource-manager__Microsoft.App__ContainerApps.md#resource-name-5) — [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps) ([issues](specs/app__resource-manager__Microsoft.App__ContainerApps.md)) · [Microsoft.App/ContainerApps/ManagedEnvironment.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L15) — Constraining the name to Bicep's values changes the wire API's name parameter.
- [`Microsoft.Security/advancedThreatProtectionSettings`](specs/security__resource-manager__Microsoft.Security__Security__ATPSettingsAPI.md#resource-name-1) — [security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI) ([issues](specs/security__resource-manager__Microsoft.Security__Security__ATPSettingsAPI.md)) · [Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp#L15) — TypeSpec and Bicep disagree on the literal name; aligning them changes the wire path.

### Library fixes (typespec-azure-resource-manager) (28)

- [`Microsoft.Migrate/migrateProjects`](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md#list-function-1) `POST …/{projectName}/taskSummary` — [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) ([issues](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md)) · [Microsoft.Migrate/Waves/routes.tsp:188](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L188) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`Microsoft.Migrate/migrateProjects`](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md#list-function-2) `POST …/{projectName}/generateWavePlan` — [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) ([issues](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md)) · [Microsoft.Migrate/Waves/routes.tsp:45](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L45) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`Microsoft.Migrate/migrateProjects`](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md#list-function-3) `POST …/{projectName}/refreshEntities` — [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) ([issues](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md)) · [Microsoft.Migrate/Waves/routes.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L55) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`Microsoft.Migrate/migrateProjects`](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md#list-function-4) `POST …/{projectName}/createWavesFromPlan` — [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) ([issues](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md)) · [Microsoft.Migrate/Waves/routes.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L64) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`Microsoft.Migrate/migrateProjects`](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md#list-function-5) `POST …/{projectName}/fetchSASUri` — [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) ([issues](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md)) · [Microsoft.Migrate/Waves/routes.tsp:83](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L83) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`Microsoft.Migrate/migrateProjects`](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md#list-function-6) `POST …/{projectName}/getWavePlans` — [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) ([issues](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md)) · [Microsoft.Migrate/Waves/routes.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L74) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`Microsoft.Migrate/migrateProjects`](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md#list-function-7) `POST …/{projectName}/importWavePlan` — [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) ([issues](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md)) · [Microsoft.Migrate/Waves/routes.tsp:92](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L92) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#library-namespace-drop-6) `GET …/reservations/{reservationName}` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:49](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L49) — resolveArmResources drops resources whose model is in a library namespace when called per service version; an extra call on that namespace (or moving the model) works around it. · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#list-function-1) `POST …/{reservationName}/getResourceLimits` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/main.tsp:71](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L71) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#list-function-2) `POST …/{reservationName}/getBillingReport` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/main.tsp:89](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L89) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#list-function-3) `POST …/{reservationName}/getBillingStatus` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/main.tsp:80](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L80) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#list-function-4) `POST …/{reservationName}/latestLinkedSaaS` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/main.tsp:108](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L108) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#list-function-5) `POST …/{reservationName}/linkSaaS` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/main.tsp:98](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L98) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`Microsoft.RecoveryServices/vaults`](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md#list-function-1) `POST …/{vaultName}/backupCrossTenantVaultMappingStatus` — [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) ([issues](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md)) · [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:115](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L115) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md#list-function-2) `POST …/{fabricName}/getRecoveryPoints` — [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) ([issues](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md)) · [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:477](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L477) — Correctly encoded, but resolveArmResources does not return it as Bicep expects. · [Azure/typespec-azure#6328](https://github.com/Azure/typespec-azure/issues/6328)
- [`Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md#list-function-3) `POST …/{fabricName}/preCheckRestore` — [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) ([issues](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md)) · [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:450](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L450) — Correctly encoded, but resolveArmResources does not return it as Bicep expects. · [Azure/typespec-azure#6328](https://github.com/Azure/typespec-azure/issues/6328)
- [`Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md#list-function-4) `POST …/{fabricName}/restore` — [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) ([issues](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md)) · [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:434](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L434) — Correctly encoded, but resolveArmResources does not return it as Bicep expects. · [Azure/typespec-azure#6328](https://github.com/Azure/typespec-azure/issues/6328)
- [`Microsoft.Resources/deploymentStacks`](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md#scope-2) — [resources/resource-manager/Microsoft.Resources/deploymentStacks](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks) ([issues](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md)) · [Microsoft.Resources/deploymentStacks/models.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/models.tsp#L14) — Correctly encoded, but resolveArmResources does not return it as Bicep expects. · [Azure/typespec-azure#6328](https://github.com/Azure/typespec-azure/issues/6328)
- [`Microsoft.Resources/deploymentStacksWhatIfResults`](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md#scope-4) — [resources/resource-manager/Microsoft.Resources/deploymentStacks](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks) ([issues](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md)) · [Microsoft.Resources/deploymentStacks/models-whatIf.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/models-whatIf.tsp#L14) — Correctly encoded, but resolveArmResources does not return it as Bicep expects. · [Azure/typespec-azure#6328](https://github.com/Azure/typespec-azure/issues/6328)
- [`Microsoft.SecurityInsights/entities`](specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#function-versioning-9) `POST …/{entityId}/runPlaybook` — [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) ([issues](specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md)) · [Microsoft.SecurityInsights/SecurityInsights/Entity.tsp:60](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Entity.tsp#L60) — The generated swagger for the version has the action, but the versioned resolveArmResources projection does not. · [Azure/typespec-azure#6316](https://github.com/Azure/typespec-azure/issues/6316)
- [`Microsoft.AVS/locations`](specs/vmware__resource-manager__Microsoft.AVS__AVS.md#list-function-1) `POST …/{location}/checkQuotaAvailability` — [vmware/resource-manager/Microsoft.AVS/AVS](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmware/resource-manager/Microsoft.AVS/AVS) ([issues](specs/vmware__resource-manager__Microsoft.AVS__AVS.md)) · [Microsoft.AVS/AVS/locations.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmware/resource-manager/Microsoft.AVS/AVS/locations.tsp#L22) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`Microsoft.AVS/locations`](specs/vmware__resource-manager__Microsoft.AVS__AVS.md#list-function-2) `POST …/{location}/checkTrialAvailability` — [vmware/resource-manager/Microsoft.AVS/AVS](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmware/resource-manager/Microsoft.AVS/AVS) ([issues](specs/vmware__resource-manager__Microsoft.AVS__AVS.md)) · [Microsoft.AVS/AVS/locations.tsp:11](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmware/resource-manager/Microsoft.AVS/AVS/locations.tsp#L11) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`Microsoft.AVS/locations/serviceComponents`](specs/vmware__resource-manager__Microsoft.AVS__AVS.md#list-function-3) `POST …/{serviceComponentName}/checkAvailability` — [vmware/resource-manager/Microsoft.AVS/AVS](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmware/resource-manager/Microsoft.AVS/AVS) ([issues](specs/vmware__resource-manager__Microsoft.AVS__AVS.md)) · [Microsoft.AVS/AVS/serviceComponents.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmware/resource-manager/Microsoft.AVS/AVS/serviceComponents.tsp#L14) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
- [`Microsoft.Network/dnsZones/{recordType}`](specs/dns__resource-manager__Microsoft.Network__Dns.md#parameterized-type-1) — [dns/resource-manager/Microsoft.Network/Dns](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dns/resource-manager/Microsoft.Network/Dns) ([issues](specs/dns__resource-manager__Microsoft.Network__Dns.md)) · [Microsoft.Network/Dns/RecordSet.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dns/resource-manager/Microsoft.Network/Dns/RecordSet.tsp#L35) — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- [`microsoft.insights/components/{scopePath}`](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md#parameterized-type-1) — [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems) ([issues](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md)) · [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L56) — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- [`Microsoft.Network/privateDnsZones/{recordType}`](specs/privatedns__resource-manager__Microsoft.Network__PrivateDns.md#parameterized-type-1) — [privatedns/resource-manager/Microsoft.Network/PrivateDns](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns) ([issues](specs/privatedns__resource-manager__Microsoft.Network__PrivateDns.md)) · [Microsoft.Network/PrivateDns/RecordSet.tsp:93](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/RecordSet.tsp#L93) — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- [`Microsoft.EventGrid/{parentType}/privateEndpointConnections`](specs/eventgrid__resource-manager__Microsoft.EventGrid__EventGrid.md#parameterized-type-1) `GET …/privateEndpointConnections/{privateEndpointConnectionName}` — [eventgrid/resource-manager/Microsoft.EventGrid/EventGrid](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid) ([issues](specs/eventgrid__resource-manager__Microsoft.EventGrid__EventGrid.md)) · [Microsoft.EventGrid/EventGrid/PrivateEndpointConnection.tsp:57](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateEndpointConnection.tsp#L57) — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- [`Microsoft.Security/sqlVulnerabilityAssessments/scans/{operationId}`](specs/security__resource-manager__Microsoft.Security__Security__SqlVulnerabilityAssessmentsAPI.md#parameterized-type-1) `GET …/scanOperationResults/{operationId}` — [security/resource-manager/Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI) ([issues](specs/security__resource-manager__Microsoft.Security__Security__SqlVulnerabilityAssessmentsAPI.md)) · [Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI/SqlVulnerabilityAssessmentSettings.tsp:177](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI/SqlVulnerabilityAssessmentSettings.tsp#L177) — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)

### Resources not in TypeSpec (service team; likely next api-version) (8)

Resources Bicep has (from swagger) that no TypeSpec project describes; resolved by the service team as resources move to TypeSpec, usually with the next api-version. 3 specs: [applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md) (1), [resources › Microsoft.Resources/resources](specs/resources__resource-manager__Microsoft.Resources__resources.md) (3), [security › Microsoft.Security/Security/AlertsAPI](specs/security__resource-manager__Microsoft.Security__Security__AlertsAPI.md) (4)

## More

[Fix guide](fix-guide.md) · [Missing APIs & correlation](coverage.md) · [Emitter changes](emitter.md) · [PORO correlation](lint-correlation.md) · [PORO coverage gaps](poro-gaps.md) · [Prevention checks](prevention.md) · [Methodology](methodology.md) · [Burndown plan](burndown.md) · [Dashboard](dashboard/index.html) · [burndown.csv](burndown.csv) · [issues-by-spec.csv](issues-by-spec.csv) · [worklist.json](worklist.json)
