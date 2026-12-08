# network

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `network`  
**Bicep sources (log.out):** `specification/network/resource-manager/Microsoft.Network/Network/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/network/resource-manager/Microsoft.Network/Network` | same-dir | 2025-05-01, 2025-07-01, 2025-09-01, 2026-01-01, 2026-03-01, 2026-05-01 | ok |

## Versions

- Bicep api-versions (76): 2015-05-01-preview, 2015-06-15, 2016-03-30, 2016-06-01, 2016-09-01, 2016-12-01, 2017-03-01, 2017-03-30, 2017-06-01, 2017-08-01, 2017-09-01, 2017-10-01, 2017-11-01, 2018-01-01, 2018-02-01, 2018-04-01, 2018-06-01, 2018-07-01, 2018-08-01, 2018-10-01, 2018-11-01, 2018-12-01, 2019-02-01, 2019-04-01, 2019-06-01, 2019-07-01, 2019-08-01, 2019-09-01, 2019-11-01, 2019-12-01, 2020-03-01, 2020-04-01, 2020-05-01, 2020-06-01, 2020-07-01, 2020-08-01, 2020-11-01, 2021-02-01, 2021-02-01-preview, 2021-03-01, 2021-03-01-preview, 2021-05-01, 2021-05-01-preview, 2021-08-01, 2022-01-01, 2022-02-01-preview, 2022-04-01-preview, 2022-05-01, 2022-07-01, 2022-09-01, 2022-11-01, 2023-02-01, 2023-03-01-preview, 2023-04-01, 2023-05-01, 2023-06-01, 2023-07-01-preview, 2023-08-01-preview, 2023-09-01, 2023-11-01, 2024-01-01, 2024-01-01-preview, 2024-03-01, 2024-05-01, 2024-06-01-preview, 2024-07-01, 2024-09-01-preview, 2024-10-01, 2025-01-01, 2025-03-01, 2025-05-01, 2025-07-01, 2025-09-01, 2026-01-01, 2026-03-01, 2026-05-01
- TypeSpec versions (6): 2025-05-01, 2025-07-01, 2025-09-01, 2026-01-01, 2026-03-01, 2026-05-01
- Compared: 2025-05-01, 2025-07-01, 2025-09-01, 2026-01-01, 2026-03-01, 2026-05-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 851 | 787 | 775 | 64 | 24 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Compute/virtualMachineScaleSets/virtualMachines/networkInterfaces | 6 versions (2026-05-01…) | bicep resource has operations in TypeSpec (operation GET getVirtualMachineScaleSetNetworkInterface dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Compute/virtualMachineScaleSets/virtualMachines/networkInterfaces/ipConfigurations | 6 versions (2026-05-01…) | bicep resource has operations in TypeSpec (operation GET getVirtualMachineScaleSetIpConfiguration dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Compute/virtualMachineScaleSets/virtualMachines/networkInterfaces/ipconfigurations/publicipaddresses | 6 versions (2026-05-01…) | bicep resource has operations in TypeSpec (operation GET getVirtualMachineScaleSetPublicIPAddress dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/expressRouteGateways/expressRouteConnections | 6 versions (2026-05-01…) | bicep resource has operations in TypeSpec (action PUT expressRouteConnectionsCreateOrUpdate on Microsoft.Network/expressRouteGateways) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/networkVirtualAppliances/networkVirtualApplianceConnections | 6 versions (2026-05-01…) | bicep resource has operations in TypeSpec (action PUT networkVirtualApplianceConnectionsCreateOrUpdate on Microsoft.Network/networkVirtualAppliances) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/networkWatchers/connectionAnalyzers | 4 versions (2026-05-01…) | bicep resource has operations in TypeSpec (action PUT connectionAnalyzersCreate on Microsoft.Network/networkWatchers) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/networkWatchers/packetCaptures | 6 versions (2026-05-01…) | bicep resource has operations in TypeSpec (action PUT create on Microsoft.Network/networkWatchers) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/privateEndpoints/privateDnsZoneGroups | 6 versions (2026-05-01…) | bicep resource has operations in TypeSpec (action DELETE privateDnsZoneGroupsDelete on Microsoft.Network/privateEndpoints) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/routeFilters/routeFilterRules | 6 versions (2026-05-01…) | bicep resource has operations in TypeSpec (action DELETE routeFilterRulesDelete on Microsoft.Network/routeFilters) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/virtualHubs/hubVirtualNetworkConnections | 6 versions (2026-05-01…) | bicep resource has operations in TypeSpec (action PUT hubVirtualNetworkConnectionsCreateOrUpdate on Microsoft.Network/virtualHubs) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/virtualHubs/routeTables | 6 versions (2026-05-01…) | bicep resource has operations in TypeSpec (action GET virtualHubRouteTableV2sGet on Microsoft.Network/virtualHubs) but resolveArmResources does not return it as a resource |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Network/cloudServiceSlots | 6 versions (2026-05-01…) | bicep name is constrained to [swap]; typespec resource has no @singleton or literal name |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Compute/virtualMachineScaleSets/networkInterfaces | * | 1 operation(s) not returned by resolveArmResources: GET VmssNetworkInterfacesOperationGroup.listVirtualMachineScaleSetNetworkInterfaces |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Compute/virtualMachineScaleSets/publicipaddresses | * | 1 operation(s) not returned by resolveArmResources: GET VmssPublicIPAddressesOperationGroup.listVirtualMachineScaleSetPublicIPAddresses |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/cloudServiceSlots | * | 1 operation(s) not returned by resolveArmResources: GET SwapResources.list |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/expressRouteGateways | * | 2 operation(s) not returned by resolveArmResources: GET ExpressRouteGateways.listByResourceGroup, GET ExpressRouteGateways.listBySubscription |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/firewallPolicies/signatureOverrides | * | 1 operation(s) not returned by resolveArmResources: GET FirewallPolicyIdpsSignaturesOverrides.list |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/locations/networkSecurityPerimeterOperationStatuses | * | 1 operation(s) not returned by resolveArmResources: GET NetworkSecurityPerimeterOperationStatusesOperationGroup.get |
| major | [No readable scope (GET not associated)](../issues.md#scopereadable-missing) | Microsoft.Network/vpnGateways/vpnConnections | 6 versions (2026-05-01…) | bicep readable=ResourceGroup; typespec read ops derive None |
| major | [No writable scope (PUT not associated)](../issues.md#scopewritable-missing) | Microsoft.Network/vpnGateways/vpnConnections | 6 versions (2026-05-01…) | bicep writable=ResourceGroup; typespec PUT ops derive None |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Network/networkWatchers/connectionAnalyzers | 4 versions (2026-05-01…) | bicep function query on Microsoft.Network/networkWatchers/connectionAnalyzers has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Network/networkWatchers/packetCaptures | 6 versions (2026-05-01…) | bicep function queryStatus on Microsoft.Network/networkWatchers/packetCaptures has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Network/networkWatchers/packetCaptures | 6 versions (2026-05-01…) | bicep function stop on Microsoft.Network/networkWatchers/packetCaptures has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Network/vpnGateways/vpnConnections | 6 versions (2026-05-01…) | bicep function startpacketcapture on Microsoft.Network/vpnGateways/vpnConnections has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Network/vpnGateways/vpnConnections | 6 versions (2026-05-01…) | bicep function stoppacketcapture on Microsoft.Network/vpnGateways/vpnConnections has no POST action/list in TypeSpec resource operations |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Network/vpnGateways/vpnConnections | 6 versions (2026-05-01…) | missing: enableinternetsecurity, remotevpnsite, routingconfiguration, trafficselectorpolicies, vpnlinkconnections; extra: egressnatrules, ingressnatrules, vpngatewaycustombgpaddresses, vpnlinkconnectionmode, vpnsitelink |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 70/76 bicep api-versions have no TypeSpec version (2024-09-01-preview, 2024-10-01, 2025-01-01, 2025-03-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | microsoft.Compute/cloudServices | 6 versions (2026-05-01…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | microsoft.Compute/cloudServices/roleInstances | 6 versions (2026-05-01…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | microsoft.Compute/cloudServices/roleInstances/networkInterfaces/ipconfigurations | 6 versions (2026-05-01…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Network/locations | 6 versions (2026-05-01…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Singleton name not encoded** — Put the closed set on the resource key: `@singleton("default")`, or `ResourceNameParameter<..., Type = ChannelName>` / a literal-union key type, and drop per-operation key overrides.
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **No readable scope (GET not associated)** — Put `get is ArmResourceRead<T>` in the resource's interface (not as an action or custom op).
- **No writable scope (PUT not associated)** — Use `ArmResourceCreateOrReplaceAsync/Sync` (or `ArmResourceCreateOrUpdateAsync`) in the resource interface.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
