# operationalinsights › Microsoft.OperationalInsights/OperationalInsights

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights)
- **Bicep folders:** `operationalinsights`
- **TypeSpec issues:** 4 (4 needing work) · **complexity:** 🟡 moderate · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 3
- **Other issues (library, emitter, missing resources; no spec change):** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |
| [Resource name constraint differs](#resource-name) | 1 | 🟢 simple |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 2 | — |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 2 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.OperationalInsights/workspaces/dataSources`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights) · [Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L61) · **Bicep folder:** [operationalinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-07-01, 2026-03-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.OperationalInsights/workspaces/dataSources`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("dataSources")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.OperationalInsights.DataSource` ([Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L25))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `dataSources`, which matches Bicep ✓
  - Key: the model already declares `dataSourceName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(Workspace)` (`Microsoft.OperationalInsights/workspaces`) ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("dataSources")` ✓.
  - [PORO-2FB4D0DEA3039B71](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L61) `unregistered-resource` on GET `get`
  - [PORO-6FA8BBEB820D888E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L76) `unregistered-resource` on GET `listByWorkspace`
  - [PORO-85E9F5BDF53F215F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L66) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-D3B7C01379BB79E0](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L71) `unregistered-resource` on DELETE `delete`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources/{dataSourceName}` — `get` ([Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L61)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources/{dataSourceName}` — `createOrUpdate` ([Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp:66](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L66)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources/{dataSourceName}` — `delete` ([Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp:71](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L71)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources` — `listByWorkspace` ([Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L76)), resolved as **not in resolver output**
- **Bicep:** [operationalinsights/microsoft.operationalinsights/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights/microsoft.operationalinsights/2025-07-01/types.md) · [operationalinsights/microsoft.operationalinsights/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights/microsoft.operationalinsights/2026-03-01/types.md)

<a id="resource-name"></a>
## Resource name constraint differs (1)

<a id="resource-name-2"></a>
#### 2. `Microsoft.OperationalInsights/workspaces/linkedStorageAccounts`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **TypeSpec:** [operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights) · [Microsoft.OperationalInsights/OperationalInsights/LinkedStorageAccountsResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/LinkedStorageAccountsResource.tsp#L14) · **Bicep folder:** [operationalinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — The wire API already constrains the name; model it as a singleton / literal-name resource so resolveArmResources reports it. · cause: Fixed resource names are in the wire API but not modeled as singleton/literal names (proposed: enum-name-parameter-is-singleton)
  - Generated swagger 2026-03-01: GET `Microsoft.OperationalInsights/workspaces/{workspaceName}/linkedStorageAccounts/{dataSourceType}` name parameter is an enum [CustomLogs, AzureWatson, Query, Ingestion, Alerts].
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-07-01, 2026-03-01
- **Problem:** bicep name is constrained to [Alerts, AzureWatson, CustomLogs, Ingestion, Query]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.OperationalInsights/OperationalInsights/LinkedStorageAccountsResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/LinkedStorageAccountsResource.tsp#L14)
- **Bicep:** [operationalinsights/microsoft.operationalinsights/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights/microsoft.operationalinsights/2025-07-01/types.md) · [operationalinsights/microsoft.operationalinsights/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights/microsoft.operationalinsights/2026-03-01/types.md)

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (2)

<a id="generator-filter-3"></a>
#### 3. `Microsoft.OperationalInsights/workspaces/gateways`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights) · [Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L15) · **Bicep folder:** [operationalinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-07-01, 2026-03-01
- **Problem:** typespec-only resource (Tracked; ops: delete)
- **Fix:** Filter rule: emit a Bicep resource only when it has a lifecycle GET or PUT (resolveArmResources creates synthetic resources from list/action paths).
- **Sources:** [Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L15)

<a id="generator-filter-4"></a>
#### 4. `Microsoft.OperationalInsights/workspaces/operations`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights) · [Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L15) · **Bicep folder:** [operationalinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-07-01, 2026-03-01
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L15)

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (2)

<a id="generator-function-owner-5"></a>
#### 5. `Microsoft.OperationalInsights/workspaces/intelligencePacks`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights) · [Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:266](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L266) · **Bicep folder:** [operationalinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Disable` is an action on `Workspace` (`Microsoft.OperationalInsights/workspaces/{workspaceName}`), but the action path has extra segments `/intelligencePacks/{intelligencePackName}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-07-01, 2026-03-01
- **Problem:** Bicep function `Disable` on `Microsoft.OperationalInsights/workspaces/intelligencePacks`: the POST exists in TypeSpec but is an action on `Microsoft.OperationalInsights/workspaces`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.OperationalInsights/workspaces/intelligencePacks`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.OperationalInsights/workspaces`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Disable` — `disable` ([Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:266](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L266)), resolved as `Microsoft.OperationalInsights/workspaces`
- **Bicep:** [operationalinsights/microsoft.operationalinsights/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights/microsoft.operationalinsights/2025-07-01/types.md) · [operationalinsights/microsoft.operationalinsights/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights/microsoft.operationalinsights/2026-03-01/types.md)

<a id="generator-function-owner-6"></a>
#### 6. `Microsoft.OperationalInsights/workspaces/intelligencePacks`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights) · [Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:282](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L282) · **Bicep folder:** [operationalinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Enable` is an action on `Workspace` (`Microsoft.OperationalInsights/workspaces/{workspaceName}`), but the action path has extra segments `/intelligencePacks/{intelligencePackName}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-07-01, 2026-03-01
- **Problem:** Bicep function `Enable` on `Microsoft.OperationalInsights/workspaces/intelligencePacks`: the POST exists in TypeSpec but is an action on `Microsoft.OperationalInsights/workspaces`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.OperationalInsights/workspaces/intelligencePacks`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.OperationalInsights/workspaces`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Enable` — `enable` ([Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:282](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L282)), resolved as `Microsoft.OperationalInsights/workspaces`
- **Bicep:** [operationalinsights/microsoft.operationalinsights/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights/microsoft.operationalinsights/2025-07-01/types.md) · [operationalinsights/microsoft.operationalinsights/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights/microsoft.operationalinsights/2026-03-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-7"></a>
#### 7. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights) · **Bicep folder:** [operationalinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/operationalinsights)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-03-20, 2015-11-01-preview, 2019-08-01-preview, 2019-09-01, 2019-09-01-preview, 2020-03-01-preview, 2020-08-01, 2020-10-01, 2021-06-01, 2021-12-01-preview, 2022-10-01, 2023-09-01, 2025-02-01
- **Problem:** 13/15 bicep api-versions have no TypeSpec version: 2015-03-20, 2015-11-01-preview, 2019-08-01-preview, 2019-09-01, 2019-09-01-preview, 2020-03-01-preview, 2020-08-01, 2020-10-01, 2021-06-01, 2021-12-01-preview, 2022-10-01, 2023-09-01, 2025-02-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
