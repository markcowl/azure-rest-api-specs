# Folder correlation and TypeSpec coverage

[← summary](README.md)

Each Bicep `generated/` folder is correlated to azure-rest-api-specs through the swagger readme(s) in its `log.out`, then to the ARM TypeSpec project(s) that emit that swagger. 399 of 537 folders correlate to at least one TypeSpec project.

<a id="no-typespec"></a>
## ❌ Folders with no TypeSpec (138)

These are out of scope for spec fixes; Bicep keeps generating them from swagger.

| Bicep folder | Spec readme(s) |
| --- | --- |
| `addons` | [addons/resource-manager/Microsoft.Addons/Addons/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/addons/resource-manager/Microsoft.Addons/Addons/readme.md) |
| `adhybridhealthservice` | (no log.out source) |
| `agrifood` | [agrifood/resource-manager/Microsoft.AgFoodPlatform/AgFoodPlatform/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/agrifood/resource-manager/Microsoft.AgFoodPlatform/AgFoodPlatform/readme.md) |
| `alertsmanagement_3` | [alertsmanagement/resource-manager/Microsoft.AlertsManagement/Legacy/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/Legacy/readme.md) |
| `analysisservices` | [analysisservices/resource-manager/Microsoft.AnalysisServices/AnalysisServices/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/analysisservices/resource-manager/Microsoft.AnalysisServices/AnalysisServices/readme.md) |
| `appplatform` | [appplatform/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appplatform/resource-manager/readme.md) |
| `automanage` | [automanage/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automanage/resource-manager/readme.md) |
| `azsadmin_0` | [azsadmin/resource-manager/azurebridge/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/azurebridge/readme.md) |
| `azsadmin_1` | [azsadmin/resource-manager/backup/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/backup/readme.md) |
| `azsadmin_10` | [azsadmin/resource-manager/keyvault/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/keyvault/readme.md) |
| `azsadmin_11` | [azsadmin/resource-manager/network/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/network/readme.md) |
| `azsadmin_12` | [azsadmin/resource-manager/storage/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/storage/readme.md) |
| `azsadmin_13` | [azsadmin/resource-manager/subscriptions/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/subscriptions/readme.md) |
| `azsadmin_14` | [azsadmin/resource-manager/update/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/update/readme.md) |
| `azsadmin_15` | [azsadmin/resource-manager/user-subscriptions/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/user-subscriptions/readme.md) |
| `azsadmin_2` | [azsadmin/resource-manager/commerce/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/commerce/readme.md) |
| `azsadmin_3` | [azsadmin/resource-manager/compute/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/compute/readme.md) |
| `azsadmin_4` | [azsadmin/resource-manager/containerregistry/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/containerregistry/readme.md) |
| `azsadmin_5` | [azsadmin/resource-manager/containerservice/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/containerservice/readme.md) |
| `azsadmin_6` | [azsadmin/resource-manager/deployment/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/deployment/readme.md) |
| `azsadmin_7` | [azsadmin/resource-manager/fabric/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/fabric/readme.md) |
| `azsadmin_8` | [azsadmin/resource-manager/gallery/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/gallery/readme.md) |
| `azsadmin_9` | [azsadmin/resource-manager/infrastructureinsights/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azsadmin/resource-manager/infrastructureinsights/readme.md) |
| `azureactivedirectory` | [azureactivedirectory/resource-manager/Microsoft.Aadiam/AzureActiveDirectory/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azureactivedirectory/resource-manager/Microsoft.Aadiam/AzureActiveDirectory/readme.md) |
| `azuredata` | [azuredata/resource-manager/Microsoft.AzureData/AzureData/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azuredata/resource-manager/Microsoft.AzureData/AzureData/readme.md) |
| `azureintegrationspaces_0` | [azureintegrationspaces/resource-manager/Microsoft.IntegrationSpaces/IntegrationSpaces/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azureintegrationspaces/resource-manager/Microsoft.IntegrationSpaces/IntegrationSpaces/readme.md) |
| `azureintegrationspaces_1` | [azureintegrationspaces/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azureintegrationspaces/resource-manager/readme.md) |
| `azureserviceconnectioncontroller_0` | [azureserviceconnectioncontroller/resource-manager/Microsoft.Network/AzureServiceConnectionController/preview/2026-02-09-preview/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azureserviceconnectioncontroller/resource-manager/Microsoft.Network/AzureServiceConnectionController/preview/2026-02-09-preview/readme.md) |
| `azurestack` | [azurestack/resource-manager/Microsoft.AzureStack/AzureStack/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestack/resource-manager/Microsoft.AzureStack/AzureStack/readme.md) |
| `baremetalinfrastructure` | [baremetalinfrastructure/resource-manager/Microsoft.BareMetalInfrastructure/BareMetalInfrastructure/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/baremetalinfrastructure/resource-manager/Microsoft.BareMetalInfrastructure/BareMetalInfrastructure/readme.md) |
| `blueprint` | [blueprint/resource-manager/Microsoft.Blueprint/Blueprint/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/blueprint/resource-manager/Microsoft.Blueprint/Blueprint/readme.md) |
| `cloudshell` | [cloudshell/resource-manager/Microsoft.Portal/CloudShell/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cloudshell/resource-manager/Microsoft.Portal/CloudShell/readme.md) |
| `compute_2` | [compute/resource-manager/Microsoft.Compute/Diagnostic/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Diagnostic/readme.md) |
| `compute_5` | [compute/resource-manager/Microsoft.ContainerService/ContainerService/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.ContainerService/ContainerService/readme.md) |
| `connectedvmware_0` | [connectedvmware/resource-manager/Microsoft.ConnectedVMwarevSphere/ConnectedVMwarevSphere/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/connectedvmware/resource-manager/Microsoft.ConnectedVMwarevSphere/ConnectedVMwarevSphere/readme.md) |
| `connectedvmware_1` | [connectedvmware/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/connectedvmware/resource-manager/readme.md) |
| `cpim` | [cpim/resource-manager/Microsoft.AzureActiveDirectory/ExternalIdentities/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cpim/resource-manager/Microsoft.AzureActiveDirectory/ExternalIdentities/readme.md) |
| `customer-insights` | [customer-insights/resource-manager/Microsoft.CustomerInsights/CustomerInsights/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/customer-insights/resource-manager/Microsoft.CustomerInsights/CustomerInsights/readme.md) |
| `customerlockbox` | [customerlockbox/resource-manager/Microsoft.CustomerLockbox/CustomerLockbox/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/customerlockbox/resource-manager/Microsoft.CustomerLockbox/CustomerLockbox/readme.md) |
| `customproviders` | [customproviders/resource-manager/Microsoft.CustomProviders/CustomProviders/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/customproviders/resource-manager/Microsoft.CustomProviders/CustomProviders/readme.md) |
| `datacatalog` | [datacatalog/resource-manager/Microsoft.DataCatalog/DataCatalog/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datacatalog/resource-manager/Microsoft.DataCatalog/DataCatalog/readme.md) |
| `datalake-analytics` | [datalake-analytics/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datalake-analytics/resource-manager/readme.md) |
| `datalake-store` | [datalake-store/resource-manager/Microsoft.DataLakeStore/DataLakeStore/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datalake-store/resource-manager/Microsoft.DataLakeStore/DataLakeStore/readme.md) |
| `datashare` | [datashare/resource-manager/Microsoft.DataShare/DataShare/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datashare/resource-manager/Microsoft.DataShare/DataShare/readme.md) |
| `deviceupdate_0` | [deviceupdate/resource-manager/Microsoft.DeviceUpdate/DeviceUpdate/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DeviceUpdate/readme.md) |
| `devops` | [devops/resource-manager/Microsoft.DevOps/DevOps/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/devops/resource-manager/Microsoft.DevOps/DevOps/readme.md) |
| `devspaces` | [devspaces/resource-manager/Microsoft.DevSpaces/DevSpaces/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/devspaces/resource-manager/Microsoft.DevSpaces/DevSpaces/readme.md) |
| `dfp` | [dfp/resource-manager/Microsoft.Dynamics365Fraudprotection/FraudProtection/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dfp/resource-manager/Microsoft.Dynamics365Fraudprotection/FraudProtection/readme.md) |
| `digitaltwins` | [digitaltwins/resource-manager/Microsoft.DigitalTwins/DigitalTwins/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/digitaltwins/resource-manager/Microsoft.DigitalTwins/DigitalTwins/readme.md) |
| `dnc` | [dnc/resource-manager/Microsoft.DelegatedNetwork/DelegatedNetwork/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dnc/resource-manager/Microsoft.DelegatedNetwork/DelegatedNetwork/readme.md) |
| `edgeorderpartner` | [edgeorderpartner/resource-manager/Microsoft.EdgeOrderPartner/EdgeOrderPartner/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/edgeorderpartner/resource-manager/Microsoft.EdgeOrderPartner/EdgeOrderPartner/readme.md) |
| `engagementfabric` | [engagementfabric/resource-manager/Microsoft.EngagementFabric/EngagementFabric/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/engagementfabric/resource-manager/Microsoft.EngagementFabric/EngagementFabric/readme.md) |
| `enterpriseknowledgegraph` | [EnterpriseKnowledgeGraph/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/EnterpriseKnowledgeGraph/resource-manager/readme.md) |
| `extensions` | (no log.out source) |
| `fluidrelay_0` | [fluidrelay/resource-manager/Microsoft.FluidRelay/FluidRelay/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/fluidrelay/resource-manager/Microsoft.FluidRelay/FluidRelay/readme.md) |
| `fluidrelay_1` | [fluidrelay/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/fluidrelay/resource-manager/readme.md) |
| `frontdoor_0` | [frontdoor/resource-manager/Microsoft.Network/preview/2018-08-01-preview/README.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/preview/2018-08-01-preview/README.md) |
| `frontdoor_1` | [frontdoor/resource-manager/Microsoft.Network/preview/2019-03-01-preview/README.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/preview/2019-03-01-preview/README.md) |
| `frontdoor_2` | [frontdoor/resource-manager/Microsoft.Network/stable/2019-04-01/README.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/stable/2019-04-01/README.md) |
| `frontdoor_3` | [frontdoor/resource-manager/Microsoft.Network/stable/2019-05-01/README.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/stable/2019-05-01/README.md) |
| `frontdoor_4` | [frontdoor/resource-manager/Microsoft.Network/stable/2020-01-01/README.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/stable/2020-01-01/README.md) |
| `graphservicesprod_0` | [graphservicesprod/resource-manager/Microsoft.GraphServices/GraphServices/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/graphservicesprod/resource-manager/Microsoft.GraphServices/GraphServices/readme.md) |
| `graphservicesprod_1` | [graphservicesprod/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/graphservicesprod/resource-manager/readme.md) |
| `hybridcloud` | [hybridcloud/resource-manager/Microsoft.HybridCloud/HybridCloud/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridcloud/resource-manager/Microsoft.HybridCloud/HybridCloud/readme.md) |
| `hybridnetwork_0` | [hybridnetwork/resource-manager/Microsoft.HybridNetwork/HybridNetwork/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridnetwork/resource-manager/Microsoft.HybridNetwork/HybridNetwork/readme.md) |
| `hybridnetwork_1` | [hybridnetwork/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridnetwork/resource-manager/readme.md) |
| `intune` | [intune/resource-manager/Microsoft.Intune/Intune/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/intune/resource-manager/Microsoft.Intune/Intune/readme.md) |
| `iotcentral` | [iotcentral/resource-manager/Microsoft.IoTCentral/IoTCentral/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iotcentral/resource-manager/Microsoft.IoTCentral/IoTCentral/readme.md) |
| `iotspaces` | [iotspaces/resource-manager/Microsoft.IoTSpaces/IoTSpaces/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iotspaces/resource-manager/Microsoft.IoTSpaces/IoTSpaces/readme.md) |
| `kubernetesconfiguration_4` | [kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/legacy/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/legacy/readme.md) |
| `labservices` | [labservices/resource-manager/Microsoft.LabServices/LabServices/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/labservices/resource-manager/Microsoft.LabServices/LabServices/readme.md) |
| `liftrastronomer_1` | [liftrastronomer/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrastronomer/resource-manager/readme.md) |
| `m365securityandcompliance` | [m365securityandcompliance/resource-manager/Microsoft.M365SecurityAndCompliance/M365SecurityAndCompliance/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/m365securityandcompliance/resource-manager/Microsoft.M365SecurityAndCompliance/M365SecurityAndCompliance/readme.md) |
| `machinelearning` | [machinelearning/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/machinelearning/resource-manager/readme.md) |
| `managednetwork` | [managednetwork/resource-manager/Microsoft.ManagedNetwork/ManagedNetwork/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/managednetwork/resource-manager/Microsoft.ManagedNetwork/ManagedNetwork/readme.md) |
| `managedservices` | [managedservices/resource-manager/Microsoft.ManagedServices/ManagedServices/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/managedservices/resource-manager/Microsoft.ManagedServices/ManagedServices/readme.md) |
| `managementpartner` | [managementpartner/resource-manager/Microsoft.ManagementPartner/ManagementPartner/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/managementpartner/resource-manager/Microsoft.ManagementPartner/ManagementPartner/readme.md) |
| `mariadb` | [mariadb/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/mariadb/resource-manager/readme.md) |
| `marketplacecatalog_0` | [marketplacecatalog/resource-manager/Microsoft.Marketplace/Keys/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Keys/readme.md) |
| `marketplacecatalog_4` | [marketplacecatalog/resource-manager/Microsoft.Marketplace/Search/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Search/readme.md) |
| `marketplacecatalog_6` | [marketplacecatalog/resource-manager/Microsoft.Marketplace/Solutions/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Solutions/readme.md) |
| `marketplacenotifications` | [marketplacenotifications/resource-manager/Microsoft.MarketplaceNotifications/MarketplaceNotifications/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplacenotifications/resource-manager/Microsoft.MarketplaceNotifications/MarketplaceNotifications/readme.md) |
| `marketplaceordering` | [marketplaceordering/resource-manager/Microsoft.MarketplaceOrdering/MarketplaceOrdering/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplaceordering/resource-manager/Microsoft.MarketplaceOrdering/MarketplaceOrdering/readme.md) |
| `migrate_8` | [migrate/resource-manager/Microsoft.Migrate/MigrateProjects/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/MigrateProjects/readme.md) |
| `migrate_9` | [migrate/resource-manager/Microsoft.Migrate/MordernizeProjects/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/MordernizeProjects/readme.md) |
| `migrateprojects` | [migrateprojects/resource-manager/Microsoft.Migrate/MigrateProjects/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrateprojects/resource-manager/Microsoft.Migrate/MigrateProjects/readme.md) |
| `monitor_2` | [monitor/resource-manager/Microsoft.Monitor/Operations/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Monitor/Operations/readme.md) |
| `mysql_1` | [mysql/resource-manager/Microsoft.DBforMySQL/legacy/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/mysql/resource-manager/Microsoft.DBforMySQL/legacy/readme.md) |
| `mysqldiscovery_0` | [mysqldiscovery/resource-manager/Microsoft.MySQLDiscovery/MySQLDiscovery/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/mysqldiscovery/resource-manager/Microsoft.MySQLDiscovery/MySQLDiscovery/readme.md) |
| `mysqldiscovery_1` | [mysqldiscovery/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/mysqldiscovery/resource-manager/readme.md) |
| `notebooks` | (no log.out source) |
| `oep_0` | [oep/resource-manager/Microsoft.OpenEnergyPlatform/OpenEnergyPlatform/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/oep/resource-manager/Microsoft.OpenEnergyPlatform/OpenEnergyPlatform/readme.md) |
| `oep_1` | [oep/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/oep/resource-manager/readme.md) |
| `offazurespringboot` | [offazurespringboot/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/offazurespringboot/resource-manager/readme.md) |
| `operationsmanagement` | [operationsmanagement/resource-manager/Microsoft.OperationsManagement/OperationsManagement/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/operationsmanagement/resource-manager/Microsoft.OperationsManagement/OperationsManagement/readme.md) |
| `orbital_0` | [orbital/resource-manager/Microsoft.Orbital/aodg/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/orbital/resource-manager/Microsoft.Orbital/aodg/readme.md) |
| `orbital_1` | [orbital/resource-manager/Microsoft.Orbital/Orbital/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/orbital/resource-manager/Microsoft.Orbital/Orbital/readme.md) |
| `powerbiembedded` | [powerbiembedded/resource-manager/Microsoft.PowerBI/PowerbiEmbedded/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/powerbiembedded/resource-manager/Microsoft.PowerBI/PowerbiEmbedded/readme.md) |
| `powerbiprivatelinks` | [powerbiprivatelinks/resource-manager/Microsoft.PowerBI/PowerBIPrivateLinks/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/powerbiprivatelinks/resource-manager/Microsoft.PowerBI/PowerBIPrivateLinks/readme.md) |
| `recommendationsservice_0` | [recommendationsservice/resource-manager/Microsoft.RecommendationsService/RecommendationsService/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recommendationsservice/resource-manager/Microsoft.RecommendationsService/RecommendationsService/readme.md) |
| `recommendationsservice_1` | [recommendationsservice/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recommendationsservice/resource-manager/readme.md) |
| `resourcemover` | [resourcemover/resource-manager/Microsoft.Migrate/ResourceMover/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcemover/resource-manager/Microsoft.Migrate/ResourceMover/readme.md) |
| `resources_0` | [resources/resource-manager/Microsoft.Authorization/locks/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Authorization/locks/readme.md) |
| `resources_10` | [resources/resource-manager/Microsoft.Resources/links/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/links/readme.md) |
| `resources_13` | [resources/resource-manager/Microsoft.Resources/snapshots/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/snapshots/readme.md) |
| `resources_15` | [resources/resource-manager/Microsoft.Resources/templateSpecs/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/templateSpecs/readme.md) |
| `resources_16` | [resources/resource-manager/Microsoft.Solutions/managedapplications/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Solutions/managedapplications/readme.md) |
| `resources_2` | [resources/resource-manager/Microsoft.Authorization/privatelinks/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Authorization/privatelinks/readme.md) |
| `resources_3` | [resources/resource-manager/Microsoft.Features/features/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Features/features/readme.md) |
| `resources_5` | [resources/resource-manager/Microsoft.Resources/changes/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/changes/readme.md) |
| `riskiq_0` | [riskiq/resource-manager/Microsoft.Easm/Easm/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/riskiq/resource-manager/Microsoft.Easm/Easm/readme.md) |
| `riskiq_1` | [riskiq/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/riskiq/resource-manager/readme.md) |
| `scheduler` | [scheduler/resource-manager/Microsoft.Scheduler/Scheduler/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/scheduler/resource-manager/Microsoft.Scheduler/Scheduler/readme.md) |
| `scom_0` | [scom/resource-manager/Microsoft.Scom/Scom/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/scom/resource-manager/Microsoft.Scom/Scom/readme.md) |
| `scom_1` | [scom/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/scom/resource-manager/readme.md) |
| `securityandcompliance` | [securityandcompliance/resource-manager/Microsoft.SecurityAndCompliance/SecurityAndCompliance/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityandcompliance/resource-manager/Microsoft.SecurityAndCompliance/SecurityAndCompliance/readme.md) |
| `service-map` | [service-map/resource-manager/Microsoft.OperationalInsights/ServiceMap/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/service-map/resource-manager/Microsoft.OperationalInsights/ServiceMap/readme.md) |
| `servicefabricmesh` | [servicefabricmesh/resource-manager/Microsoft.ServiceFabricMesh/ServiceFabricMesh/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/servicefabricmesh/resource-manager/Microsoft.ServiceFabricMesh/ServiceFabricMesh/readme.md) |
| `softwareplan` | [softwareplan/resource-manager/Microsoft.SoftwarePlan/SoftwarePlan/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/softwareplan/resource-manager/Microsoft.SoftwarePlan/SoftwarePlan/readme.md) |
| `sql_0` | [sql/resource-manager/Microsoft.Sql/Legacy/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/Legacy/readme.md) |
| `storageimportexport` | [storageimportexport/resource-manager/Microsoft.ImportExport/StorageImportExport/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storageimportexport/resource-manager/Microsoft.ImportExport/StorageImportExport/readme.md) |
| `storagepool` | [storagepool/resource-manager/Microsoft.StoragePool/StoragePool/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagepool/resource-manager/Microsoft.StoragePool/StoragePool/readme.md) |
| `streamanalytics` | [streamanalytics/resource-manager/Microsoft.StreamAnalytics/StreamAnalytics/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/streamanalytics/resource-manager/Microsoft.StreamAnalytics/StreamAnalytics/readme.md) |
| `synapse` | [synapse/resource-manager/Microsoft.Synapse/Synapse/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/synapse/resource-manager/Microsoft.Synapse/Synapse/readme.md) |
| `syntex_0` | (no log.out source) |
| `syntex_1` | [syntex/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/syntex/resource-manager/readme.md) |
| `testbase_0` | [testbase/resource-manager/Microsoft.TestBase/TestBase/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/testbase/resource-manager/Microsoft.TestBase/TestBase/readme.md) |
| `testbase_1` | [testbase/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/testbase/resource-manager/readme.md) |
| `timeseriesinsights` | [timeseriesinsights/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/timeseriesinsights/resource-manager/readme.md) |
| `vi_0` | [vi/resource-manager/Microsoft.VideoIndexer/VideoIndexer/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vi/resource-manager/Microsoft.VideoIndexer/VideoIndexer/readme.md) |
| `vi_1` | [vi/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vi/resource-manager/readme.md) |
| `vmwarecloudsimple` | [vmwarecloudsimple/resource-manager/Microsoft.VMwareCloudSimple/VmwareCloudSimple/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmwarecloudsimple/resource-manager/Microsoft.VMwareCloudSimple/VmwareCloudSimple/readme.md) |
| `windowsesu_0` | [windowsesu/resource-manager/Microsoft.WindowsESU/WindowsESU/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/windowsesu/resource-manager/Microsoft.WindowsESU/WindowsESU/readme.md) |
| `windowsesu_1` | [windowsesu/resource-manager/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/windowsesu/resource-manager/readme.md) |
| `windowsiot` | [windowsiot/resource-manager/Microsoft.WindowsIoT/WindowsIotServices/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/windowsiot/resource-manager/Microsoft.WindowsIoT/WindowsIotServices/readme.md) |
| `workloadmonitor` | [workloadmonitor/resource-manager/Microsoft.WorkloadMonitor/WorkloadMonitor/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloadmonitor/resource-manager/Microsoft.WorkloadMonitor/WorkloadMonitor/readme.md) |
| `workloads_0` | [workloads/resource-manager/Microsoft.Workloads/connectors/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/connectors/readme.md) |
| `workloads_4` | [workloads/resource-manager/Microsoft.Workloads/Workloads/readme.md](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/Workloads/readme.md) |

<a id="missing-versions"></a>
## ⏸ Bicep api-versions not in TypeSpec (170 folders)

The folder has TypeSpec, but Bicep also generates older api-versions that TypeSpec doesn't describe.

- `_legacy/cosmos-db` → cosmos-db › Microsoft.DocumentDB/DocumentDB: 2015-04-01, 2015-04-08, 2015-11-06, 2016-03-19, 2016-03-31, 2019-08-01, 2019-08-01-preview, 2019-12-12, 2020-03-01, 2020-04-01, 2020-06-01-preview, 2020-09-01, 2021-01-15, 2021-03-01-preview, 2021-03-15, 2021-04-01-preview, 2021-04-15, 2021-05-15, 2021-06-15, 2021-07-01-preview, 2021-10-15, 2021-10-15-preview, 2021-11-15-preview, 2022-02-15-preview, 2022-05-15, 2022-05-15-preview, 2022-08-15, 2022-08-15-preview, 2022-11-15, 2022-11-15-preview, 2023-03-01-preview, 2023-03-15, 2023-03-15-preview, 2023-04-15, 2023-09-15, 2023-09-15-preview, 2023-11-15, 2023-11-15-preview, 2024-02-15-preview, 2024-05-15, 2024-05-15-preview, 2024-08-15, 2024-09-01-preview, 2024-11-15, 2024-12-01-preview, 2025-04-15, 2025-05-01-preview, 2025-10-15, 2025-11-01-preview
- `_legacy/dns` → dns › Microsoft.Network/Dns: 2015-05-04-preview, 2016-04-01, 2017-09-01, 2017-10-01, 2018-03-01-preview, 2018-05-01
- `advisor` → advisor › Microsoft.Advisor/Advisor: 2016-07-12-preview, 2017-03-31, 2017-04-19, 2020-01-01, 2022-02-01-preview, 2022-09-01, 2022-10-01, 2023-01-01, 2023-09-01-preview, 2024-11-18-preview, 2025-01-01
- `alertsmanagement_0` → alertsmanagement › Microsoft.AlertsManagement/AlertProcessingRules: 2019-05-05-preview, 2021-08-08-preview
- `alertsmanagement_2` → alertsmanagement › Microsoft.AlertsManagement/AlertsManagement: 2018-05-05, 2018-05-05-preview, 2019-03-01, 2019-05-05-preview
- `alertsmanagement_4` → alertsmanagement › Microsoft.AlertsManagement/PreviewAlertRule: 2025-05-01-preview
- `alertsmanagement_5` → alertsmanagement › Microsoft.AlertsManagement/PrometheusRuleGroups: 2021-07-22-preview
- `apicenter_0` → apicenter › Microsoft.ApiCenter/ApiCenter: 2023-07-01-preview
- `apimanagement_1` → apimanagement › Microsoft.ApiManagement/ApiManagement: 2016-07-07, 2016-10-10, 2017-03-01, 2018-01-01, 2018-06-01-preview, 2019-01-01, 2019-12-01, 2019-12-01-preview, 2020-06-01-preview, 2020-12-01, 2021-01-01-preview, 2021-04-01-preview, 2021-08-01, 2021-12-01-preview, 2022-04-01-preview, 2022-08-01, 2022-09-01-preview, 2023-03-01-preview, 2023-05-01-preview, 2023-09-01-preview, 2024-05-01, 2024-06-01-preview, 2024-10-01-preview, 2025-03-01-preview
- `app_0` → app › Microsoft.App/ContainerApps: 2022-01-01-preview, 2022-03-01, 2022-06-01-preview, 2022-10-01, 2022-11-01-preview, 2023-04-01-preview, 2023-05-01, 2023-05-02-preview, 2023-08-01-preview, 2023-11-02-preview, 2024-02-02-preview, 2024-03-01, 2024-08-02-preview, 2024-10-02-preview, 2025-01-01, 2025-02-02-preview, 2025-07-01
- `appcomplianceautomation_0` → appcomplianceautomation › Microsoft.AppComplianceAutomation/AppComplianceAutomation: 2022-11-16-preview
- `appconfiguration` → appconfiguration › Microsoft.AppConfiguration/AppConfiguration: 2019-02-01-preview, 2019-10-01, 2019-11-01-preview, 2020-06-01, 2020-07-01-preview, 2021-03-01-preview, 2021-10-01-preview, 2022-03-01-preview, 2022-05-01, 2023-03-01, 2023-08-01-preview, 2023-09-01-preview, 2024-05-01, 2024-06-01, 2024-06-15-preview
- `applicationinsights` → applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems: 2017-10-01, 2018-05-01-preview, 2018-06-17-preview, 2019-10-17-preview, 2020-02-02-preview, 2020-10-05-preview, 2020-10-20, 2021-08-01, 2022-04-01
- `attestation` → attestation › Microsoft.Attestation/Attestation: 2018-09-01-preview, 2020-10-01, 2021-06-01-preview
- `authorization` → authorization › Microsoft.Authorization/Authorization/AccessReview: 2017-10-01-preview, 2018-01-01-preview, 2018-05-01-preview, 2018-09-01-preview, 2020-03-01-preview, 2020-04-01-preview, 2020-08-01-preview, 2020-10-01, 2020-10-01-preview, 2021-01-01-preview, 2021-03-01-preview, 2021-07-01-preview, 2021-11-16-preview, 2022-04-01-preview, 2024-02-01-preview
- `automation` → automation › Microsoft.Automation/Automation: 2015-10-31, 2017-05-15-preview, 2018-01-15, 2018-06-30, 2019-06-01, 2020-01-13-preview, 2021-06-22, 2022-02-22, 2022-08-08, 2023-05-15-preview, 2023-11-01
- `azure-kusto` → azure-kusto › Microsoft.Kusto/Kusto: 2018-09-07-preview, 2019-01-21, 2019-05-15, 2019-09-07, 2019-11-09, 2020-02-15, 2020-06-14, 2020-09-18, 2021-01-01, 2021-08-27, 2022-02-01, 2022-07-07, 2022-11-11, 2022-12-29, 2023-05-02, 2023-08-15, 2024-04-13
- `azurearcdata_0` → azurearcdata › Microsoft.AzureArcData/AzureArcData: 2021-06-01-preview, 2021-07-01-preview, 2021-08-01, 2021-11-01, 2022-03-01-preview, 2022-06-15-preview, 2023-01-15-preview, 2024-01-01, 2024-05-01-preview, 2025-03-01-preview, 2025-06-01-preview, 2026-01-01
- `azuredatatransfer_0` → azuredatatransfer › Microsoft.AzureDataTransfer/AzureDataTransfer: 2023-10-11-preview, 2024-01-25, 2024-05-07, 2024-09-11, 2024-09-27, 2025-03-01-preview
- `azurestackhci_0` → azurestackhci › Microsoft.AzureStackHCI/StackHCI: 2020-03-01-preview, 2020-10-01, 2021-01-01-preview, 2021-09-01, 2021-09-01-preview, 2022-01-01, 2022-03-01, 2022-05-01, 2022-09-01, 2022-10-01, 2022-12-01, 2022-12-15-preview, 2023-02-01, 2023-03-01, 2023-06-01, 2023-08-01, 2023-08-01-preview, 2023-11-01-preview, 2024-01-01, 2024-02-15-preview, 2024-04-01, 2024-09-01-preview, 2024-12-01-preview, 2025-02-01-preview, 2025-09-15-preview, 2025-10-01, 2025-11-01-preview, 2025-12-01-preview, 2026-02-15-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-05-01-preview, 2026-10-15-preview, 2026-11-01-preview
- `azurestackhci_1` → azurestackhci › Microsoft.AzureStackHCI/StackHCIVM: 2021-07-01-preview, 2021-09-01-preview, 2022-12-15-preview, 2023-07-01-preview, 2023-09-01-preview, 2024-01-01
- `batch` → batch › Microsoft.Batch/Batch: 2015-12-01, 2017-01-01, 2017-05-01, 2017-09-01, 2018-12-01, 2019-04-01, 2019-08-01, 2020-03-01, 2020-05-01, 2020-09-01, 2021-01-01, 2021-06-01, 2022-01-01, 2022-06-01, 2022-10-01, 2023-05-01, 2023-11-01, 2024-02-01
- `billing` → billing › Microsoft.Billing/Billing: 2017-02-27-preview, 2017-04-24-preview, 2018-03-01-preview, 2018-11-01-preview, 2019-10-01-preview, 2020-05-01, 2020-09-01-preview, 2020-11-01-preview, 2021-10-01, 2024-08-01-preview
- `billingbenefits_0` → billingbenefits › Microsoft.BillingBenefits/BillingBenefits: 2022-11-01, 2024-11-01-preview, 2025-05-01-preview, 2025-12-01-preview
- `botservice` → botservice › Microsoft.BotService/BotService: 2017-12-01, 2018-07-12, 2020-06-02, 2021-03-01, 2021-05-01-preview, 2022-06-15-preview, 2022-09-15
- `cdn_0` → cdn › Microsoft.Cdn/Cdn: 2015-06-01, 2016-04-02, 2016-10-02, 2017-04-02, 2017-10-12, 2019-04-15, 2019-06-15, 2019-06-15-preview, 2019-12-31, 2020-04-15, 2020-09-01, 2021-06-01, 2022-05-01-preview, 2022-11-01-preview, 2023-05-01, 2023-07-01-preview, 2024-02-01, 2024-05-01-preview, 2024-06-01-preview, 2024-07-22-preview, 2024-09-01, 2025-01-01-preview, 2025-04-15, 2025-05-01-preview, 2025-07-01-preview, 2026-04-01-preview, 2026-08-01-preview, 2026-09-01-preview
- `certificateregistration` → certificateregistration › Microsoft.CertificateRegistration/CertificateRegistration: 2015-08-01, 2018-02-01, 2019-08-01, 2020-06-01, 2020-09-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-01-15, 2021-02-01, 2021-03-01, 2022-03-01, 2022-09-01, 2023-01-01, 2023-12-01, 2024-04-01
- `chaos` → chaos › Microsoft.Chaos/Chaos: 2021-09-15-preview, 2022-07-01-preview, 2022-10-01-preview, 2023-04-01-preview, 2023-04-15-preview, 2023-09-01-preview, 2023-10-27-preview, 2023-11-01, 2024-01-01, 2024-03-22-preview, 2024-11-01-preview
- `cognitiveservices` → cognitiveservices › Microsoft.CognitiveServices/CognitiveServices: 2016-02-01-preview, 2017-04-18, 2021-04-30, 2021-10-01, 2022-03-01, 2022-10-01, 2022-12-01, 2023-05-01, 2023-10-01-preview, 2024-04-01-preview, 2024-06-01-preview, 2024-10-01, 2025-04-01-preview, 2025-06-01, 2025-07-01-preview, 2025-09-01
- `communication_0` → communication › Microsoft.Communication/Communication: 2020-08-20, 2020-08-20-preview, 2021-10-01-preview, 2022-07-01-preview, 2023-03-01-preview, 2023-03-31, 2023-04-01, 2023-04-01-preview, 2023-06-01-preview, 2024-09-01-preview, 2025-05-01, 2025-05-01-preview
- `compute_1` → compute › Microsoft.Compute/Compute/Compute: 2015-06-15, 2016-03-30, 2016-04-30-preview, 2017-03-30, 2017-12-01, 2018-04-01, 2018-06-01, 2018-09-30, 2018-10-01, 2019-03-01, 2019-07-01, 2019-11-01, 2019-12-01, 2020-05-01, 2020-06-01, 2020-06-30, 2020-09-30, 2020-10-01-preview, 2020-12-01, 2021-03-01, 2021-04-01, 2021-08-01, 2021-10-01, 2021-11-01, 2021-12-01, 2022-01-03, 2022-03-01, 2022-03-02, 2022-03-03, 2022-04-04, 2022-07-02, 2022-08-01, 2022-08-03, 2022-09-04, 2022-11-01, 2023-01-02, 2023-03-01, 2023-04-02, 2023-07-01, 2023-07-03, 2023-09-01, 2023-10-02, 2024-03-01, 2024-07-01, 2024-11-04
- `computeschedule_0` → computeschedule › Microsoft.ComputeSchedule/ComputeSchedule: 2024-06-01-preview
- `confidentialledger_0` → confidentialledger › Microsoft.ConfidentialLedger/ConfidentialLedger: 2020-12-01-preview, 2021-05-13-preview, 2022-05-13, 2022-09-08-preview, 2023-01-26-preview, 2023-06-28-preview, 2024-07-09-preview, 2024-09-19-preview
- `confluent_0` → confluent › Microsoft.Confluent/Confluent: 2020-03-01, 2020-03-01-preview, 2021-03-01-preview, 2021-09-01-preview, 2021-12-01, 2023-08-22, 2024-02-13
- `consumption` → consumption › Microsoft.Consumption/Consumption: 2017-12-30-preview, 2018-01-31, 2018-03-31, 2018-05-31, 2018-06-30, 2018-08-31, 2018-10-01, 2018-11-01-preview, 2019-01-01, 2019-04-01-preview, 2019-05-01, 2019-05-01-preview, 2019-06-01, 2019-10-01, 2019-11-01, 2021-05-01, 2021-10-01, 2022-09-01, 2023-03-01, 2023-05-01, 2023-11-01
- `containerinstance` → containerinstance › Microsoft.ContainerInstance/ContainerInstance: 2017-08-01-preview, 2017-10-01-preview, 2017-12-01-preview, 2018-02-01-preview, 2018-04-01, 2018-06-01, 2018-09-01, 2018-10-01, 2019-12-01, 2020-11-01, 2021-03-01, 2021-07-01, 2021-09-01, 2021-10-01, 2022-09-01, 2022-10-01-preview, 2023-02-01-preview, 2023-05-01, 2024-05-01-preview, 2024-09-01-preview, 2024-10-01-preview, 2024-11-01-preview
- `containerregistry_0` → containerregistry › Microsoft.ContainerRegistry/Registry: 2017-03-01, 2017-10-01, 2019-05-01, 2019-05-01-preview, 2019-12-01-preview, 2020-11-01-preview, 2021-06-01-preview, 2021-08-01-preview, 2021-09-01, 2021-12-01-preview, 2022-02-01-preview, 2022-12-01, 2023-01-01-preview, 2023-06-01-preview, 2023-07-01, 2023-08-01-preview, 2023-11-01-preview, 2024-11-01-preview, 2025-03-01-preview, 2025-04-01, 2025-05-01-preview, 2025-06-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-09-01-preview
- `containerregistry_1` → containerregistry › Microsoft.ContainerRegistry/RegistryTasks: 2018-09-01, 2019-04-01, 2019-06-01-preview
- `containerservice_0` → containerservice › Microsoft.ContainerService/aimanager: 2026-04-02-preview, 2026-05-02-preview, 2026-08-02-preview
- `containerservice_1` → containerservice › Microsoft.ContainerService/aks: 2016-03-30, 2016-09-30, 2017-01-31, 2017-07-01, 2017-08-31, 2018-03-31, 2018-08-01-preview, 2018-09-30-preview, 2019-02-01, 2019-04-01, 2019-04-30, 2019-06-01, 2019-08-01, 2019-09-30-preview, 2019-10-01, 2019-10-27-preview, 2019-11-01, 2020-01-01, 2020-02-01, 2020-03-01, 2020-04-01, 2020-06-01, 2020-07-01, 2020-09-01, 2020-11-01, 2020-12-01, 2021-02-01, 2021-03-01, 2021-05-01, 2021-07-01, 2021-08-01, 2021-09-01, 2021-10-01, 2021-11-01-preview, 2022-01-01, 2022-01-02-preview, 2022-02-01, 2022-02-02-preview, 2022-03-01, 2022-03-02-preview, 2022-04-01, 2022-04-02-preview, 2022-05-02-preview, 2022-06-01, 2022-06-02-preview, 2022-07-01, 2022-07-02-preview, 2022-08-02-preview, 2022-08-03-preview, 2022-09-01, 2022-09-02-preview, 2022-10-02-preview, 2022-11-01, 2022-11-02-preview, 2023-01-01, 2023-01-02-preview, 2023-02-01, 2023-02-02-preview, 2023-03-01, 2023-03-02-preview, 2023-04-01, 2023-04-02-preview, 2023-05-01, 2023-05-02-preview, 2023-06-01, 2023-06-02-preview, 2023-07-01, 2023-07-02-preview, 2023-08-01, 2023-08-02-preview, 2023-09-01, 2023-09-02-preview, 2023-10-01, 2023-10-02-preview, 2023-11-01, 2023-11-02-preview, 2024-01-01, 2024-01-02-preview, 2024-02-01, 2024-02-02-preview, 2024-03-02-preview, 2024-04-02-preview, 2024-05-01, 2024-05-02-preview, 2024-06-02-preview, 2024-07-01, 2024-07-02-preview, 2024-08-01, 2024-09-01, 2024-09-02-preview, 2024-10-01, 2024-10-02-preview, 2025-01-01, 2025-01-02-preview, 2025-02-01, 2025-02-02-preview, 2025-03-01, 2025-03-02-preview, 2025-04-01, 2025-04-02-preview, 2025-05-01, 2025-05-02-preview, 2025-06-02-preview, 2025-07-01, 2025-07-02-preview, 2025-08-01, 2025-08-02-preview, 2025-09-01, 2025-09-02-preview, 2025-10-02-preview, 2026-01-02-preview, 2026-02-02-preview, 2026-03-02-preview, 2026-04-02-preview, 2026-05-02-preview, 2026-06-02-preview, 2026-07-02-preview, 2026-08-02-preview
- `containerservice_3` → containerservice › Microsoft.ContainerService/fleet: 2022-06-02-preview, 2022-07-02-preview
- `cost-management_0` → cost-management › Microsoft.CostManagement/CostManagement: 2018-05-31, 2018-08-01-preview, 2018-12-01-preview, 2019-01-01, 2019-03-01-preview, 2019-04-01-preview, 2019-09-01, 2019-10-01, 2019-11-01, 2020-03-01-preview, 2020-06-01, 2020-12-01-preview, 2021-01-01, 2021-10-01, 2022-02-01-preview, 2022-04-01-preview, 2022-05-01, 2022-06-01-preview, 2022-08-01-preview, 2022-10-01, 2022-10-01-preview, 2022-10-05-preview, 2023-03-01, 2023-04-01-preview, 2023-07-01-preview, 2023-08-01, 2023-09-01, 2023-11-01, 2024-08-01, 2024-10-01-preview
- `dashboard_0` → dashboard › Microsoft.Dashboard/Dashboard: 2021-09-01-preview, 2022-05-01-preview, 2022-08-01, 2022-10-01-preview, 2023-09-01, 2023-10-01-preview, 2024-10-01
- `databox` → databox › Microsoft.DataBox/DataBox: 2018-01-01, 2019-09-01, 2020-04-01, 2020-11-01, 2021-03-01, 2021-05-01, 2021-08-01-preview, 2021-12-01, 2022-02-01, 2022-09-01, 2022-10-01, 2022-12-01, 2023-03-01, 2023-12-01, 2024-02-01-preview, 2024-03-01-preview, 2025-02-01
- `databoxedge` → databoxedge › Microsoft.DataBoxEdge/DataBoxEdge: 2019-03-01, 2019-07-01, 2019-08-01, 2020-05-01-preview, 2020-09-01, 2020-09-01-preview, 2020-12-01, 2021-02-01, 2021-02-01-preview, 2021-06-01, 2021-06-01-preview, 2022-03-01, 2022-04-01-preview, 2022-12-01-preview, 2023-01-01-preview, 2023-07-01
- `databricks` → databricks › Microsoft.Databricks/Databricks: 2018-04-01, 2021-04-01-preview, 2022-04-01-preview, 2022-10-01-preview, 2023-02-01, 2023-05-01, 2023-09-15-preview, 2024-05-01, 2024-09-01-preview, 2025-03-01-preview, 2025-08-01-preview, 2025-10-01-preview
- `datadog_0` → datadog › Microsoft.Datadog/Datadog: 2020-02-01-preview, 2021-03-01, 2022-06-01, 2022-08-01, 2023-01-01, 2023-07-07, 2023-10-20, 2024-03-01, 2025-01-07
- `datafactory` → datafactory › Microsoft.DataFactory/DataFactory: 2017-09-01-preview
- `datamigration` → datamigration › Microsoft.DataMigration/DataMigration: 2017-11-15-preview, 2018-03-15-preview, 2018-03-31-preview, 2018-04-19, 2018-07-15-preview, 2021-06-30, 2021-10-30-preview, 2022-01-30-preview, 2022-03-30-preview, 2023-07-15-preview, 2025-03-15-preview, 2025-06-30
- `dataprotection` → dataprotection › Microsoft.DataProtection/DataProtection: 2021-01-01, 2021-02-01-preview, 2021-06-01-preview, 2021-07-01, 2021-10-01-preview, 2021-12-01-preview, 2022-01-01, 2022-02-01-preview, 2022-03-01, 2022-03-31-preview, 2022-04-01, 2022-05-01, 2022-09-01-preview, 2022-10-01-preview, 2022-11-01-preview, 2022-12-01, 2023-01-01, 2023-04-01-preview, 2023-05-01, 2023-06-01-preview, 2023-08-01-preview, 2023-11-01, 2023-12-01, 2024-02-01-preview, 2024-03-01, 2024-04-01, 2025-01-01, 2025-02-01
- `desktopvirtualization` → desktopvirtualization › Microsoft.DesktopVirtualization/DesktopVirtualization: 2019-01-23-preview, 2019-09-24-preview, 2019-12-10-preview, 2020-09-21-preview, 2020-10-19-preview, 2020-11-02-preview, 2020-11-10-preview, 2021-01-14-preview, 2021-02-01-preview, 2021-03-09-preview, 2021-04-01-preview, 2021-07-12, 2021-09-03-preview, 2022-02-10-preview, 2022-04-01-preview, 2022-09-09, 2022-10-14-preview, 2023-09-05, 2023-10-04-preview, 2023-11-01-preview, 2024-01-16-preview, 2024-03-06-preview, 2024-04-03, 2024-04-08-preview, 2024-08-08-preview, 2024-11-01-preview, 2025-03-01-preview, 2025-04-01-preview, 2025-08-01-preview, 2025-09-01-preview, 2025-10-10, 2025-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-08-01-preview
- `devcenter_0` → devcenter › Microsoft.DevCenter/DevCenter: 2022-08-01-preview, 2022-09-01-preview, 2022-10-12-preview, 2022-11-11-preview, 2023-01-01-preview, 2023-04-01, 2023-08-01-preview, 2023-10-01-preview, 2024-02-01, 2024-05-01-preview, 2024-06-01-preview, 2024-07-01-preview, 2024-08-01-preview, 2024-10-01-preview, 2025-02-01, 2025-04-01-preview
- `developerhub` → developerhub › Microsoft.DevHub/DeveloperHub: 2022-04-01-preview, 2022-10-11-preview, 2023-08-01, 2024-05-01-preview, 2024-08-01-preview
- `deviceprovisioningservices` → deviceprovisioningservices › Microsoft.Devices/DeviceProvisioningServices: 2017-08-21-preview, 2017-11-15, 2018-01-22, 2020-01-01, 2020-03-01, 2020-09-01-preview, 2021-10-15, 2022-02-05, 2022-12-12, 2023-03-01-preview
- `devopsinfrastructure_0` → devopsinfrastructure › Microsoft.DevOpsInfrastructure/DevOpsInfrastructure: 2023-10-30-preview, 2023-12-13-preview, 2024-03-26-preview, 2024-04-04-preview, 2024-10-19
- `devtestlabs` → devtestlabs › Microsoft.DevTestLab/DevTestLabs: 2015-05-21-preview, 2016-05-15
- `dnsresolver` → dnsresolver › Microsoft.Network/DnsResolver: 2020-04-01-preview, 2022-07-01, 2023-07-01-preview
- `domainregistration` → domainregistration › Microsoft.DomainRegistration/DomainRegistration: 2015-04-01, 2018-02-01, 2019-08-01, 2020-06-01, 2020-09-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-01-15, 2021-02-01, 2021-03-01, 2022-03-01, 2022-09-01, 2023-01-01, 2023-12-01, 2024-04-01
- `domainservices` → domainservices › Microsoft.AAD/DomainServices: 2017-01-01, 2017-06-01, 2020-01-01, 2021-03-01, 2021-05-01, 2022-09-01, 2022-12-01, 2025-05-01, 2025-06-01, 2025-10-01-preview
- `dynatrace_0` → dynatrace › Dynatrace.Observability/DynatraceObservability: 2021-09-01, 2021-09-01-preview, 2023-04-27
- `edgemarketplace_0` → edgemarketplace › Microsoft.EdgeMarketplace/EdgeMarketplace: 2023-08-01, 2023-08-01-preview
- `edgeorder` → edgeorder › Microsoft.EdgeOrder/EdgeOrder: 2020-12-01-preview, 2021-12-01, 2022-05-01-preview
- `elastic_0` → elastic › Microsoft.Elastic/Elastic: 2020-07-01, 2020-07-01-preview, 2021-09-01-preview, 2021-10-01-preview, 2022-05-05-preview, 2022-07-01-preview, 2022-09-01-preview, 2023-02-01-preview, 2023-05-01-preview, 2023-06-01, 2023-06-15-preview, 2023-07-01-preview, 2023-10-01-preview, 2023-11-01-preview, 2024-01-01-preview, 2024-03-01, 2024-05-01-preview, 2024-06-15-preview, 2024-10-01-preview, 2025-01-15-preview
- `elasticsan` → elasticsan › Microsoft.ElasticSan/ElasticSan: 2021-11-20-preview, 2022-12-01-preview, 2023-01-01, 2024-05-01, 2024-06-01-preview, 2024-07-01-preview, 2026-04-01-preview
- `eventgrid` → eventgrid › Microsoft.EventGrid/EventGrid: 2017-06-15-preview, 2017-09-15-preview, 2018-01-01, 2018-05-01-preview, 2018-09-15-preview, 2019-01-01, 2019-02-01-preview, 2019-06-01, 2020-01-01-preview, 2020-04-01-preview, 2020-06-01, 2020-10-15-preview, 2021-06-01-preview, 2021-10-15-preview, 2021-12-01, 2022-06-15, 2023-06-01-preview, 2023-12-15-preview, 2024-06-01-preview, 2024-12-15-preview, 2025-02-15, 2025-04-01-preview, 2025-07-15-preview
- `eventhub` → eventhub › Microsoft.EventHub/Eventhub: 2014-09-01, 2015-08-01, 2017-04-01, 2018-01-01-preview, 2021-01-01-preview, 2021-06-01-preview, 2021-11-01, 2022-01-01-preview, 2022-10-01-preview, 2023-01-01-preview, 2024-01-01, 2024-05-01-preview
- `extendedlocation` → extendedlocation › Microsoft.ExtendedLocation/CustomLocations: 2021-03-15-preview, 2021-08-15, 2024-09-15-preview
- `fabric` → fabric › Microsoft.Fabric/Fabric: 2026-08-01-preview
- `fist_0` → fist › Microsoft.IoTFirmwareDefense/IoTFirmwareDefense: 2023-02-08-preview, 2024-01-10
- `frontdoor` → frontdoor › Microsoft.Network/FrontDoor: 2018-08-01, 2019-03-01, 2019-04-01, 2019-05-01, 2019-10-01, 2019-11-01, 2020-01-01, 2020-04-01, 2020-05-01, 2020-11-01, 2021-06-01, 2022-05-01, 2024-02-01, 2025-03-01
- `guestconfiguration_0` → guestconfiguration › Microsoft.GuestConfiguration/Assignments: 2018-01-20-preview, 2018-06-30-preview, 2018-11-20, 2020-06-25, 2021-01-25, 2022-01-25
- `hanaonazure` → hanaonazure › Microsoft.HanaOnAzure/HanaOnAzure: 2017-11-03-preview
- `hardwaresecuritymodules` → hardwaresecuritymodules › Microsoft.HardwareSecurityModules/HardwareSecurityModules: 2018-10-31-preview, 2021-11-30, 2022-08-31-preview, 2023-12-10-preview, 2024-06-30-preview
- `hdinsight` → hdinsight › Microsoft.HDInsight/HDInsight: 2015-03-01-preview, 2018-06-01-preview, 2021-06-01, 2023-04-15-preview, 2023-08-15-preview, 2024-08-01-preview
- `healthbot_0` → healthbot › Microsoft.HealthBot/HealthBot: 2020-10-20, 2020-10-20-preview, 2020-12-08, 2020-12-08-preview, 2021-06-10, 2021-08-24, 2022-08-08, 2023-05-01, 2024-02-01
- `healthcareapis` → healthcareapis › Microsoft.HealthcareApis/HealthcareApis: 2018-08-20-preview, 2019-09-16, 2020-03-15, 2020-03-30, 2021-01-11, 2021-06-01-preview, 2021-11-01, 2022-01-31-preview, 2022-05-15, 2022-06-01, 2022-10-01-preview, 2022-12-01, 2023-02-28, 2023-09-06, 2023-11-01, 2023-12-01, 2024-03-01, 2024-03-31, 2025-03-01-preview
- `help` → help › Microsoft.Help/Help: 2023-01-01-preview, 2023-06-01, 2023-09-01-preview
- `horizondb_0` → horizondb › Microsoft.HorizonDb/HorizonDb: 2026-01-20-preview, 2026-05-01-preview
- `hybridaks_0` → hybridaks › Microsoft.HybridContainerService/HybridContainerService: 2023-11-15-preview, 2024-01-01
- `hybridcompute` → hybridcompute › Microsoft.HybridCompute/HybridCompute: 2019-03-18-preview, 2019-08-02-preview, 2019-12-12, 2020-07-30-preview, 2020-08-02, 2020-08-15-preview, 2021-01-28-preview, 2021-03-25-preview, 2021-04-22-preview, 2021-05-17-preview, 2021-05-20, 2021-06-10-preview, 2021-12-10-preview, 2022-03-10, 2022-05-10-preview, 2022-08-11-preview, 2022-11-10, 2022-12-27, 2022-12-27-preview, 2023-03-15-preview, 2023-06-20-preview, 2023-10-03-preview, 2024-03-31-preview, 2024-05-20-preview, 2024-07-10, 2024-07-31-preview, 2024-09-10-preview, 2024-11-10-preview, 2025-01-13, 2025-02-19-preview, 2025-06-01, 2025-08-21-preview
- `hybridconnectivity_0` → hybridconnectivity › Microsoft.HybridConnectivity/HybridConnectivity: 2021-10-06-preview, 2022-05-01-preview, 2023-03-15
- `hybridkubernetes_0` → hybridkubernetes › Microsoft.Kubernetes/HybridKubernetes: 2020-01-01-preview, 2021-03-01, 2021-04-01-preview, 2021-10-01, 2022-05-01-preview, 2022-10-01-preview, 2023-11-01-preview, 2024-01-01, 2024-02-01-preview, 2024-06-01-preview, 2024-07-01-preview, 2024-07-15-preview
- `imagebuilder` → imagebuilder › Microsoft.VirtualMachineImages/ImageBuilder: 2018-02-01-preview, 2019-02-01-preview, 2019-05-01-preview, 2020-02-14, 2021-10-01, 2022-02-14, 2022-07-01, 2023-07-01, 2024-02-01
- `impact_0` → impact › Microsoft.Impact/Impact: 2024-05-01-preview
- `iothub` → iothub › Microsoft.Devices/IoTHub: 2016-02-03, 2017-01-19, 2017-07-01, 2018-01-22, 2018-04-01, 2018-12-01-preview, 2019-03-22, 2019-03-22-preview, 2019-07-01-preview, 2019-11-04, 2020-03-01, 2020-04-01, 2020-06-15, 2020-07-10-preview, 2020-08-01, 2020-08-31, 2020-08-31-preview, 2021-02-01-preview, 2021-03-03-preview, 2021-03-31, 2021-07-01, 2021-07-01-preview, 2021-07-02, 2021-07-02-preview, 2022-04-30-preview, 2022-11-15-preview, 2023-06-30, 2023-06-30-preview, 2025-08-01-preview
- `iotoperations_1` → iotoperations › Microsoft.IoTOperations/IoTOperations: 2024-07-01-preview, 2024-08-15-preview, 2024-09-15-preview, 2026-11-01-preview
- `keyvault` → keyvault › Microsoft.KeyVault/KeyVault: 2015-06-01, 2016-10-01, 2018-02-14, 2018-02-14-preview, 2019-09-01, 2020-04-01-preview, 2021-04-01-preview, 2021-06-01-preview, 2021-10-01, 2021-11-01-preview, 2022-02-01-preview, 2022-07-01, 2022-11-01, 2023-02-01, 2023-07-01, 2024-04-01-preview, 2024-11-01, 2024-12-01-preview, 2026-06-01-preview
- `kubernetesconfiguration_2` → kubernetesconfiguration › Microsoft.KubernetesConfiguration/fluxConfigurations: 2024-11-01
- `liftrcommvault` → liftrcommvault/Commvault.ContentStore.Management: 2026-10-15-preview
- `liftrqumulo_0` → liftrqumulo › Qumulo.Storage/QumuloStorage: 2022-06-27-preview, 2022-10-12, 2022-10-12-preview
- `logic` → logic › Microsoft.Logic/Logic: 2015-02-01-preview, 2015-08-01-preview, 2016-06-01, 2018-07-01-preview, 2019-05-01
- `machinelearningservices` → machinelearningservices › Microsoft.MachineLearningServices/MachineLearningServices: 2018-03-01-preview, 2018-11-19, 2019-05-01, 2019-06-01, 2019-11-01, 2020-01-01, 2020-02-18-preview, 2020-03-01, 2020-04-01, 2020-04-01-preview, 2020-05-01-preview, 2020-05-15-preview, 2020-06-01, 2020-08-01, 2020-09-01-preview, 2021-01-01, 2021-03-01-preview, 2021-04-01, 2021-07-01, 2022-01-01-preview, 2022-02-01-preview, 2022-05-01, 2022-06-01-preview, 2022-10-01, 2022-10-01-preview, 2022-12-01-preview, 2023-02-01-preview, 2023-04-01, 2023-04-01-preview, 2023-06-01-preview, 2023-08-01-preview, 2023-10-01, 2024-01-01-preview, 2024-04-01, 2024-04-01-preview, 2024-07-01-preview, 2024-10-01, 2025-01-01-preview, 2025-04-01, 2025-04-01-preview, 2025-06-01, 2025-07-01-preview, 2025-09-01
- `maintenance` → maintenance › Microsoft.Maintenance/Maintenance: 2018-06-01-preview, 2020-04-01, 2020-07-01-preview, 2021-04-01-preview, 2021-05-01, 2021-09-01-preview, 2022-07-01-preview, 2022-11-01-preview, 2023-04-01, 2023-09-01-preview
- `managednetworkfabric_0` → managednetworkfabric › Microsoft.ManagedNetworkFabric/ManagedNetworkFabric: 2023-02-01-preview, 2023-06-15
- `management_0` → management › Microsoft.Management/ManagementGroups: 2017-11-01-preview, 2018-01-01-preview, 2018-03-01-preview, 2019-11-01, 2020-02-01, 2020-05-01, 2020-10-01, 2021-04-01, 2024-02-01-preview
- `maps` → maps › Microsoft.Maps/Maps: 2017-01-01-preview, 2018-05-01, 2020-02-01-preview, 2021-02-01, 2021-07-01-preview, 2021-12-01-preview, 2023-06-01, 2023-08-01-preview, 2023-12-01-preview, 2024-01-01-preview, 2024-07-01-preview
- `marketplace` → marketplace › Microsoft.Marketplace/Marketplace: 2020-01-01, 2020-12-01, 2021-06-01, 2021-12-01, 2022-03-01, 2022-09-01, 2023-01-01
- `migrate_1` → migrate › Microsoft.Migrate/AssessmentProjects: 2017-11-11-preview, 2018-02-02, 2019-10-01, 2023-03-15, 2023-04-01-preview, 2023-05-01-preview, 2023-09-09-preview, 2024-01-01-preview, 2024-01-15
- `migrate_14` → migrate › Microsoft.OffAzure/OffAzure: 2020-01-01, 2020-07-07, 2023-06-06, 2023-10-01-preview, 2024-05-01-preview, 2024-07-01-preview
- `monitor_1` → monitor › Microsoft.Insights/Insights/ActionGroupsApi: 2014-04-01, 2015-07-01, 2017-03-01-preview, 2017-04-01, 2017-05-01-preview, 2018-03-01, 2018-04-16, 2018-06-01-preview, 2018-09-01, 2019-06-01, 2019-10-17-preview, 2019-11-01-preview, 2020-01-01-preview, 2020-05-01-preview, 2020-10-01, 2021-02-01-preview, 2021-04-01, 2021-07-01-preview, 2021-08-01, 2021-09-01, 2021-09-01-preview, 2022-04-01, 2022-06-01, 2022-06-15, 2022-08-01-preview, 2023-01-01, 2023-03-11, 2023-03-15-preview, 2023-09-01-preview, 2023-12-01, 2026-03-01
- `monitoringservice_0` → monitoringservice › Microsoft.Monitor/Accounts: 2021-06-03-preview, 2023-04-03, 2023-10-01-preview
- `monitoringservice_2` → monitoringservice › Microsoft.Monitor/PipelineGroups: 2023-10-01-preview
- `msi` → msi › Microsoft.ManagedIdentity/ManagedIdentity: 2015-08-31-preview, 2018-11-30, 2021-09-30-preview, 2022-01-31-preview, 2023-01-31, 2023-07-31-preview, 2025-01-31-preview
- `mysql_0` → mysql › Microsoft.DBforMySQL/FlexibleServers: 2020-07-01-preview, 2021-05-01, 2021-05-01-preview, 2021-12-01-preview, 2022-01-01, 2022-09-30-preview, 2023-06-01-preview, 2023-06-30, 2023-10-01-preview, 2023-12-01-preview, 2023-12-30, 2024-02-01-preview, 2024-06-01-preview, 2024-10-01-preview
- `netapp` → netapp › Microsoft.NetApp/NetApp: 2017-08-15, 2019-05-01, 2019-06-01, 2019-07-01, 2019-08-01, 2019-10-01, 2019-11-01, 2020-02-01, 2020-03-01, 2020-05-01, 2020-06-01, 2020-07-01, 2020-08-01, 2020-09-01, 2020-11-01, 2020-12-01, 2021-02-01, 2021-04-01, 2021-04-01-preview, 2021-06-01, 2021-08-01, 2021-10-01, 2022-01-01, 2022-03-01, 2022-05-01, 2022-09-01, 2022-11-01, 2022-11-01-preview, 2023-05-01, 2023-05-01-preview, 2023-07-01, 2023-07-01-preview, 2023-11-01, 2023-11-01-preview, 2024-01-01, 2024-03-01, 2024-03-01-preview, 2024-05-01, 2024-05-01-preview, 2024-07-01, 2024-07-01-preview, 2024-09-01, 2024-09-01-preview, 2025-01-01, 2025-01-01-preview, 2025-03-01, 2025-03-01-preview, 2025-07-01-preview, 2025-08-01-preview, 2025-09-01-preview
- `network` → network › Microsoft.Network/Network: 2015-05-01-preview, 2015-06-15, 2016-03-30, 2016-06-01, 2016-09-01, 2016-12-01, 2017-03-01, 2017-03-30, 2017-06-01, 2017-08-01, 2017-09-01, 2017-10-01, 2017-11-01, 2018-01-01, 2018-02-01, 2018-04-01, 2018-06-01, 2018-07-01, 2018-08-01, 2018-10-01, 2018-11-01, 2018-12-01, 2019-02-01, 2019-04-01, 2019-06-01, 2019-07-01, 2019-08-01, 2019-09-01, 2019-11-01, 2019-12-01, 2020-03-01, 2020-04-01, 2020-05-01, 2020-06-01, 2020-07-01, 2020-08-01, 2020-11-01, 2021-02-01, 2021-02-01-preview, 2021-03-01, 2021-03-01-preview, 2021-05-01, 2021-05-01-preview, 2021-08-01, 2022-01-01, 2022-02-01-preview, 2022-04-01-preview, 2022-05-01, 2022-07-01, 2022-09-01, 2022-11-01, 2023-02-01, 2023-03-01-preview, 2023-04-01, 2023-05-01, 2023-06-01, 2023-07-01-preview, 2023-08-01-preview, 2023-09-01, 2023-11-01, 2024-01-01, 2024-01-01-preview, 2024-03-01, 2024-05-01, 2024-06-01-preview, 2024-07-01, 2024-09-01-preview, 2024-10-01, 2025-01-01, 2025-03-01
- `networkcloud_0` → networkcloud › Microsoft.NetworkCloud/NetworkCloud: 2023-07-01, 2024-07-01, 2025-02-01
- `networkfunction` → networkfunction › Microsoft.NetworkFunction/TrafficCollector: 2021-09-01-preview, 2022-05-01, 2022-08-01
- `newrelic_0` → newrelic › NewRelic.Observability/NewRelicObservability: 2022-07-01, 2022-07-01-preview, 2023-10-01-preview, 2023-11-01-preview, 2024-01-01, 2024-01-01-preview, 2024-03-01, 2024-10-01
- `nginx_0` → nginx › Nginx.NginxPlus/NginxPlus: 2021-05-01-preview, 2022-08-01, 2022-11-01-preview, 2023-04-01, 2023-09-01, 2024-01-01-preview, 2024-06-01-preview, 2024-09-01-preview, 2024-11-01-preview
- `notificationhubs` → notificationhubs › Microsoft.NotificationHubs/NotificationHubs: 2014-09-01, 2016-03-01, 2017-04-01, 2023-01-01-preview, 2023-09-01
- `operationalinsights` → operationalinsights › Microsoft.OperationalInsights/OperationalInsights: 2015-03-20, 2015-11-01-preview, 2019-08-01-preview, 2019-09-01, 2019-09-01-preview, 2020-03-01-preview, 2020-08-01, 2020-10-01, 2021-06-01, 2021-12-01-preview, 2022-10-01, 2023-09-01, 2025-02-01
- `paloaltonetworks_0` → paloaltonetworks › PaloAltoNetworks.Cloudngfw/Cloudngfw: 2022-08-29, 2022-08-29-preview, 2023-09-01, 2023-09-01-preview, 2023-10-10-preview, 2024-01-19-preview, 2024-02-07-preview, 2025-02-06-preview, 2025-05-23, 2025-07-07-preview
- `peering` → peering › Microsoft.Peering/Peering: 2019-08-01-preview, 2019-09-01-preview, 2020-01-01-preview, 2020-04-01, 2020-10-01, 2021-01-01, 2021-06-01, 2022-01-01, 2022-06-01, 2022-10-01
- `playwrighttesting` → playwrighttesting/PlaywrightTesting.Management: 2023-10-01-preview, 2024-02-01-preview, 2024-08-01-preview
- `policyinsights` → policyinsights › Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi: 2018-04-04, 2019-07-01, 2019-10-01, 2020-07-01, 2020-07-01-preview, 2021-01-01, 2021-10-01, 2022-03-01, 2022-04-01, 2022-09-01, 2023-03-01
- `portal` → portal › Microsoft.Portal/Portal: 2015-08-01-preview, 2018-10-01-preview, 2019-01-01-preview
- `portalservices_0` → portalservices › Microsoft.PortalServices/copilotSettings: 2024-04-01
- `portalservices_1` → portalservices › Microsoft.PortalServices/extensions: 2023-01-01-preview
- `postgresql` → postgresql › Microsoft.DBforPostgreSQL/PostgreSql: 2017-12-01, 2017-12-01-preview, 2018-06-01, 2020-01-01, 2020-02-14-preview, 2020-11-05-preview, 2021-06-01, 2021-06-01-preview, 2022-01-20-preview, 2022-03-08-preview, 2022-05-01-preview, 2022-12-01, 2023-03-01-preview, 2023-06-01-preview, 2023-12-01-preview, 2024-03-01-preview, 2024-08-01, 2024-11-01-preview, 2025-01-01-preview, 2025-06-01-preview
- `postgresqlhsc` → postgresqlhsc › Microsoft.DBforPostgreSQL/PostgresqlHsc: 2022-11-08
- `powerbidedicated` → powerbidedicated › Microsoft.PowerBIdedicated/PowerBIDedicated: 2017-10-01
- `privatedns` → privatedns › Microsoft.Network/PrivateDns: 2018-09-01, 2020-01-01, 2020-06-01
- `professionalservice` → professionalservice › Microsoft.ProfessionalService/ProfessionalService: 2023-07-01-preview
- `providerhub_0` → providerhub › Microsoft.ProviderHub/ProviderHub: 2020-11-20, 2026-02-01-preview
- `purview` → purview › Microsoft.Purview/Purview: 2020-12-01-preview, 2021-07-01, 2021-12-01, 2023-05-01-preview
- `quota` → quota › Microsoft.Quota/Quota: 2021-03-15-preview, 2023-02-01, 2023-06-01-preview, 2024-10-15-preview, 2024-12-18-preview, 2025-03-01, 2025-03-15-preview, 2025-07-15
- `recoveryservices` → recoveryservices › Microsoft.RecoveryServices/RecoveryServices: 2016-06-01, 2020-02-02, 2020-10-01, 2021-01-01, 2021-02-10, 2021-03-01, 2021-04-01, 2021-06-01, 2021-07-01, 2021-08-01, 2021-11-01-preview, 2021-12-01, 2022-01-01, 2022-01-31-preview, 2022-02-01, 2022-03-01, 2022-04-01, 2022-05-01, 2022-08-01, 2022-09-10, 2022-09-30-preview, 2022-10-01, 2023-01-01, 2023-02-01, 2023-04-01, 2023-06-01, 2023-08-01, 2024-01-01, 2024-02-01, 2024-04-01, 2024-04-30-preview, 2024-09-30-preview, 2024-10-01, 2025-01-01
- `recoveryservicesbackup` → recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup: 2016-06-01, 2016-12-01, 2017-07-01, 2018-12-20, 2019-05-13, 2019-06-15, 2020-02-02, 2020-07-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-02-01, 2021-02-01-preview, 2021-02-10, 2021-03-01, 2021-04-01, 2021-06-01, 2021-07-01, 2021-08-01, 2021-10-01, 2021-11-15, 2021-12-01, 2022-01-01, 2022-02-01, 2022-03-01, 2022-04-01, 2022-06-01-preview, 2022-09-01-preview, 2022-09-30-preview, 2022-10-01, 2023-01-01, 2023-01-15, 2023-02-01, 2023-04-01, 2023-06-01, 2023-08-01, 2024-01-01, 2024-02-01, 2024-04-01, 2024-04-30-preview, 2024-07-30-preview, 2024-10-01, 2024-11-01-preview, 2025-01-01, 2025-02-28-preview
- `recoveryservicesdatareplication` → recoveryservicesdatareplication › Microsoft.DataReplication/DataReplication: 2021-02-16-preview
- `recoveryservicessiterecovery` → recoveryservicessiterecovery › Microsoft.RecoveryServices/SiteRecovery: 2016-08-10, 2018-01-10, 2018-07-10, 2021-02-10, 2021-03-01, 2021-04-01, 2021-06-01, 2021-07-01, 2021-08-01, 2021-10-01, 2021-11-01, 2021-12-01, 2022-01-01, 2022-02-01, 2022-03-01, 2022-04-01, 2022-05-01, 2022-08-01, 2022-09-10, 2022-10-01, 2023-01-01, 2023-02-01, 2023-04-01, 2023-06-01, 2023-08-01, 2024-01-01, 2024-02-01, 2024-04-01, 2024-10-01, 2025-01-01, 2025-02-01
- `redhatopenshift_1` → redhatopenshift › Microsoft.RedHatOpenShift/OpenShiftClusters: 2020-04-30, 2021-09-01-preview, 2022-04-01, 2022-09-04, 2023-04-01, 2023-07-01-preview, 2023-09-04, 2023-11-22, 2024-08-12-preview
- `redis` → redis › Microsoft.Cache/Redis: 2015-08-01, 2016-04-01, 2017-02-01, 2017-10-01, 2018-03-01, 2019-07-01, 2020-06-01, 2020-12-01, 2021-06-01, 2022-05-01, 2022-06-01, 2023-04-01, 2023-05-01-preview, 2023-08-01, 2024-03-01, 2024-04-01-preview
- `redisenterprise` → redisenterprise › Microsoft.Cache/RedisEnterprise: 2020-10-01-preview, 2021-02-01-preview, 2021-03-01, 2021-08-01, 2022-01-01, 2022-11-01-preview, 2023-03-01-preview, 2023-07-01, 2023-08-01-preview, 2023-10-01-preview, 2023-11-01, 2024-02-01, 2024-03-01-preview, 2024-06-01-preview, 2024-09-01-preview, 2024-10-01, 2025-04-01, 2025-05-01-preview, 2025-07-01
- `relay` → relay › Microsoft.Relay/Relay: 2016-07-01, 2017-04-01, 2018-01-01-preview, 2021-11-01
- `reservations` → reservations › Microsoft.Capacity/Reservations/Quota: 2017-11-01, 2018-06-01, 2019-04-01, 2019-07-19-preview, 2020-10-01-preview, 2020-11-15-preview, 2021-07-01, 2022-03-01
- `resourceconnector` → resourceconnector › Microsoft.ResourceConnector/ResourceConnector: 2021-10-31-preview, 2022-04-15-preview
- `resourcegraph` → resourcegraph › Microsoft.ResourceGraph/ResourceGraph/GraphQueryApi: 2018-09-01-preview, 2019-04-01, 2020-04-01-preview, 2021-03-01, 2022-10-01, 2023-09-01-preview
- `resourcehealth` → resourcehealth › Microsoft.ResourceHealth/ResourceHealth: 2017-07-01, 2018-07-01, 2018-07-01-preview, 2022-05-01, 2022-05-01-preview, 2022-10-01, 2022-10-01-preview, 2023-07-01-preview, 2023-10-01-preview, 2024-02-01, 2025-04-01
- `resources_1` → resources › Microsoft.Authorization/policy: 2015-10-01-preview, 2016-04-01, 2016-12-01, 2017-06-01-preview, 2018-03-01, 2018-05-01, 2019-01-01, 2019-06-01, 2019-09-01, 2020-03-01, 2020-07-01-preview, 2020-09-01, 2021-06-01, 2022-06-01, 2022-07-01-preview, 2022-08-01-preview, 2023-04-01, 2024-04-01, 2024-05-01, 2024-12-01-preview, 2025-01-01
- `resources_11` → resources › Microsoft.Resources/resources: 2015-11-01, 2016-02-01, 2016-07-01, 2016-09-01, 2017-05-10, 2018-02-01, 2018-05-01, 2019-03-01, 2019-05-01, 2019-05-10, 2019-07-01, 2019-08-01, 2019-10-01, 2020-06-01, 2020-08-01, 2020-10-01, 2021-01-01, 2021-04-01, 2022-09-01, 2023-07-01, 2024-03-01, 2024-07-01, 2024-11-01, 2025-03-01, 2025-08-01-preview
- `resources_14` → resources › Microsoft.Resources/subscriptions: 2015-11-01, 2016-06-01, 2018-06-01, 2019-06-01, 2019-11-01, 2020-01-01, 2021-01-01
- `resources_7` → resources › Microsoft.Resources/deployments: 2015-11-01, 2016-02-01, 2016-07-01, 2016-09-01, 2017-05-10, 2018-02-01, 2018-05-01, 2019-03-01, 2019-05-01, 2019-05-10, 2019-07-01, 2019-08-01, 2019-10-01, 2020-06-01, 2020-08-01, 2020-10-01, 2021-01-01, 2021-04-01, 2022-09-01, 2023-07-01, 2024-03-01, 2024-07-01, 2024-11-01, 2025-03-01
- `scvmm_0` → scvmm › Microsoft.ScVmm/ScVmm: 2020-06-05-preview, 2022-05-21-preview, 2023-04-01-preview
- `search` → search › Microsoft.Search/Search: 2015-02-28, 2015-08-19, 2019-10-01-preview, 2020-03-13, 2020-08-01, 2020-08-01-preview, 2021-04-01-preview, 2022-09-01, 2023-11-01, 2024-03-01-preview, 2024-06-01-preview, 2025-02-01-preview
- `security` → security › Microsoft.Security/Security/AlertsAPI: 2018-06-01, 2020-01-01-preview, 2021-01-01, 2021-05-01-preview, 2021-06-01, 2021-07-01, 2021-07-01-preview, 2021-11-01, 2021-12-01-preview, 2022-03-01, 2022-05-01-preview, 2022-08-01-preview, 2022-11-20-preview, 2022-12-01-preview, 2023-01-01, 2023-02-01-preview, 2023-03-01-preview, 2023-09-01-preview, 2023-10-01-preview, 2024-03-01-preview, 2024-04-01, 2024-05-15-preview, 2024-07-01-preview, 2024-10-01-preview, 2025-01-01, 2025-02-01-preview, 2025-03-01, 2025-06-01, 2025-07-01-preview
- `securityinsights` → securityinsights › Microsoft.SecurityInsights/SecurityInsights: 2019-01-01-preview, 2020-01-01, 2021-03-01-preview, 2021-04-01, 2021-09-01-preview, 2021-10-01, 2021-10-01-preview, 2022-01-01-preview, 2022-04-01-preview, 2022-05-01-preview, 2022-06-01-preview, 2022-07-01-preview, 2022-08-01, 2022-08-01-preview, 2022-09-01-preview, 2022-10-01-preview, 2022-11-01, 2022-11-01-preview, 2022-12-01-preview, 2023-02-01, 2023-02-01-preview, 2023-03-01-preview, 2023-04-01-preview, 2023-05-01-preview, 2023-06-01-preview, 2023-07-01-preview, 2023-08-01-preview, 2023-09-01-preview, 2023-10-01-preview, 2023-11-01, 2023-12-01-preview, 2024-01-01-preview, 2024-03-01, 2024-04-01-preview, 2024-09-01, 2024-10-01-preview, 2025-01-01-preview, 2025-03-01, 2025-04-01-preview, 2025-06-01, 2025-07-01-preview
- `serialconsole` → serialconsole › Microsoft.SerialConsole/SerialConsole: 2018-05-01, 2023-01-01
- `servicebus` → servicebus › Microsoft.ServiceBus/ServiceBus: 2015-08-01, 2017-04-01, 2018-01-01-preview, 2021-01-01-preview, 2021-06-01-preview, 2021-11-01, 2022-01-01-preview, 2022-10-01-preview, 2023-01-01-preview, 2024-01-01
- `servicefabric` → servicefabric › Microsoft.ServiceFabric/ServiceFabric: 2016-09-01, 2017-07-01-preview, 2018-02-01, 2019-03-01, 2019-03-01-preview, 2019-06-01-preview, 2019-11-01-preview, 2020-01-01-preview, 2020-03-01, 2020-12-01-preview, 2021-06-01
- `servicefabricmanagedclusters` → servicefabricmanagedclusters › Microsoft.ServiceFabric/ServiceFabricManagedClusters: 2021-01-01-preview, 2021-05-01, 2021-07-01-preview, 2021-11-01-preview, 2022-01-01, 2022-02-01-preview, 2022-06-01-preview, 2022-08-01-preview, 2022-10-01-preview, 2023-02-01-preview, 2023-03-01-preview, 2023-07-01-preview, 2023-09-01-preview, 2023-11-01-preview, 2023-12-01-preview, 2024-02-01-preview, 2024-04-01, 2024-06-01-preview, 2024-09-01-preview
- `servicelinker_0` → servicelinker › Microsoft.ServiceLinker/ServiceLinker: 2021-11-01-preview, 2022-01-01-preview, 2022-05-01, 2022-11-01-preview, 2023-04-01-preview, 2024-04-01
- `servicenetworking` → servicenetworking › Microsoft.ServiceNetworking/ServiceNetworking: 2022-10-01-preview, 2023-05-01-preview
- `signalr` → signalr › Microsoft.SignalRService/SignalRService: 2018-03-01-preview, 2018-10-01, 2020-05-01, 2020-07-01-preview, 2021-04-01-preview, 2021-06-01-preview, 2021-09-01-preview, 2021-10-01, 2022-02-01, 2022-08-01-preview, 2023-02-01, 2023-03-01-preview, 2023-06-01-preview, 2023-08-01-preview, 2024-01-01-preview, 2024-03-01, 2024-04-01-preview, 2024-08-01-preview, 2024-10-01-preview
- `solutions_0` → solutions › Microsoft.Solutions/Solutions: 2017-09-01, 2017-12-01, 2018-02-01, 2018-03-01, 2018-06-01, 2018-09-01-preview, 2019-07-01, 2020-08-21-preview, 2021-02-01-preview, 2021-07-01
- `splitio` → splitio/SplitIO.Experimentation.Management: 2024-03-01-preview
- `sql_1` → sql › Microsoft.Sql/SQL: 2015-05-01, 2015-05-01-preview, 2017-03-01-preview, 2017-10-01-preview, 2018-06-01-preview, 2019-06-01-preview, 2020-02-02-preview, 2020-08-01-preview, 2020-11-01-preview, 2021-02-01-preview, 2021-05-01-preview, 2021-08-01-preview, 2021-11-01, 2021-11-01-preview, 2022-02-01-preview, 2022-05-01-preview, 2022-08-01-preview, 2022-11-01-preview, 2023-02-01-preview, 2023-05-01-preview, 2023-08-01, 2023-08-01-preview, 2024-05-01-preview, 2024-11-01-preview
- `sqlvirtualmachine` → sqlvirtualmachine › Microsoft.SqlVirtualMachine/SqlVirtualMachine: 2017-03-01-preview, 2021-11-01-preview, 2022-02-01, 2022-02-01-preview, 2022-07-01-preview, 2022-08-01-preview, 2023-01-01-preview
- `storage_0` → storage › Microsoft.Storage/Storage: 2015-05-01-preview, 2015-06-15, 2016-01-01, 2016-05-01, 2016-12-01, 2017-06-01, 2017-10-01, 2018-02-01, 2018-03-01-preview, 2018-07-01, 2018-11-01, 2019-04-01, 2019-06-01, 2020-08-01-preview, 2021-01-01, 2021-02-01, 2021-04-01, 2021-06-01, 2021-08-01, 2021-09-01, 2022-05-01, 2022-09-01, 2023-01-01, 2023-04-01, 2023-05-01, 2024-01-01, 2025-01-01
- `storagecache` → storagecache › Microsoft.StorageCache/StorageCache: 2019-08-01-preview, 2019-11-01, 2020-03-01, 2020-10-01, 2021-03-01, 2021-05-01, 2021-09-01, 2022-01-01, 2022-05-01, 2023-01-01, 2023-03-01-preview, 2023-05-01, 2023-11-01-preview, 2024-03-01, 2024-07-01, 2025-07-01
- `storagemover_0` → storagemover › Microsoft.StorageMover/StorageMover: 2022-07-01-preview, 2023-03-01, 2023-07-01-preview, 2023-10-01
- `storagesync` → storagesync › Microsoft.StorageSync/StorageSync: 2017-06-05-preview, 2018-04-02, 2018-07-01, 2018-10-01, 2019-02-01, 2019-03-01, 2019-06-01, 2019-10-01, 2020-03-01, 2020-09-01, 2022-06-01
- `subscription` → subscription › Microsoft.Subscription/Subscription: 2017-11-01-preview, 2018-03-01-preview, 2018-11-01-preview, 2019-03-01-preview, 2019-10-01-preview, 2020-01-01, 2020-09-01, 2021-10-01, 2024-08-01-preview
- `support` → support › Microsoft.Support/Support: 2019-05-01-preview, 2020-04-01, 2021-06-01-preview, 2022-09-01-preview, 2023-06-01-preview
- `trafficmanager` → trafficmanager › Microsoft.Network/TrafficManager: 2015-11-01, 2017-03-01, 2017-05-01, 2017-09-01-preview, 2018-02-01, 2018-03-01, 2018-04-01, 2018-08-01, 2022-04-01-preview, 2024-04-01-preview, 2025-01-01-preview
- `vmware` → vmware › Microsoft.AVS/AVS: 2020-03-20, 2020-07-17-preview, 2021-01-01-preview, 2021-06-01, 2021-12-01, 2022-05-01, 2023-03-01
- `web` → web › Microsoft.Web/AppService: 2015-08-01, 2015-08-01-preview, 2016-03-01, 2016-06-01, 2016-08-01, 2016-09-01, 2018-02-01, 2018-11-01, 2019-08-01, 2020-06-01, 2020-09-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-01-15, 2021-02-01, 2021-03-01, 2022-03-01, 2022-09-01, 2023-01-01, 2023-12-01, 2024-04-01, 2024-11-01
- `webpubsub` → webpubsub › Microsoft.SignalRService/SignalRService: 2021-04-01-preview, 2021-06-01-preview, 2021-09-01-preview, 2021-10-01, 2022-08-01-preview, 2023-02-01, 2023-03-01-preview, 2023-06-01-preview, 2023-08-01-preview, 2024-01-01-preview, 2024-03-01, 2024-04-01-preview, 2024-08-01-preview, 2024-10-01-preview
- `workloads_1` → workloads › Microsoft.Workloads/monitors: 2023-10-01-preview
- `workloads_3` → workloads › Microsoft.Workloads/SAPVirtualInstance: 2023-10-01-preview

## Correlated folders (399)

| Bicep folder | Status | TypeSpec project(s) |
| --- | --- | --- |
| `_legacy/cosmos-db` | 🔧 fixes needed | [cosmos-db › Microsoft.DocumentDB/DocumentDB](specs/cosmos-db__resource-manager__Microsoft.DocumentDB__DocumentDB.md) |
| `_legacy/dns` | 🔧 fixes needed | [dns › Microsoft.Network/Dns](specs/dns__resource-manager__Microsoft.Network__Dns.md) |
| `_tsp/cosmos-db` | 🔧 fixes needed | [cosmos-db › Microsoft.DocumentDB/DocumentDB](specs/cosmos-db__resource-manager__Microsoft.DocumentDB__DocumentDB.md) |
| `_tsp/dns` | 🔧 fixes needed | [dns › Microsoft.Network/Dns](specs/dns__resource-manager__Microsoft.Network__Dns.md) |
| `advisor` | 🔧 fixes needed | [advisor › Microsoft.Advisor/Advisor](specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md) |
| `agricultureplatform` | ✅ no TypeSpec fixes | agricultureplatform/AgriculturePlatform.Management |
| `aiinfraoptimization_0` | ✅ no TypeSpec fixes | aiinfraoptimization › Microsoft.AIInfraOptimization/AIInfraOptimization |
| `aiinfraoptimization_1` | ✅ no TypeSpec fixes | aiinfraoptimization › Microsoft.AIInfraOptimization/AIInfraOptimization |
| `alertsmanagement_0` | ✅ no TypeSpec fixes | alertsmanagement › Microsoft.AlertsManagement/AlertProcessingRules |
| `alertsmanagement_1` | ✅ no TypeSpec fixes | alertsmanagement › Microsoft.AlertsManagement/AlertRuleRecommendations |
| `alertsmanagement_2` | ✅ no TypeSpec fixes | alertsmanagement › Microsoft.AlertsManagement/AlertsManagement |
| `alertsmanagement_4` | 🔧 fixes needed | [alertsmanagement › Microsoft.AlertsManagement/PreviewAlertRule](specs/alertsmanagement__resource-manager__Microsoft.AlertsManagement__PreviewAlertRule.md) |
| `alertsmanagement_5` | ✅ no TypeSpec fixes | alertsmanagement › Microsoft.AlertsManagement/PrometheusRuleGroups |
| `alertsmanagement_6` | ✅ no TypeSpec fixes | alertsmanagement › Microsoft.AlertsManagement/TenantActivityLogAlerts |
| `anyscale_0` | ✅ no TypeSpec fixes | anyscale › Anyscale.Platform/platform |
| `anyscale_1` | ✅ no TypeSpec fixes | anyscale › Anyscale.Platform/platform |
| `apicenter_0` | ✅ no TypeSpec fixes | apicenter › Microsoft.ApiCenter/ApiCenter |
| `apicenter_1` | ✅ no TypeSpec fixes | apicenter › Microsoft.ApiCenter/ApiCenter |
| `apimanagement_0` | 🔧 fixes needed | [apimanagement › Microsoft.ApiManagement/AIGateway](specs/apimanagement__resource-manager__Microsoft.ApiManagement__AIGateway.md) |
| `apimanagement_1` | 🔧 fixes needed | [apimanagement › Microsoft.ApiManagement/ApiManagement](specs/apimanagement__resource-manager__Microsoft.ApiManagement__ApiManagement.md) |
| `app_0` | 🔧 fixes needed | [app › Microsoft.App/ContainerApps](specs/app__resource-manager__Microsoft.App__ContainerApps.md) |
| `app_1` | ✅ no TypeSpec fixes | app › Microsoft.App/SreAgent |
| `appcomplianceautomation_0` | 🔧 fixes needed | [appcomplianceautomation › Microsoft.AppComplianceAutomation/AppComplianceAutomation](specs/appcomplianceautomation__resource-manager__Microsoft.AppComplianceAutomation__AppComplianceAutomation.md) |
| `appcomplianceautomation_1` | 🔧 fixes needed | [appcomplianceautomation › Microsoft.AppComplianceAutomation/AppComplianceAutomation](specs/appcomplianceautomation__resource-manager__Microsoft.AppComplianceAutomation__AppComplianceAutomation.md) |
| `appconfiguration` | 🔧 fixes needed | [appconfiguration › Microsoft.AppConfiguration/AppConfiguration](specs/appconfiguration__resource-manager__Microsoft.AppConfiguration__AppConfiguration.md) |
| `applicationinsights` | 🔧 fixes needed | [applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md)<br>[applicationinsights › Microsoft.Insights/ApplicationInsights/ComponentAPIs](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__ComponentAPIs.md)<br>applicationinsights › Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi<br>[applicationinsights › Microsoft.Insights/ApplicationInsights/Components](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__Components.md)<br>applicationinsights › Microsoft.Insights/ApplicationInsights/DeletedWorkbookApi<br>[applicationinsights › Microsoft.Insights/ApplicationInsights/Favorites](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__Favorites.md)<br>applicationinsights › Microsoft.Insights/ApplicationInsights/LiveTokenApi<br>applicationinsights › Microsoft.Insights/ApplicationInsights/WebTestLocation<br>[applicationinsights › Microsoft.Insights/ApplicationInsights/WebTestsApi](specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__WebTestsApi.md)<br>applicationinsights › Microsoft.Insights/ApplicationInsights/WorkBookOperations<br>applicationinsights › Microsoft.Insights/ApplicationInsights/WorkbooksApi<br>applicationinsights › Microsoft.Insights/ApplicationInsights/WorkbookTemplatesApi |
| `applink` | ✅ no TypeSpec fixes | applink/AppLink.Management |
| `attestation` | ✅ no TypeSpec fixes | attestation › Microsoft.Attestation/Attestation |
| `authorization` | 🔧 fixes needed | authorization › Microsoft.Authorization/Authorization/AccessReview<br>[authorization › Microsoft.Authorization/Authorization/AttributeNamespaces](specs/authorization__resource-manager__Microsoft.Authorization__Authorization__AttributeNamespaces.md)<br>authorization › Microsoft.Authorization/Authorization/Authorization<br>authorization › Microsoft.Authorization/Authorization/ClassicAdmin<br>authorization › Microsoft.Authorization/Authorization/DenyAssignment<br>[authorization › Microsoft.Authorization/Authorization/PrivilegedAccess](specs/authorization__resource-manager__Microsoft.Authorization__Authorization__PrivilegedAccess.md)<br>authorization › Microsoft.Authorization/Authorization/ProviderOperations<br>authorization › Microsoft.Authorization/Authorization/RoleAssignment<br>authorization › Microsoft.Authorization/Authorization/RoleDefinitions<br>authorization › Microsoft.Authorization/Authorization/RoleManagementAlerts |
| `automation` | 🔧 fixes needed | [automation › Microsoft.Automation/Automation](specs/automation__resource-manager__Microsoft.Automation__Automation.md) |
| `awsconnector` | ✅ no TypeSpec fixes | awsconnector/AccessAnalyzerAnalyzer.Management<br>awsconnector/AcmCertificateSummary.Management<br>awsconnector/ApiGatewayRestApi.Management<br>awsconnector/ApiGatewayStage.Management<br>awsconnector/AppSyncGraphqlApi.Management<br>awsconnector/AutoScalingAutoScalingGroup.Management<br>awsconnector/Awsconnector.Management<br>awsconnector/CloudFormationStack.Management<br>awsconnector/CloudFormationStackSet.Management<br>awsconnector/CloudFrontDistribution.Management<br>awsconnector/CloudTrailTrail.Management<br>awsconnector/CloudWatchAlarm.Management<br>awsconnector/CodeBuildProject.Management<br>awsconnector/CodeBuildSourceCredentialsInfo.Management<br>awsconnector/ConfigServiceConfigurationRecorder.Management<br>awsconnector/ConfigServiceConfigurationRecorderStatus.Management<br>awsconnector/ConfigServiceDeliveryChannel.Management<br>awsconnector/DatabaseMigrationServiceReplicationInstance.Management<br>awsconnector/DaxCluster.Management<br>awsconnector/DynamoDBContinuousBackupsDescription.Management<br>awsconnector/DynamoDBTable.Management<br>awsconnector/Ec2AccountAttribute.Management<br>awsconnector/Ec2Address.Management<br>awsconnector/Ec2FlowLog.Management<br>awsconnector/Ec2Image.Management<br>awsconnector/Ec2Instance.Management<br>awsconnector/Ec2InstanceStatus.Management<br>awsconnector/Ec2Ipam.Management<br>awsconnector/Ec2KeyPair.Management<br>awsconnector/Ec2NetworkAcl.Management<br>awsconnector/Ec2NetworkInterface.Management<br>awsconnector/Ec2RouteTable.Management<br>awsconnector/Ec2SecurityGroup.Management<br>awsconnector/Ec2Snapshot.Management<br>awsconnector/Ec2Subnet.Management<br>awsconnector/Ec2Volume.Management<br>awsconnector/Ec2Vpc.Management<br>awsconnector/Ec2VPCEndpoint.Management<br>awsconnector/Ec2VPCPeeringConnection.Management<br>awsconnector/EcrImageDetail.Management<br>awsconnector/EcrRepository.Management<br>awsconnector/EcsCluster.Management<br>awsconnector/EcsService.Management<br>awsconnector/EcsTaskDefinition.Management<br>awsconnector/EfsFileSystem.Management<br>awsconnector/EfsMountTarget.Management<br>awsconnector/EksCluster.Management<br>awsconnector/EksNodegroup.Management<br>awsconnector/ElasticBeanstalkApplication.Management<br>awsconnector/ElasticBeanstalkConfigurationTemplate.Management<br>awsconnector/ElasticBeanstalkEnvironment.Management<br>awsconnector/ElasticLoadBalancingV2Listener.Management<br>awsconnector/ElasticLoadBalancingV2LoadBalancer.Management<br>awsconnector/ElasticLoadBalancingV2TargetGroup.Management<br>awsconnector/ElasticLoadBalancingv2TargetHealthDescription.Management<br>awsconnector/EmrCluster.Management<br>awsconnector/GuardDutyDetector.Management<br>awsconnector/IamAccessKeyLastUsed.Management<br>awsconnector/IamAccessKeyMetadata.Management<br>awsconnector/IamGroup.Management<br>awsconnector/IamInstanceProfile.Management<br>awsconnector/IamMFADevice.Management<br>awsconnector/IamPasswordPolicy.Management<br>awsconnector/IamPolicyVersion.Management<br>awsconnector/IamRole.Management<br>awsconnector/IamServerCertificate.Management<br>awsconnector/IamVirtualMFADevice.Management<br>awsconnector/KmsAlias.Management<br>awsconnector/KmsKey.Management<br>awsconnector/LambdaFunction.Management<br>awsconnector/LambdaFunctionCodeLocation.Management<br>awsconnector/LightsailBucket.Management<br>awsconnector/LightsailInstance.Management<br>awsconnector/LogsLogGroup.Management<br>awsconnector/LogsLogStream.Management<br>awsconnector/LogsMetricFilter.Management<br>awsconnector/LogsSubscriptionFilter.Management<br>awsconnector/Macie2JobSummary.Management<br>awsconnector/MacieAllowList.Management<br>awsconnector/NetworkFirewallFirewall.Management<br>awsconnector/NetworkFirewallFirewallPolicy.Management<br>awsconnector/NetworkFirewallRuleGroup.Management<br>awsconnector/OpenSearchDomainStatus.Management<br>awsconnector/OrganizationsAccount.Management<br>awsconnector/OrganizationsOrganization.Management<br>awsconnector/RdsDBCluster.Management<br>awsconnector/RdsDBInstance.Management<br>awsconnector/RdsDBSnapshot.Management<br>awsconnector/RdsDBSnapshotAttributesResult.Management<br>awsconnector/RdsEventSubscription.Management<br>awsconnector/RdsExportTask.Management<br>awsconnector/RedshiftCluster.Management<br>awsconnector/RedshiftClusterParameterGroup.Management<br>awsconnector/Route53DomainsDomainSummary.Management<br>awsconnector/Route53HostedZone.Management<br>awsconnector/Route53ResourceRecordSet.Management<br>awsconnector/S3AccessControlPolicy.Management<br>awsconnector/S3AccessPoint.Management<br>awsconnector/S3Bucket.Management<br>awsconnector/S3BucketPolicy.Management<br>awsconnector/S3ControlMultiRegionAccessPointPolicyDocument.Management<br>awsconnector/SageMakerApp.Management<br>awsconnector/SageMakerNotebookInstanceSummary.Management<br>awsconnector/SecretsManagerResourcePolicy.Management<br>awsconnector/SecretsManagerSecret.Management<br>awsconnector/SnsSubscription.Management<br>awsconnector/SnsTopic.Management<br>awsconnector/SqsQueue.Management<br>awsconnector/SsmInstanceInformation.Management<br>awsconnector/SsmParameter.Management<br>awsconnector/SsmResourceComplianceSummaryItem.Management<br>awsconnector/Wafv2LoggingConfiguration.Management<br>awsconnector/WafWebACLSummary.Management |
| `azure-kusto` | 🔧 fixes needed | [azure-kusto › Microsoft.Kusto/Kusto](specs/azure-kusto__resource-manager__Microsoft.Kusto__Kusto.md) |
| `azure-native-integrations` | ✅ no TypeSpec fixes | azure-native-integrations › Kore.AgentPlatform/AgentPlatform |
| `azurearcdata_0` | ✅ no TypeSpec fixes | azurearcdata › Microsoft.AzureArcData/AzureArcData |
| `azurearcdata_1` | ✅ no TypeSpec fixes | azurearcdata › Microsoft.AzureArcData/AzureArcData |
| `azuredatatransfer_0` | ✅ no TypeSpec fixes | azuredatatransfer › Microsoft.AzureDataTransfer/AzureDataTransfer |
| `azuredatatransfer_1` | ✅ no TypeSpec fixes | azuredatatransfer › Microsoft.AzureDataTransfer/AzureDataTransfer |
| `azuredependencymap_0` | ✅ no TypeSpec fixes | azuredependencymap › Microsoft.DependencyMap/DependencyMap |
| `azuredependencymap_1` | ✅ no TypeSpec fixes | azuredependencymap › Microsoft.DependencyMap/DependencyMap |
| `azurefleet` | ✅ no TypeSpec fixes | azurefleet › Microsoft.AzureFleet/AzureFleet |
| `azurelargeinstance` | ✅ no TypeSpec fixes | azurelargeinstance › Microsoft.AzureLargeInstance/AzureLargeInstance |
| `azureresiliencemanagement` | ✅ no TypeSpec fixes | azureresiliencemanagement › Microsoft.AzureResilienceManagement/AzureResilienceManagement |
| `azurestackhci_0` | 🔧 fixes needed | [azurestackhci › Microsoft.AzureStackHCI/StackHCI](specs/azurestackhci__resource-manager__Microsoft.AzureStackHCI__StackHCI.md) |
| `azurestackhci_1` | ✅ no TypeSpec fixes | azurestackhci › Microsoft.AzureStackHCI/StackHCIVM |
| `azurestackhci_2` | 🔧 fixes needed | [azurestackhci › Microsoft.AzureStackHCI/StackHCI](specs/azurestackhci__resource-manager__Microsoft.AzureStackHCI__StackHCI.md)<br>azurestackhci › Microsoft.AzureStackHCI/StackHCIVM |
| `batch` | 🔧 fixes needed | [batch › Microsoft.Batch/Batch](specs/batch__resource-manager__Microsoft.Batch__Batch.md) |
| `billing` | 🔧 fixes needed | [billing › Microsoft.Billing/Billing](specs/billing__resource-manager__Microsoft.Billing__Billing.md) |
| `billingbenefits_0` | ✅ no TypeSpec fixes | billingbenefits › Microsoft.BillingBenefits/BillingBenefits |
| `billingbenefits_1` | ✅ no TypeSpec fixes | billingbenefits › Microsoft.BillingBenefits/BillingBenefits |
| `billingtrust_0` | ✅ no TypeSpec fixes | billingtrust › Microsoft.BillingTrust/BillingTrust |
| `billingtrust_1` | ✅ no TypeSpec fixes | billingtrust › Microsoft.BillingTrust/BillingTrust |
| `botservice` | 🔧 fixes needed | [botservice › Microsoft.BotService/BotService](specs/botservice__resource-manager__Microsoft.BotService__BotService.md) |
| `carbon` | ✅ no TypeSpec fixes | carbon › Microsoft.Carbon/Carbon |
| `carbon_0` | ✅ no TypeSpec fixes | carbon › Microsoft.Carbon/Carbon |
| `carbon_1` | ✅ no TypeSpec fixes | carbon › Microsoft.Carbon/Carbon |
| `cdn_0` | 🔧 fixes needed | [cdn › Microsoft.Cdn/Cdn](specs/cdn__resource-manager__Microsoft.Cdn__Cdn.md) |
| `cdn_1` | ✅ no TypeSpec fixes | cdn › Microsoft.Cdn/EdgeActions |
| `certificateregistration` | ✅ no TypeSpec fixes | certificateregistration › Microsoft.CertificateRegistration/CertificateRegistration |
| `chaos` | ✅ no TypeSpec fixes | chaos › Microsoft.Chaos/Chaos |
| `cloudhealth_0` | ✅ no TypeSpec fixes | cloudhealth › Microsoft.CloudHealth/CloudHealth |
| `cloudhealth_1` | ✅ no TypeSpec fixes | cloudhealth › Microsoft.CloudHealth/CloudHealth |
| `codesigning_0` | ✅ no TypeSpec fixes | codesigning › Microsoft.CodeSigning/CodeSigning |
| `codesigning_1` | ✅ no TypeSpec fixes | codesigning › Microsoft.CodeSigning/CodeSigning |
| `cognitiveservices` | 🔧 fixes needed | [cognitiveservices › Microsoft.CognitiveServices/CognitiveServices](specs/cognitiveservices__resource-manager__Microsoft.CognitiveServices__CognitiveServices.md) |
| `commerce` | ✅ no TypeSpec fixes | commerce › Microsoft.Commerce/Commerce |
| `communication_0` | ✅ no TypeSpec fixes | communication › Microsoft.Communication/Communication |
| `communication_1` | ✅ no TypeSpec fixes | communication › Microsoft.Communication/Communication |
| `communitytraining_0` | ✅ no TypeSpec fixes | communitytraining › Microsoft.Community/Community |
| `communitytraining_1` | ✅ no TypeSpec fixes | communitytraining › Microsoft.Community/Community |
| `compute_0` | 🔧 fixes needed | [compute › Microsoft.Compute/Bulkactions](specs/compute__resource-manager__Microsoft.Compute__Bulkactions.md) |
| `compute_1` | 🔧 fixes needed | [compute › Microsoft.Compute/Compute/Compute](specs/compute__resource-manager__Microsoft.Compute__Compute__Compute.md)<br>compute › Microsoft.Compute/Compute/ComputeDisk<br>[compute › Microsoft.Compute/Compute/ComputeGallery](specs/compute__resource-manager__Microsoft.Compute__Compute__ComputeGallery.md)<br>compute › Microsoft.Compute/Compute/ComputeSku |
| `compute_3` | ✅ no TypeSpec fixes | compute › Microsoft.Compute/Recommender |
| `compute_4` | ✅ no TypeSpec fixes | compute › Microsoft.Compute/WorkloadManager |
| `computebulkactions` | 🔧 fixes needed | [computebulkactions/ComputeBulkActions.Management](specs/computebulkactions__ComputeBulkActions.Management.md) |
| `computelimit` | 🔧 fixes needed | [computelimit › Microsoft.ComputeLimit/ComputeLimit](specs/computelimit__resource-manager__Microsoft.ComputeLimit__ComputeLimit.md) |
| `computeschedule_0` | ✅ no TypeSpec fixes | computeschedule › Microsoft.ComputeSchedule/ComputeSchedule |
| `computeschedule_1` | ✅ no TypeSpec fixes | computeschedule › Microsoft.ComputeSchedule/ComputeSchedule |
| `confidentialledger_0` | 🔧 fixes needed | [confidentialledger › Microsoft.ConfidentialLedger/ConfidentialLedger](specs/confidentialledger__resource-manager__Microsoft.ConfidentialLedger__ConfidentialLedger.md) |
| `confidentialledger_1` | 🔧 fixes needed | [confidentialledger › Microsoft.ConfidentialLedger/ConfidentialLedger](specs/confidentialledger__resource-manager__Microsoft.ConfidentialLedger__ConfidentialLedger.md) |
| `confluent_0` | 🔧 fixes needed | [confluent › Microsoft.Confluent/Confluent](specs/confluent__resource-manager__Microsoft.Confluent__Confluent.md) |
| `confluent_1` | 🔧 fixes needed | [confluent › Microsoft.Confluent/Confluent](specs/confluent__resource-manager__Microsoft.Confluent__Confluent.md) |
| `connectedcache_0` | ✅ no TypeSpec fixes | connectedcache › Microsoft.ConnectedCache/ConnectedCache |
| `connectedcache_1` | ✅ no TypeSpec fixes | connectedcache › Microsoft.ConnectedCache/ConnectedCache |
| `consumption` | ✅ no TypeSpec fixes | consumption › Microsoft.Consumption/Consumption |
| `containerinstance` | 🔧 fixes needed | [containerinstance › Microsoft.ContainerInstance/ContainerInstance](specs/containerinstance__resource-manager__Microsoft.ContainerInstance__ContainerInstance.md) |
| `containerregistry_0` | ✅ no TypeSpec fixes | containerregistry › Microsoft.ContainerRegistry/Registry |
| `containerregistry_1` | ✅ no TypeSpec fixes | containerregistry › Microsoft.ContainerRegistry/RegistryTasks |
| `containerservice_0` | ✅ no TypeSpec fixes | containerservice › Microsoft.ContainerService/aimanager |
| `containerservice_1` | ✅ no TypeSpec fixes | containerservice › Microsoft.ContainerService/aks |
| `containerservice_2` | ✅ no TypeSpec fixes | containerservice › Microsoft.ContainerService/deploymentsafeguards |
| `containerservice_3` | ✅ no TypeSpec fixes | containerservice › Microsoft.ContainerService/fleet |
| `containerservice_4` | ✅ no TypeSpec fixes | containerservice › Microsoft.ContainerService/nodecustomization |
| `containerservice_5` | ✅ no TypeSpec fixes | containerservice › Microsoft.ContainerService/preparedimagespecification |
| `containerstorage` | ✅ no TypeSpec fixes | containerstorage › Microsoft.ContainerStorage/ContainerStorage |
| `contosowidgetmanager` | ✅ no TypeSpec fixes | contosowidgetmanager/Contoso.Management |
| `cost-management_0` | 🔧 fixes needed | [cost-management › Microsoft.CostManagement/CostManagement](specs/cost-management__resource-manager__Microsoft.CostManagement__CostManagement.md) |
| `cost-management_1` | ✅ no TypeSpec fixes | cost-management › Microsoft.CostManagement/PriceEstimation |
| `dashboard_0` | ✅ no TypeSpec fixes | dashboard › Microsoft.Dashboard/Dashboard |
| `dashboard_1` | ✅ no TypeSpec fixes | dashboard › Microsoft.Dashboard/Dashboard |
| `databasefleetmanager_0` | ✅ no TypeSpec fixes | databasefleetmanager › Microsoft.DatabaseFleetManager/DatabaseFleetManager |
| `databasefleetmanager_1` | ✅ no TypeSpec fixes | databasefleetmanager › Microsoft.DatabaseFleetManager/DatabaseFleetManager |
| `databasewatcher_0` | 🔧 fixes needed | [databasewatcher › Microsoft.DatabaseWatcher/DatabaseWatcher](specs/databasewatcher__resource-manager__Microsoft.DatabaseWatcher__DatabaseWatcher.md) |
| `databasewatcher_1` | 🔧 fixes needed | [databasewatcher › Microsoft.DatabaseWatcher/DatabaseWatcher](specs/databasewatcher__resource-manager__Microsoft.DatabaseWatcher__DatabaseWatcher.md) |
| `databox` | 🔧 fixes needed | [databox › Microsoft.DataBox/DataBox](specs/databox__resource-manager__Microsoft.DataBox__DataBox.md) |
| `databoxedge` | 🔧 fixes needed | [databoxedge › Microsoft.DataBoxEdge/DataBoxEdge](specs/databoxedge__resource-manager__Microsoft.DataBoxEdge__DataBoxEdge.md) |
| `databricks` | ✅ no TypeSpec fixes | databricks › Microsoft.Databricks/Databricks |
| `datadog_0` | 🔧 fixes needed | [datadog › Microsoft.Datadog/Datadog](specs/datadog__resource-manager__Microsoft.Datadog__Datadog.md) |
| `datadog_1` | 🔧 fixes needed | [datadog › Microsoft.Datadog/Datadog](specs/datadog__resource-manager__Microsoft.Datadog__Datadog.md) |
| `datafactory` | ✅ no TypeSpec fixes | datafactory › Microsoft.DataFactory/DataFactory |
| `datamigration` | 🔧 fixes needed | [datamigration › Microsoft.DataMigration/DataMigration](specs/datamigration__resource-manager__Microsoft.DataMigration__DataMigration.md) |
| `dataprotection` | 🔧 fixes needed | [dataprotection › Microsoft.DataProtection/DataProtection](specs/dataprotection__resource-manager__Microsoft.DataProtection__DataProtection.md) |
| `dell_0` | 🔧 fixes needed | [dell › Dell.Storage/DellStorage](specs/dell__resource-manager__Dell.Storage__DellStorage.md) |
| `dell_1` | 🔧 fixes needed | [dell › Dell.Storage/DellStorage](specs/dell__resource-manager__Dell.Storage__DellStorage.md) |
| `desktopvirtualization` | ✅ no TypeSpec fixes | desktopvirtualization › Microsoft.DesktopVirtualization/DesktopVirtualization |
| `devcenter_0` | ✅ no TypeSpec fixes | devcenter › Microsoft.DevCenter/DevCenter |
| `devcenter_1` | ✅ no TypeSpec fixes | devcenter › Microsoft.DevCenter/DevCenter |
| `developerhub` | 🔧 fixes needed | [developerhub › Microsoft.DevHub/DeveloperHub](specs/developerhub__resource-manager__Microsoft.DevHub__DeveloperHub.md) |
| `deviceprovisioningservices` | ✅ no TypeSpec fixes | deviceprovisioningservices › Microsoft.Devices/DeviceProvisioningServices |
| `deviceregistry_0` | ✅ no TypeSpec fixes | deviceregistry › Microsoft.DeviceRegistry/DeviceRegistry |
| `deviceregistry_1` | ✅ no TypeSpec fixes | deviceregistry › Microsoft.DeviceRegistry/DeviceRegistry |
| `deviceupdate_1` | ✅ no TypeSpec fixes | deviceupdate › Microsoft.DeviceUpdate/DuDeviceRegistry |
| `deviceupdate_2` | ✅ no TypeSpec fixes | deviceupdate › Microsoft.DeviceUpdate/DuDeviceRegistry |
| `devopsinfrastructure_0` | ✅ no TypeSpec fixes | devopsinfrastructure › Microsoft.DevOpsInfrastructure/DevOpsInfrastructure |
| `devopsinfrastructure_1` | ✅ no TypeSpec fixes | devopsinfrastructure › Microsoft.DevOpsInfrastructure/DevOpsInfrastructure |
| `devtestlabs` | 🔧 fixes needed | [devtestlabs › Microsoft.DevTestLab/DevTestLabs](specs/devtestlabs__resource-manager__Microsoft.DevTestLab__DevTestLabs.md) |
| `digitalassets_0` | ✅ no TypeSpec fixes | digitalassets › Microsoft.DigitalAssets/DigitalAssets |
| `digitalassets_1` | ✅ no TypeSpec fixes | digitalassets › Microsoft.DigitalAssets/DigitalAssets |
| `discovery` | ✅ no TypeSpec fixes | discovery/Discovery.Management |
| `dnsresolver` | 🔧 fixes needed | [dnsresolver › Microsoft.Network/DnsResolver](specs/dnsresolver__resource-manager__Microsoft.Network__DnsResolver.md) |
| `domainregistration` | ✅ no TypeSpec fixes | domainregistration › Microsoft.DomainRegistration/DomainRegistration |
| `domainservices` | ✅ no TypeSpec fixes | domainservices › Microsoft.AAD/DomainServices |
| `durabletask_0` | ✅ no TypeSpec fixes | durabletask › Microsoft.DurableTask/DurableTask |
| `durabletask_1` | ✅ no TypeSpec fixes | durabletask › Microsoft.DurableTask/DurableTask |
| `dynatrace_0` | ✅ no TypeSpec fixes | dynatrace › Dynatrace.Observability/DynatraceObservability |
| `dynatrace_1` | ✅ no TypeSpec fixes | dynatrace › Dynatrace.Observability/DynatraceObservability |
| `edge_0` | ✅ no TypeSpec fixes | edge › Microsoft.Edge/configurationmanager |
| `edge_1` | ✅ no TypeSpec fixes | edge › Microsoft.Edge/configurations |
| `edge_2` | ✅ no TypeSpec fixes | edge › Microsoft.Edge/disconnectedOperations |
| `edge_3` | ✅ no TypeSpec fixes | edge › Microsoft.Edge/edge |
| `edge_4` | ✅ no TypeSpec fixes | edge › Microsoft.Edge/sites |
| `edge_5` | ✅ no TypeSpec fixes | edge › Microsoft.Edge/configurationmanager<br>edge › Microsoft.Edge/configurations<br>edge › Microsoft.Edge/disconnectedOperations<br>edge › Microsoft.Edge/edge<br>edge › Microsoft.Edge/sites |
| `edgemarketplace_0` | ✅ no TypeSpec fixes | edgemarketplace › Microsoft.EdgeMarketplace/EdgeMarketplace |
| `edgemarketplace_1` | ✅ no TypeSpec fixes | edgemarketplace › Microsoft.EdgeMarketplace/EdgeMarketplace |
| `edgeoperator_0` | ✅ no TypeSpec fixes | edgeoperator › Microsoft.EdgeOperator/ObservabilityConfiguration |
| `edgeoperator_1` | ✅ no TypeSpec fixes | edgeoperator › Microsoft.EdgeOperator/SystemConfiguration |
| `edgeoperator_2` | ✅ no TypeSpec fixes | edgeoperator › Microsoft.EdgeOperator/SystemReadiness |
| `edgeoperator_3` | ✅ no TypeSpec fixes | edgeoperator › Microsoft.EdgeOperator/ObservabilityConfiguration<br>edgeoperator › Microsoft.EdgeOperator/SystemConfiguration<br>edgeoperator › Microsoft.EdgeOperator/SystemReadiness |
| `edgeorder` | ✅ no TypeSpec fixes | edgeorder › Microsoft.EdgeOrder/EdgeOrder |
| `edgezones_0` | ✅ no TypeSpec fixes | edgezones › Microsoft.EdgeZones/EdgeZones |
| `edgezones_1` | ✅ no TypeSpec fixes | edgezones › Microsoft.EdgeZones/EdgeZones |
| `education` | 🔧 fixes needed | [education › Microsoft.Education/Education](specs/education__resource-manager__Microsoft.Education__Education.md) |
| `elastic_0` | ✅ no TypeSpec fixes | elastic › Microsoft.Elastic/Elastic |
| `elastic_1` | ✅ no TypeSpec fixes | elastic › Microsoft.Elastic/Elastic |
| `elasticsan` | 🔧 fixes needed | [elasticsan › Microsoft.ElasticSan/ElasticSan](specs/elasticsan__resource-manager__Microsoft.ElasticSan__ElasticSan.md) |
| `eventgrid` | 🔧 fixes needed | [eventgrid › Microsoft.EventGrid/EventGrid](specs/eventgrid__resource-manager__Microsoft.EventGrid__EventGrid.md) |
| `eventhub` | 🔧 fixes needed | [eventhub › Microsoft.EventHub/Eventhub](specs/eventhub__resource-manager__Microsoft.EventHub__Eventhub.md) |
| `ews_0` | ✅ no TypeSpec fixes | ews › Microsoft.SecretSyncController/SecretSyncController |
| `ews_1` | ✅ no TypeSpec fixes | ews › Microsoft.SecretSyncController/SecretSyncController |
| `extendedlocation` | ✅ no TypeSpec fixes | extendedlocation › Microsoft.ExtendedLocation/CustomLocations |
| `fabric` | ✅ no TypeSpec fixes | fabric › Microsoft.Fabric/Fabric |
| `fileshares` | ✅ no TypeSpec fixes | fileshares › Microsoft.FileShares/FileShares |
| `fist_0` | ✅ no TypeSpec fixes | fist › Microsoft.IoTFirmwareDefense/IoTFirmwareDefense |
| `fist_1` | ✅ no TypeSpec fixes | fist › Microsoft.IoTFirmwareDefense/IoTFirmwareDefense |
| `frontdoor` | 🔧 fixes needed | [frontdoor › Microsoft.Network/FrontDoor](specs/frontdoor__resource-manager__Microsoft.Network__FrontDoor.md) |
| `gcpconnector_0` | ✅ no TypeSpec fixes | gcpconnector › Microsoft.GcpConnector/BigQueryDataset |
| `gcpconnector_1` | ✅ no TypeSpec fixes | gcpconnector › Microsoft.GcpConnector/CloudFunction |
| `gcpconnector_2` | ✅ no TypeSpec fixes | gcpconnector › Microsoft.GcpConnector/ComputeInstance |
| `gcpconnector_3` | ✅ no TypeSpec fixes | gcpconnector › Microsoft.GcpConnector/ContainerClusters |
| `gcpconnector_4` | ✅ no TypeSpec fixes | gcpconnector › Microsoft.GcpConnector/GcpConnector |
| `gcpconnector_5` | ✅ no TypeSpec fixes | gcpconnector › Microsoft.GcpConnector/SQLAdminInstances |
| `gcpconnector_6` | ✅ no TypeSpec fixes | gcpconnector › Microsoft.GcpConnector/StorageBucket |
| `github-network_0` | ✅ no TypeSpec fixes | github-network › GitHub.Network/GitHubNetwork |
| `github-network_1` | ✅ no TypeSpec fixes | github-network › GitHub.Network/GitHubNetwork |
| `guestconfiguration_0` | 🔧 fixes needed | [guestconfiguration › Microsoft.GuestConfiguration/Assignments](specs/guestconfiguration__resource-manager__Microsoft.GuestConfiguration__Assignments.md) |
| `guestconfiguration_1` | ✅ no TypeSpec fixes | guestconfiguration › Microsoft.GuestConfiguration/Inventory |
| `guestconfiguration_2` | ✅ no TypeSpec fixes | guestconfiguration › Microsoft.GuestConfiguration/Inventory |
| `guestconfiguration_3` | ✅ no TypeSpec fixes | guestconfiguration › Microsoft.GuestConfiguration/Inventory |
| `hanaonazure` | ✅ no TypeSpec fixes | hanaonazure › Microsoft.HanaOnAzure/HanaOnAzure |
| `hardwaresecuritymodules` | ✅ no TypeSpec fixes | hardwaresecuritymodules › Microsoft.HardwareSecurityModules/HardwareSecurityModules |
| `hdinsight` | ✅ no TypeSpec fixes | hdinsight › Microsoft.HDInsight/HDInsight |
| `healthbot_0` | ✅ no TypeSpec fixes | healthbot › Microsoft.HealthBot/HealthBot |
| `healthbot_1` | ✅ no TypeSpec fixes | healthbot › Microsoft.HealthBot/HealthBot |
| `healthcareapis` | ✅ no TypeSpec fixes | healthcareapis › Microsoft.HealthcareApis/HealthcareApis |
| `healthdataaiservices_0` | ✅ no TypeSpec fixes | healthdataaiservices › Microsoft.HealthDataAIServices/HealthDataAIServices |
| `healthdataaiservices_1` | ✅ no TypeSpec fixes | healthdataaiservices › Microsoft.HealthDataAIServices/HealthDataAIServices |
| `help` | ✅ no TypeSpec fixes | help › Microsoft.Help/Help |
| `horizondb_0` | 🔧 fixes needed | [horizondb › Microsoft.HorizonDb/HorizonDb](specs/horizondb__resource-manager__Microsoft.HorizonDb__HorizonDb.md) |
| `horizondb_1` | 🔧 fixes needed | [horizondb › Microsoft.HorizonDb/HorizonDb](specs/horizondb__resource-manager__Microsoft.HorizonDb__HorizonDb.md) |
| `hybridaks_0` | ✅ no TypeSpec fixes | hybridaks › Microsoft.HybridContainerService/HybridContainerService |
| `hybridaks_1` | ✅ no TypeSpec fixes | hybridaks › Microsoft.HybridContainerService/HybridContainerService |
| `hybridcompute` | 🔧 fixes needed | [hybridcompute › Microsoft.HybridCompute/HybridCompute](specs/hybridcompute__resource-manager__Microsoft.HybridCompute__HybridCompute.md) |
| `hybridconnectivity_0` | ✅ no TypeSpec fixes | hybridconnectivity › Microsoft.HybridConnectivity/HybridConnectivity |
| `hybridconnectivity_1` | ✅ no TypeSpec fixes | hybridconnectivity › Microsoft.HybridConnectivity/HybridConnectivity |
| `hybridkubernetes_0` | ✅ no TypeSpec fixes | hybridkubernetes › Microsoft.Kubernetes/HybridKubernetes |
| `hybridkubernetes_1` | ✅ no TypeSpec fixes | hybridkubernetes › Microsoft.Kubernetes/HybridKubernetes |
| `imagebuilder` | ✅ no TypeSpec fixes | imagebuilder › Microsoft.VirtualMachineImages/ImageBuilder |
| `impact_0` | ✅ no TypeSpec fixes | impact › Microsoft.Impact/Impact |
| `impact_1` | ✅ no TypeSpec fixes | impact › Microsoft.Impact/Impact |
| `informatica_0` | ✅ no TypeSpec fixes | informatica › Informatica.DataManagement/Informatica |
| `informatica_1` | ✅ no TypeSpec fixes | informatica › Informatica.DataManagement/Informatica |
| `iothub` | 🔧 fixes needed | [iothub › Microsoft.Devices/IoTHub](specs/iothub__resource-manager__Microsoft.Devices__IoTHub.md) |
| `iotoperations_0` | ✅ no TypeSpec fixes | iotoperations › Microsoft.IoTOperations/IoTOperations |
| `iotoperations_1` | ✅ no TypeSpec fixes | iotoperations › Microsoft.IoTOperations/IoTOperations |
| `iotoperations_2` | ✅ no TypeSpec fixes | iotoperations › Microsoft.IoTOperations/IoTOperations |
| `iotoperationsdataprocessor_0` | ✅ no TypeSpec fixes | iotoperationsdataprocessor › Microsoft.IoTOperationsDataProcessor/IoTOperationsDataProcessor |
| `iotoperationsdataprocessor_1` | ✅ no TypeSpec fixes | iotoperationsdataprocessor › Microsoft.IoTOperationsDataProcessor/IoTOperationsDataProcessor |
| `iotoperationsmq_0` | ✅ no TypeSpec fixes | iotoperationsmq › Microsoft.IoTOperationsMQ/IoTOperationsMQ |
| `iotoperationsmq_1` | ✅ no TypeSpec fixes | iotoperationsmq › Microsoft.IoTOperationsMQ/IoTOperationsMQ |
| `iotoperationsorchestrator_0` | ✅ no TypeSpec fixes | iotoperationsorchestrator › Microsoft.IoTOperationsOrchestrator/IoTOperationsOrchestrator |
| `iotoperationsorchestrator_1` | ✅ no TypeSpec fixes | iotoperationsorchestrator › Microsoft.IoTOperationsOrchestrator/IoTOperationsOrchestrator |
| `keyvault` | 🔧 fixes needed | [keyvault › Microsoft.KeyVault/KeyVault](specs/keyvault__resource-manager__Microsoft.KeyVault__KeyVault.md) |
| `kubernetesconfiguration_0` | ✅ no TypeSpec fixes | kubernetesconfiguration › Microsoft.KubernetesConfiguration/extensions |
| `kubernetesconfiguration_1` | ✅ no TypeSpec fixes | kubernetesconfiguration › Microsoft.KubernetesConfiguration/extensionTypes |
| `kubernetesconfiguration_2` | ✅ no TypeSpec fixes | kubernetesconfiguration › Microsoft.KubernetesConfiguration/fluxConfigurations |
| `kubernetesconfiguration_3` | ✅ no TypeSpec fixes | kubernetesconfiguration › Microsoft.KubernetesConfiguration/kubernetesResources |
| `kubernetesconfiguration_5` | ✅ no TypeSpec fixes | kubernetesconfiguration › Microsoft.KubernetesConfiguration/operations |
| `kubernetesconfiguration_6` | ✅ no TypeSpec fixes | kubernetesconfiguration › Microsoft.KubernetesConfiguration/privateLinkScopes |
| `kubernetesconfiguration_7` | ✅ no TypeSpec fixes | kubernetesconfiguration › Microsoft.KubernetesConfiguration/upgradeAssessments |
| `kubernetesruntime_0` | ✅ no TypeSpec fixes | kubernetesruntime › Microsoft.KubernetesRuntime/KubernetesRuntime |
| `kubernetesruntime_1` | ✅ no TypeSpec fixes | kubernetesruntime › Microsoft.KubernetesRuntime/KubernetesRuntime |
| `liftrarize_0` | ✅ no TypeSpec fixes | liftrarize › ArizeAi.ObservabilityEval/ObservabilityEval |
| `liftrarize_1` | ✅ no TypeSpec fixes | liftrarize › ArizeAi.ObservabilityEval/ObservabilityEval |
| `liftrcommvault` | ✅ no TypeSpec fixes | liftrcommvault/Commvault.ContentStore.Management |
| `liftrhyperexecute_0` | ✅ no TypeSpec fixes | liftrhyperexecute › LambdaTest.HyperExecute/HyperExecute |
| `liftrhyperexecute_1` | ✅ no TypeSpec fixes | liftrhyperexecute › LambdaTest.HyperExecute/HyperExecute |
| `liftrmongodb_0` | ✅ no TypeSpec fixes | liftrmongodb › MongoDB.Atlas/MongoDBAtlas |
| `liftrmongodb_1` | ✅ no TypeSpec fixes | liftrmongodb › MongoDB.Atlas/MongoDBAtlas |
| `liftrpinecone_0` | ✅ no TypeSpec fixes | liftrpinecone › Pinecone.VectorDb/PineconeVectorDb |
| `liftrpinecone_1` | ✅ no TypeSpec fixes | liftrpinecone › Pinecone.VectorDb/PineconeVectorDb |
| `liftrqumulo_0` | 🔧 fixes needed | [liftrqumulo › Qumulo.Storage/QumuloStorage](specs/liftrqumulo__resource-manager__Qumulo.Storage__QumuloStorage.md) |
| `liftrqumulo_1` | 🔧 fixes needed | [liftrqumulo › Qumulo.Storage/QumuloStorage](specs/liftrqumulo__resource-manager__Qumulo.Storage__QumuloStorage.md) |
| `liftrweightsandbiases_0` | ✅ no TypeSpec fixes | liftrweightsandbiases › Microsoft.WeightsAndBiases/WeightsAndBiases |
| `liftrweightsandbiases_1` | ✅ no TypeSpec fixes | liftrweightsandbiases › Microsoft.WeightsAndBiases/WeightsAndBiases |
| `loadtestservice_0` | ✅ no TypeSpec fixes | loadtestservice › Microsoft.LoadTestService/loadtesting |
| `loadtestservice_1` | ✅ no TypeSpec fixes | loadtestservice › Microsoft.LoadTestService/playwright |
| `loadtestservice_2` | ✅ no TypeSpec fixes | loadtestservice › Microsoft.LoadTestService/loadtesting<br>loadtestservice › Microsoft.LoadTestService/playwright |
| `logic` | ✅ no TypeSpec fixes | logic › Microsoft.Logic/Logic |
| `machinelearningservices` | ✅ no TypeSpec fixes | machinelearningservices › Microsoft.MachineLearningServices/MachineLearningServices |
| `maintenance` | ✅ no TypeSpec fixes | maintenance › Microsoft.Maintenance/Maintenance |
| `managednetworkfabric_0` | ✅ no TypeSpec fixes | managednetworkfabric › Microsoft.ManagedNetworkFabric/ManagedNetworkFabric |
| `managednetworkfabric_1` | ✅ no TypeSpec fixes | managednetworkfabric › Microsoft.ManagedNetworkFabric/ManagedNetworkFabric |
| `managedoperations` | ✅ no TypeSpec fixes | managedoperations/ManagedOps.Management |
| `management_0` | 🔧 fixes needed | [management › Microsoft.Management/ManagementGroups](specs/management__resource-manager__Microsoft.Management__ManagementGroups.md) |
| `management_1` | ✅ no TypeSpec fixes | management › Microsoft.Management/ServiceGroups |
| `manufacturingplatform` | ✅ no TypeSpec fixes | manufacturingplatform/Manufacturingplatform.Management |
| `maps` | ✅ no TypeSpec fixes | maps › Microsoft.Maps/Maps |
| `marketplace` | 🔧 fixes needed | [marketplace › Microsoft.Marketplace/Marketplace](specs/marketplace__resource-manager__Microsoft.Marketplace__Marketplace.md) |
| `marketplacecatalog_2` | ✅ no TypeSpec fixes | marketplacecatalog › Microsoft.Marketplace/Products |
| `marketplacecatalog_3` | ✅ no TypeSpec fixes | marketplacecatalog › Microsoft.Marketplace/Reviews |
| `marketplacecatalog_5` | ✅ no TypeSpec fixes | marketplacecatalog › Microsoft.Marketplace/Skus |
| `migrate_0` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/AKSAssessments |
| `migrate_1` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/AssessmentProjects |
| `migrate_10` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/SqlAssessments |
| `migrate_11` | 🔧 fixes needed | [migrate › Microsoft.Migrate/Waves](specs/migrate__resource-manager__Microsoft.Migrate__Waves.md) |
| `migrate_12` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/WebAppAssessments |
| `migrate_13` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/WebAppCompoundAssessments |
| `migrate_14` | 🔧 fixes needed | [migrate › Microsoft.OffAzure/OffAzure](specs/migrate__resource-manager__Microsoft.OffAzure__OffAzure.md) |
| `migrate_2` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/AvsAssessments |
| `migrate_3` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/BusinessCases |
| `migrate_4` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/Collectors |
| `migrate_5` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/ContainerAppsAssessments |
| `migrate_6` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/HeterogenousAssessments |
| `migrate_7` | ✅ no TypeSpec fixes | migrate › Microsoft.Migrate/MachineAssessments |
| `mission_0` | ✅ no TypeSpec fixes | mission › Microsoft.Mission/Mission |
| `mission_1` | ✅ no TypeSpec fixes | mission › Microsoft.Mission/Mission |
| `mongocluster` | ✅ no TypeSpec fixes | mongocluster › Microsoft.DocumentDB/MongoCluster |
| `monitor_0` | ✅ no TypeSpec fixes | monitor › Microsoft.Insights/DataCollectionRuleConfigurationMetadata |
| `monitor_1` | 🔧 fixes needed | monitor › Microsoft.Insights/Insights/ActionGroupsApi<br>monitor › Microsoft.Insights/Insights/ActivityLogAlertsApi<br>monitor › Microsoft.Insights/Insights/ActivityLogsApi<br>monitor › Microsoft.Insights/Insights/AlertRulesIncidentsApi<br>monitor › Microsoft.Insights/Insights/AutoScaleApi<br>monitor › Microsoft.Insights/Insights/DataCollectionApi<br>monitor › Microsoft.Insights/Insights/DiagnosticsSettings<br>monitor › Microsoft.Insights/Insights/LogProfilesApi<br>monitor › Microsoft.Insights/Insights/MetricAlertApi<br>monitor › Microsoft.Insights/Insights/MetricBaselinesApi<br>monitor › Microsoft.Insights/Insights/MetricsApi<br>[monitor › Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](specs/monitor__resource-manager__Microsoft.Insights__Insights__NetworkSecurityPerimeterApi.md)<br>monitor › Microsoft.Insights/Insights/PrivateLinkScopesApi<br>monitor › Microsoft.Insights/Insights/ScheduledQueryRuleApi<br>monitor › Microsoft.Insights/Insights/ServiceDiagnosticsSettingsApi<br>monitor › Microsoft.Insights/Insights/TenantActionGroups<br>monitor › Microsoft.Insights/Insights/VmInsightsOnboarding |
| `monitoringservice_0` | ✅ no TypeSpec fixes | monitoringservice › Microsoft.Monitor/Accounts |
| `monitoringservice_1` | ✅ no TypeSpec fixes | monitoringservice › Microsoft.Monitor/Agents |
| `monitoringservice_2` | ✅ no TypeSpec fixes | monitoringservice › Microsoft.Monitor/PipelineGroups |
| `monitoringservice_3` | ✅ no TypeSpec fixes | monitoringservice › Microsoft.Monitor/Slis |
| `monitoringservice_4` | ✅ no TypeSpec fixes | monitoringservice › Microsoft.Monitor/Accounts<br>monitoringservice › Microsoft.Monitor/Agents<br>monitoringservice › Microsoft.Monitor/PipelineGroups<br>monitoringservice › Microsoft.Monitor/Slis |
| `msi` | ✅ no TypeSpec fixes | msi › Microsoft.ManagedIdentity/ManagedIdentity |
| `mysql_0` | ✅ no TypeSpec fixes | mysql › Microsoft.DBforMySQL/FlexibleServers |
| `napster` | ✅ no TypeSpec fixes | napster/Napster.CompanionAPI.Management |
| `netapp` | ✅ no TypeSpec fixes | netapp › Microsoft.NetApp/NetApp |
| `network` | 🔧 fixes needed | [network › Microsoft.Network/Network](specs/network__resource-manager__Microsoft.Network__Network.md) |
| `networkcloud_0` | ✅ no TypeSpec fixes | networkcloud › Microsoft.NetworkCloud/NetworkCloud |
| `networkcloud_1` | ✅ no TypeSpec fixes | networkcloud › Microsoft.NetworkCloud/NetworkCloud |
| `networkfunction` | ✅ no TypeSpec fixes | networkfunction › Microsoft.NetworkFunction/TrafficCollector |
| `networksecurity_0` | ✅ no TypeSpec fixes | networksecurity › Microsoft.NetworkSecurity/agentFabric |
| `networksecurity_1` | ✅ no TypeSpec fixes | networksecurity › Microsoft.NetworkSecurity/neuroShield |
| `networksecurity_2` | ✅ no TypeSpec fixes | networksecurity › Microsoft.NetworkSecurity/agentFabric<br>networksecurity › Microsoft.NetworkSecurity/neuroShield |
| `newrelic_0` | ✅ no TypeSpec fixes | newrelic › NewRelic.Observability/NewRelicObservability |
| `newrelic_1` | ✅ no TypeSpec fixes | newrelic › NewRelic.Observability/NewRelicObservability |
| `nginx_0` | ✅ no TypeSpec fixes | nginx › Nginx.NginxPlus/NginxPlus |
| `nginx_1` | ✅ no TypeSpec fixes | nginx › Nginx.NginxPlus/NginxPlus |
| `notificationhubs` | ✅ no TypeSpec fixes | notificationhubs › Microsoft.NotificationHubs/NotificationHubs |
| `onlineexperimentation_0` | ✅ no TypeSpec fixes | onlineexperimentation › Microsoft.OnlineExperimentation/OnlineExperimentation |
| `onlineexperimentation_1` | ✅ no TypeSpec fixes | onlineexperimentation › Microsoft.OnlineExperimentation/OnlineExperimentation |
| `operationalinsights` | 🔧 fixes needed | [operationalinsights › Microsoft.OperationalInsights/OperationalInsights](specs/operationalinsights__resource-manager__Microsoft.OperationalInsights__OperationalInsights.md) |
| `oracle_0` | ✅ no TypeSpec fixes | oracle › Oracle.Database/OracleDatabase |
| `oracle_1` | ✅ no TypeSpec fixes | oracle › Oracle.Database/OracleDatabase |
| `orbitalplanetarycomputer` | ✅ no TypeSpec fixes | orbitalplanetarycomputer/Orbital.Management |
| `paloaltonetworks_0` | ✅ no TypeSpec fixes | paloaltonetworks › PaloAltoNetworks.Cloudngfw/Cloudngfw |
| `paloaltonetworks_1` | ✅ no TypeSpec fixes | paloaltonetworks › PaloAltoNetworks.Cloudngfw/Cloudngfw |
| `peering` | 🔧 fixes needed | [peering › Microsoft.Peering/Peering](specs/peering__resource-manager__Microsoft.Peering__Peering.md) |
| `platformvalidation_0` | ✅ no TypeSpec fixes | platformvalidation › Microsoft.PlatformValidation/PlatformValidation |
| `platformvalidation_1` | ✅ no TypeSpec fixes | platformvalidation › Microsoft.PlatformValidation/PlatformValidation |
| `playwrighttesting` | ✅ no TypeSpec fixes | playwrighttesting/PlaywrightTesting.Management |
| `policyinsights` | ✅ no TypeSpec fixes | policyinsights › Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi<br>policyinsights › Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi |
| `portal` | ✅ no TypeSpec fixes | portal › Microsoft.Portal/Portal |
| `portalservices_0` | ✅ no TypeSpec fixes | portalservices › Microsoft.PortalServices/copilotSettings |
| `portalservices_1` | ✅ no TypeSpec fixes | portalservices › Microsoft.PortalServices/extensions |
| `portalservices_2` | ✅ no TypeSpec fixes | portalservices › Microsoft.PortalServices/copilotSettings<br>portalservices › Microsoft.PortalServices/extensions |
| `postgresql` | ✅ no TypeSpec fixes | postgresql › Microsoft.DBforPostgreSQL/PostgreSql |
| `postgresqlhsc` | ✅ no TypeSpec fixes | postgresqlhsc › Microsoft.DBforPostgreSQL/PostgresqlHsc |
| `powerbidedicated` | ✅ no TypeSpec fixes | powerbidedicated › Microsoft.PowerBIdedicated/PowerBIDedicated |
| `powerplatform` | ✅ no TypeSpec fixes | powerplatform › Microsoft.PowerPlatform/PowerPlatform |
| `privatedns` | 🔧 fixes needed | [privatedns › Microsoft.Network/PrivateDns](specs/privatedns__resource-manager__Microsoft.Network__PrivateDns.md) |
| `professionalservice` | ✅ no TypeSpec fixes | professionalservice › Microsoft.ProfessionalService/ProfessionalService |
| `programenrollment_0` | ✅ no TypeSpec fixes | programenrollment › Microsoft.ProgramEnrollment/ProgramEnrollment |
| `programenrollment_1` | ✅ no TypeSpec fixes | programenrollment › Microsoft.ProgramEnrollment/ProgramEnrollment |
| `programmableconnectivity` | ✅ no TypeSpec fixes | programmableconnectivity/ProgrammableConnectivity.Management |
| `providerhub_0` | ✅ no TypeSpec fixes | providerhub › Microsoft.ProviderHub/ProviderHub |
| `providerhub_1` | ✅ no TypeSpec fixes | providerhub › Microsoft.ProviderHub/ProviderHub |
| `purestorage_0` | 🔧 fixes needed | [purestorage › PureStorage.Block/PureStorageBlock](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md) |
| `purestorage_1` | 🔧 fixes needed | [purestorage › PureStorage.Block/PureStorageBlock](specs/purestorage__resource-manager__PureStorage.Block__PureStorageBlock.md) |
| `purview` | ✅ no TypeSpec fixes | purview › Microsoft.Purview/Purview |
| `purviewpolicy` | ✅ no TypeSpec fixes | purviewpolicy › Microsoft.Purview/PurviewPolicy |
| `quantum_0` | ✅ no TypeSpec fixes | quantum › Microsoft.Quantum/Quantum |
| `quantum_1` | ✅ no TypeSpec fixes | quantum › Microsoft.Quantum/Quantum |
| `quota` | ✅ no TypeSpec fixes | quota › Microsoft.Quota/Quota |
| `recoveryservices` | 🔧 fixes needed | [recoveryservices › Microsoft.RecoveryServices/RecoveryServices](specs/recoveryservices__resource-manager__Microsoft.RecoveryServices__RecoveryServices.md) |
| `recoveryservicesbackup` | 🔧 fixes needed | [recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup](specs/recoveryservicesbackup__resource-manager__Microsoft.RecoveryServices__RecoveryServicesBackup.md) |
| `recoveryservicesdatareplication` | 🔧 fixes needed | [recoveryservicesdatareplication › Microsoft.DataReplication/DataReplication](specs/recoveryservicesdatareplication__resource-manager__Microsoft.DataReplication__DataReplication.md) |
| `recoveryservicessiterecovery` | ✅ no TypeSpec fixes | recoveryservicessiterecovery › Microsoft.RecoveryServices/SiteRecovery |
| `redhatopenshift_0` | ✅ no TypeSpec fixes | redhatopenshift › Microsoft.RedHatOpenShift/hcpopenshiftclusters |
| `redhatopenshift_1` | ✅ no TypeSpec fixes | redhatopenshift › Microsoft.RedHatOpenShift/OpenShiftClusters |
| `redis` | ✅ no TypeSpec fixes | redis › Microsoft.Cache/Redis |
| `redisenterprise` | ✅ no TypeSpec fixes | redisenterprise › Microsoft.Cache/RedisEnterprise |
| `relationships_0` | ✅ no TypeSpec fixes | relationships › Microsoft.Relationships/Relationships |
| `relationships_1` | ✅ no TypeSpec fixes | relationships › Microsoft.Relationships/Relationships |
| `relay` | ✅ no TypeSpec fixes | relay › Microsoft.Relay/Relay |
| `reservations` | 🔧 fixes needed | [reservations › Microsoft.Capacity/Reservations/Quota](specs/reservations__resource-manager__Microsoft.Capacity__Reservations__Quota.md)<br>reservations › Microsoft.Capacity/Reservations/Reservations |
| `resourceconnector` | ✅ no TypeSpec fixes | resourceconnector › Microsoft.ResourceConnector/ResourceConnector |
| `resourcegraph` | 🔧 fixes needed | [resourcegraph › Microsoft.ResourceGraph/ResourceGraph/GraphQueryApi](specs/resourcegraph__resource-manager__Microsoft.ResourceGraph__ResourceGraph__GraphQueryApi.md)<br>resourcegraph › Microsoft.ResourceGraph/ResourceGraph/OnboardingApi<br>resourcegraph › Microsoft.ResourceGraph/ResourceGraph/ResourceChanges<br>[resourcegraph › Microsoft.ResourceGraph/ResourceGraph/ResourceGraphApi](specs/resourcegraph__resource-manager__Microsoft.ResourceGraph__ResourceGraph__ResourceGraphApi.md)<br>resourcegraph › Microsoft.ResourceGraph/ResourceGraph/ResourceHistory |
| `resourcehealth` | ✅ no TypeSpec fixes | resourcehealth › Microsoft.ResourceHealth/ResourceHealth |
| `resources_1` | ✅ no TypeSpec fixes | resources › Microsoft.Authorization/policy |
| `resources_11` | 🔧 fixes needed | [resources › Microsoft.Resources/resources](specs/resources__resource-manager__Microsoft.Resources__resources.md) |
| `resources_12` | ✅ no TypeSpec fixes | resources › Microsoft.Resources/resourceValidator |
| `resources_14` | 🔧 fixes needed | [resources › Microsoft.Resources/subscriptions](specs/resources__resource-manager__Microsoft.Resources__subscriptions.md) |
| `resources_4` | ✅ no TypeSpec fixes | resources › Microsoft.Resources/bicep |
| `resources_6` | ✅ no TypeSpec fixes | resources › Microsoft.Resources/databoundaries |
| `resources_7` | 🔧 fixes needed | [resources › Microsoft.Resources/deployments](specs/resources__resource-manager__Microsoft.Resources__deployments.md) |
| `resources_8` | 🔧 fixes needed | [resources › Microsoft.Resources/deploymentScripts](specs/resources__resource-manager__Microsoft.Resources__deploymentScripts.md) |
| `resources_9` | 🔧 fixes needed | [resources › Microsoft.Resources/deploymentStacks](specs/resources__resource-manager__Microsoft.Resources__deploymentStacks.md) |
| `saas` | ✅ no TypeSpec fixes | saas › Microsoft.SaaS/Saas |
| `scvmm_0` | ✅ no TypeSpec fixes | scvmm › Microsoft.ScVmm/ScVmm |
| `scvmm_1` | ✅ no TypeSpec fixes | scvmm › Microsoft.ScVmm/ScVmm |
| `search` | ✅ no TypeSpec fixes | search › Microsoft.Search/Search |
| `security` | 🔧 fixes needed | [security › Microsoft.Security/Security/AlertsAPI](specs/security__resource-manager__Microsoft.Security__Security__AlertsAPI.md)<br>security › Microsoft.Security/Security/AlertsSuppressionRulesAPI<br>security › Microsoft.Security/Security/ApiCollectionsAPI<br>security › Microsoft.Security/Security/ApplicationsAPI<br>security › Microsoft.Security/Security/AssessmentAPI<br>[security › Microsoft.Security/Security/ATPSettingsAPI](specs/security__resource-manager__Microsoft.Security__Security__ATPSettingsAPI.md)<br>security › Microsoft.Security/Security/AutomationsAPI<br>security › Microsoft.Security/Security/BatchPricingsAPI<br>security › Microsoft.Security/Security/ComplianceResultsAPI<br>security › Microsoft.Security/Security/DataScannersAPI<br>[security › Microsoft.Security/Security/DefenderForStorageAPI](specs/security__resource-manager__Microsoft.Security__Security__DefenderForStorageAPI.md)<br>security › Microsoft.Security/Security/GovernanceAPI<br>security › Microsoft.Security/Security/HealthReportsAPI<br>security › Microsoft.Security/Security/IoTSecurityAPI<br>security › Microsoft.Security/Security/LegacySettingsAPI<br>security › Microsoft.Security/Security/LocationsAPI<br>security › Microsoft.Security/Security/MdeOnboardingAPI<br>security › Microsoft.Security/Security/OperationsAPI<br>security › Microsoft.Security/Security/PricingsAPI<br>security › Microsoft.Security/Security/PrivateLinksAPI<br>security › Microsoft.Security/Security/RegulatoryComplianceAPI<br>security › Microsoft.Security/Security/SecureScoreAPI<br>security › Microsoft.Security/Security/SecurityConnectorsAPI<br>security › Microsoft.Security/Security/SecurityConnectorsDevOpsAPI<br>[security › Microsoft.Security/Security/SecurityOperatorsAPI](specs/security__resource-manager__Microsoft.Security__Security__SecurityOperatorsAPI.md)<br>[security › Microsoft.Security/Security/SecuritySolutionsAPI](specs/security__resource-manager__Microsoft.Security__Security__SecuritySolutionsAPI.md)<br>security › Microsoft.Security/Security/SecurityStandardsAPI<br>security › Microsoft.Security/Security/SensitivitySettingsAPI<br>[security › Microsoft.Security/Security/ServerVulnerabilityAssessmentsSettingsAPI](specs/security__resource-manager__Microsoft.Security__Security__ServerVulnerabilityAssessmentsSettingsAPI.md)<br>security › Microsoft.Security/Security/ServiceEntitlementsAPI<br>security › Microsoft.Security/Security/ServiceEntitlementSettingsAPI<br>[security › Microsoft.Security/Security/SettingsAPI](specs/security__resource-manager__Microsoft.Security__Security__SettingsAPI.md)<br>[security › Microsoft.Security/Security/SqlVulnerabilityAssessmentsAPI](specs/security__resource-manager__Microsoft.Security__Security__SqlVulnerabilityAssessmentsAPI.md)<br>security › Microsoft.Security/Security/StandardsAPI<br>[security › Microsoft.Security/Security/SubAssessmentsAPI](specs/security__resource-manager__Microsoft.Security__Security__SubAssessmentsAPI.md)<br>[security › Microsoft.Security/Security/TasksAPI](specs/security__resource-manager__Microsoft.Security__Security__TasksAPI.md) |
| `securityinsights` | 🔧 fixes needed | [securityinsights › Microsoft.SecurityInsights/SecurityInsights](specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md) |
| `serialconsole` | ✅ no TypeSpec fixes | serialconsole › Microsoft.SerialConsole/SerialConsole |
| `servicebus` | ✅ no TypeSpec fixes | servicebus › Microsoft.ServiceBus/ServiceBus |
| `servicefabric` | ✅ no TypeSpec fixes | servicefabric › Microsoft.ServiceFabric/ServiceFabric |
| `servicefabricmanagedclusters` | ✅ no TypeSpec fixes | servicefabricmanagedclusters › Microsoft.ServiceFabric/ServiceFabricManagedClusters |
| `servicelinker_0` | ✅ no TypeSpec fixes | servicelinker › Microsoft.ServiceLinker/ServiceLinker |
| `servicelinker_1` | ✅ no TypeSpec fixes | servicelinker › Microsoft.ServiceLinker/ServiceLinker |
| `servicenetworking` | ✅ no TypeSpec fixes | servicenetworking › Microsoft.ServiceNetworking/ServiceNetworking |
| `signalr` | ✅ no TypeSpec fixes | signalr › Microsoft.SignalRService/SignalRService |
| `solutions_0` | 🔧 fixes needed | [solutions › Microsoft.Solutions/Solutions](specs/solutions__resource-manager__Microsoft.Solutions__Solutions.md) |
| `solutions_1` | 🔧 fixes needed | [solutions › Microsoft.Solutions/Solutions](specs/solutions__resource-manager__Microsoft.Solutions__Solutions.md) |
| `sovereign_0` | ✅ no TypeSpec fixes | sovereign › Microsoft.Sovereign/Sovereign |
| `sovereign_1` | ✅ no TypeSpec fixes | sovereign › Microsoft.Sovereign/Sovereign |
| `sphere_1` | ✅ no TypeSpec fixes | sphere › Microsoft.AzureSphere/AzureSphere |
| `splitio` | ✅ no TypeSpec fixes | splitio/SplitIO.Experimentation.Management |
| `sql_1` | 🔧 fixes needed | [sql › Microsoft.Sql/SQL](specs/sql__resource-manager__Microsoft.Sql__SQL.md) |
| `sqlvirtualmachine` | ✅ no TypeSpec fixes | sqlvirtualmachine › Microsoft.SqlVirtualMachine/SqlVirtualMachine |
| `standbypool_0` | ✅ no TypeSpec fixes | standbypool › Microsoft.StandbyPool/StandbyPool |
| `standbypool_1` | ✅ no TypeSpec fixes | standbypool › Microsoft.StandbyPool/StandbyPool |
| `storage_0` | ✅ no TypeSpec fixes | storage › Microsoft.Storage/Storage |
| `storage_1` | ✅ no TypeSpec fixes | storage › Microsoft.Storage/Storage |
| `storageactions_0` | ✅ no TypeSpec fixes | storageactions › Microsoft.StorageActions/StorageActions |
| `storageactions_1` | ✅ no TypeSpec fixes | storageactions › Microsoft.StorageActions/StorageActions |
| `storagecache` | 🔧 fixes needed | [storagecache › Microsoft.StorageCache/StorageCache](specs/storagecache__resource-manager__Microsoft.StorageCache__StorageCache.md) |
| `storagediscovery_0` | ✅ no TypeSpec fixes | storagediscovery › Microsoft.StorageDiscovery/StorageDiscovery |
| `storagediscovery_1` | ✅ no TypeSpec fixes | storagediscovery › Microsoft.StorageDiscovery/StorageDiscovery |
| `storagemover_0` | ✅ no TypeSpec fixes | storagemover › Microsoft.StorageMover/StorageMover |
| `storagemover_1` | ✅ no TypeSpec fixes | storagemover › Microsoft.StorageMover/StorageMover |
| `storagesync` | 🔧 fixes needed | [storagesync › Microsoft.StorageSync/StorageSync](specs/storagesync__resource-manager__Microsoft.StorageSync__StorageSync.md) |
| `subscription` | 🔧 fixes needed | [subscription › Microsoft.Subscription/Subscription](specs/subscription__resource-manager__Microsoft.Subscription__Subscription.md) |
| `support` | ✅ no TypeSpec fixes | support › Microsoft.Support/Support |
| `terraform` | ✅ no TypeSpec fixes | terraform › Microsoft.AzureTerraform/AzureTerraform |
| `terraform_0` | ✅ no TypeSpec fixes | terraform › Microsoft.AzureTerraform/AzureTerraform |
| `terraform_1` | ✅ no TypeSpec fixes | terraform › Microsoft.AzureTerraform/AzureTerraform |
| `trafficmanager` | 🔧 fixes needed | [trafficmanager › Microsoft.Network/TrafficManager](specs/trafficmanager__resource-manager__Microsoft.Network__TrafficManager.md) |
| `verifiedid_0` | ✅ no TypeSpec fixes | verifiedid › Microsoft.VerifiedId/VerifiedId |
| `verifiedid_1` | ✅ no TypeSpec fixes | verifiedid › Microsoft.VerifiedId/VerifiedId |
| `vmware` | 🔧 fixes needed | [vmware › Microsoft.AVS/AVS](specs/vmware__resource-manager__Microsoft.AVS__AVS.md) |
| `web` | 🔧 fixes needed | [web › Microsoft.Web/AppService](specs/web__resource-manager__Microsoft.Web__AppService.md) |
| `webpubsub` | ✅ no TypeSpec fixes | webpubsub › Microsoft.SignalRService/SignalRService |
| `widget_0` | ✅ no TypeSpec fixes | widget › Microsoft.Widget/Widget |
| `widget_1` | ✅ no TypeSpec fixes | widget › Microsoft.Widget/Widget |
| `workloads_1` | ✅ no TypeSpec fixes | workloads › Microsoft.Workloads/monitors |
| `workloads_2` | ✅ no TypeSpec fixes | workloads › Microsoft.Workloads/SAPDiscoverySites |
| `workloads_3` | 🔧 fixes needed | [workloads › Microsoft.Workloads/SAPVirtualInstance](specs/workloads__resource-manager__Microsoft.Workloads__SAPVirtualInstance.md) |
| `workloads_5` | 🔧 fixes needed | workloads › Microsoft.Workloads/monitors<br>workloads › Microsoft.Workloads/SAPDiscoverySites<br>[workloads › Microsoft.Workloads/SAPVirtualInstance](specs/workloads__resource-manager__Microsoft.Workloads__SAPVirtualInstance.md) |
