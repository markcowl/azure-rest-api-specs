# trafficmanager › Microsoft.Network/TrafficManager

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager)
- **Bicep folders:** `trafficmanager`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec registers no resources: Bicep generates from swagger](#swagger-fallback) | 1 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="swagger-fallback"></a>
## TypeSpec registers no resources: Bicep generates from swagger (1)

<a id="swagger-fallback-1"></a>
#### 1. TypeSpec registers no resources: Bicep generates from swagger

- **Fix type:** [TypeSpec registers no resources: Bicep generates from swagger](../fix-guide.md#swagger-fallback) · size —
- **TypeSpec:** [trafficmanager/resource-manager/Microsoft.Network/TrafficManager](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager) · [Microsoft.Network/TrafficManager/Profile.tsp:48](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L48) · **Bicep folder:** [trafficmanager](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2022-04-01, 2026-09-01
- **Problem:** TypeSpec registers no resources, so resolveArmResources returns nothing for the 57 Bicep resource types in this folder.
- **Fix:** None required for Bicep: when a TypeSpec project registers no resources, Bicep keeps generating from the swagger. To move it to metadata-based generation later, register each resource (fix the related provider-or-resource-operation violations).
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}` — `get` ([Microsoft.Network/TrafficManager/Profile.tsp:48](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L48)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}` — `createOrUpdate` ([Microsoft.Network/TrafficManager/Profile.tsp:53](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L53)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}` — `update` ([Microsoft.Network/TrafficManager/Profile.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L59)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}` — `delete` ([Microsoft.Network/TrafficManager/Profile.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L65)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficmanagerprofiles` — `listBySubscription` ([Microsoft.Network/TrafficManager/Profile.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L74)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles` — `listByResourceGroup` ([Microsoft.Network/TrafficManager/Profile.tsp:87](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L87)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default` — `get` ([Microsoft.Network/TrafficManager/UserMetricsModel.tsp:48](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L48)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default` — `createOrUpdate` ([Microsoft.Network/TrafficManager/UserMetricsModel.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L54)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default` — `delete` ([Microsoft.Network/TrafficManager/UserMetricsModel.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L63)), resolved as **not in resolver output**
  - GET `/providers/Microsoft.Network/trafficManagerGeographicHierarchies/default` — `getDefault` ([Microsoft.Network/TrafficManager/TrafficManagerGeographicHierarchy.tsp:46](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/TrafficManagerGeographicHierarchy.tsp#L46)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/heatMaps/{heatMapType}` — `get` ([Microsoft.Network/TrafficManager/HeatMapModel.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/HeatMapModel.tsp#L59)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}` — `get` ([Microsoft.Network/TrafficManager/Endpoint.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L63)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}` — `createOrUpdate` ([Microsoft.Network/TrafficManager/Endpoint.tsp:68](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L68)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}` — `update` ([Microsoft.Network/TrafficManager/Endpoint.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L74)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}` — `delete` ([Microsoft.Network/TrafficManager/Endpoint.tsp:80](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L80)), resolved as **not in resolver output**
- **Bicep:** [trafficmanager/microsoft.network/2022-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2022-04-01/types.md) · [trafficmanager/microsoft.network/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2026-09-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [trafficmanager/resource-manager/Microsoft.Network/TrafficManager](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager) · **Bicep folder:** [trafficmanager](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-11-01, 2017-03-01, 2017-05-01, 2017-09-01-preview, 2018-02-01, 2018-03-01, 2018-04-01, 2018-08-01, 2022-04-01-preview, 2024-04-01-preview, 2025-01-01-preview
- **Problem:** 11/13 bicep api-versions have no TypeSpec version: 2015-11-01, 2017-03-01, 2017-05-01, 2017-09-01-preview, 2018-02-01, 2018-03-01, 2018-04-01, 2018-08-01, 2022-04-01-preview, 2024-04-01-preview, 2025-01-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
