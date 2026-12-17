# ARM TypeSpec → Bicep types parity — 2026-12-16

Inputs: azure-rest-api-specs [`9ba187d9cf`](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a) · bicep-types-az [`c2045617c3`](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f) · provider-or-resource-operation ([typespec-azure#6221](https://github.com/Azure/typespec-azure/pull/6221)) · ARM library [0.75.1-dev.d22795788e (release/december-2026 @ d22795788e)](https://github.com/Azure/typespec-azure/tree/d22795788e44e50ada23a3fbed8f07c3cdcde598)

**Question:** what must change so that Bicep types generated from `resolveArmResources` metadata for existing TypeSpec specs are the *same* as today's `generated/` types?

## Where every Bicep types.json stands

Each of the 3404 resource `types.json` files (402 folders) is in exactly one category; a folder is listed under every category its files fall in. Definitions and per-folder lists: [breakdown](breakdown.md).

| Category | types.json files | Folders with these files | Resource encoding issues | Operation encoding issues | Other issues |
| --- | --- | --- | --- | --- | --- |
| [✅ Matched](breakdown.md#matched) | 700 | 240 | — | — | — |
| [🔧 TypeSpec encoding issue](breakdown.md#encoding) | 152 | 50 | 126 | 30 | 22 |
| [🚫 No resources encoded](breakdown.md#no-resources) | 13 | 6 | — | — | — |
| [🧩 Library, design or breaking issue](breakdown.md#consult) | 33 | 10 | — | — | 26 |
| [➕ TypeSpec missing resources](breakdown.md#missing-apis) | 16 | 8 | — | — | — |
| [🕰️ Older versions missing TypeSpec](breakdown.md#older-versions) | 2094 | 167 | — | — | — |
| [⏳ TypeSpec versions not yet in Bicep](breakdown.md#no-overlap) | 78 | 3 | — | — | — |
| [⛔ No TypeSpec](breakdown.md#no-typespec) | 318 | 104 | — | — | — |
| **Total** | **3404** | **402** | **126** | **30** | **46** |

Only api-versions that TypeSpec describes are checked for issues; earlier api-versions are counted as [🕰️ Older versions missing TypeSpec](breakdown.md#older-versions). The 152 encoding-issue files trace to **126 resource and 30 operation encoding issues** in 57 TypeSpec projects; each issue is one TypeSpec fix that repeats across every api-version generated from it. Resource issues: registration, name, scope, properties, versioning. Operation issues: list functions, operations on the wrong model or resource type, action versioning. *Other issues* are library bugs, design gaps, breaking changes and open questions (see [needs consultation](README.md#needs-consultation)); an encoding-issue file can have these too. The 13 [🚫 No resources encoded](breakdown.md#no-resources) files are in 6 folders, one fix each. The [verdicts](README.md#verdicts) table counts 158 encoding issues: these 156 plus 2 on TypeSpec-only resources, which touch no Bicep file.

## Summary

- **65 TypeSpec projects need API-neutral encoding changes** (202 issues; one PR per spec). By complexity: 40 simple, 25 moderate, 0 complex specs.
- **65 of these issues are fixed by resolving `provider-or-resource-operation` violations**; 23 more are the same pattern but not flagged by the rule (rule gap); 18 have a related violation with unknown effect; 118 are Bicep-specific → [PORO correlation](lint-correlation.md).
- **PORO coverage gaps:** 138 of 283 operations behind encoding issues are in the rule's scope but not reported, in 27 specs; most are operations associated with a registered model whose route or verb does not match it → [PORO coverage gaps](poro-gaps.md).
- **ARM rules** (new: `arm-resource-action-attachment`, `model-as-resource`, `provider-or-resource-operation`; corrected: `lro-response-mismatch`, `use-operation-decorator`): flag **108 of 158** encoding issues on the issue's own operation or model (50 of 58 specs) and **4 of 6** zero-resource specs; 50 encoding issues are not flagged; 826 of 1300 findings point at no parity issue → [rule correlation](rules.md).
- **ARM library effect** (0.75.1-dev.d22795788e (release/december-2026 @ d22795788e) vs 0.75.0 on the same specs): 117 issues resolved, 8 introduced; TypeSpec issues 246 → 202, specs to fix 77 → 65, library bugs 24 → 9 → [changes](changes.md).
- **5 library issues to file** (1 also needs a spec fix: resource model in a versioned library namespace) → [below](#library-changes).
- **24 issues need consultation** outside a spec PR (3 breaking-change, 13 library, 8 service-team) → [below](#needs-consultation). Verdicts for every issue → [below](#verdicts).
- **104 of 402 Bicep folders have no TypeSpec**; 170 more have Bicep api-versions TypeSpec doesn't describe → [missing APIs](coverage.md).
- Everything else is a Bicep emitter mapping/filter rule: the metadata is sufficient → [emitter changes](emitter.md).

## Burndown plan

- **TypeSpec encoding fixes:** 58 specs (40 easy, 18 moderate), planned completion **2027-01-27** → [burndown](burndown.md#encoding).
- **Zero-resource specs:** 6 specs, planned completion **2027-02-24** → [burndown](burndown.md#zero-resources).
- **Library fixes:** 4 tracked fixes affecting 9 specs; **emitter rules:** 5 rules in [#6327](https://github.com/Azure/typespec-azure/issues/6327); **API mismatches to investigate:** 39 issues in [#6328](https://github.com/Azure/typespec-azure/issues/6328) → [burndown](burndown.md#library).

## Ready now

Folders/api-versions whose Bicep types could be generated from TypeSpec metadata today, with no spec or library change.

|  | Folders | Folder + api-version pairs |
| --- | --- | --- |
| Ready, given the emitter rules | **122** of 298 with TypeSpec | **700** of 908 in TypeSpec (3326 in Bicep) |
| Ready with no emitter rules | 121 | 680 |

A folder is ready when it has TypeSpec for every Bicep api-version and no TypeSpec, library or missing-API issue. A pair is ready when TypeSpec has that api-version and no TypeSpec or library issue touches it. Per-folder status: [coverage](coverage.md#correlated-folders-298).

## Findings by bucket

| Bucket | Specs | Issues |
| --- | --- | --- |
| [🔧 TypeSpec encoding changes](#typespec-encoding-changes) | 65 | 224 |
| [📚 Library changes](#library-changes) | 4 | 4 |
| [⚙️ Bicep emitter changes](emitter.md) | 23 | 62 |
| [⏸ Missing APIs (not covered by TypeSpec)](coverage.md) | 293 | 363 |
| [ℹ️ No Bicep impact](emitter.md#no-bicep-impact) | 59 | 179 |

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
| ❔ related PORO violation, effect unknown | 18 | 8 |
| 🕳 PORO pattern, not flagged (rule gap) | 23 | 9 |
| 🅱 Bicep-specific (outside PORO) | 118 | 36 |

Fixing the PORO violations (plus the 23 rule-gap cases) leaves 110 Bicep-specific issues needing work. [Every PORO violation and its Bicep effect](lint-correlation.md).

### By fix type

| Fix type | Issues | Specs | Complexity |
| --- | --- | --- | --- |
| [Register an unregistered resource](fix-guide.md#register-resource) | 64 | 31 | 🟢 simple |
| [Resource action fixed by registering its resource (no extra work)](fix-guide.md#fixed-by-registration) | 22 | 6 | — |
| [list* function not a resource action](fix-guide.md#list-function) | 35 | 17 | 🟢 simple |
| [Resource name constraint differs](fix-guide.md#resource-name) | 21 | 7 | 🟢 simple |
| [Deployment scopes differ](fix-guide.md#scope) | 15 | 8 | 🟢 simple |
| [Resource body properties differ](fix-guide.md#properties) | 28 | 11 | 🟡 moderate |
| [Resource model declared in a library namespace (dropped by versioned resolveArmResources)](fix-guide.md#library-namespace-drop) | 1 | 1 | 🟢 simple |
| [Action attached to an ancestor resource (path has an unmodeled resource)](fix-guide.md#generator-function-owner) | 38 | 17 | 🟡 moderate |

### Specs (65)

Hardest first. Each page lists every issue with the specific fix, source links, Bicep links and the related PORO violation.

| Spec | Issues | Via PORO | Bicep-specific | Complexity |
| --- | --- | --- | --- | --- |
| [web › Microsoft.Web/AppService](specs/web__resource-manager__Microsoft.Web__AppService.md) | 22 | 3 | 19 | 🟡 moderate |
| [sql › Microsoft.Sql/SQL](specs/sql__resource-manager__Microsoft.Sql__SQL.md) | 18 | 3 | 15 | 🟡 moderate |
| [confluent › Microsoft.Confluent/Confluent](specs/confluent__resource-manager__Microsoft.Confluent__Confluent.md) | 10 | 1 | 9 | 🟡 moderate |
| [cognitiveservices › Microsoft.CognitiveServices/CognitiveServices](specs/cognitiveservices__resource-manager__Microsoft.CognitiveServices__CognitiveServices.md) | 8 | 0 | 8 | 🟡 moderate |
| [securityinsights › Microsoft.SecurityInsights/SecurityInsights](specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md) | 6 | 2 | 0 | 🟡 moderate |
| [app › Microsoft.App/ContainerApps](specs/app__resource-manager__Microsoft.App__ContainerApps.md) | 5 | 2 | 3 | 🟡 moderate |
| [datafactory › Microsoft.DataFactory/DataFactory](specs/datafactory__resource-manager__Microsoft.DataFactory__DataFactory.md) | 5 | 0 | 5 | 🟡 moderate |
| [recoveryservices › Microsoft.RecoveryServices/RecoveryServices](specs/recoveryservices__resource-manager__Microsoft.RecoveryServices__RecoveryServices.md) | 5 | 1 | 4 | 🟡 moderate |
| [apimanagement › Microsoft.ApiManagement/ApiManagement](specs/apimanagement__resource-manager__Microsoft.ApiManagement__ApiManagement.md) | 4 | 3 | 1 | 🟡 moderate |
| [operationalinsights › Microsoft.OperationalInsights/OperationalInsights](specs/operationalinsights__resource-manager__Microsoft.OperationalInsights__OperationalInsights.md) | 4 | 1 | 3 | 🟡 moderate |
| [automation › Microsoft.Automation/Automation](specs/automation__resource-manager__Microsoft.Automation__Automation.md) | 3 | 1 | 2 | 🟡 moderate |
| [iothub › Microsoft.Devices/IoTHub](specs/iothub__resource-manager__Microsoft.Devices__IoTHub.md) | 3 | 0 | 3 | 🟡 moderate |
| [datadog › Microsoft.Datadog/Datadog](specs/datadog__resource-manager__Microsoft.Datadog__Datadog.md) | 2 | 1 | 1 | 🟡 moderate |
| [hdinsight › Microsoft.HDInsight/HDInsight](specs/hdinsight__resource-manager__Microsoft.HDInsight__HDInsight.md) | 2 | 0 | 2 | 🟡 moderate |
| [marketplace › Microsoft.Marketplace/Marketplace](specs/marketplace__resource-manager__Microsoft.Marketplace__Marketplace.md) | 2 | 0 | 2 | 🟡 moderate |
| [recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md) | 2 | 0 | 2 | 🟡 moderate |
| [authorization › Microsoft.Authorization/Authorization/AccessReview](specs/authorization__resource-manager__Microsoft.Authorization__Authorization__AccessReview.md) | 1 | 0 | 1 | 🟡 moderate |
| [containerservice › Microsoft.ContainerService/aks](specs/containerservice__resource-manager__Microsoft.ContainerService__aks.md) | 1 | 0 | 1 | 🟡 moderate |
| [databoxedge › Microsoft.DataBoxEdge/DataBoxEdge](specs/databoxedge__resource-manager__Microsoft.DataBoxEdge__DataBoxEdge.md) | 1 | 0 | 1 | 🟡 moderate |
| [datamigration › Microsoft.DataMigration/DataMigration](specs/datamigration__resource-manager__Microsoft.DataMigration__DataMigration.md) | 1 | 0 | 1 | 🟡 moderate |
| [deviceprovisioningservices › Microsoft.Devices/DeviceProvisioningServices](specs/deviceprovisioningservices__resource-manager__Microsoft.Devices__DeviceProvisioningServices.md) | 1 | 0 | 1 | 🟡 moderate |
| [devtestlabs › Microsoft.DevTestLab/DevTestLabs](specs/devtestlabs__resource-manager__Microsoft.DevTestLab__DevTestLabs.md) | 1 | 0 | 1 | 🟡 moderate |
| [providerhub › Microsoft.ProviderHub/ProviderHub](specs/providerhub__resource-manager__Microsoft.ProviderHub__ProviderHub.md) | 1 | 0 | 1 | 🟡 moderate |
| [storagesync › Microsoft.StorageSync/StorageSync](specs/storagesync__resource-manager__Microsoft.StorageSync__StorageSync.md) | 1 | 0 | 1 | 🟡 moderate |
| [subscription › Microsoft.Subscription/Subscription](specs/subscription__resource-manager__Microsoft.Subscription__Subscription.md) | 1 | 0 | 1 | 🟡 moderate |
| [network › Microsoft.Network/Network](specs/network__resource-manager__Microsoft.Network__Network.md) | 13 | 11 | 1 | 🟢 simple |
| [appcomplianceautomation › Microsoft.AppComplianceAutomation/AppComplianceAutomation](specs/appcomplianceautomation__resource-manager__Microsoft.AppComplianceAutomation__AppComplianceAutomation.md) | 6 | 6 | 0 | 🟢 simple |
| [dataprotection › Microsoft.DataProtection/DataProtection](specs/dataprotection__resource-manager__Microsoft.DataProtection__DataProtection.md) | 6 | 6 | 0 | 🟢 simple |
| [purestorage › PureStorage.Block/PureStorageBlock](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md) | 6 | 0 | 6 | 🟢 simple |
| [compute › Microsoft.Compute/Compute/ComputeGallery](specs/compute__resource-manager__Microsoft.Compute__Compute__ComputeGallery.md) | 4 | 0 | 0 | 🟢 simple |
| [cosmos-db › Microsoft.DocumentDB/DocumentDB](specs/cosmos-db__resource-manager__Microsoft.DocumentDB__DocumentDB.md) | 4 | 4 | 0 | 🟢 simple |
| [resources › Microsoft.Resources/deploymentStacks](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md) | 4 | 0 | 4 | 🟢 simple |
| [workloads › Microsoft.Workloads/SAPVirtualInstance](specs/workloads__resource-manager__Microsoft.Workloads__SAPVirtualInstance.md) | 4 | 0 | 0 | 🟢 simple |
| [billing › Microsoft.Billing/Billing](specs/billing__resource-manager__Microsoft.Billing__Billing.md) | 3 | 2 | 1 | 🟢 simple |
| [containerinstance › Microsoft.ContainerInstance/ContainerInstance](specs/containerinstance__resource-manager__Microsoft.ContainerInstance__ContainerInstance.md) | 3 | 4 | 0 | 🟢 simple |
| [monitor › Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](specs/monitor__resource-manager__Microsoft.Insights__Insights__NetworkSecurityPerimeterApi.md) | 3 | 6 | 0 | 🟢 simple |
| [resources › Microsoft.Resources/resources](specs/resources__resource-manager__Microsoft.Resources__resources.md) | 3 | 0 | 3 | 🟢 simple |
| [appconfiguration › Microsoft.AppConfiguration/AppConfiguration](specs/appconfiguration__resource-manager__Microsoft.AppConfiguration__AppConfiguration.md) | 2 | 3 | 0 | 🟢 simple |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/ComponentAPIs](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__ComponentAPIs.md) | 2 | 2 | 0 | 🟢 simple |
| [azure-kusto › Microsoft.Kusto/Kusto](specs/azure-kusto__resource-manager__Microsoft.Kusto__Kusto.md) | 2 | 9 | 0 | 🟢 simple |
| [compute › Microsoft.Compute/Compute/Compute](specs/compute__resource-manager__Microsoft.Compute__Compute__Compute.md) | 2 | 2 | 0 | 🟢 simple |
| [migrate › Microsoft.OffAzure/OffAzure](specs/migrate__resource-manager__Microsoft.OffAzure__OffAzure.md) | 2 | 2 | 0 | 🟢 simple |
| [advisor › Microsoft.Advisor/Advisor](specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md) | 1 | 1 | 0 | 🟢 simple |
| [alertsmanagement › Microsoft.AlertsManagement/PreviewAlertRule](specs/alertsmanagement__resource-manager__Microsoft.AlertsManagement__PreviewAlertRule.md) | 1 | 1 | 0 | 🟢 simple |
| [apimanagement › Microsoft.ApiManagement/AIGateway](specs/apimanagement__resource-manager__Microsoft.ApiManagement__AIGateway.md) | 1 | 1 | 0 | 🟢 simple |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/Components](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__Components.md) | 1 | 1 | 0 | 🟢 simple |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/Favorites](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__Favorites.md) | 1 | 1 | 0 | 🟢 simple |
| [applicationinsights › Microsoft.Insights/ApplicationInsights/WebTestsApi](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__WebTestsApi.md) | 1 | 1 | 0 | 🟢 simple |
| [authorization › Microsoft.Authorization/Authorization/PrivilegedAccess](specs/authorization__resource-manager__Microsoft.Authorization__Authorization__PrivilegedAccess.md) | 1 | 1 | 0 | 🟢 simple |
| [azurestackhci › Microsoft.AzureStackHCI/StackHCI](specs/azurestackhci__resource-manager__Microsoft.AzureStackHCI__StackHCI.md) | 1 | 0 | 0 | 🟢 simple |
| [batch › Microsoft.Batch/Batch](specs/batch__resource-manager__Microsoft.Batch__Batch.md) | 1 | 0 | 1 | 🟢 simple |
| [botservice › Microsoft.BotService/BotService](specs/botservice__resource-manager__Microsoft.BotService__BotService.md) | 1 | 0 | 1 | 🟢 simple |
| [cdn › Microsoft.Cdn/Cdn](specs/cdn__resource-manager__Microsoft.Cdn__Cdn.md) | 1 | 1 | 0 | 🟢 simple |
| [databox › Microsoft.DataBox/DataBox](specs/databox__resource-manager__Microsoft.DataBox__DataBox.md) | 1 | 0 | 1 | 🟢 simple |
| [developerhub › Microsoft.DevHub/DeveloperHub](specs/developerhub__resource-manager__Microsoft.DevHub__DeveloperHub.md) | 1 | 0 | 0 | 🟢 simple |
| [elasticsan › Microsoft.ElasticSan/ElasticSan](specs/elasticsan__resource-manager__Microsoft.ElasticSan__ElasticSan.md) | 1 | 0 | 1 | 🟢 simple |
| [eventhub › Microsoft.EventHub/Eventhub](specs/eventhub__resource-manager__Microsoft.EventHub__Eventhub.md) | 1 | 0 | 1 | 🟢 simple |
| [horizondb › Microsoft.HorizonDb/HorizonDb](specs/horizondb__resource-manager__Microsoft.HorizonDb__HorizonDb.md) | 1 | 1 | 0 | 🟢 simple |
| [keyvault › Microsoft.KeyVault/KeyVault](specs/keyvault__resource-manager__Microsoft.KeyVault__KeyVault.md) | 1 | 1 | 0 | 🟢 simple |
| [recoveryservicesdatareplication › Microsoft.DataReplication/DataReplication](specs/recoveryservicesdatareplication__resource-manager__Microsoft.DataReplication__DataReplication.md) | 1 | 0 | 0 | 🟢 simple |
| [reservations › Microsoft.Capacity/Reservations/Quota](specs/reservations__resource-manager__Microsoft.Capacity__Reservations__Quota.md) | 1 | 1 | 0 | 🟢 simple |
| [security › Microsoft.Security/Security/ATPSettingsAPI](specs/security__resource-manager__Microsoft.Security__Security__ATPSettingsAPI.md) | 1 | 0 | 1 | 🟢 simple |
| [security › Microsoft.Security/Security/DefenderForStorageAPI](specs/security__resource-manager__Microsoft.Security__Security__DefenderForStorageAPI.md) | 1 | 0 | 1 | 🟢 simple |
| [security › Microsoft.Security/Security/LocationsAPI](specs/security__resource-manager__Microsoft.Security__Security__LocationsAPI.md) | 1 | 1 | 0 | 🟢 simple |
| [security › Microsoft.Security/Security/SecuritySolutionsAPI](specs/security__resource-manager__Microsoft.Security__Security__SecuritySolutionsAPI.md) | 1 | 1 | 0 | 🟢 simple |

*Issues* excludes resource actions that are fixed automatically by registering their resource. *Via PORO* counts PORO-fixed and rule-gap issues.

<a id="library-changes"></a>
## 📚 Library changes (5)

The specs are correct; `resolveArmResources` (typespec-azure-resource-manager) must change.

- **[Versioned resolveArmResources drops resource models in an `@armLibraryNamespace`](fix-guide.md#library-namespace-drop)** (also counted as a spec fix) — [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#library-namespace-drop-6)
- **[Resource type segment is an enum-valued path parameter (needs library/emitter design)](fix-guide.md#parameterized-type)** — [`Microsoft.Network/dnsZones/{recordType}`](specs/dns__resource-manager__Microsoft.Network__Dns.md#parameterized-type-1), [`microsoft.insights/components/{scopePath}`](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md#parameterized-type-1), [`Microsoft.Network/privateDnsZones/{recordType}`](specs/privatedns__resource-manager__Microsoft.Network__PrivateDns.md#parameterized-type-1), [`Microsoft.Security/sqlVulnerabilityAssessments/scans/{operationId}`](specs/security__resource-manager__Microsoft.Security__Security__SqlVulnerabilityAssessmentsAPI.md#parameterized-type-1)

## ⚙️ Bicep emitter changes (62)

The metadata is sufficient; a Bicep emitter built on `resolveArmResources` needs a mapping or filter rule. No spec change.

| Rule | Issues |
| --- | --- |
| [Mapping: PATCH-only resources are writable](emitter.md#generator-patch-scope) | 1 |
| [TypeSpec-only resources removed by a clear filter rule](emitter.md#generator-filter) | 40 |
| [TypeSpec-only resources with no clear filter rule](emitter.md#generator-filter-unclear) | 7 |
| [TypeSpec name stricter than Bicep (discuss with the Bicep team)](emitter.md#generator-stricter-name) | 6 |
| [Mapping: body comes from PUT request + GET response, not the resource model](emitter.md#generator-body-source) | 6 |
| [Provider namespace casing differs (case-insensitive)](emitter.md#generator-casing) | 1 |
| [Function named after the operation, not the @action segment](emitter.md#generator-function-name) | 1 |

## ⏸ Missing APIs (363)

104 folders have no TypeSpec; 170 folders have older api-versions not in TypeSpec. Not actionable as TypeSpec encoding fixes → [coverage](coverage.md).

<a id="schema-differences"></a>
## Schema (body property) differences explained

If the swagger is generated from TypeSpec, why would body properties differ? The root causes found:

| Root cause | Issues | Bucket |
| --- | --- | --- |
| Resource body properties differ | 28 | 🔧 TypeSpec encoding changes |

<a id="verdicts"></a>
## Verdicts

Every issue is diagnosed from the operation's ARM decorators, resource registration, interface, the PORO findings and the generated (versioned) swagger. *Encoding* means an API-neutral spec fix; *resolveArmResources bug* means the encoding is correct but the metadata is wrong.

| Verdict | Issues | Specs | Fix types |
| --- | --- | --- | --- |
| TypeSpec encoding (API-neutral) | 158 | 58 | [Deployment scopes differ](fix-guide.md#scope) (5), [Register an unregistered resource](fix-guide.md#register-resource) (64), [list* function not a resource action](fix-guide.md#list-function) (30), [Action attached to an ancestor resource (path has an unmodeled resource)](fix-guide.md#generator-function-owner) (38), [Resource name constraint differs](fix-guide.md#resource-name) (18), [Resource body properties differ](fix-guide.md#properties) (1), [TypeSpec-only resources with no clear filter rule](fix-guide.md#generator-filter-unclear) (2) |
| Wire-API change (needs breaking-change approval) | 3 | 2 | [Resource name constraint differs](fix-guide.md#resource-name) (3) |
| resolveArmResources bug (correct encoding) | 9 | 3 | [Resource model declared in a library namespace (dropped by versioned resolveArmResources)](fix-guide.md#library-namespace-drop) (1), [list* function not a resource action](fix-guide.md#list-function) (5), [Deployment scopes differ](fix-guide.md#scope) (2), [Resource body properties differ](fix-guide.md#properties) (1) |
| Library / emitter design needed | 4 | 4 | [Resource type segment is an enum-valued path parameter (needs library/emitter design)](fix-guide.md#parameterized-type) (4) |
| Discuss with the Bicep team | 6 | 3 | [TypeSpec name stricter than Bicep (discuss with the Bicep team)](fix-guide.md#generator-stricter-name) (6) |
| Bicep emitter mapping (metadata sufficient) | 49 | 20 | [Mapping: PATCH-only resources are writable](fix-guide.md#generator-patch-scope) (1), [TypeSpec-only resources removed by a clear filter rule](fix-guide.md#generator-filter) (40), [Function named after the operation, not the @action segment](fix-guide.md#generator-function-name) (1), [Mapping: body comes from PUT request + GET response, not the resource model](fix-guide.md#generator-body-source) (6), [Provider namespace casing differs (case-insensitive)](fix-guide.md#generator-casing) (1) |
| API not in TypeSpec | 366 | 293 | [Bicep api-versions not in TypeSpec](fix-guide.md#version-not-in-typespec) (170), [No TypeSpec project](fix-guide.md#no-typespec) (104), [Version not in the TypeSpec project that defines the resource](fix-guide.md#version-not-in-owning-project) (78), [Resource not in TypeSpec (still only in hand-written swagger)](fix-guide.md#add-resource) (5), [TypeSpec registers no resources: Bicep generates from swagger](fix-guide.md#swagger-fallback) (6), [Deployment scopes differ](fix-guide.md#scope) (3) |
| Needs further research | 36 | 14 | [Resource body properties differ](fix-guide.md#properties) (26), [TypeSpec-only resources with no clear filter rule](fix-guide.md#generator-filter-unclear) (5), [Deployment scopes differ](fix-guide.md#scope) (5) |
| No work | 201 | 59 | [Resource action fixed by registering its resource (no extra work)](fix-guide.md#fixed-by-registration) (22), [Operations dropped by resolveArmResources with no Bicep resource/function](fix-guide.md#no-bicep-impact) (179) |

### Encoding causes and the lint that catches them

| Cause | Issues | Specs | Rule |
| --- | --- | --- | --- |
| Resource registration (see the fix type) | 64 | 31 | PORO `unregistered-resource` (#5842) |
| Action path has resource segments between the decorated resource and the action | 31 | 16 | proposed: action-path-matches-resource |
| Operation's resource model is not a registered ARM resource | 19 | 7 | PORO `unregistered-resource` (#5842) |
| Fixed resource names are in the wire API but not modeled as singleton/literal names | 18 | 5 | proposed: enum-name-parameter-is-singleton |
| Operation attached to a resource whose instance path does not prefix the operation path | 10 | 2 | PORO `wrong-resource` (#5842, #6198) |
| Operation has no ARM operation decorator | 8 | 6 | PORO `no-operation-decorator` (#5842) |
| ARM operation decorator does not match the HTTP verb | 6 | 6 | operation-verb-agreement (#5843) |
| Resource name constraint is not in the wire API | 3 | 2 | — |
| ARM operation declared at namespace scope, outside any interface | 2 | 2 | `use-interface` (exists; suppressed in these specs) |

Rules marked *proposed* are new checks → [prevention](prevention.md).

<a id="needs-consultation"></a>
## Needs consultation (24)

These cannot be fixed in a spec PR alone. Everything else is an API-neutral encoding fix, an emitter rule or no work.

### Breaking wire-API changes (need breaking-change approval) (3)

- [`Microsoft.App/containerApps/detectorProperties`](specs/app__resource-manager__Microsoft.App__ContainerApps.md#resource-name-3) — [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/app/resource-manager/Microsoft.App/ContainerApps) ([issues](specs/app__resource-manager__Microsoft.App__ContainerApps.md)) · [Microsoft.App/ContainerApps/ContainerApp.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L13) — Constraining the name to Bicep's values changes the wire API's name parameter.
- [`Microsoft.App/managedEnvironments/detectorProperties`](specs/app__resource-manager__Microsoft.App__ContainerApps.md#resource-name-4) — [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/app/resource-manager/Microsoft.App/ContainerApps) ([issues](specs/app__resource-manager__Microsoft.App__ContainerApps.md)) · [Microsoft.App/ContainerApps/ManagedEnvironment.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L15) — Constraining the name to Bicep's values changes the wire API's name parameter.
- [`Microsoft.Security/advancedThreatProtectionSettings`](specs/security__resource-manager__Microsoft.Security__Security__ATPSettingsAPI.md#resource-name-1) — [security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI) ([issues](specs/security__resource-manager__Microsoft.Security__Security__ATPSettingsAPI.md)) · [Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp#L15) — TypeSpec and Bicep disagree on the literal name; aligning them changes the wire path.

### Library fixes (typespec-azure-resource-manager) (13)

- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#library-namespace-drop-6) `GET …/reservations/{reservationName}` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:49](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L49) — resolveArmResources drops resources whose model is in a library namespace when called per service version; an extra call on that namespace (or moving the model) works around it. · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#list-function-1) `POST …/{reservationName}/getResourceLimits` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/main.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L74) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#list-function-2) `POST …/{reservationName}/getBillingReport` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/main.tsp:92](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L92) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#list-function-3) `POST …/{reservationName}/getBillingStatus` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/main.tsp:83](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L83) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#list-function-4) `POST …/{reservationName}/latestLinkedSaaS` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/main.tsp:111](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L111) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`PureStorage.Block/reservations`](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md#list-function-5) `POST …/{reservationName}/linkSaaS` — [purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock) ([issues](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md)) · [PureStorage.Block/PureStorageBlock/main.tsp:101](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L101) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- [`Microsoft.Resources/deploymentStacks`](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md#scope-2) — [resources/resource-manager/Microsoft.Resources/deploymentStacks](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks) ([issues](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md)) · [Microsoft.Resources/deploymentStacks/models.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/models.tsp#L14) — Correctly encoded, but resolveArmResources does not return it as Bicep expects. · [Azure/typespec-azure#6328](https://github.com/Azure/typespec-azure/issues/6328)
- [`Microsoft.Resources/deploymentStacksWhatIfResults`](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md#scope-4) — [resources/resource-manager/Microsoft.Resources/deploymentStacks](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks) ([issues](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md)) · [Microsoft.Resources/deploymentStacks/models-whatIf.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/models-whatIf.tsp#L14) — Correctly encoded, but resolveArmResources does not return it as Bicep expects. · [Azure/typespec-azure#6328](https://github.com/Azure/typespec-azure/issues/6328)
- [`Microsoft.Web/sites/slots/functions/keys`](specs/web__resource-manager__Microsoft.Web__AppService.md#properties-18) — [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) ([issues](specs/web__resource-manager__Microsoft.Web__AppService.md)) · [Microsoft.Web/AppService/FunctionEnvelope.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L14) — resolveArmResources returns properties that the generated swagger for this version does not have. · [Azure/typespec-azure#6328](https://github.com/Azure/typespec-azure/issues/6328)
- [`Microsoft.Network/dnsZones/{recordType}`](specs/dns__resource-manager__Microsoft.Network__Dns.md#parameterized-type-1) — [dns/resource-manager/Microsoft.Network/Dns](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/dns/resource-manager/Microsoft.Network/Dns) ([issues](specs/dns__resource-manager__Microsoft.Network__Dns.md)) · [Microsoft.Network/Dns/RecordSet.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/dns/resource-manager/Microsoft.Network/Dns/RecordSet.tsp#L35) — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- [`microsoft.insights/components/{scopePath}`](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md#parameterized-type-1) — [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems) ([issues](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md)) · [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:57](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L57) — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- [`Microsoft.Network/privateDnsZones/{recordType}`](specs/privatedns__resource-manager__Microsoft.Network__PrivateDns.md#parameterized-type-1) — [privatedns/resource-manager/Microsoft.Network/PrivateDns](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns) ([issues](specs/privatedns__resource-manager__Microsoft.Network__PrivateDns.md)) · [Microsoft.Network/PrivateDns/RecordSet.tsp:93](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/RecordSet.tsp#L93) — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- [`Microsoft.Security/sqlVulnerabilityAssessments/scans/{operationId}`](specs/security__resource-manager__Microsoft.Security__Security__SqlVulnerabilityAssessmentsAPI.md#parameterized-type-1) `GET …/scanOperationResults/{operationId}` — [security/resource-manager/Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI) ([issues](specs/security__resource-manager__Microsoft.Security__Security__SqlVulnerabilityAssessmentsAPI.md)) · [Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI/SqlVulnerabilityAssessmentSettings.tsp:182](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI/SqlVulnerabilityAssessmentSettings.tsp#L182) — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)

### Resources not in TypeSpec (service team; likely next api-version) (8)

Resources Bicep has (from swagger) that no TypeSpec project describes; resolved by the service team as resources move to TypeSpec, usually with the next api-version. 3 specs: [applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md) (1), [resources › Microsoft.Resources/resources](specs/resources__resource-manager__Microsoft.Resources__resources.md) (3), [security › Microsoft.Security/Security/AlertsAPI](specs/security__resource-manager__Microsoft.Security__Security__AlertsAPI.md) (4)

## More

[Fix guide](fix-guide.md) · [Missing APIs & correlation](coverage.md) · [Emitter changes](emitter.md) · [PORO correlation](lint-correlation.md) · [PORO coverage gaps](poro-gaps.md) · [ARM rule correlation](rules.md) · [Changes](changes.md) · [Prevention checks](prevention.md) · [Methodology](methodology.md) · [Burndown plan](burndown.md) · [Dashboard](dashboard/index.html) · [burndown.csv](burndown.csv) · [issues-by-spec.csv](issues-by-spec.csv) · [worklist.json](worklist.json)
