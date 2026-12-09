# app › Microsoft.App/ContainerApps

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps)
- **Bicep folders:** `app_0`
- **Issues:** 5 · **estimated effort:** 9 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 2 | 6 h |
| [Resource name constraint differs](#resource-name) | 2 | 2 h |
| [list* function not a resource action](#list-function) | 1 | 1 h |

<a id="register-resource"></a>
## Register an unregistered resource (2)

<a id="register-resource-1"></a>
#### 1. `Microsoft.App/containerApps/privateLinkResources`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2026-07-01
- **Problem:** TypeSpec declares GET `get` for `Microsoft.App/containerApps/privateLinkResources`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; add `@parentResource(ContainerApp)` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.App.PrivateLinkResource` ([Microsoft.App/ContainerApps/models.tsp:3416](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/models.tsp#L3416))
  - Base: ProxyResource; resource-group scoped
  - Type segment: default `privateLinkResources` (from the model name) matches Bicep — no `SegmentName` needed
  - Key: path parameter `privateLinkResourceName` matches the default key name
  - Parent: add `@parentResource(ContainerApp)` (`Microsoft.App/containerApps`, already registered)
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; add `@parentResource(ContainerApp)`.
  - [PORO-3002819522234398](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L211) `unregistered-resource` on GET `get`
  - [PORO-5D96E223DE3F1036](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L202) `unregistered-resource` on GET `list`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/privateLinkResources` — `list` ([Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp:202](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L202)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/privateLinkResources/{privateLinkResourceName}` — `get` ([Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp:211](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L211)), resolved as **not in resolver output**
- **Bicep:** [app_0/microsoft.app/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-07-01/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.App/managedEnvironments/privateLinkResources`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2026-07-01
- **Problem:** TypeSpec declares GET `get` for `Microsoft.App/managedEnvironments/privateLinkResources`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; add `@parentResource(ManagedEnvironment)` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.App.PrivateLinkResource` ([Microsoft.App/ContainerApps/models.tsp:3416](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/models.tsp#L3416))
  - Base: ProxyResource; resource-group scoped
  - Type segment: default `privateLinkResources` (from the model name) matches Bicep — no `SegmentName` needed
  - Key: path parameter `privateLinkResourceName` matches the default key name
  - Parent: add `@parentResource(ManagedEnvironment)` (`Microsoft.App/managedEnvironments`, already registered)
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; add `@parentResource(ManagedEnvironment)`.
  - [PORO-79AE6A9ACD8544A3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L223) `unregistered-resource` on GET `get`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/privateLinkResources` — `list` ([Microsoft.App/ContainerApps/ManagedEnvironment.tsp:167](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L167)), resolved as `Microsoft.App/managedEnvironments`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/privateLinkResources/{privateLinkResourceName}` — `get` ([Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp:223](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L223)), resolved as **not in resolver output**
- **Bicep:** [app_0/microsoft.app/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-07-01/types.md)

<a id="resource-name"></a>
## Resource name constraint differs (2)

<a id="resource-name-3"></a>
#### 3. `Microsoft.App/containerApps/detectorProperties`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-10-02-preview, 2026-01-01, 2026-03-02-preview, 2026-07-01
- **Problem:** bicep name is constrained to [rootApi]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.App/ContainerApps/ContainerApp.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L13)
- **Bicep:** [app_0/microsoft.app/2025-10-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2025-10-02-preview/types.md) · [app_0/microsoft.app/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-01-01/types.md) · [app_0/microsoft.app/2026-03-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-03-02-preview/types.md) · [app_0/microsoft.app/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-07-01/types.md)

<a id="resource-name-4"></a>
#### 4. `Microsoft.App/managedEnvironments/detectorProperties`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-10-02-preview, 2026-01-01, 2026-03-02-preview, 2026-07-01
- **Problem:** bicep name is constrained to [rootApi]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.App/ContainerApps/ManagedEnvironment.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L15)
- **Bicep:** [app_0/microsoft.app/2025-10-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2025-10-02-preview/types.md) · [app_0/microsoft.app/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-01-01/types.md) · [app_0/microsoft.app/2026-03-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-03-02-preview/types.md) · [app_0/microsoft.app/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-07-01/types.md)

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-5"></a>
#### 5. `Microsoft.App`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-10-02-preview, 2026-01-01, 2026-03-02-preview, 2026-07-01
- **Problem:** Bicep function `getCustomDomainVerificationId` on `Microsoft.App`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.App/getCustomDomainVerificationId` — `getCustomDomainVerificationId` ([Microsoft.App/ContainerApps/routes.tsp:90](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp#L90)), resolved as **not in resolver output**
- **Bicep:** [app_0/microsoft.app/2025-10-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2025-10-02-preview/types.md) · [app_0/microsoft.app/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-01-01/types.md) · [app_0/microsoft.app/2026-03-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-03-02-preview/types.md) · [app_0/microsoft.app/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-07-01/types.md)
