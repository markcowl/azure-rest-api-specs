# app › Microsoft.App/ContainerApps

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps)
- **Bicep folders:** `app_0`
- **TypeSpec issues:** 6 (6 needing work) · **complexity:** 🟡 moderate · **via PORO:** 2 fixed, 0 related, 0 rule gap · **Bicep-specific:** 4
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 2 | 🟢 simple |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Resource name constraint differs](#resource-name) | 2 | 🟢 simple |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (2)

<a id="register-resource-1"></a>
#### 1. `Microsoft.App/containerApps/privateLinkResources`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps) · [Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp:202](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L202) · **Bicep folder:** [app_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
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

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps) · [Microsoft.App/ContainerApps/ManagedEnvironment.tsp:167](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L167) · **Bicep folder:** [app_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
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

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-3"></a>
#### 3. `Microsoft.App`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps) · [Microsoft.App/ContainerApps/routes.tsp:90](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp#L90) · **Bicep folder:** [app_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0)
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.App/getCustomDomainVerificationId` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-10-02-preview, 2026-01-01, 2026-03-02-preview, 2026-07-01
- **Problem:** Bicep function `getCustomDomainVerificationId` on `Microsoft.App`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.App/getCustomDomainVerificationId` — `getCustomDomainVerificationId` ([Microsoft.App/ContainerApps/routes.tsp:90](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp#L90)), resolved as **not in resolver output**
- **Bicep:** [app_0/microsoft.app/2025-10-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2025-10-02-preview/types.md) · [app_0/microsoft.app/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-01-01/types.md) · [app_0/microsoft.app/2026-03-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-03-02-preview/types.md) · [app_0/microsoft.app/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-07-01/types.md)

<a id="resource-name"></a>
## Resource name constraint differs (2)

<a id="resource-name-4"></a>
#### 4. `Microsoft.App/containerApps/detectorProperties`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **TypeSpec:** [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps) · [Microsoft.App/ContainerApps/ContainerApp.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L13) · **Bicep folder:** [app_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0)
- **Verdict:** Wire-API change (needs breaking-change approval) — Constraining the name to Bicep's values changes the wire API's name parameter. · cause: Resource name constraint is not in the wire API (—) · **needs consultation:** Breaking wire-API changes (need breaking-change approval)
  - Generated swagger 2026-07-01: GET `Microsoft.App/containerApps/{containerAppName}/detectorProperties/rootApi/` name parameter is a plain string.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-10-02-preview, 2026-01-01, 2026-03-02-preview, 2026-07-01
- **Problem:** bicep name is constrained to [rootApi]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.App/ContainerApps/ContainerApp.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L13)
- **Bicep:** [app_0/microsoft.app/2025-10-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2025-10-02-preview/types.md) · [app_0/microsoft.app/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-01-01/types.md) · [app_0/microsoft.app/2026-03-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-03-02-preview/types.md) · [app_0/microsoft.app/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-07-01/types.md)

<a id="resource-name-5"></a>
#### 5. `Microsoft.App/managedEnvironments/detectorProperties`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **TypeSpec:** [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps) · [Microsoft.App/ContainerApps/ManagedEnvironment.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L15) · **Bicep folder:** [app_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0)
- **Verdict:** Wire-API change (needs breaking-change approval) — Constraining the name to Bicep's values changes the wire API's name parameter. · cause: Resource name constraint is not in the wire API (—) · **needs consultation:** Breaking wire-API changes (need breaking-change approval)
  - Generated swagger 2026-07-01: GET `Microsoft.App/managedEnvironments/{environmentName}/detectorProperties/rootApi/` name parameter is a plain string.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-10-02-preview, 2026-01-01, 2026-03-02-preview, 2026-07-01
- **Problem:** bicep name is constrained to [rootApi]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.App/ContainerApps/ManagedEnvironment.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L15)
- **Bicep:** [app_0/microsoft.app/2025-10-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2025-10-02-preview/types.md) · [app_0/microsoft.app/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-01-01/types.md) · [app_0/microsoft.app/2026-03-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-03-02-preview/types.md) · [app_0/microsoft.app/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-07-01/types.md)

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-6"></a>
#### 6. `Microsoft.App/functions`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps) · [Microsoft.App/ContainerApps/Revision.tsp:131](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L131) · **Bicep folder:** [app_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.App/functions/{functionAppName}/invoke` is an action on `Revision` (`Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}`), but the action path has extra segments `/providers/Microsoft.App/functions/{functionAppName}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-10-02-preview, 2026-07-01
- **Problem:** Bicep function `invoke` on `Microsoft.App/functions`: the POST exists in TypeSpec but is an action on `Microsoft.App/containerApps/revisions`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.App/functions`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.App/containerApps/revisions`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}/providers/Microsoft.App/functions/{functionAppName}/invoke` — `invokeFunctionsHost` ([Microsoft.App/ContainerApps/Revision.tsp:131](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L131)), resolved as `Microsoft.App/containerApps/revisions`
- **Bicep:** [app_0/microsoft.app/2025-10-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2025-10-02-preview/types.md) · [app_0/microsoft.app/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0/microsoft.app/2026-07-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-7"></a>
#### 7. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [app/resource-manager/Microsoft.App/ContainerApps](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps) · **Bicep folder:** [app_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/app_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2022-01-01-preview, 2022-03-01, 2022-06-01-preview, 2022-10-01, 2022-11-01-preview, 2023-04-01-preview, 2023-05-01, 2023-05-02-preview, 2023-08-01-preview, 2023-11-02-preview, 2024-02-02-preview, 2024-03-01, 2024-08-02-preview, 2024-10-02-preview, 2025-01-01, 2025-02-02-preview, 2025-07-01
- **Problem:** 17/21 bicep api-versions have no TypeSpec version: 2022-01-01-preview, 2022-03-01, 2022-06-01-preview, 2022-10-01, 2022-11-01-preview, 2023-04-01-preview, 2023-05-01, 2023-05-02-preview, 2023-08-01-preview, 2023-11-02-preview, 2024-02-02-preview, 2024-03-01, 2024-08-02-preview, 2024-10-02-preview, 2025-01-01, 2025-02-02-preview, 2025-07-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
