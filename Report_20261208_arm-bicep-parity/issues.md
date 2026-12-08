# Metadata issues by category

[← summary](README.md)

| Category | Question | Owner | Blocker | Folders | Findings | Resource-versions |
| --- | --- | --- | --- | --- | --- | --- |
| [No TypeSpec project](#coverageno-typespec) | Q2 coverage | spec | yes | 138 | 138 | 138 |
| [Operations exist but no ARM resource is resolved](#resourcenot-recognized) | Q5 encoding gaps | spec | yes | 34 | 78 | 249 |
| [Operation dropped by resolveArmResources](#libraryoperation-dropped) | Q3 metadata sufficiency | typespec-library | yes | 27 | 53 | 53 |
| [Resource absent from TypeSpec](#resourcemissing-in-typespec) | Q5 encoding gaps | spec | yes | 9 | 86 | 104 |
| [No writable scope (PUT not associated)](#scopewritable-missing) | Q5 encoding gaps | spec | yes | 8 | 9 | 19 |
| [Singleton name not encoded](#namesingleton-missing) | Q5 encoding gaps | spec | yes | 5 | 15 | 57 |
| [No readable scope (GET not associated)](#scopereadable-missing) | Q5 encoding gaps | spec | yes | 4 | 5 | 10 |
| [Scope not derivable from instance path](#scopeunderivable) | Q3 metadata sufficiency | spec | yes | 1 | 1 | 1 |
| [Bicep api-versions not present in TypeSpec](#coveragemissing-versions) | Q2 coverage | bicep-generator |  | 170 | 170 | 170 |
| [Interface operation not associated with any resource](#operationunassociated) | Q5 encoding gaps | spec |  | 74 | 254 | 254 |
| [Synthetic resource (list/action-only paths)](#resourceextra-no-lifecycle) | Q4 extra resources | bicep-generator |  | 64 | 113 | 402 |
| [Resource function (list*) not attached](#functionmissing) | Q3 metadata sufficiency | spec |  | 25 | 108 | 226 |
| [`properties` bag differs](#modelproperties-bag) | Q3 metadata sufficiency | spec |  | 17 | 37 | 78 |
| [Top-level envelope properties differ](#modeltop-level-properties) | Q3 metadata sufficiency | spec |  | 16 | 32 | 73 |
| [TypeSpec-only GET-only resource](#resourceextra-read-only) | Q4 extra resources | converter |  | 13 | 32 | 135 |
| [TypeSpec name stricter than Bicep](#nameliteral-extra) | Q6 naming | bicep-generator |  | 4 | 14 | 14 |
| [TypeSpec-only resource with GET/PUT](#resourceextra-unexplained) | Q4 extra resources | spec |  | 4 | 7 | 20 |
| [Readable scopes differ](#scopereadable-mismatch) | Q3 metadata sufficiency | spec |  | 3 | 5 | 7 |
| [Parameterized type segment](#resourceextra-parameterized) | Q4 extra resources | bicep-generator |  | 2 | 3 | 3 |
| [Name literal values differ](#nameliteral-mismatch) | Q6 naming | spec |  | 2 | 2 | 2 |
| [Writable via PATCH only](#scopewritable-patch-only) | Q3 metadata sufficiency | bicep-generator |  | 1 | 1 | 4 |
| [Resource type casing differs](#nametype-casing) | Q6 naming | spec |  | 1 | 1 | 1 |
| [Writable scopes differ](#scopewritable-mismatch) | Q3 metadata sufficiency | spec |  | 1 | 2 | 4 |

<a id="coverageno-typespec"></a>
## No TypeSpec project (`coverage.no-typespec`)

The swagger readme(s) that Bicep generates from have no ARM TypeSpec project in the repo.

**Fix:** Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.

| Folder | Findings | Example |
| --- | --- | --- |
| [addons](specs/addons.md) | 1 | no ARM TypeSpec project correlates to specification/addons/resource-manager/Microsoft.Addons/Addons/readme.md |
| [adhybridhealthservice](specs/adhybridhealthservice.md) | 1 | no ARM TypeSpec project correlates to (no log.out sources) |
| [agrifood](specs/agrifood.md) | 1 | no ARM TypeSpec project correlates to specification/agrifood/resource-manager/Microsoft.AgFoodPlatform/AgFoodPlatform/readme.md |
| [alertsmanagement_3](specs/alertsmanagement_3.md) | 1 | no ARM TypeSpec project correlates to specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/Legacy/readme.md |
| [analysisservices](specs/analysisservices.md) | 1 | no ARM TypeSpec project correlates to specification/analysisservices/resource-manager/Microsoft.AnalysisServices/AnalysisServices/readme.md |
| [appplatform](specs/appplatform.md) | 1 | no ARM TypeSpec project correlates to specification/appplatform/resource-manager/readme.md |
| [automanage](specs/automanage.md) | 1 | no ARM TypeSpec project correlates to specification/automanage/resource-manager/readme.md |
| [azsadmin_0](specs/azsadmin_0.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/azurebridge/readme.md |
| [azsadmin_1](specs/azsadmin_1.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/backup/readme.md |
| [azsadmin_10](specs/azsadmin_10.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/keyvault/readme.md |
| [azsadmin_11](specs/azsadmin_11.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/network/readme.md |
| [azsadmin_12](specs/azsadmin_12.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/storage/readme.md |
| [azsadmin_13](specs/azsadmin_13.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/subscriptions/readme.md |
| [azsadmin_14](specs/azsadmin_14.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/update/readme.md |
| [azsadmin_15](specs/azsadmin_15.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/user-subscriptions/readme.md |
| [azsadmin_2](specs/azsadmin_2.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/commerce/readme.md |
| [azsadmin_3](specs/azsadmin_3.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/compute/readme.md |
| [azsadmin_4](specs/azsadmin_4.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/containerregistry/readme.md |
| [azsadmin_5](specs/azsadmin_5.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/containerservice/readme.md |
| [azsadmin_6](specs/azsadmin_6.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/deployment/readme.md |
| [azsadmin_7](specs/azsadmin_7.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/fabric/readme.md |
| [azsadmin_8](specs/azsadmin_8.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/gallery/readme.md |
| [azsadmin_9](specs/azsadmin_9.md) | 1 | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/infrastructureinsights/readme.md |
| [azureactivedirectory](specs/azureactivedirectory.md) | 1 | no ARM TypeSpec project correlates to specification/azureactivedirectory/resource-manager/Microsoft.Aadiam/AzureActiveDirectory/readme.md |
| [azuredata](specs/azuredata.md) | 1 | no ARM TypeSpec project correlates to specification/azuredata/resource-manager/Microsoft.AzureData/AzureData/readme.md |
| [azureintegrationspaces_0](specs/azureintegrationspaces_0.md) | 1 | no ARM TypeSpec project correlates to specification/azureintegrationspaces/resource-manager/Microsoft.IntegrationSpaces/IntegrationSpaces/readme.md |
| [azureintegrationspaces_1](specs/azureintegrationspaces_1.md) | 1 | no ARM TypeSpec project correlates to specification/azureintegrationspaces/resource-manager/readme.md |
| [azureserviceconnectioncontroller_0](specs/azureserviceconnectioncontroller_0.md) | 1 | no ARM TypeSpec project correlates to specification/azureserviceconnectioncontroller/resource-manager/Microsoft.Network/AzureServiceConnectionController/preview/2026-02-09-preview/readme.md |
| [azurestack](specs/azurestack.md) | 1 | no ARM TypeSpec project correlates to specification/azurestack/resource-manager/Microsoft.AzureStack/AzureStack/readme.md |
| [baremetalinfrastructure](specs/baremetalinfrastructure.md) | 1 | no ARM TypeSpec project correlates to specification/baremetalinfrastructure/resource-manager/Microsoft.BareMetalInfrastructure/BareMetalInfrastructure/readme.md |
| [blueprint](specs/blueprint.md) | 1 | no ARM TypeSpec project correlates to specification/blueprint/resource-manager/Microsoft.Blueprint/Blueprint/readme.md |
| [cloudshell](specs/cloudshell.md) | 1 | no ARM TypeSpec project correlates to specification/cloudshell/resource-manager/Microsoft.Portal/CloudShell/readme.md |
| [compute_2](specs/compute_2.md) | 1 | no ARM TypeSpec project correlates to specification/compute/resource-manager/Microsoft.Compute/Diagnostic/readme.md |
| [compute_5](specs/compute_5.md) | 1 | no ARM TypeSpec project correlates to specification/compute/resource-manager/Microsoft.ContainerService/ContainerService/readme.md |
| [connectedvmware_0](specs/connectedvmware_0.md) | 1 | no ARM TypeSpec project correlates to specification/connectedvmware/resource-manager/Microsoft.ConnectedVMwarevSphere/ConnectedVMwarevSphere/readme.md |
| [connectedvmware_1](specs/connectedvmware_1.md) | 1 | no ARM TypeSpec project correlates to specification/connectedvmware/resource-manager/readme.md |
| [cpim](specs/cpim.md) | 1 | no ARM TypeSpec project correlates to specification/cpim/resource-manager/Microsoft.AzureActiveDirectory/ExternalIdentities/readme.md |
| [customer-insights](specs/customer-insights.md) | 1 | no ARM TypeSpec project correlates to specification/customer-insights/resource-manager/Microsoft.CustomerInsights/CustomerInsights/readme.md |
| [customerlockbox](specs/customerlockbox.md) | 1 | no ARM TypeSpec project correlates to specification/customerlockbox/resource-manager/Microsoft.CustomerLockbox/CustomerLockbox/readme.md |
| [customproviders](specs/customproviders.md) | 1 | no ARM TypeSpec project correlates to specification/customproviders/resource-manager/Microsoft.CustomProviders/CustomProviders/readme.md |
| [datacatalog](specs/datacatalog.md) | 1 | no ARM TypeSpec project correlates to specification/datacatalog/resource-manager/Microsoft.DataCatalog/DataCatalog/readme.md |
| [datalake-analytics](specs/datalake-analytics.md) | 1 | no ARM TypeSpec project correlates to specification/datalake-analytics/resource-manager/readme.md |
| [datalake-store](specs/datalake-store.md) | 1 | no ARM TypeSpec project correlates to specification/datalake-store/resource-manager/Microsoft.DataLakeStore/DataLakeStore/readme.md |
| [datashare](specs/datashare.md) | 1 | no ARM TypeSpec project correlates to specification/datashare/resource-manager/Microsoft.DataShare/DataShare/readme.md |
| [deviceupdate_0](specs/deviceupdate_0.md) | 1 | no ARM TypeSpec project correlates to specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DeviceUpdate/readme.md |
| [devops](specs/devops.md) | 1 | no ARM TypeSpec project correlates to specification/devops/resource-manager/Microsoft.DevOps/DevOps/readme.md |
| [devspaces](specs/devspaces.md) | 1 | no ARM TypeSpec project correlates to specification/devspaces/resource-manager/Microsoft.DevSpaces/DevSpaces/readme.md |
| [dfp](specs/dfp.md) | 1 | no ARM TypeSpec project correlates to specification/dfp/resource-manager/Microsoft.Dynamics365Fraudprotection/FraudProtection/readme.md |
| [digitaltwins](specs/digitaltwins.md) | 1 | no ARM TypeSpec project correlates to specification/digitaltwins/resource-manager/Microsoft.DigitalTwins/DigitalTwins/readme.md |
| [dnc](specs/dnc.md) | 1 | no ARM TypeSpec project correlates to specification/dnc/resource-manager/Microsoft.DelegatedNetwork/DelegatedNetwork/readme.md |
| [edgeorderpartner](specs/edgeorderpartner.md) | 1 | no ARM TypeSpec project correlates to specification/edgeorderpartner/resource-manager/Microsoft.EdgeOrderPartner/EdgeOrderPartner/readme.md |
| [engagementfabric](specs/engagementfabric.md) | 1 | no ARM TypeSpec project correlates to specification/engagementfabric/resource-manager/Microsoft.EngagementFabric/EngagementFabric/readme.md |
| [enterpriseknowledgegraph](specs/enterpriseknowledgegraph.md) | 1 | no ARM TypeSpec project correlates to specification/EnterpriseKnowledgeGraph/resource-manager/readme.md |
| [extensions](specs/extensions.md) | 1 | no ARM TypeSpec project correlates to (no log.out sources) |
| [fluidrelay_0](specs/fluidrelay_0.md) | 1 | no ARM TypeSpec project correlates to specification/fluidrelay/resource-manager/Microsoft.FluidRelay/FluidRelay/readme.md |
| [fluidrelay_1](specs/fluidrelay_1.md) | 1 | no ARM TypeSpec project correlates to specification/fluidrelay/resource-manager/readme.md |
| [frontdoor_0](specs/frontdoor_0.md) | 1 | no ARM TypeSpec project correlates to specification/frontdoor/resource-manager/Microsoft.Network/preview/2018-08-01-preview/README.md |
| [frontdoor_1](specs/frontdoor_1.md) | 1 | no ARM TypeSpec project correlates to specification/frontdoor/resource-manager/Microsoft.Network/preview/2019-03-01-preview/README.md |
| [frontdoor_2](specs/frontdoor_2.md) | 1 | no ARM TypeSpec project correlates to specification/frontdoor/resource-manager/Microsoft.Network/stable/2019-04-01/README.md |
| [frontdoor_3](specs/frontdoor_3.md) | 1 | no ARM TypeSpec project correlates to specification/frontdoor/resource-manager/Microsoft.Network/stable/2019-05-01/README.md |

_…and 78 more folders (see findings.json)._

<a id="resourcenot-recognized"></a>
## Operations exist but no ARM resource is resolved (`resource.not-recognized`)

Bicep has a resource whose GET/PUT paths exist in TypeSpec, but they are modeled as provider operations, custom routes or actions on another resource, so resolveArmResources does not return a resource.

**Fix:** Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).

**Prevention:** Lint: `arm-resource-path-not-resource` — flag GET+PUT operation pairs on an ARM instance path (`.../providers/NS/type/{name}`) that are not part of any resolved resource.

| Folder | Findings | Example |
| --- | --- | --- |
| [network](specs/network.md) | 11 | Microsoft.Compute/virtualMachineScaleSets/virtualMachines/networkInterfaces: bicep resource has operations in TypeSpec (operation GET getVirtualMachineScaleSetNetworkInterface dropped by resolveArmResources) but resolveA |
| [dataprotection](specs/dataprotection.md) | 6 | Microsoft.DataProtection/resourceGuards/deleteProtectedItemRequests: bicep resource has operations in TypeSpec (operation GET getDefaultDeleteProtectedItemRequestsObject dropped by resolveArmResources) but resolveArmReso |
| [frontdoor](specs/frontdoor.md) | 6 | Microsoft.Network/FrontDoorWebApplicationFirewallPolicies: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [applicationinsights](specs/applicationinsights.md) | 5 | Microsoft.Insights/components/exportconfiguration: bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| [trafficmanager](specs/trafficmanager.md) | 4 | Microsoft.Network/trafficmanagerprofiles: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [_tsp/cosmos-db](specs/_tsp__cosmos-db.md) | 3 | Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts: bicep resource has operations in TypeSpec (provider operation GET get) but resolveArmResources does not return it as a resource |
| [apimanagement_1](specs/apimanagement_1.md) | 3 | Microsoft.ApiManagement/service/gateways/apis: bicep resource has operations in TypeSpec (action GET gatewayApiListByService on Microsoft.ApiManagement/service/gateways) but resolveArmResources does not return it as a re |
| [monitor_1](specs/monitor_1.md) | 3 | Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations: bicep resource has operations in TypeSpec (operation GET getNSP dropped by resolveArmResources) but resolveArmResources does not return it as a reso |
| [solutions_0](specs/solutions_0.md) | 3 | Microsoft.Solutions/applications: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [sql_1](specs/sql_1.md) | 3 | Microsoft.Sql/servers/databases/dataMaskingPolicies/rules: bicep resource has operations in TypeSpec (action GET listByDatabase on Microsoft.Sql/servers/databases/dataMaskingPolicies) but resolveArmResources does not ret |
| [web](specs/web.md) | 3 | Microsoft.Web/staticSites/builds/config: bicep resource has operations in TypeSpec (action PUT createOrUpdateStaticSiteBuildAppSettings on Microsoft.Web/staticSites/builds) but resolveArmResources does not return it as a |
| [app_0](specs/app_0.md) | 2 | Microsoft.App/containerApps/privateLinkResources: bicep resource has operations in TypeSpec (operation GET list dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [appconfiguration](specs/appconfiguration.md) | 2 | Microsoft.AppConfiguration/configurationStores/snapshots: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [billing](specs/billing.md) | 2 | Microsoft.Billing/billingAccounts/availableBalance: bicep resource has operations in TypeSpec (provider operation GET getByBillingAccount) but resolveArmResources does not return it as a resource |
| [compute_1](specs/compute_1.md) | 2 | Microsoft.Compute/virtualMachineScaleSets/extensions: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [migrate_14](specs/migrate_14.md) | 2 | Microsoft.OffAzure/importSites/exportJobs: bicep resource has operations in TypeSpec (operation GET getExportjob dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [advisor](specs/advisor.md) | 1 | Microsoft.Advisor/configurations: bicep resource has operations in TypeSpec (provider operation GET listBySubscription) but resolveArmResources does not return it as a resource |
| [apimanagement_0](specs/apimanagement_0.md) | 1 | Microsoft.ApiManagement/aigateways/privateLinkResources: bicep resource has operations in TypeSpec (provider operation GET get) but resolveArmResources does not return it as a resource |
| [authorization](specs/authorization.md) | 1 | Microsoft.Authorization/privilegedResourceFavorites: bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| [automation](specs/automation.md) | 1 | Microsoft.Automation/automationAccounts/runbooks/draft: bicep resource has operations in TypeSpec (action GET getContent on Microsoft.Automation/automationAccounts/runbooks) but resolveArmResources does not return it as  |
| [azure-kusto](specs/azure-kusto.md) | 1 | Microsoft.Kusto/clusters/databases/dataConnections: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [confluent_0](specs/confluent_0.md) | 1 | Microsoft.Confluent/agreements: bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| [containerinstance](specs/containerinstance.md) | 1 | Microsoft.ContainerInstance/containerGroups: bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| [datadog_0](specs/datadog_0.md) | 1 | Microsoft.Datadog/agreements: bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| [dell_0](specs/dell_0.md) | 1 | Dell.Storage/filesystems: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [guestconfiguration_0](specs/guestconfiguration_0.md) | 1 | Microsoft.GuestConfiguration/guestConfigurationAssignments: bicep resource has operations in TypeSpec (provider operation GET rGList) but resolveArmResources does not return it as a resource |
| [horizondb_0](specs/horizondb_0.md) | 1 | Microsoft.HorizonDb/clusters/privateEndpointConnections: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [keyvault](specs/keyvault.md) | 1 | Microsoft.KeyVault/vaults/accessPolicies: bicep resource has operations in TypeSpec (action PUT updateAccessPolicy on Microsoft.KeyVault/vaults) but resolveArmResources does not return it as a resource |
| [liftrqumulo_0](specs/liftrqumulo_0.md) | 1 | Qumulo.Storage/fileSystems: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [operationalinsights](specs/operationalinsights.md) | 1 | Microsoft.OperationalInsights/workspaces/dataSources: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [purestorage_0](specs/purestorage_0.md) | 1 | PureStorage.Block/reservations: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [recoveryservices](specs/recoveryservices.md) | 1 | Microsoft.RecoveryServices/vaults/operationResults: bicep resource has operations in TypeSpec (operation GET getOperationResult dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [reservations](specs/reservations.md) | 1 | Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| [security](specs/security.md) | 1 | Microsoft.Security/locations/ExternalSecuritySolutions: bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |

<a id="libraryoperation-dropped"></a>
## Operation dropped by resolveArmResources (`library.operation-dropped`)

An HTTP operation in the program is neither a resource operation nor a provider operation in resolveArmResources output — chiefly operations declared at namespace level (getResourceOperation requires `operation.interface`).

**Fix:** typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).

**Prevention:** Stop suppressing `arm-resource-interface-requires-decorator`; add a resolver self-check that every HTTP operation is accounted for.

| Folder | Findings | Example |
| --- | --- | --- |
| [web](specs/web.md) | 14 | 1 operation(s) not returned by resolveArmResources: POST validateMove |
| [resourcegraph](specs/resourcegraph.md) | 4 | Microsoft.ThisWillBeReplaced/resourceChanges: 1 operation(s) not returned by resolveArmResources: POST resourceChanges |
| [cdn_0](specs/cdn_0.md) | 3 | Microsoft.Cdn/checkEndpointNameAvailability: 1 operation(s) not returned by resolveArmResources: POST checkEndpointNameAvailability |
| [cognitiveservices](specs/cognitiveservices.md) | 3 | Microsoft.CognitiveServices/locations/checkSkuAvailability: 1 operation(s) not returned by resolveArmResources: POST checkSkuAvailability |
| [management_0](specs/management_0.md) | 3 | Microsoft.Management/checkNameAvailability: 1 operation(s) not returned by resolveArmResources: POST checkNameAvailability |
| [monitor_1](specs/monitor_1.md) | 2 | Microsoft.Insights/tenantActionGroups/createNotifications: 1 operation(s) not returned by resolveArmResources: POST createNotificationsAtTenantActionGroupResourceLevel |
| [reservations](specs/reservations.md) | 2 | Microsoft.Capacity/catalogs: 1 operation(s) not returned by resolveArmResources: GET getCatalog |
| [securityinsights](specs/securityinsights.md) | 2 | Microsoft.SecurityInsights/enrichment/listGeodataByIp: 1 operation(s) not returned by resolveArmResources: POST listGeodataByIp |
| [storagecache](specs/storagecache.md) | 2 | Microsoft.StorageCache/checkAmlFSSubnets: 1 operation(s) not returned by resolveArmResources: POST checkAmlFSSubnets |
| [advisor](specs/advisor.md) | 1 | Microsoft.Advisor/predict: 1 operation(s) not returned by resolveArmResources: POST predict |
| [alertsmanagement_4](specs/alertsmanagement_4.md) | 1 | Microsoft.AlertsManagement/previewAlertRule: 1 operation(s) not returned by resolveArmResources: POST previewAlertRule |
| [app_0](specs/app_0.md) | 1 | Microsoft.App/getCustomDomainVerificationId: 1 operation(s) not returned by resolveArmResources: POST getCustomDomainVerificationId |
| [confidentialledger_0](specs/confidentialledger_0.md) | 1 | Microsoft.ConfidentialLedger/checkNameAvailability: 1 operation(s) not returned by resolveArmResources: POST checkNameAvailability |
| [confidentialledger_1](specs/confidentialledger_1.md) | 1 | Microsoft.ConfidentialLedger/checkNameAvailability: 1 operation(s) not returned by resolveArmResources: POST checkNameAvailability |
| [databox](specs/databox.md) | 1 | Microsoft.DataBox/jobs/mitigate: 1 operation(s) not returned by resolveArmResources: POST mitigate |
| [developerhub](specs/developerhub.md) | 1 | Microsoft.DevHub/locations/generatePreviewArtifacts: 1 operation(s) not returned by resolveArmResources: POST generatePreviewArtifacts |
| [education](specs/education.md) | 1 | Microsoft.ThisWillBeReplaced/redeemInvitationCode: 1 operation(s) not returned by resolveArmResources: POST redeemInvitationCode |
| [elasticsan](specs/elasticsan.md) | 1 | Microsoft.ElasticSan/elasticSans/volumegroups/volumes/restore: 1 operation(s) not returned by resolveArmResources: POST restoreVolume |
| [peering](specs/peering.md) | 1 | Microsoft.Peering/checkServiceProviderAvailability: 1 operation(s) not returned by resolveArmResources: POST checkServiceProviderAvailability |
| [recoveryservices](specs/recoveryservices.md) | 1 | Microsoft.RecoveryServices/vaults/operationStatus: 1 operation(s) not returned by resolveArmResources: GET getOperationStatus |
| [resources_1](specs/resources_1.md) | 1 | 4 operation(s) not returned by resolveArmResources: GET getById, PUT createById, PATCH updateById, DELETE deleteById |
| [resources_14](specs/resources_14.md) | 1 | Microsoft.Resources/checkResourceName: 1 operation(s) not returned by resolveArmResources: POST checkResourceName |
| [search](specs/search.md) | 1 | Microsoft.Search/locations/usages: 1 operation(s) not returned by resolveArmResources: GET usageBySubscriptionSku |
| [serialconsole](specs/serialconsole.md) | 1 | Microsoft.SerialConsole/consoleServices: 1 operation(s) not returned by resolveArmResources: GET getConsoleStatus |
| [solutions_0](specs/solutions_0.md) | 1 | Microsoft.Solutions/portalRegistryPackage: 1 operation(s) not returned by resolveArmResources: POST portalRegistryPackage |
| [solutions_1](specs/solutions_1.md) | 1 | Microsoft.Solutions/portalRegistryPackage: 1 operation(s) not returned by resolveArmResources: POST portalRegistryPackage |
| [storagesync](specs/storagesync.md) | 1 | Microsoft.StorageSync/locations/operations: 1 operation(s) not returned by resolveArmResources: GET locationOperationStatusGet |

<a id="resourcemissing-in-typespec"></a>
## Resource absent from TypeSpec (`resource.missing-in-typespec`)

Bicep resource type has no TypeSpec resource and no operation path with that type in the same api-version.

**Fix:** Verify the swagger for that version; add the resource (often a separately-maintained swagger file pulled in by the readme tag).

**Prevention:** CI: compare TypeSpec-emitted swagger path set against the readme tag's input-file path set for the same version.

| Folder | Findings | Example |
| --- | --- | --- |
| [compute_1](specs/compute_1.md) | 25 | Microsoft.Compute/availabilitySets: bicep resource has no corresponding TypeSpec resource or operation path |
| [security](specs/security.md) | 25 | Microsoft.Security/locations/jitNetworkAccessPolicies: bicep resource has no corresponding TypeSpec resource or operation path |
| [_tsp/dns](specs/_tsp__dns.md) | 13 | Microsoft.Network/dnsZones/A: bicep resource has no corresponding TypeSpec resource or operation path |
| [privatedns](specs/privatedns.md) | 8 | Microsoft.Network/privateDnsZones/A: bicep resource has no corresponding TypeSpec resource or operation path |
| [applicationinsights](specs/applicationinsights.md) | 6 | microsoft.insights/components/analyticsItems: bicep resource has no corresponding TypeSpec resource or operation path |
| [monitor_1](specs/monitor_1.md) | 3 | Microsoft.Insights/autoscalesettings: bicep resource has no corresponding TypeSpec resource or operation path |
| [trafficmanager](specs/trafficmanager.md) | 3 | Microsoft.Network/trafficmanagerprofiles/AzureEndpoints: bicep resource has no corresponding TypeSpec resource or operation path |
| [authorization](specs/authorization.md) | 2 | Microsoft.Authorization/roleDefinitions: bicep resource has no corresponding TypeSpec resource or operation path |
| [policyinsights](specs/policyinsights.md) | 1 | Microsoft.PolicyInsights/remediations: bicep resource has no corresponding TypeSpec resource or operation path |

<a id="scopewritable-missing"></a>
## No writable scope (PUT not associated) (`scope.writable-missing`)

Bicep says the type is deployable, but no createOrUpdate operation is attached to the TypeSpec resource.

**Fix:** Use `ArmResourceCreateOrReplaceAsync/Sync` (or `ArmResourceCreateOrUpdateAsync`) in the resource interface.

**Prevention:** Lint: `arm-resource-put-associated` — a PUT on an instance path must resolve as the createOrUpdate of that path's resource.

| Folder | Findings | Example |
| --- | --- | --- |
| [securityinsights](specs/securityinsights.md) | 2 | Microsoft.SecurityInsights/alertRules/actions: bicep writable=All; typespec PUT ops derive None |
| [_tsp/cosmos-db](specs/_tsp__cosmos-db.md) | 1 | Microsoft.DocumentDB/databaseAccounts/notebookWorkspaces: bicep writable=ResourceGroup; typespec PUT ops derive None |
| [automation](specs/automation.md) | 1 | Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs: bicep writable=ResourceGroup; typespec PUT ops derive None |
| [azure-kusto](specs/azure-kusto.md) | 1 | Microsoft.Kusto/clusters/databases: bicep writable=ResourceGroup; typespec PUT ops derive None |
| [billing](specs/billing.md) | 1 | Microsoft.Billing/billingAccounts/billingProfiles/customers/policies: bicep writable=Tenant; typespec PUT ops derive None |
| [network](specs/network.md) | 1 | Microsoft.Network/vpnGateways/vpnConnections: bicep writable=ResourceGroup; typespec PUT ops derive None |
| [resources_11](specs/resources_11.md) | 1 | Microsoft.Resources/resourceGroups: bicep writable=Subscription; typespec PUT ops derive None |
| [security](specs/security.md) | 1 | Microsoft.Security/assessments: bicep writable=All; typespec PUT ops derive None |

<a id="namesingleton-missing"></a>
## Singleton name not encoded (`name.singleton-missing`)

Bicep constrains `name` to literal(s) (from a swagger path enum/constant); the TypeSpec resource key is free-form. Common cause: the enum is applied only through an operation `Parameters = { <key>: Enum }` override, which resolveArmResources does not surface on the resource.

**Fix:** Put the closed set on the resource key: `@singleton("default")`, or `ResourceNameParameter<..., Type = ChannelName>` / a literal-union key type, and drop per-operation key overrides.

**Prevention:** Lint: flag ArmResource* operations whose `Parameters` override the resource key with a different (enum/union) type than the resource's key property.

| Folder | Findings | Example |
| --- | --- | --- |
| [sql_1](specs/sql_1.md) | 10 | Microsoft.Sql/servers/auditingSettings: bicep name is constrained to [default]; typespec resource has no @singleton or literal name |
| [app_0](specs/app_0.md) | 2 | Microsoft.App/containerApps/detectorProperties: bicep name is constrained to [rootApi]; typespec resource has no @singleton or literal name |
| [botservice](specs/botservice.md) | 1 | Microsoft.BotService/botServices/channels: bicep name is constrained to [AcsChatChannel, AlexaChannel, DirectLineChannel, DirectLineSpeechChannel, EmailChannel, FacebookChannel, KikChannel, LineChannel, M365Extensions, M |
| [network](specs/network.md) | 1 | Microsoft.Network/cloudServiceSlots: bicep name is constrained to [swap]; typespec resource has no @singleton or literal name |
| [operationalinsights](specs/operationalinsights.md) | 1 | Microsoft.OperationalInsights/workspaces/linkedStorageAccounts: bicep name is constrained to [Alerts, AzureWatson, CustomLogs, Ingestion, Query]; typespec resource has no @singleton or literal name |

<a id="scopereadable-missing"></a>
## No readable scope (GET not associated) (`scope.readable-missing`)

Bicep says the type is readable but the TypeSpec resource has no lifecycle read operation.

**Fix:** Put `get is ArmResourceRead<T>` in the resource's interface (not as an action or custom op).

| Folder | Findings | Example |
| --- | --- | --- |
| [security](specs/security.md) | 2 | Microsoft.Security/locations: bicep readable=Subscription; typespec read ops derive None |
| [azure-kusto](specs/azure-kusto.md) | 1 | Microsoft.Kusto/clusters/databases: bicep readable=ResourceGroup; typespec read ops derive None |
| [network](specs/network.md) | 1 | Microsoft.Network/vpnGateways/vpnConnections: bicep readable=ResourceGroup; typespec read ops derive None |
| [resources_11](specs/resources_11.md) | 1 | Microsoft.Resources/resourceGroups: bicep readable=Subscription; typespec read ops derive None |

<a id="scopeunderivable"></a>
## Scope not derivable from instance path (`scope.underivable`)

The prefix before `/providers/{ns}` is not tenant/MG/subscription/RG or a scope parameter.

**Fix:** Use standard parent/scope templates; avoid hand-written route prefixes.

**Prevention:** Lint: `arm-resource-scope-derivable` — the instance path prefix must be one of the five ARM scopes.

| Folder | Findings | Example |
| --- | --- | --- |
| [resources_11](specs/resources_11.md) | 1 | Microsoft.Resources/resourceGroups: no /providers/Microsoft.Resources segment in path |

<a id="coveragemissing-versions"></a>
## Bicep api-versions not present in TypeSpec (`coverage.missing-versions`)

TypeSpec only declares newer versions; older versions are swagger-only.

**Fix:** Hybrid generation: TypeSpec for declared versions, autorest for the rest (Bicep already supports the `_tsp`/`_legacy` split).

| Folder | Findings | Example |
| --- | --- | --- |
| [_legacy/cosmos-db](specs/_legacy__cosmos-db.md) | 1 | 49/49 bicep api-versions have no TypeSpec version (2025-04-15, 2025-05-01-preview, 2025-10-15, 2025-11-01-preview, …) |
| [_legacy/dns](specs/_legacy__dns.md) | 1 | 6/6 bicep api-versions have no TypeSpec version (2017-09-01, 2017-10-01, 2018-03-01-preview, 2018-05-01, …) |
| [advisor](specs/advisor.md) | 1 | 11/16 bicep api-versions have no TypeSpec version (2023-01-01, 2023-09-01-preview, 2024-11-18-preview, 2025-01-01, …) |
| [alertsmanagement_0](specs/alertsmanagement_0.md) | 1 | 2/3 bicep api-versions have no TypeSpec version (2019-05-05-preview, 2021-08-08-preview) |
| [alertsmanagement_2](specs/alertsmanagement_2.md) | 1 | 4/5 bicep api-versions have no TypeSpec version (2018-05-05, 2018-05-05-preview, 2019-03-01, 2019-05-05-preview) |
| [alertsmanagement_4](specs/alertsmanagement_4.md) | 1 | 1/2 bicep api-versions have no TypeSpec version (2025-05-01-preview) |
| [alertsmanagement_5](specs/alertsmanagement_5.md) | 1 | 1/2 bicep api-versions have no TypeSpec version (2021-07-22-preview) |
| [apicenter_0](specs/apicenter_0.md) | 1 | 1/4 bicep api-versions have no TypeSpec version (2023-07-01-preview) |
| [apimanagement_1](specs/apimanagement_1.md) | 1 | 24/25 bicep api-versions have no TypeSpec version (2024-05-01, 2024-06-01-preview, 2024-10-01-preview, 2025-03-01-preview, …) |
| [app_0](specs/app_0.md) | 1 | 17/21 bicep api-versions have no TypeSpec version (2024-10-02-preview, 2025-01-01, 2025-02-02-preview, 2025-07-01, …) |
| [appcomplianceautomation_0](specs/appcomplianceautomation_0.md) | 1 | 1/2 bicep api-versions have no TypeSpec version (2022-11-16-preview) |
| [appconfiguration](specs/appconfiguration.md) | 1 | 15/18 bicep api-versions have no TypeSpec version (2023-09-01-preview, 2024-05-01, 2024-06-01, 2024-06-15-preview, …) |
| [applicationinsights](specs/applicationinsights.md) | 1 | 9/16 bicep api-versions have no TypeSpec version (2020-10-05-preview, 2020-10-20, 2021-08-01, 2022-04-01, …) |
| [attestation](specs/attestation.md) | 1 | 3/4 bicep api-versions have no TypeSpec version (2018-09-01-preview, 2020-10-01, 2021-06-01-preview) |
| [authorization](specs/authorization.md) | 1 | 15/24 bicep api-versions have no TypeSpec version (2021-07-01-preview, 2021-11-16-preview, 2022-04-01-preview, 2024-02-01-preview, …) |
| [automation](specs/automation.md) | 1 | 11/12 bicep api-versions have no TypeSpec version (2022-02-22, 2022-08-08, 2023-05-15-preview, 2023-11-01, …) |
| [azure-kusto](specs/azure-kusto.md) | 1 | 17/18 bicep api-versions have no TypeSpec version (2022-12-29, 2023-05-02, 2023-08-15, 2024-04-13, …) |
| [azurearcdata_0](specs/azurearcdata_0.md) | 1 | 12/13 bicep api-versions have no TypeSpec version (2024-05-01-preview, 2025-03-01-preview, 2025-06-01-preview, 2026-01-01, …) |
| [azuredatatransfer_0](specs/azuredatatransfer_0.md) | 1 | 6/12 bicep api-versions have no TypeSpec version (2024-05-07, 2024-09-11, 2024-09-27, 2025-03-01-preview, …) |
| [azurestackhci_0](specs/azurestackhci_0.md) | 1 | 34/37 bicep api-versions have no TypeSpec version (2026-04-01-preview, 2026-05-01-preview, 2026-10-15-preview, 2026-11-01-preview, …) |
| [azurestackhci_1](specs/azurestackhci_1.md) | 1 | 6/17 bicep api-versions have no TypeSpec version (2022-12-15-preview, 2023-07-01-preview, 2023-09-01-preview, 2024-01-01, …) |
| [batch](specs/batch.md) | 1 | 18/21 bicep api-versions have no TypeSpec version (2022-10-01, 2023-05-01, 2023-11-01, 2024-02-01, …) |
| [billing](specs/billing.md) | 1 | 10/11 bicep api-versions have no TypeSpec version (2020-09-01-preview, 2020-11-01-preview, 2021-10-01, 2024-08-01-preview, …) |
| [billingbenefits_0](specs/billingbenefits_0.md) | 1 | 4/5 bicep api-versions have no TypeSpec version (2022-11-01, 2024-11-01-preview, 2025-05-01-preview, 2025-12-01-preview) |
| [botservice](specs/botservice.md) | 1 | 7/8 bicep api-versions have no TypeSpec version (2021-03-01, 2021-05-01-preview, 2022-06-15-preview, 2022-09-15, …) |
| [cdn_0](specs/cdn_0.md) | 1 | 28/33 bicep api-versions have no TypeSpec version (2025-07-01-preview, 2026-04-01-preview, 2026-08-01-preview, 2026-09-01-preview, …) |
| [certificateregistration](specs/certificateregistration.md) | 1 | 16/17 bicep api-versions have no TypeSpec version (2022-09-01, 2023-01-01, 2023-12-01, 2024-04-01, …) |
| [chaos](specs/chaos.md) | 1 | 11/15 bicep api-versions have no TypeSpec version (2023-11-01, 2024-01-01, 2024-03-22-preview, 2024-11-01-preview, …) |
| [cognitiveservices](specs/cognitiveservices.md) | 1 | 16/29 bicep api-versions have no TypeSpec version (2025-04-01-preview, 2025-06-01, 2025-07-01-preview, 2025-09-01, …) |
| [communication_0](specs/communication_0.md) | 1 | 12/14 bicep api-versions have no TypeSpec version (2023-06-01-preview, 2024-09-01-preview, 2025-05-01, 2025-05-01-preview, …) |
| [compute_1](specs/compute_1.md) | 1 | 45/58 bicep api-versions have no TypeSpec version (2023-10-02, 2024-03-01, 2024-07-01, 2024-11-04, …) |
| [computeschedule_0](specs/computeschedule_0.md) | 1 | 1/8 bicep api-versions have no TypeSpec version (2024-06-01-preview) |
| [confidentialledger_0](specs/confidentialledger_0.md) | 1 | 8/11 bicep api-versions have no TypeSpec version (2023-01-26-preview, 2023-06-28-preview, 2024-07-09-preview, 2024-09-19-preview, …) |
| [confluent_0](specs/confluent_0.md) | 1 | 7/13 bicep api-versions have no TypeSpec version (2021-09-01-preview, 2021-12-01, 2023-08-22, 2024-02-13, …) |
| [consumption](specs/consumption.md) | 1 | 21/23 bicep api-versions have no TypeSpec version (2022-09-01, 2023-03-01, 2023-05-01, 2023-11-01, …) |
| [containerinstance](specs/containerinstance.md) | 1 | 22/27 bicep api-versions have no TypeSpec version (2024-05-01-preview, 2024-09-01-preview, 2024-10-01-preview, 2024-11-01-preview, …) |
| [containerregistry_0](specs/containerregistry_0.md) | 1 | 25/28 bicep api-versions have no TypeSpec version (2025-06-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-09-01-preview, …) |
| [containerregistry_1](specs/containerregistry_1.md) | 1 | 3/4 bicep api-versions have no TypeSpec version (2018-09-01, 2019-04-01, 2019-06-01-preview) |
| [containerservice_0](specs/containerservice_0.md) | 1 | 3/4 bicep api-versions have no TypeSpec version (2026-04-02-preview, 2026-05-02-preview, 2026-08-02-preview) |
| [containerservice_1](specs/containerservice_1.md) | 1 | 118/129 bicep api-versions have no TypeSpec version (2026-05-02-preview, 2026-06-02-preview, 2026-07-02-preview, 2026-08-02-preview, …) |
| [containerservice_3](specs/containerservice_3.md) | 1 | 2/19 bicep api-versions have no TypeSpec version (2022-06-02-preview, 2022-07-02-preview) |
| [cost-management_0](specs/cost-management_0.md) | 1 | 30/32 bicep api-versions have no TypeSpec version (2023-09-01, 2023-11-01, 2024-08-01, 2024-10-01-preview, …) |
| [dashboard_0](specs/dashboard_0.md) | 1 | 7/10 bicep api-versions have no TypeSpec version (2022-10-01-preview, 2023-09-01, 2023-10-01-preview, 2024-10-01, …) |
| [databox](specs/databox.md) | 1 | 17/18 bicep api-versions have no TypeSpec version (2023-12-01, 2024-02-01-preview, 2024-03-01-preview, 2025-02-01, …) |
| [databoxedge](specs/databoxedge.md) | 1 | 16/17 bicep api-versions have no TypeSpec version (2022-04-01-preview, 2022-12-01-preview, 2023-01-01-preview, 2023-07-01, …) |
| [databricks](specs/databricks.md) | 1 | 12/13 bicep api-versions have no TypeSpec version (2024-09-01-preview, 2025-03-01-preview, 2025-08-01-preview, 2025-10-01-preview, …) |
| [datadog_0](specs/datadog_0.md) | 1 | 9/12 bicep api-versions have no TypeSpec version (2023-07-07, 2023-10-20, 2024-03-01, 2025-01-07, …) |
| [datafactory](specs/datafactory.md) | 1 | 1/2 bicep api-versions have no TypeSpec version (2017-09-01-preview) |
| [datamigration](specs/datamigration.md) | 1 | 12/13 bicep api-versions have no TypeSpec version (2022-03-30-preview, 2023-07-15-preview, 2025-03-15-preview, 2025-06-30, …) |
| [dataprotection](specs/dataprotection.md) | 1 | 28/35 bicep api-versions have no TypeSpec version (2024-03-01, 2024-04-01, 2025-01-01, 2025-02-01, …) |
| [desktopvirtualization](specs/desktopvirtualization.md) | 1 | 36/38 bicep api-versions have no TypeSpec version (2026-01-01-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-08-01-preview, …) |
| [devcenter_0](specs/devcenter_0.md) | 1 | 16/19 bicep api-versions have no TypeSpec version (2024-08-01-preview, 2024-10-01-preview, 2025-02-01, 2025-04-01-preview, …) |
| [developerhub](specs/developerhub.md) | 1 | 5/6 bicep api-versions have no TypeSpec version (2022-10-11-preview, 2023-08-01, 2024-05-01-preview, 2024-08-01-preview, …) |
| [deviceprovisioningservices](specs/deviceprovisioningservices.md) | 1 | 10/15 bicep api-versions have no TypeSpec version (2021-10-15, 2022-02-05, 2022-12-12, 2023-03-01-preview, …) |
| [devopsinfrastructure_0](specs/devopsinfrastructure_0.md) | 1 | 5/10 bicep api-versions have no TypeSpec version (2023-12-13-preview, 2024-03-26-preview, 2024-04-04-preview, 2024-10-19, …) |
| [devtestlabs](specs/devtestlabs.md) | 1 | 2/3 bicep api-versions have no TypeSpec version (2015-05-21-preview, 2016-05-15) |
| [dnsresolver](specs/dnsresolver.md) | 1 | 3/5 bicep api-versions have no TypeSpec version (2020-04-01-preview, 2022-07-01, 2023-07-01-preview) |
| [domainregistration](specs/domainregistration.md) | 1 | 16/17 bicep api-versions have no TypeSpec version (2022-09-01, 2023-01-01, 2023-12-01, 2024-04-01, …) |
| [domainservices](specs/domainservices.md) | 1 | 10/11 bicep api-versions have no TypeSpec version (2022-12-01, 2025-05-01, 2025-06-01, 2025-10-01-preview, …) |
| [dynatrace_0](specs/dynatrace_0.md) | 1 | 3/4 bicep api-versions have no TypeSpec version (2021-09-01, 2021-09-01-preview, 2023-04-27) |

_…and 110 more folders (see findings.json)._

<a id="operationunassociated"></a>
## Interface operation not associated with any resource (`operation.unassociated`)

An operation inside an interface has a path that matches no resolved resource and is not returned as a provider operation, so resolveArmResources output omits it.

**Fix:** Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.

**Prevention:** Resolver self-check (CI): every HTTP operation must appear in resolveArmResources output.

| Folder | Findings | Example |
| --- | --- | --- |
| [apimanagement_1](specs/apimanagement_1.md) | 48 | Microsoft.ApiManagement/service/apis: 1 operation(s) not returned by resolveArmResources: HEAD ApiContracts.getEntityTag |
| [recoveryservicesbackup](specs/recoveryservicesbackup.md) | 11 | Microsoft.RecoveryServices/vaults/backupPolicies/operations: 1 operation(s) not returned by resolveArmResources: GET ProtectionPolicyOperationStatuses.get |
| [compute_1](specs/compute_1.md) | 10 | Microsoft.Compute/locations/sharedGalleries: 2 operation(s) not returned by resolveArmResources: GET SharedGalleries.get, GET SharedGalleries.list |
| [azure-kusto](specs/azure-kusto.md) | 9 | Microsoft.Kusto/clusters/databases: 5 operation(s) not returned by resolveArmResources: GET Databases.get, PUT Databases.createOrUpdate, PATCH Databases.update, DELETE Databases.delete, … |
| [azureresiliencemanagement](specs/azureresiliencemanagement.md) | 7 | Microsoft.AzureResilienceManagement/recoveryPlans/validateForReprotectOld: 1 operation(s) not returned by resolveArmResources: POST RecoveryPlanActionsOld.validateForReprotectOld |
| [containerinstance](specs/containerinstance.md) | 7 | Microsoft.ContainerInstance/containerGroups/restart: 1 operation(s) not returned by resolveArmResources: POST ContainerGroups.restart |
| [dataprotection](specs/dataprotection.md) | 7 | Microsoft.DataProtection/backupVaults/backupJobs/{operationId}: 1 operation(s) not returned by resolveArmResources: GET BackupVaultResources.exportJobsOperationResultGet |
| [eventgrid](specs/eventgrid.md) | 7 | Microsoft.EventGrid/eventSubscriptions/getDeliveryAttributes: 1 operation(s) not returned by resolveArmResources: POST EventSubscriptionOperationGroup.getDeliveryAttributes |
| [frontdoor](specs/frontdoor.md) | 7 | Microsoft.Network/frontDoors/validateCustomDomain: 1 operation(s) not returned by resolveArmResources: POST FrontDoors.validateCustomDomain |
| [migrate_11](specs/migrate_11.md) | 7 | Microsoft.Migrate/migrateProjects/generateWavePlan: 1 operation(s) not returned by resolveArmResources: POST MigrateProjects.generateWavePlan |
| [solutions_1](specs/solutions_1.md) | 7 | Microsoft.Solutions/applications: 6 operation(s) not returned by resolveArmResources: GET Applications.get, PUT Applications.createOrUpdate, PATCH Applications.update, DELETE Applications.delete, … |
| [appcomplianceautomation_0](specs/appcomplianceautomation_0.md) | 6 | Microsoft.AppComplianceAutomation/checkNameAvailability: 1 operation(s) not returned by resolveArmResources: POST ProviderActions.checkNameAvailability |
| [appcomplianceautomation_1](specs/appcomplianceautomation_1.md) | 6 | Microsoft.AppComplianceAutomation/checkNameAvailability: 1 operation(s) not returned by resolveArmResources: POST ProviderActions.checkNameAvailability |
| [network](specs/network.md) | 6 | Microsoft.Network/cloudServiceSlots: 1 operation(s) not returned by resolveArmResources: GET SwapResources.list |
| [purestorage_1](specs/purestorage_1.md) | 6 | PureStorage.Block/reservations: 6 operation(s) not returned by resolveArmResources: GET Reservations.get, PUT Reservations.create, PATCH Reservations.update, DELETE Reservations.delete, … |
| [migrate_14](specs/migrate_14.md) | 5 | Microsoft.OffAzure/masterSites/operationsStatus: 1 operation(s) not returned by resolveArmResources: GET MasterSites.getVmwareOperationStatus |
| [purestorage_0](specs/purestorage_0.md) | 5 | PureStorage.Block/reservations/getResourceLimits: 1 operation(s) not returned by resolveArmResources: POST Reservations.getResourceLimits |
| [security](specs/security.md) | 4 | Microsoft.Security/governanceRules/operationResults: 1 operation(s) not returned by resolveArmResources: GET GovernanceRules.operationResults |
| [securityinsights](specs/securityinsights.md) | 4 | Microsoft.SecurityInsights/threatIntelligence/indicators: 1 operation(s) not returned by resolveArmResources: PUT ThreatIntelligenceInformationOperations.create |
| [solutions_0](specs/solutions_0.md) | 4 | Microsoft.Solutions/applications/refreshPermissions: 1 operation(s) not returned by resolveArmResources: POST Applications.refreshPermissions |
| [workloads_3](specs/workloads_3.md) | 4 | Microsoft.Workloads/locations/sapVirtualInstanceMetadata/getSizingRecommendations: 1 operation(s) not returned by resolveArmResources: POST SAPVirtualInstances.getSizingRecommendations |
| [workloads_5](specs/workloads_5.md) | 4 | Microsoft.Workloads/locations/sapVirtualInstanceMetadata/getSizingRecommendations: 1 operation(s) not returned by resolveArmResources: POST SAPVirtualInstances.getSizingRecommendations |
| [authorization](specs/authorization.md) | 3 | Microsoft.Authorization/providerOperations: 2 operation(s) not returned by resolveArmResources: GET ProviderOperationsMetadataOperationGroup.get, GET ProviderOperationsMetadataOperationGroup.list |
| [compute_0](specs/compute_0.md) | 3 | Microsoft.Compute/locations/launchBulkInstancesOperations/virtualMachines: 1 operation(s) not returned by resolveArmResources: GET LaunchBulkInstancesOperation.listVirtualMachines |
| [dnsresolver](specs/dnsresolver.md) | 3 | Microsoft.Network/virtualNetworks/listDnsResolvers: 1 operation(s) not returned by resolveArmResources: POST DnsResolversOperationGroup.listByVirtualNetwork |
| [hdinsight](specs/hdinsight.md) | 3 | Microsoft.HDInsight/clusters/scriptActions: 1 operation(s) not returned by resolveArmResources: DELETE ScriptActions.delete |
| [monitor_1](specs/monitor_1.md) | 3 | Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations/reconcile: 1 operation(s) not returned by resolveArmResources: POST NetworkSecurityPerimeterConfigurations.reconcileNSP |
| [recoveryservicesdatareplication](specs/recoveryservicesdatareplication.md) | 3 | Microsoft.DataReplication/deployments/preflight: 1 operation(s) not returned by resolveArmResources: POST DeploymentPreflight.post |
| [vmware](specs/vmware.md) | 3 | Microsoft.AVS/locations/checkTrialAvailability: 1 operation(s) not returned by resolveArmResources: POST Locations.checkTrialAvailability |
| [automation](specs/automation.md) | 2 | Microsoft.Automation/automationAccounts/objectDataTypes/fields: 1 operation(s) not returned by resolveArmResources: GET AutomationAccounts.listFieldsByType |
| [confluent_0](specs/confluent_0.md) | 2 | Microsoft.Confluent/organizations/apiKeys: 1 operation(s) not returned by resolveArmResources: DELETE OrganizationResourceAPIKeyActions.deleteClusterAPIKey |
| [confluent_1](specs/confluent_1.md) | 2 | Microsoft.Confluent/organizations/apiKeys: 1 operation(s) not returned by resolveArmResources: DELETE OrganizationResourceAPIKeyActions.deleteClusterAPIKey |
| [desktopvirtualization](specs/desktopvirtualization.md) | 2 | Microsoft.DesktopVirtualization/hostPools/sessionHostManagements/sessionHostUpdateStatuses: 1 operation(s) not returned by resolveArmResources: GET SessionHostManagementUpdateStatuses.get |
| [hybridcompute](specs/hybridcompute.md) | 2 | Microsoft.HybridCompute/operations: 1 operation(s) not returned by resolveArmResources: GET Operations.list |
| [marketplace](specs/marketplace.md) | 2 | Microsoft.Marketplace/privateStores/collections: 1 operation(s) not returned by resolveArmResources: POST PrivateStoreCollectionOperationGroup.post |
| [recoveryservicessiterecovery](specs/recoveryservicessiterecovery.md) | 2 | Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionClusters/recoveryPoints: 2 operation(s) not returned by resolveArmResources: GET ClusterRecoveryPointsOperationGro |
| [_legacy/dns](specs/_legacy__dns.md) | 1 | Microsoft.Network/dnsZones/{recordType}: 4 operation(s) not returned by resolveArmResources: GET RecordSets.get, PUT RecordSets.createOrUpdate, PATCH RecordSets.update, DELETE RecordSets.delete |
| [_tsp/dns](specs/_tsp__dns.md) | 1 | Microsoft.Network/dnsZones/{recordType}: 4 operation(s) not returned by resolveArmResources: GET RecordSets.get, PUT RecordSets.createOrUpdate, PATCH RecordSets.update, DELETE RecordSets.delete |
| [advisor](specs/advisor.md) | 1 | Microsoft.Advisor/recommendations: 1 operation(s) not returned by resolveArmResources: PATCH ResourceRecommendationBases.update |
| [app_0](specs/app_0.md) | 1 | Microsoft.App/managedEnvironments/httpRouteConfigs: 2 operation(s) not returned by resolveArmResources: PATCH HttpRouteConfigs.update, DELETE HttpRouteConfigs.delete |
| [appconfiguration](specs/appconfiguration.md) | 1 | Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations/reconcile: 1 operation(s) not returned by resolveArmResources: POST NetworkSecurityPerimeterConfigurations.reconcile |
| [applicationinsights](specs/applicationinsights.md) | 1 | Microsoft.Insights/components/purge: 1 operation(s) not returned by resolveArmResources: POST ApplicationInsightsComponents.purge |
| [azuredatatransfer_0](specs/azuredatatransfer_0.md) | 1 | Microsoft.AzureDataTransfer/listFlowProfilesOld: 1 operation(s) not returned by resolveArmResources: POST AzureDataTransfer.listFlowProfilesOld |
| [azuredatatransfer_1](specs/azuredatatransfer_1.md) | 1 | Microsoft.AzureDataTransfer/listFlowProfilesOld: 1 operation(s) not returned by resolveArmResources: POST AzureDataTransfer.listFlowProfilesOld |
| [azurestackhci_0](specs/azurestackhci_0.md) | 1 | Microsoft.AzureStackHCI/locations/validateOwnershipVouchers: 1 operation(s) not returned by resolveArmResources: POST OwnershipVouchers.validate |
| [azurestackhci_2](specs/azurestackhci_2.md) | 1 | Microsoft.AzureStackHCI/locations/validateOwnershipVouchers: 1 operation(s) not returned by resolveArmResources: POST OwnershipVouchers.validate |
| [batch](specs/batch.md) | 1 | Microsoft.Batch/batchAccounts/networkSecurityPerimeterConfigurations/reconcile: 1 operation(s) not returned by resolveArmResources: POST NetworkSecurityPerimeterConfigurations.reconcileConfiguration |
| [computebulkactions](specs/computebulkactions.md) | 1 | Microsoft.ComputeBulkActions/locations/launchBulkInstancesOperations/virtualMachines: 1 operation(s) not returned by resolveArmResources: GET BulkActions.listVirtualMachines |
| [computeschedule_0](specs/computeschedule_0.md) | 1 | Microsoft.ComputeSchedule/scheduledActions/occurrences/resources: 1 operation(s) not returned by resolveArmResources: GET Occurrences.listResources |
| [computeschedule_1](specs/computeschedule_1.md) | 1 | Microsoft.ComputeSchedule/scheduledActions/occurrences/resources: 1 operation(s) not returned by resolveArmResources: GET Occurrences.listResources |
| [dell_1](specs/dell_1.md) | 1 | Dell.Storage/filesystems: 6 operation(s) not returned by resolveArmResources: GET FileSystems.get, PUT FileSystems.createOrUpdate, PATCH FileSystems.update, DELETE FileSystems.delete, … |
| [education](specs/education.md) | 1 | Microsoft.Education/operations: 1 operation(s) not returned by resolveArmResources: GET Operations.list |
| [eventhub](specs/eventhub.md) | 1 | Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations/reconcile: 1 operation(s) not returned by resolveArmResources: POST NetworkSecurityPerimeterConfigurations.createOrUpdate |
| [fileshares](specs/fileshares.md) | 1 | Microsoft.FileShares/operations: 1 operation(s) not returned by resolveArmResources: GET Operations.list |
| [guestconfiguration_0](specs/guestconfiguration_0.md) | 1 | Microsoft.GuestConfiguration/guestConfigurationAssignments/reports: 8 operation(s) not returned by resolveArmResources: GET GuestConfigurationAssignments.guestConfigurationAssignmentReportsList, GET GuestConfigurationAss |
| [horizondb_1](specs/horizondb_1.md) | 1 | Microsoft.HorizonDb/clusters/privateEndpointConnections: 4 operation(s) not returned by resolveArmResources: GET PrivateEndpointConnections.get, GET PrivateEndpointConnections.list, PUT PrivateEndpointConnections.approve |
| [iothub](specs/iothub.md) | 1 | Microsoft.Devices/iotHubs/privateLinkResources: 2 operation(s) not returned by resolveArmResources: GET GroupIdInformations.get, GET GroupIdInformations.list |
| [kubernetesconfiguration_5](specs/kubernetesconfiguration_5.md) | 1 | Microsoft.KubernetesConfiguration/operations: 1 operation(s) not returned by resolveArmResources: GET OperationStatusOperationGroup.list |
| [liftrqumulo_1](specs/liftrqumulo_1.md) | 1 | Qumulo.Storage/fileSystems: 6 operation(s) not returned by resolveArmResources: GET FileSystems.get, PUT FileSystems.createOrUpdate, PATCH FileSystems.update, DELETE FileSystems.delete, … |
| [managednetworkfabric_0](specs/managednetworkfabric_0.md) | 1 | Microsoft.ManagedNetworkFabric/networkFabrics/validateConfigurationDeprecated: 1 operation(s) not returned by resolveArmResources: POST NetworkFabrics.validateConfigurationDeprecated |

_…and 14 more folders (see findings.json)._

<a id="resourceextra-no-lifecycle"></a>
## Synthetic resource (list/action-only paths) (`resource.extra-no-lifecycle`)

resolveArmResources groups operations by instance path and returns resources that have no GET/PUT/PATCH/DELETE.

**Fix:** Filter rule: a Bicep resource requires a lifecycle `read` or `createOrUpdate` operation.

| Folder | Findings | Example |
| --- | --- | --- |
| [web](specs/web.md) | 8 | Microsoft.Web/sites/hostruntime/webhooks/api/workflows: typespec-only resource (Proxy; ops: none) |
| [sql_1](specs/sql_1.md) | 7 | Microsoft.Sql/locations/longTermRetentionServers/longTermRetentionDatabases: typespec-only resource (Proxy; ops: none) |
| [compute_1](specs/compute_1.md) | 6 | Microsoft.Compute/restorePointCollections/restorePoints: typespec-only resource (Proxy; ops: none) |
| [datamigration](specs/datamigration.md) | 5 | Microsoft.Sql/servers: typespec-only resource (Proxy; ops: none) |
| [recoveryservicesbackup](specs/recoveryservicesbackup.md) | 5 | Microsoft.RecoveryServices/vaults/backupFabrics: typespec-only resource (Proxy; ops: none) |
| [security](specs/security.md) | 5 | Microsoft.Security/locations: typespec-only resource (Proxy; ops: none) |
| [network](specs/network.md) | 4 | microsoft.Compute/cloudServices/roleInstances/networkInterfaces/ipconfigurations: typespec-only resource (Proxy; ops: none) |
| [consumption](specs/consumption.md) | 3 | Microsoft.Billing/billingPeriods: typespec-only resource (Proxy; ops: none) |
| [education](specs/education.md) | 3 | Microsoft.Billing/billingAccounts/billingProfiles: typespec-only resource (Proxy; ops: none) |
| [hybridcompute](specs/hybridcompute.md) | 3 | Microsoft.HybridCompute/locations/publishers/extensionTypes: typespec-only resource (Proxy; ops: none) |
| [providerhub_0](specs/providerhub_0.md) | 3 | Microsoft.ProviderHub/providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations: typespec-only resource (Proxy; ops: none) |
| [azurestackhci_0](specs/azurestackhci_0.md) | 2 | Microsoft.AzureStackHCI/clusters/publishers: typespec-only resource (Proxy; ops: none) |
| [billingbenefits_0](specs/billingbenefits_0.md) | 2 | Microsoft.Billing/billingAccounts: typespec-only resource (Proxy; ops: none) |
| [cognitiveservices](specs/cognitiveservices.md) | 2 | Microsoft.CognitiveServices/locations: typespec-only resource (Proxy; ops: none) |
| [cost-management_0](specs/cost-management_0.md) | 2 | microsoft.Billing/billingAccounts: typespec-only resource (Proxy; ops: none) |
| [guestconfiguration_3](specs/guestconfiguration_3.md) | 2 | Microsoft.Compute/virtualMachines: typespec-only resource (Proxy; ops: none) |
| [recoveryservicessiterecovery](specs/recoveryservicessiterecovery.md) | 2 | Microsoft.RecoveryServices/vaults: typespec-only resource (Proxy; ops: none) |
| [reservations](specs/reservations.md) | 2 | Microsoft.Capacity/resourceProviders/locations: typespec-only resource (Proxy; ops: none) |
| [securityinsights](specs/securityinsights.md) | 2 | Microsoft.OperationalInsights/workspaces: typespec-only resource (Proxy; ops: none) |
| [apimanagement_1](specs/apimanagement_1.md) | 1 | Microsoft.ApiManagement/locations: typespec-only resource (Proxy; ops: none) |
| [appconfiguration](specs/appconfiguration.md) | 1 | Microsoft.AppConfiguration/locations: typespec-only resource (Proxy; ops: none) |
| [applicationinsights](specs/applicationinsights.md) | 1 | Microsoft.Insights/components: typespec-only resource (Proxy; ops: none) |
| [chaos](specs/chaos.md) | 1 | Microsoft.Chaos/locations: typespec-only resource (Proxy; ops: none) |
| [compute_0](specs/compute_0.md) | 1 | Microsoft.Compute/locations: typespec-only resource (Proxy; ops: none) |
| [compute_3](specs/compute_3.md) | 1 | Microsoft.Compute/locations: typespec-only resource (Proxy; ops: none) |
| [computebulkactions](specs/computebulkactions.md) | 1 | Microsoft.ComputeBulkActions/locations: typespec-only resource (Proxy; ops: none) |
| [computelimit](specs/computelimit.md) | 1 | Microsoft.ComputeLimit/locations: typespec-only resource (Proxy; ops: none) |
| [containerregistry_0](specs/containerregistry_0.md) | 1 | Microsoft.ContainerRegistry/registries/packages: typespec-only resource (Proxy; ops: none) |
| [containerregistry_1](specs/containerregistry_1.md) | 1 | Microsoft.ContainerRegistry/registries: typespec-only resource (Proxy; ops: none) |
| [containerservice_0](specs/containerservice_0.md) | 1 | Microsoft.ContainerService/locations: typespec-only resource (Proxy; ops: none) |
| [containerservice_1](specs/containerservice_1.md) | 1 | Microsoft.ContainerService/locations: typespec-only resource (Proxy; ops: none) |
| [dataprotection](specs/dataprotection.md) | 1 | Microsoft.DataProtection/locations: typespec-only resource (Proxy; ops: none) |
| [developerhub](specs/developerhub.md) | 1 | Microsoft.DevHub/locations: typespec-only resource (Proxy; ops: none) |
| [devtestlabs](specs/devtestlabs.md) | 1 | Microsoft.DevTestLab/labs/policysets: typespec-only resource (Proxy; ops: none) |
| [edgeorder](specs/edgeorder.md) | 1 | Microsoft.EdgeOrder/locations: typespec-only resource (Proxy; ops: none) |
| [horizondb_0](specs/horizondb_0.md) | 1 | Microsoft.HorizonDb/locations: typespec-only resource (Proxy; ops: none) |
| [iothub](specs/iothub.md) | 1 | Microsoft.Devices/IotHubs/eventHubEndpoints: typespec-only resource (Proxy; ops: none) |
| [keyvault](specs/keyvault.md) | 1 | Microsoft.KeyVault/locations: typespec-only resource (Proxy; ops: none) |
| [kubernetesconfiguration_1](specs/kubernetesconfiguration_1.md) | 1 | Microsoft.KubernetesConfiguration/locations: typespec-only resource (Proxy; ops: none) |
| [loadtestservice_0](specs/loadtestservice_0.md) | 1 | Microsoft.LoadTestService/locations: typespec-only resource (Proxy; ops: none) |
| [loadtestservice_1](specs/loadtestservice_1.md) | 1 | Microsoft.LoadTestService/locations: typespec-only resource (Proxy; ops: none) |
| [migrate_0](specs/migrate_0.md) | 1 | Microsoft.Migrate/assessmentProjects: typespec-only resource (Proxy; ops: none) |
| [migrate_10](specs/migrate_10.md) | 1 | Microsoft.Migrate/assessmentProjects: typespec-only resource (Proxy; ops: none) |
| [migrate_11](specs/migrate_11.md) | 1 | Microsoft.Migrate/migrateProjects: typespec-only resource (Proxy; ops: none) |
| [migrate_12](specs/migrate_12.md) | 1 | Microsoft.Migrate/assessmentProjects: typespec-only resource (Proxy; ops: none) |
| [migrate_13](specs/migrate_13.md) | 1 | Microsoft.Migrate/assessmentProjects: typespec-only resource (Proxy; ops: none) |
| [migrate_2](specs/migrate_2.md) | 1 | Microsoft.Migrate/assessmentProjects: typespec-only resource (Proxy; ops: none) |
| [migrate_3](specs/migrate_3.md) | 1 | Microsoft.Migrate/assessmentProjects: typespec-only resource (Proxy; ops: none) |
| [migrate_4](specs/migrate_4.md) | 1 | Microsoft.Migrate/assessmentProjects: typespec-only resource (Proxy; ops: none) |
| [migrate_5](specs/migrate_5.md) | 1 | Microsoft.Migrate/assessmentProjects: typespec-only resource (Proxy; ops: none) |
| [migrate_6](specs/migrate_6.md) | 1 | Microsoft.Migrate/assessmentProjects: typespec-only resource (Proxy; ops: none) |
| [migrate_7](specs/migrate_7.md) | 1 | Microsoft.Migrate/assessmentProjects: typespec-only resource (Proxy; ops: none) |
| [mysql_0](specs/mysql_0.md) | 1 | Microsoft.DBforMySQL/locations: typespec-only resource (Proxy; ops: none) |
| [netapp](specs/netapp.md) | 1 | Microsoft.NetApp/locations: typespec-only resource (Proxy; ops: none) |
| [oracle_0](specs/oracle_0.md) | 1 | Oracle.Database/locations: typespec-only resource (Proxy; ops: none) |
| [playwrighttesting](specs/playwrighttesting.md) | 1 | Microsoft.AzurePlaywrightService/locations: typespec-only resource (Proxy; ops: none) |
| [quota](specs/quota.md) | 1 | Microsoft.Quota/groupQuotas/resourceProviders: typespec-only resource (Proxy; ops: none) |
| [recoveryservices](specs/recoveryservices.md) | 1 | Microsoft.RecoveryServices/locations: typespec-only resource (Proxy; ops: none) |
| [redhatopenshift_0](specs/redhatopenshift_0.md) | 1 | Microsoft.RedHatOpenShift/locations: typespec-only resource (Proxy; ops: none) |
| [redhatopenshift_1](specs/redhatopenshift_1.md) | 1 | Microsoft.RedHatOpenShift/locations: typespec-only resource (Proxy; ops: none) |

_…and 4 more folders (see findings.json)._

<a id="functionmissing"></a>
## Resource function (list*) not attached (`function.missing`)

Bicep exposes a list* function for the type but the TypeSpec POST isn't an action/list on that resource.

**Fix:** Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.

**Prevention:** Lint: `arm-list-action-associated` — POST `.../{name}/list*` must be an action of the parent resource.

| Folder | Findings | Example |
| --- | --- | --- |
| [compute_1](specs/compute_1.md) | 45 | Microsoft.Compute/sshPublicKeys: bicep function generateKeyPair on Microsoft.Compute/sshPublicKeys has no POST action/list in TypeSpec resource operations |
| [confluent_0](specs/confluent_0.md) | 9 | Microsoft.Confluent/organizations/access: bicep function createInvitation on Microsoft.Confluent/organizations/access has no POST action/list in TypeSpec resource operations |
| [security](specs/security.md) | 9 | Microsoft.Security/locations/alerts: bicep function dismiss on Microsoft.Security/locations/alerts has no POST action/list in TypeSpec resource operations |
| [datafactory](specs/datafactory.md) | 5 | Microsoft.DataFactory/factories/integrationRuntimes/nodes: bicep function ipAddress on Microsoft.DataFactory/factories/integrationRuntimes/nodes has no POST action/list in TypeSpec resource operations |
| [network](specs/network.md) | 5 | Microsoft.Network/networkWatchers/packetCaptures: bicep function queryStatus on Microsoft.Network/networkWatchers/packetCaptures has no POST action/list in TypeSpec resource operations |
| [web](specs/web.md) | 5 | Microsoft.Web/staticSites/authproviders: bicep function listUsers on Microsoft.Web/staticSites/authproviders has no POST action/list in TypeSpec resource operations |
| [sql_1](specs/sql_1.md) | 4 | Microsoft.Sql/servers/databases/encryptionProtector: bicep function revalidate on Microsoft.Sql/servers/databases/encryptionProtector has no POST action/list in TypeSpec resource operations |
| [automation](specs/automation.md) | 3 | Microsoft.Automation/automationAccounts/runbooks/draft: bicep function resume on Microsoft.Automation/automationAccounts/runbooks/draft has no POST action/list in TypeSpec resource operations |
| [iothub](specs/iothub.md) | 3 | Microsoft.Devices/IotHubs/IotHubKeys: bicep function listkeys on Microsoft.Devices/IotHubs/IotHubKeys has no POST action/list in TypeSpec resource operations |
| [policyinsights](specs/policyinsights.md) | 3 | Microsoft.PolicyInsights/remediations: bicep function listDeployments on Microsoft.PolicyInsights/remediations has no POST action/list in TypeSpec resource operations |
| [hdinsight](specs/hdinsight.md) | 2 | Microsoft.HDInsight/clusters/roles: bicep function autoscale on Microsoft.HDInsight/clusters/roles has no POST action/list in TypeSpec resource operations |
| [operationalinsights](specs/operationalinsights.md) | 2 | Microsoft.OperationalInsights/workspaces/intelligencePacks: bicep function Disable on Microsoft.OperationalInsights/workspaces/intelligencePacks has no POST action/list in TypeSpec resource operations |
| [_tsp/dns](specs/_tsp__dns.md) | 1 | Microsoft.Network: bicep function getByTargetResources on Microsoft.Network has no POST action/list in TypeSpec resource operations |
| [apimanagement_1](specs/apimanagement_1.md) | 1 | Microsoft.ApiManagement/service/users/confirmations: bicep function send on Microsoft.ApiManagement/service/users/confirmations has no POST action/list in TypeSpec resource operations |
| [app_0](specs/app_0.md) | 1 | Microsoft.App/functions: bicep function invoke on Microsoft.App/functions has no POST action/list in TypeSpec resource operations |
| [authorization](specs/authorization.md) | 1 | Microsoft.Authorization/accessReviewHistoryDefinitions/instances: bicep function generateDownloadUri on Microsoft.Authorization/accessReviewHistoryDefinitions/instances has no POST action/list in TypeSpec resource operat |
| [containerservice_1](specs/containerservice_1.md) | 1 | Microsoft.ContainerService/managedClusters/accessProfiles: bicep function listCredential on Microsoft.ContainerService/managedClusters/accessProfiles has no POST action/list in TypeSpec resource operations |
| [databoxedge](specs/databoxedge.md) | 1 | Microsoft.DataBoxEdge/dataBoxEdgeDevices/securitySettings: bicep function update on Microsoft.DataBoxEdge/dataBoxEdgeDevices/securitySettings has no POST action/list in TypeSpec resource operations |
| [deviceprovisioningservices](specs/deviceprovisioningservices.md) | 1 | Microsoft.Devices/provisioningServices/keys: bicep function listkeys on Microsoft.Devices/provisioningServices/keys has no POST action/list in TypeSpec resource operations |
| [devtestlabs](specs/devtestlabs.md) | 1 | Microsoft.DevTestLab/labs/policysets: bicep function evaluatePolicies on Microsoft.DevTestLab/labs/policysets has no POST action/list in TypeSpec resource operations |
| [marketplace](specs/marketplace.md) | 1 | Microsoft.Marketplace/privateStores/offers: bicep function acknowledgeNotification on Microsoft.Marketplace/privateStores/offers has no POST action/list in TypeSpec resource operations |
| [monitor_1](specs/monitor_1.md) | 1 | microsoft.insights/actionGroups: bicep function subscribe on microsoft.insights/actionGroups has no POST action/list in TypeSpec resource operations |
| [providerhub_0](specs/providerhub_0.md) | 1 | Microsoft.ProviderHub/providerRegistrations/resourceActions: bicep function deleteResources on Microsoft.ProviderHub/providerRegistrations/resourceActions has no POST action/list in TypeSpec resource operations |
| [recoveryservicesbackup](specs/recoveryservicesbackup.md) | 1 | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials: bicep function generate on Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials has no POST action/list in T |
| [securityinsights](specs/securityinsights.md) | 1 | Microsoft.SecurityInsights/entities: bicep function runPlaybook on Microsoft.SecurityInsights/entities has no POST action/list in TypeSpec resource operations |

<a id="modelproperties-bag"></a>
## `properties` bag differs (`model.properties-bag`)

Property names inside `properties` differ between TypeSpec projection and Bicep for the same version.

**Fix:** Check @added/@removed versioning, `@visibility` and polymorphic bags.

| Folder | Findings | Example |
| --- | --- | --- |
| [web](specs/web.md) | 10 | Microsoft.Web/hostingEnvironments/configurations: extra: allownewprivateendpointconnections, externalinboundipaddresses, ftpenabled, inboundipaddressoverride, internalinboundipaddresses, linuxoutboundipaddresses, remoted |
| [apimanagement_1](specs/apimanagement_1.md) | 7 | Microsoft.ApiManagement/service/groups/users: extra: builtin, description, displayname, externalid, type |
| [cognitiveservices](specs/cognitiveservices.md) | 3 | Microsoft.CognitiveServices/accounts/testRaiExternalSafetyProvider: extra: abusepenalty, allowprojectmanagement, allowedfqdnlist, amlworkspace, apiproperties, associatedprojects, callratelimit, capabilities, commitmentpl |
| [recoveryservices](specs/recoveryservices.md) | 2 | Microsoft.RecoveryServices/vaults/certificates: extra: backupstorageversion, bcdrsecuritylevel, encryption, monitoringsettings, movedetails, movestate, privateendpointconnections, privateendpointstateforbackup, privateen |
| [security](specs/security.md) | 2 | Microsoft.Security/locations: extra: creationtimeutc, laststatechangetimeutc, securitytaskparameters, state, substate |
| [securityinsights](specs/securityinsights.md) | 2 | Microsoft.SecurityInsights/alertRules/actions: missing: triggeruri |
| [automation](specs/automation.md) | 1 | Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs: missing: commitid, endtime, exception, provisioningstate, sourcecontrolsyncjobid, starttime, synctype; extra: autosync, branch, description, f |
| [azure-kusto](specs/azure-kusto.md) | 1 | Microsoft.Kusto/clusters/databases: extra: aadobjectid, principalid, principalname, principaltype, provisioningstate, role, tenantid, tenantname |
| [compute_3](specs/compute_3.md) | 1 | Microsoft.Compute/locations/placementScores: extra: supportedresourcetypes |
| [databasewatcher_0](specs/databasewatcher_0.md) | 1 | Microsoft.DatabaseWatcher/watchers/targets: missing: targettype |
| [datamigration](specs/datamigration.md) | 1 | Microsoft.DataMigration/databaseMigrations: missing: collectionlist, sourcemongoconnection, targetmongoconnection; extra: migrationstatusdetails, offlineconfiguration, sourcedatabasename, sourceservername, sourcesqlconne |
| [horizondb_0](specs/horizondb_0.md) | 1 | Microsoft.HorizonDb/clusters/authentications: extra: administratorlogin, administratorloginpassword, provisioningstate, state |
| [hybridcompute](specs/hybridcompute.md) | 1 | Microsoft.HybridCompute/locations/publishers/extensionTypes/versions: missing: architecture, extensionsignatureuri, extensionuris, operatingsystem |
| [network](specs/network.md) | 1 | Microsoft.Network/vpnGateways/vpnConnections: missing: enableinternetsecurity, remotevpnsite, routingconfiguration, trafficselectorpolicies, vpnlinkconnections; extra: egressnatrules, ingressnatrules, vpngatewaycustombgp |
| [recoveryservicesbackup](specs/recoveryservicesbackup.md) | 1 | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials/operationResults: missing: aadaudience, aadauthority, aadtenantid, authtype, azuremanagementendpointaudience, certificate, friendlyname, i |
| [sql_1](specs/sql_1.md) | 1 | Microsoft.Sql/servers/databases/extensions: extra: bloburi, databasename, errormessage, lastmodifiedtime, privateendpointconnections, queuedtime, requestid, requesttype, servername, status |
| [storagesync](specs/storagesync.md) | 1 | Microsoft.StorageSync/storageSyncServices/syncGroups: extra: syncgroupstatus, uniqueid |

<a id="modeltop-level-properties"></a>
## Top-level envelope properties differ (`model.top-level-properties`)

Top-level body properties (identity, sku, etag, kind, zones, extendedLocation, ...) differ from the Bicep body.

**Fix:** Use the standard envelope property templates matching the swagger.

| Folder | Findings | Example |
| --- | --- | --- |
| [apimanagement_1](specs/apimanagement_1.md) | 7 | Microsoft.ApiManagement/service/groups/users: extra in typespec: properties |
| [web](specs/web.md) | 7 | Microsoft.Web/hostingEnvironments/configurations: extra in typespec: kind, properties |
| [compute_0](specs/compute_0.md) | 3 | Microsoft.Compute/locations/launchBulkInstancesOperations: extra in typespec: location |
| [sql_1](specs/sql_1.md) | 3 | Microsoft.Sql/servers/databases/schemas: extra in typespec: properties |
| [authorization](specs/authorization.md) | 1 | Microsoft.Authorization/attributeNamespaces: extra in typespec: properties |
| [azure-kusto](specs/azure-kusto.md) | 1 | Microsoft.Kusto/clusters/databases: missing in typespec: kind, location; extra in typespec: properties |
| [cognitiveservices](specs/cognitiveservices.md) | 1 | Microsoft.CognitiveServices/accounts/testRaiExternalSafetyProvider: extra in typespec: identity, kind, location, sku |
| [compute_3](specs/compute_3.md) | 1 | Microsoft.Compute/locations/placementScores: extra in typespec: properties |
| [computebulkactions](specs/computebulkactions.md) | 1 | Microsoft.ComputeBulkActions/locations/launchBulkInstancesOperations: extra in typespec: location |
| [computelimit](specs/computelimit.md) | 1 | Microsoft.ComputeLimit/locations/trustedHostSubscriptions: extra in typespec: properties |
| [devtestlabs](specs/devtestlabs.md) | 1 | Microsoft.DevTestLab/labs/servicerunners: extra in typespec: properties |
| [horizondb_0](specs/horizondb_0.md) | 1 | Microsoft.HorizonDb/clusters/authentications: extra in typespec: properties |
| [recoveryservices](specs/recoveryservices.md) | 1 | Microsoft.RecoveryServices/vaults/certificates: extra in typespec: etag, identity, location, sku, tags |
| [resources_7](specs/resources_7.md) | 1 | Microsoft.Resources/deployments: missing in typespec: identity |
| [security](specs/security.md) | 1 | Microsoft.Security/pricings/securityOperators: extra in typespec: properties |
| [securityinsights](specs/securityinsights.md) | 1 | Microsoft.SecurityInsights/threatIntelligence/indicators: missing in typespec: properties; extra in typespec: kind |

<a id="resourceextra-read-only"></a>
## TypeSpec-only GET-only resource (`resource.extra-read-only`)

resolveArmResources returns a GET-only resource (often an operation-status/operationResults endpoint or a read-only child) that Bicep skips because the swagger GET response is not marked x-ms-azure-resource.

**Fix:** Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).

**Prevention:** Lint: flag resources whose only lifecycle op is read and whose last segment matches /operation(s|Results|Status)|azureAsyncOperations/i.

| Folder | Findings | Example |
| --- | --- | --- |
| [automation](specs/automation.md) | 7 | Microsoft.Automation/automationAccounts/nodecounts: typespec-only resource (Tracked; ops: read) |
| [recoveryservicesbackup](specs/recoveryservicesbackup.md) | 7 | Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/operationsStatus: typespec-only resource (Tracked; ops: read) |
| [hdinsight](specs/hdinsight.md) | 4 | Microsoft.HDInsight/clusters/azureasyncoperations: typespec-only resource (Tracked; ops: read) |
| [sql_1](specs/sql_1.md) | 3 | Microsoft.Sql/servers/sqlVulnerabilityAssessments/scans: typespec-only resource (Proxy; ops: read,list) |
| [_tsp/cosmos-db](specs/_tsp__cosmos-db.md) | 2 | Microsoft.DocumentDB/cassandraClusters/backups: typespec-only resource (Tracked; ops: read) |
| [web](specs/web.md) | 2 | Microsoft.Web/sites/workflows: typespec-only resource (Proxy; ops: read,list) |
| [computebulkactions](specs/computebulkactions.md) | 1 | Microsoft.ComputeBulkActions/locations/operations: typespec-only resource (Tracked; ops: read) |
| [dataprotection](specs/dataprotection.md) | 1 | Microsoft.DataProtection/backupVaults/operationStatus: typespec-only resource (Tracked; ops: read) |
| [developerhub](specs/developerhub.md) | 1 | Microsoft.DevHub/locations/githuboauth: typespec-only resource (Proxy; ops: read,list,action) |
| [deviceprovisioningservices](specs/deviceprovisioningservices.md) | 1 | Microsoft.Devices/provisioningServices/operationresults: typespec-only resource (Tracked; ops: read) |
| [iothub](specs/iothub.md) | 1 | Microsoft.Devices/IotHubs/jobs: typespec-only resource (Tracked; ops: read) |
| [operationalinsights](specs/operationalinsights.md) | 1 | Microsoft.OperationalInsights/workspaces/operations: typespec-only resource (Tracked; ops: read) |
| [recoveryservices](specs/recoveryservices.md) | 1 | Microsoft.RecoveryServices/locations/deletedVaults/operations: typespec-only resource (Proxy; ops: read) |

<a id="nameliteral-extra"></a>
## TypeSpec name stricter than Bicep (`name.literal-extra`)

TypeSpec encodes literal name values that the swagger doesn't (informational).

**Fix:** None — Bicep improves on regeneration.

| Folder | Findings | Example |
| --- | --- | --- |
| [web](specs/web.md) | 9 | Microsoft.Web/hostingEnvironments/configurations: typespec constrains name to [networking]; bicep accepts any string |
| [apimanagement_1](specs/apimanagement_1.md) | 3 | Microsoft.ApiManagement/service/portalsettings: typespec constrains name to [signin]; bicep accepts any string |
| [horizondb_0](specs/horizondb_0.md) | 1 | Microsoft.HorizonDb/clusters/authentications: typespec constrains name to [passwordmethod]; bicep accepts any string |
| [security](specs/security.md) | 1 | Microsoft.Security/batchPricings: typespec constrains name to [global]; bicep accepts any string |

<a id="resourceextra-unexplained"></a>
## TypeSpec-only resource with GET/PUT (`resource.extra-unexplained`)

TypeSpec returns a GET/PUT resource that Bicep doesn't publish for that version.

**Fix:** Usually the swagger for that version is missing the path (TypeSpec is a superset), a readme tag excludes the file, or the type key differs. Review per spec.

| Folder | Findings | Example |
| --- | --- | --- |
| [sql_1](specs/sql_1.md) | 3 | Microsoft.Sql/servers/sqlVulnerabilityAssessments/baselines: typespec-only resource (Proxy; ops: read,createOrUpdate,list) |
| [hdinsight](specs/hdinsight.md) | 2 | Microsoft.HDInsight/clusters/configurations: typespec-only resource (Tracked; ops: read,createOrUpdate) |
| [maintenance](specs/maintenance.md) | 1 | Microsoft.Maintenance/applyUpdates: typespec-only resource (Proxy; ops: read,createOrUpdate) |
| [search](specs/search.md) | 1 | Microsoft.Search/searchServices/createQueryKey: typespec-only resource (Tracked; ops: createOrUpdate) |

<a id="scopereadable-mismatch"></a>
## Readable scopes differ (`scope.readable-mismatch`)

Scopes derived from TypeSpec read operations differ from Bicep readableScopes.

**Fix:** Add missing scoped GET routes (e.g. MG/tenant variants) or check `Extension` vs fixed-scope modeling.

| Folder | Findings | Example |
| --- | --- | --- |
| [resources_9](specs/resources_9.md) | 2 | Microsoft.Resources/deploymentStacks: bicep readable=ManagementGroup\|Subscription\|ResourceGroup; typespec read ops derive All |
| [web](specs/web.md) | 2 | Microsoft.Web/sites/config: bicep readable=None; typespec read ops derive ResourceGroup |
| [marketplace](specs/marketplace.md) | 1 | Microsoft.Marketplace/privateStores/adminRequestApprovals: bicep readable=None; typespec read ops derive Tenant |

<a id="resourceextra-parameterized"></a>
## Parameterized type segment (`resource.extra-parameterized`)

Resource type contains a `{param}` segment (e.g. `.../{childType}/{name}`).

**Fix:** Bicep expands parameterized segments into literal types (`expandParameterizedSegments`); the expansion values must come from the parameter's enum/union.

**Prevention:** Lint: `arm-resource-type-segment-parameter` — warn when a resource type segment is a parameter without a closed enum.

| Folder | Findings | Example |
| --- | --- | --- |
| [authorization](specs/authorization.md) | 2 | /: typespec-only resource (Proxy; ops: read,createOrUpdate,delete) |
| [resources_11](specs/resources_11.md) | 1 | /: typespec-only resource (Tracked; ops: read,createOrUpdate,update,delete,checkExistence) |

<a id="nameliteral-mismatch"></a>
## Name literal values differ (`name.literal-mismatch`)

Both sides constrain the name, with different values.

**Fix:** Align literal values with the swagger enum.

| Folder | Findings | Example |
| --- | --- | --- |
| [compute_3](specs/compute_3.md) | 1 | Microsoft.Compute/locations/placementScores: bicep [regular] vs typespec [spot] |
| [security](specs/security.md) | 1 | Microsoft.Security/advancedThreatProtectionSettings: bicep [current] vs typespec [default] |

<a id="scopewritable-patch-only"></a>
## Writable via PATCH only (`scope.writable-patch-only`)

Bicep marks the type writable, TypeSpec has PATCH but no PUT.

**Fix:** Mapping rule: writableScopes = scopes(createOrUpdate ∪ update). Matches Bicep's TypeSpec generator.

| Folder | Findings | Example |
| --- | --- | --- |
| [_tsp/cosmos-db](specs/_tsp__cosmos-db.md) | 1 | Microsoft.DocumentDB/databaseAccounts: bicep writable=ResourceGroup; typespec PUT ops derive None, PATCH derives ResourceGroup |

<a id="nametype-casing"></a>
## Resource type casing differs (`name.type-casing`)

Same type case-insensitively, different casing.

**Fix:** Algorithmic mapping exists (case-insensitive key); align casing to avoid churn in Bicep type names.

**Prevention:** Lint: `arm-resource-type-casing` — resource type segments are camelCase and match across versions.

| Folder | Findings | Example |
| --- | --- | --- |
| [applicationinsights](specs/applicationinsights.md) | 1 | microsoft.insights/components/linkedStorageAccounts: bicep 'microsoft.insights/components/linkedStorageAccounts' vs typespec 'Microsoft.Insights/components/linkedStorageAccounts' |

<a id="scopewritable-mismatch"></a>
## Writable scopes differ (`scope.writable-mismatch`)

Scopes derived from TypeSpec PUT operations differ from Bicep writableScopes.

**Fix:** Add/remove scope-specific PUT routes; check that extension resources use `Extension.ScopeParameter`.

| Folder | Findings | Example |
| --- | --- | --- |
| [resources_9](specs/resources_9.md) | 2 | Microsoft.Resources/deploymentStacks: bicep writable=ManagementGroup\|Subscription\|ResourceGroup; typespec PUT ops derive All |
