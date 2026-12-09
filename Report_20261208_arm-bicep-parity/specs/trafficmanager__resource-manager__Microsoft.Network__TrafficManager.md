# trafficmanager › Microsoft.Network/TrafficManager

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager)
- **Bicep folders:** `trafficmanager`
- **Issues:** 5 · **estimated effort:** 2.5 d

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 4 | 12 h |
| [Resource type segment is a path parameter (not resolvable)](#parameterized-type) | 1 | 8 h |

<a id="register-resource"></a>
## Register an unregistered resource (4)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Network/trafficManagerGeographicHierarchies`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2022-04-01, 2026-09-01
- **Problem:** TypeSpec declares GET `getDefault` for `Microsoft.Network/trafficManagerGeographicHierarchies`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; mark it `@singleton("default")` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Network.TrafficManagerGeographicHierarchy` ([Microsoft.Network/TrafficManager/TrafficManagerGeographicHierarchy.tsp:20](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/TrafficManagerGeographicHierarchy.tsp#L20))
  - Base: ProxyResource; tenant scoped (`@tenantResource`)
  - Type segment: default `trafficManagerGeographicHierarchies` (from the model name) matches Bicep — no `SegmentName` needed
  - Name: literal `default` → `@singleton("default")`
  - Bicep scopes: readable Tenant; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; mark it `@singleton("default")`.
  - [PORO-6AD27CFD0BA8100D](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/TrafficManagerGeographicHierarchy.tsp#L46) `unregistered-resource` on GET `getDefault`
- **TypeSpec operations on this type's paths:**
  - GET `/providers/Microsoft.Network/trafficManagerGeographicHierarchies/default` — `getDefault` ([Microsoft.Network/TrafficManager/TrafficManagerGeographicHierarchy.tsp:46](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/TrafficManagerGeographicHierarchy.tsp#L46)), resolved as **not in resolver output**
- **Bicep:** [trafficmanager/microsoft.network/2022-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2022-04-01/types.md) · [trafficmanager/microsoft.network/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2026-09-01/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Network/trafficmanagerprofiles`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2022-04-01, 2026-09-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Network/trafficmanagerprofiles`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `trafficmanagerprofiles` (the default from the model name would be `profiles`) (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Network.Profile` ([Microsoft.Network/TrafficManager/Profile.tsp:21](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L21))
  - Base: TrackedResource; resource-group scoped
  - Type segment: Bicep needs `trafficmanagerprofiles`; the default from the model name is `profiles` → set `SegmentName = "trafficmanagerprofiles"`
  - Key: path parameter `profileName` matches the default key name
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `trafficmanagerprofiles` (the default from the model name would be `profiles`).
  - [PORO-07C4DDE87E50EAB3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L65) `unregistered-resource` on DELETE `delete`
  - [PORO-35957AF5768BBB0D](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L48) `unregistered-resource` on GET `get`
  - [PORO-39C2621EDBAFC309](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L87) `unregistered-resource` on GET `listByResourceGroup`
  - [PORO-7CA0CF161A2D1151](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L59) `unregistered-resource` on PATCH `update`
  - [PORO-CC1D3E1A456D430B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L74) `unregistered-resource` on GET `listBySubscription`
  - [PORO-E590EFAA9A59E429](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L53) `unregistered-resource` on PUT `createOrUpdate`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}` — `get` ([Microsoft.Network/TrafficManager/Profile.tsp:48](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L48)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}` — `createOrUpdate` ([Microsoft.Network/TrafficManager/Profile.tsp:53](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L53)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}` — `update` ([Microsoft.Network/TrafficManager/Profile.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L59)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}` — `delete` ([Microsoft.Network/TrafficManager/Profile.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L65)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficmanagerprofiles` — `listBySubscription` ([Microsoft.Network/TrafficManager/Profile.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L74)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles` — `listByResourceGroup` ([Microsoft.Network/TrafficManager/Profile.tsp:87](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L87)), resolved as **not in resolver output**
- **Bicep:** [trafficmanager/microsoft.network/2022-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2022-04-01/types.md) · [trafficmanager/microsoft.network/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2026-09-01/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.Network/trafficmanagerprofiles/heatMaps`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2022-04-01, 2026-09-01
- **Problem:** TypeSpec declares GET `get` for `Microsoft.Network/trafficmanagerprofiles/heatMaps`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `heatMaps` (the default from the model name would be `heatMapModels`); also register the parent `Microsoft.Network/trafficmanagerprofiles` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Network.HeatMapModel` ([Microsoft.Network/TrafficManager/HeatMapModel.tsp:21](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/HeatMapModel.tsp#L21))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `heatMaps`; the default from the model name is `heatMapModels` → set `SegmentName = "heatMaps"`
  - Key: set `KeyName = "heatMapType"` to keep the path parameter (default would be `heatMapModelName`)
  - Parent: `Microsoft.Network/trafficmanagerprofiles` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `heatMaps` (the default from the model name would be `heatMapModels`); also register the parent `Microsoft.Network/trafficmanagerprofiles`.
  - [PORO-FD6941BA7A1EAAC0](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/HeatMapModel.tsp#L59) `unregistered-resource` on GET `get`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/heatMaps/{heatMapType}` — `get` ([Microsoft.Network/TrafficManager/HeatMapModel.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/HeatMapModel.tsp#L59)), resolved as **not in resolver output**
- **Bicep:** [trafficmanager/microsoft.network/2022-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2022-04-01/types.md) · [trafficmanager/microsoft.network/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2026-09-01/types.md)

<a id="register-resource-4"></a>
#### 4. `Microsoft.Network/trafficManagerUserMetricsKeys`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2022-04-01, 2026-09-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Network/trafficManagerUserMetricsKeys`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `trafficManagerUserMetricsKeys` (the default from the model name would be `userMetricsModels`); mark it `@singleton("default")` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Network.UserMetricsModel` ([Microsoft.Network/TrafficManager/UserMetricsModel.tsp:20](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L20))
  - Base: ProxyResource; subscription scoped (`@subscriptionResource`)
  - Type segment: Bicep needs `trafficManagerUserMetricsKeys`; the default from the model name is `userMetricsModels` → set `SegmentName = "trafficManagerUserMetricsKeys"`
  - Name: literal `default` → `@singleton("default")`
  - Bicep scopes: readable Subscription; writable Subscription
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `trafficManagerUserMetricsKeys` (the default from the model name would be `userMetricsModels`); mark it `@singleton("default")`.
  - [PORO-1016C9B5DD639D26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L65) `unregistered-resource` on DELETE `delete`
  - [PORO-22819D48428CE4CF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L54) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-2CBF31C253884AC6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L48) `unregistered-resource` on GET `get`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default` — `get` ([Microsoft.Network/TrafficManager/UserMetricsModel.tsp:48](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L48)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default` — `createOrUpdate` ([Microsoft.Network/TrafficManager/UserMetricsModel.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L54)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default` — `delete` ([Microsoft.Network/TrafficManager/UserMetricsModel.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L63)), resolved as **not in resolver output**
- **Bicep:** [trafficmanager/microsoft.network/2022-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2022-04-01/types.md) · [trafficmanager/microsoft.network/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2026-09-01/types.md)

<a id="parameterized-type"></a>
## Resource type segment is a path parameter (not resolvable) (1)

<a id="parameterized-type-5"></a>
#### 5. `Microsoft.Network/trafficmanagerprofiles/{endpointType}`

- **Fix type:** [Resource type segment is a path parameter (not resolvable)](../fix-guide.md#parameterized-type) · effort ≈ 8 h
- **Bicep api-versions:** 2022-04-01, 2026-09-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate`, PATCH `update`, DELETE `delete` on `Microsoft.Network/trafficmanagerprofiles/{endpointType}`, where the resource type segment {endpointType} is a path parameter. resolveArmResources does not return any resource for these operations, so the Bicep type(s) `Microsoft.Network/trafficmanagerprofiles/AzureEndpoints`, `Microsoft.Network/trafficmanagerprofiles/ExternalEndpoints`, `Microsoft.Network/trafficmanagerprofiles/NestedEndpoints` have no resource. The provider-or-resource-operation rule does not flag these operations.
- **Fix:** Either model each literal value as its own ARM resource (a model per value with `@segment("<value>")`, sharing a base model and interface template), or add ARM library support for a resource whose type segment is an enum-valued parameter and have resolveArmResources expand it. Decide the approach once for the provider before changing specs.
- **Sources:** [Microsoft.Network/TrafficManager/Endpoint.tsp:60](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L60) · [Microsoft.Network/TrafficManager/Endpoint.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L65) · [Microsoft.Network/TrafficManager/Endpoint.tsp:70](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L70) · [Microsoft.Network/TrafficManager/Endpoint.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L76)
- **Bicep:** [trafficmanager/microsoft.network/2022-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2022-04-01/types.md) · [trafficmanager/microsoft.network/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/trafficmanager/microsoft.network/2026-09-01/types.md)
