# model-as-resource: summary

[Full report](README.md) · [manifest](manifest.json) · rule source [`3abf43345`](https://github.com/markcowl/typespec-azure/blob/3abf43345f3a2c8316249f81e018aea06473ea3f/packages/typespec-azure-resource-manager/src/rules/model-as-resource.md) · specs [`9dbb58b1e5`](https://github.com/Azure/azure-rest-api-specs/tree/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f)

The rule reported **496 findings in 106 specs**. 371 of 380 ARM specs were compiled (0 failed, 0 timed out, 9 client-only skipped). 0 diagnostics had unexpected wording.

## Findings by suggested decorator

| Decorator | Findings |
| --- | ---: |
| `@armResourceRead` | 32 |
| `@armResourceList` | 393 |
| `@armResourceCreateOrUpdate` | 24 |
| `@armResourceUpdate` | 10 |
| `@armResourceDelete` | 37 |

## How to fix

Each finding is a GET/PUT/PATCH/DELETE operation declared as an action (for example
`ArmResourceActionSync` with a verb override, or `@action`) or as an unregistered operation, whose route
and response look like a resource operation. Fixes are conditional: confirm the intended API first.

1. **It is a resource.** Model it as one: a model that `is ProxyResource<Props>` (or `TrackedResource`)
   with `...ResourceNameParameter<T>` and the right `@parentResource`, then replace the operation with the
   standard template the diagnostic names (`ArmResourceRead`, `ArmResourceListByParent`,
   `ArmResourceCreateOrReplaceSync/Async`, `ArmCustomPatchSync/Async`, `ArmResourceDeleteSync/...`) or
   decorate it with the named `@armResource*` decorator against that model.
2. **Keep the wire contract.** The route, verb, parameters, status codes and body schemas must not change.
   Use the resource's existing name and type segments; use `Legacy` templates or
   `@@clientName` / `@@Legacy.*` customizations where the standard template would change output.
   Compile and diff the generated OpenAPI before and after.
3. **It is genuinely not a resource.** Keep it, and suppress the diagnostic on the operation with a
   justification (`#suppress "@azure-tools/typespec-azure-resource-manager/model-as-resource" "..."`).

`Unmatched` correlation means no resolved resource contains the operation (typical for an unregistered
resource); it is not a parsing failure.

## Coverage of the Bicep-parity rule gap

21 of 31 operations listed in the Bicep-parity [rule gap](https://github.com/markcowl/azure-rest-api-specs/blob/bicep-parity-report/Report_20261208_arm-bicep-parity/lint-correlation.md#rule-gap-unregistered-resources-poro-does-not-flag-23) are flagged.

| Operation | Result |
| --- | --- |
| `GET` `gatewayApiListByService` | [MAR-17A2675CD8C4FE58](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261211_model-as-resource/README.md#mar-17a2675cd8c4fe58) `@armResourceList` |
| `PUT` `gatewayApiCreateOrUpdate` | [MAR-4760F912944ADCFC](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261211_model-as-resource/README.md#mar-4760f912944adcfc) `@armResourceCreateOrUpdate` |
| `GET` `notificationRecipientEmailListByNotification` | [MAR-69E1501F4D02EAE1](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261211_model-as-resource/README.md#mar-69e1501f4d02eae1) `@armResourceList` |
| `PUT` `notificationRecipientEmailCreateOrUpdate` | [MAR-C721BAFEEF39B506](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261211_model-as-resource/README.md#mar-c721bafeef39b506) `@armResourceCreateOrUpdate` |
| `GET` `listByNotification` | [MAR-97CAB01F6AE78B51](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261211_model-as-resource/README.md#mar-97cab01f6ae78b51) `@armResourceList` |
| `PUT` `notificationRecipientUserCreateOrUpdate` | [MAR-D27070DDA689E384](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261211_model-as-resource/README.md#mar-d27070dda689e384) `@armResourceCreateOrUpdate` |
| `GET` `getContent` | not flagged: route ends in a static singleton segment, not a {name} or collection |
| `PUT` `replaceContent` | not flagged: route ends in a static singleton segment, not a {name} or collection |
| `GET` `runbookDraftGet` | not flagged: route ends in a static singleton segment, not a {name} or collection |
| `PUT` `create` | not flagged: route ends in a static singleton segment, not a {name} or collection |
| `GET` `testJobGet` | not flagged: route ends in a static singleton segment, not a {name} or collection |
| `GET` `list` | [MAR-571170832F78E8AC](../../../specification/confluent/resource-manager/Microsoft.Confluent/Confluent/Report_20261211_model-as-resource/README.md#mar-571170832f78e8ac) `@armResourceList` |
| `PUT` `create` | not flagged: route ends in a static singleton segment, not a {name} or collection |
| `GET` `list` | [MAR-7BAEA408FF7EBF4C](../../../specification/datadog/resource-manager/Microsoft.Datadog/Datadog/Report_20261211_model-as-resource/README.md#mar-7baea408ff7ebf4c) `@armResourceList` |
| `PUT` `createOrUpdate` | not flagged: route ends in a static singleton segment, not a {name} or collection |
| `PUT` `updateAccessPolicy` | [MAR-D0EF08BB2D789131](../../../specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Report_20261211_model-as-resource/README.md#mar-d0ef08bb2d789131) `@armResourceCreateOrUpdate` |
| `GET` `getVirtualMachineScaleSetNetworkInterface` | [MAR-4B858DC8668D8106](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-4b858dc8668d8106) `@armResourceRead` |
| `GET` `listVirtualMachineScaleSetVMNetworkInterfaces` | [MAR-620C4D09F1DE00D2](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-620c4d09f1de00d2) `@armResourceList` |
| `GET` `getVirtualMachineScaleSetIpConfiguration` | [MAR-B1D6F7ACF3ACB3B7](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-b1d6f7acf3acb3b7) `@armResourceRead` |
| `GET` `listVirtualMachineScaleSetIpConfigurations` | [MAR-AD93F520C301E46D](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-ad93f520c301e46d) `@armResourceList` |
| `GET` `getVirtualMachineScaleSetPublicIPAddress` | [MAR-4F9607C55D335EBD](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-4f9607c55d335ebd) `@armResourceRead` |
| `GET` `listVirtualMachineScaleSetVMPublicIPAddresses` | [MAR-12BBDD73471EE88F](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-12bbdd73471ee88f) `@armResourceList` |
| `PUT` `expressRouteConnectionsCreateOrUpdate` | [MAR-EA109DFE55DCAC48](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-ea109dfe55dcac48) `@armResourceCreateOrUpdate` |
| `GET` `expressRouteConnectionsGet` | [MAR-340BBCD359B834B9](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-340bbcd359b834b9) `@armResourceRead` |
| `GET` `list` | not flagged: list items lack a `type` property, so the response is not a resource page |
| `PUT` `networkVirtualApplianceConnectionsCreateOrUpdate` | [MAR-F15CF4A8BABDF394](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-f15cf4a8babdf394) `@armResourceCreateOrUpdate` |
| `GET` `networkVirtualApplianceConnectionsGet` | [MAR-B155D536F05DF847](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-b155d536f05df847) `@armResourceRead` |
| `GET` `networkVirtualApplianceConnectionsList` | not flagged: list items lack a `type` property, so the response is not a resource page |
| `PUT` `create` | [MAR-1C8E7A20B1E60CEA](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-1c8e7a20b1e60cea) `@armResourceCreateOrUpdate` |
| `GET` `packetCapturesGet` | [MAR-19AD520190ACBA3B](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md#mar-19ad520190acba3b) `@armResourceRead` |
| `GET` `packetCapturesList` | not flagged: list items lack a `type` property, so the response is not a resource page |

## Affected specs

Each link opens the spec's findings with source links, HTTP route, evidence and recommendation.

| Spec | Findings | Read | List | Create | Update | Delete |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [`network/resource-manager/Microsoft.Network/Network`](../../../specification/network/resource-manager/Microsoft.Network/Network/Report_20261211_model-as-resource/README.md) | 63 | 14 | 30 | 9 | 1 | 9 |
| [`web/resource-manager/Microsoft.Web/AppService`](../../../specification/web/resource-manager/Microsoft.Web/AppService/Report_20261211_model-as-resource/README.md) | 47 | 3 | 40 | 1 | 1 | 2 |
| [`sql/resource-manager/Microsoft.Sql/SQL`](../../../specification/sql/resource-manager/Microsoft.Sql/SQL/Report_20261211_model-as-resource/README.md) | 38 | 0 | 37 | 1 | 0 | 0 |
| [`apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement`](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261211_model-as-resource/README.md) | 32 | 2 | 16 | 3 | 2 | 9 |
| [`cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB`](../../../specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/Report_20261211_model-as-resource/README.md) | 27 | 3 | 16 | 2 | 0 | 6 |
| [`billing/resource-manager/Microsoft.Billing/Billing`](../../../specification/billing/resource-manager/Microsoft.Billing/Billing/Report_20261211_model-as-resource/README.md) | 19 | 0 | 19 | 0 | 0 | 0 |
| [`consumption/resource-manager/Microsoft.Consumption/Consumption`](../../../specification/consumption/resource-manager/Microsoft.Consumption/Consumption/Report_20261211_model-as-resource/README.md) | 17 | 0 | 17 | 0 | 0 | 0 |
| [`recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery`](../../../specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery/Report_20261211_model-as-resource/README.md) | 13 | 0 | 13 | 0 | 0 | 0 |
| [`applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/Report_20261211_model-as-resource/README.md) | 9 | 2 | 0 | 2 | 1 | 4 |
| [`security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI`](../../../specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/Report_20261211_model-as-resource/README.md) | 9 | 0 | 9 | 0 | 0 | 0 |
| [`cost-management/resource-manager/Microsoft.CostManagement/CostManagement`](../../../specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/Report_20261211_model-as-resource/README.md) | 8 | 1 | 7 | 0 | 0 | 0 |
| [`authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview`](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/Report_20261211_model-as-resource/README.md) | 7 | 0 | 7 | 0 | 0 | 0 |
| [`billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits`](../../../specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/Report_20261211_model-as-resource/README.md) | 7 | 0 | 7 | 0 | 0 | 0 |
| [`eventgrid/resource-manager/Microsoft.EventGrid/EventGrid`](../../../specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/Report_20261211_model-as-resource/README.md) | 7 | 0 | 7 | 0 | 0 | 0 |
| [`recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup`](../../../specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/Report_20261211_model-as-resource/README.md) | 7 | 0 | 7 | 0 | 0 | 0 |
| [`app/resource-manager/Microsoft.App/ContainerApps`](../../../specification/app/resource-manager/Microsoft.App/ContainerApps/Report_20261211_model-as-resource/README.md) | 6 | 0 | 6 | 0 | 0 | 0 |
| [`cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices`](../../../specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Report_20261211_model-as-resource/README.md) | 6 | 0 | 6 | 0 | 0 | 0 |
| [`desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization`](../../../specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/Report_20261211_model-as-resource/README.md) | 6 | 0 | 6 | 0 | 0 | 0 |
| [`healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis`](../../../specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/Report_20261211_model-as-resource/README.md) | 6 | 0 | 0 | 0 | 3 | 3 |
| [`peering/resource-manager/Microsoft.Peering/Peering`](../../../specification/peering/resource-manager/Microsoft.Peering/Peering/Report_20261211_model-as-resource/README.md) | 6 | 0 | 6 | 0 | 0 | 0 |
| [`resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth`](../../../specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/Report_20261211_model-as-resource/README.md) | 6 | 0 | 6 | 0 | 0 | 0 |
| [`advisor/resource-manager/Microsoft.Advisor/Advisor`](../../../specification/advisor/resource-manager/Microsoft.Advisor/Advisor/Report_20261211_model-as-resource/README.md) | 5 | 0 | 3 | 2 | 0 | 0 |
| [`keyvault/resource-manager/Microsoft.KeyVault/KeyVault`](../../../specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Report_20261211_model-as-resource/README.md) | 5 | 0 | 4 | 1 | 0 | 0 |
| [`applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/Report_20261211_model-as-resource/README.md) | 4 | 1 | 0 | 1 | 1 | 1 |
| [`authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess`](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/Report_20261211_model-as-resource/README.md) | 4 | 1 | 1 | 1 | 0 | 1 |
| [`automation/resource-manager/Microsoft.Automation/Automation`](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261211_model-as-resource/README.md) | 4 | 0 | 4 | 0 | 0 | 0 |
| [`machinelearningservices/resource-manager/Microsoft.MachineLearningServices/MachineLearningServices`](../../../specification/machinelearningservices/resource-manager/Microsoft.MachineLearningServices/MachineLearningServices/Report_20261211_model-as-resource/README.md) | 4 | 0 | 4 | 0 | 0 | 0 |
| [`security/resource-manager/Microsoft.Security/Security/SecureScoreAPI`](../../../specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/Report_20261211_model-as-resource/README.md) | 4 | 0 | 4 | 0 | 0 | 0 |
| [`servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters`](../../../specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/Report_20261211_model-as-resource/README.md) | 4 | 3 | 1 | 0 | 0 | 0 |
| [`storage/resource-manager/Microsoft.Storage/Storage`](../../../specification/storage/resource-manager/Microsoft.Storage/Storage/Report_20261211_model-as-resource/README.md) | 4 | 0 | 4 | 0 | 0 | 0 |
| [`apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway`](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/Report_20261211_model-as-resource/README.md) | 3 | 1 | 2 | 0 | 0 | 0 |
| [`datafactory/resource-manager/Microsoft.DataFactory/DataFactory`](../../../specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Report_20261211_model-as-resource/README.md) | 3 | 0 | 1 | 0 | 1 | 1 |
| [`management/resource-manager/Microsoft.Management/ManagementGroups`](../../../specification/management/resource-manager/Microsoft.Management/ManagementGroups/Report_20261211_model-as-resource/README.md) | 3 | 0 | 3 | 0 | 0 | 0 |
| [`monitor/resource-manager/Microsoft.Insights/Insights/MetricsApi`](../../../specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricsApi/Report_20261211_model-as-resource/README.md) | 3 | 0 | 3 | 0 | 0 | 0 |
| [`netapp/resource-manager/Microsoft.NetApp/NetApp`](../../../specification/netapp/resource-manager/Microsoft.NetApp/NetApp/Report_20261211_model-as-resource/README.md) | 3 | 0 | 3 | 0 | 0 | 0 |
| [`newrelic/resource-manager/NewRelic.Observability/NewRelicObservability`](../../../specification/newrelic/resource-manager/NewRelic.Observability/NewRelicObservability/Report_20261211_model-as-resource/README.md) | 3 | 0 | 3 | 0 | 0 | 0 |
| [`postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql`](../../../specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Report_20261211_model-as-resource/README.md) | 3 | 0 | 3 | 0 | 0 | 0 |
| [`alertsmanagement/resource-manager/Microsoft.AlertsManagement/AlertRuleRecommendations`](../../../specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/AlertRuleRecommendations/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`attestation/resource-manager/Microsoft.Attestation/Attestation`](../../../specification/attestation/resource-manager/Microsoft.Attestation/Attestation/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`azurefleet/resource-manager/Microsoft.AzureFleet/AzureFleet`](../../../specification/azurefleet/resource-manager/Microsoft.AzureFleet/AzureFleet/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`cdn/resource-manager/Microsoft.Cdn/Cdn`](../../../specification/cdn/resource-manager/Microsoft.Cdn/Cdn/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`compute/resource-manager/Microsoft.Compute/Compute/Compute`](../../../specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance`](../../../specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`datamigration/resource-manager/Microsoft.DataMigration/DataMigration`](../../../specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`dns/resource-manager/Microsoft.Network/Dns`](../../../specification/dns/resource-manager/Microsoft.Network/Dns/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`edgeorder/resource-manager/Microsoft.EdgeOrder/EdgeOrder`](../../../specification/edgeorder/resource-manager/Microsoft.EdgeOrder/EdgeOrder/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`frontdoor/resource-manager/Microsoft.Network/FrontDoor`](../../../specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`hardwaresecuritymodules/resource-manager/Microsoft.HardwareSecurityModules/HardwareSecurityModules`](../../../specification/hardwaresecuritymodules/resource-manager/Microsoft.HardwareSecurityModules/HardwareSecurityModules/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`maintenance/resource-manager/Microsoft.Maintenance/Maintenance`](../../../specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`migrate/resource-manager/Microsoft.OffAzure/OffAzure`](../../../specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi`](../../../specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers`](../../../specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield`](../../../specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights`](../../../specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations`](../../../specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`search/resource-manager/Microsoft.Search/Search`](../../../specification/search/resource-manager/Microsoft.Search/Search/Report_20261211_model-as-resource/README.md) | 2 | 0 | 1 | 0 | 0 | 1 |
| [`security/resource-manager/Microsoft.Security/Security/AlertsAPI`](../../../specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights`](../../../specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Report_20261211_model-as-resource/README.md) | 2 | 0 | 1 | 1 | 0 | 0 |
| [`servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric`](../../../specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/Report_20261211_model-as-resource/README.md) | 2 | 0 | 2 | 0 | 0 | 0 |
| [`alertsmanagement/resource-manager/Microsoft.AlertsManagement/AlertsManagement`](../../../specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/AlertsManagement/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/DeletedWorkbookApi`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/DeletedWorkbookApi/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`authorization/resource-manager/Microsoft.Authorization/Authorization/Authorization`](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/Authorization/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`authorization/resource-manager/Microsoft.Authorization/Authorization/ClassicAdmin`](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ClassicAdmin/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`azure-kusto/resource-manager/Microsoft.Kusto/Kusto`](../../../specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI`](../../../specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`botservice/resource-manager/Microsoft.BotService/BotService`](../../../specification/botservice/resource-manager/Microsoft.BotService/BotService/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`chaos/resource-manager/Microsoft.Chaos/Chaos`](../../../specification/chaos/resource-manager/Microsoft.Chaos/Chaos/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`commerce/resource-manager/Microsoft.Commerce/Commerce`](../../../specification/commerce/resource-manager/Microsoft.Commerce/Commerce/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`compute/resource-manager/Microsoft.Compute/Compute/ComputeDisk`](../../../specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeDisk/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery`](../../../specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule`](../../../specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`confluent/resource-manager/Microsoft.Confluent/Confluent`](../../../specification/confluent/resource-manager/Microsoft.Confluent/Confluent/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`containerservice/resource-manager/Microsoft.ContainerService/aks`](../../../specification/containerservice/resource-manager/Microsoft.ContainerService/aks/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge`](../../../specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`datadog/resource-manager/Microsoft.Datadog/Datadog`](../../../specification/datadog/resource-manager/Microsoft.Datadog/Datadog/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`dataprotection/resource-manager/Microsoft.DataProtection/DataProtection`](../../../specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`devcenter/resource-manager/Microsoft.DevCenter/DevCenter`](../../../specification/devcenter/resource-manager/Microsoft.DevCenter/DevCenter/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry`](../../../specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`elasticsan/resource-manager/Microsoft.ElasticSan/ElasticSan`](../../../specification/elasticsan/resource-manager/Microsoft.ElasticSan/ElasticSan/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`eventhub/resource-manager/Microsoft.EventHub/Eventhub`](../../../specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`extendedlocation/resource-manager/Microsoft.ExtendedLocation/CustomLocations`](../../../specification/extendedlocation/resource-manager/Microsoft.ExtendedLocation/CustomLocations/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments`](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`help/resource-manager/Microsoft.Help/Help`](../../../specification/help/resource-manager/Microsoft.Help/Help/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`iothub/resource-manager/Microsoft.Devices/IoTHub`](../../../specification/iothub/resource-manager/Microsoft.Devices/IoTHub/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`monitor/resource-manager/Microsoft.Insights/Insights/MetricBaselinesApi`](../../../specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricBaselinesApi/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`nginx/resource-manager/Nginx.NginxPlus/NginxPlus`](../../../specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi`](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`postgresqlhsc/resource-manager/Microsoft.DBforPostgreSQL/PostgresqlHsc`](../../../specification/postgresqlhsc/resource-manager/Microsoft.DBforPostgreSQL/PostgresqlHsc/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`privatedns/resource-manager/Microsoft.Network/PrivateDns`](../../../specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`purview/resource-manager/Microsoft.Purview/Purview`](../../../specification/purview/resource-manager/Microsoft.Purview/Purview/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`quota/resource-manager/Microsoft.Quota/Quota`](../../../specification/quota/resource-manager/Microsoft.Quota/Quota/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices`](../../../specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/Report_20261211_model-as-resource/README.md) | 1 | 1 | 0 | 0 | 0 | 0 |
| [`redis/resource-manager/Microsoft.Cache/Redis`](../../../specification/redis/resource-manager/Microsoft.Cache/Redis/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise`](../../../specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`relationships/resource-manager/Microsoft.Relationships/Relationships`](../../../specification/relationships/resource-manager/Microsoft.Relationships/Relationships/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`resources/resource-manager/Microsoft.Resources/deploymentScripts`](../../../specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`security/resource-manager/Microsoft.Security/Security/ApiCollectionsAPI`](../../../specification/security/resource-manager/Microsoft.Security/Security/ApiCollectionsAPI/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`security/resource-manager/Microsoft.Security/Security/SubAssessmentsAPI`](../../../specification/security/resource-manager/Microsoft.Security/Security/SubAssessmentsAPI/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`security/resource-manager/Microsoft.Security/Security/TasksAPI`](../../../specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`servicebus/resource-manager/Microsoft.ServiceBus/ServiceBus`](../../../specification/servicebus/resource-manager/Microsoft.ServiceBus/ServiceBus/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`signalr/resource-manager/Microsoft.SignalRService/SignalRService`](../../../specification/signalr/resource-manager/Microsoft.SignalRService/SignalRService/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`sqlvirtualmachine/resource-manager/Microsoft.SqlVirtualMachine/SqlVirtualMachine`](../../../specification/sqlvirtualmachine/resource-manager/Microsoft.SqlVirtualMachine/SqlVirtualMachine/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`storageactions/resource-manager/Microsoft.StorageActions/StorageActions`](../../../specification/storageactions/resource-manager/Microsoft.StorageActions/StorageActions/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`storagesync/resource-manager/Microsoft.StorageSync/StorageSync`](../../../specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |
| [`webpubsub/resource-manager/Microsoft.SignalRService/SignalRService`](../../../specification/webpubsub/resource-manager/Microsoft.SignalRService/SignalRService/Report_20261211_model-as-resource/README.md) | 1 | 0 | 1 | 0 | 0 | 0 |

## Provenance

- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource` at `3abf43345f3a2c8316249f81e018aea06473ea3f` (based on Azure/typespec-azure `release/december-2026`), local package SHA-256 `48682f5ae67468f8eea2bda245745ec9722ea6533f1fde56bc72236960958e6a`.
- Compiler `1.19.0`, ARM `0.75.0`, Node `v26.5.0`.
- Report tool source hash `f3fb5d1ccf643f8ee9e3646363abd286a47344bbc084c3ca7884ca344d956ba1`, published as [`5c5aad7933`](https://github.com/markcowl/azure-rest-api-specs/tree/5c5aad79334c7a36a43c2f4bec0a3f028f3da48e/eng/tools/typespec-arm-resource-data).
