# applicationinsights › Microsoft.Insights/ApplicationInsights/Components

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components)
- **Bicep folders:** `applicationinsights`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Insights/components`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components) · [Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L54) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2020-02-02
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Insights/components`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("components")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Components.ApplicationInsightsComponent` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L23))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `components`, which matches Bicep ✓
  - Key: the model already declares `resourceName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("components")` ✓.
  - [PORO-1064EE59663E31FF](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L94) `unregistered-resource` on GET `listByResourceGroup`
  - [PORO-5931BF52B7A145B1](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L103) `unregistered-resource` on GET `list`
  - [PORO-750A60343DFE2610](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L54) `unregistered-resource` on GET `get`
  - [PORO-A4C9633D34508464](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L85) `unregistered-resource` on DELETE `delete`
  - [PORO-A721B12C1403E0EE](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L64) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-BBA1AB6FEF421BD1](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L75) `unregistered-resource` on PATCH `updateTags`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}` — `get` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L54)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}` — `createOrUpdate` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L64)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}` — `updateTags` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:75](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L75)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}` — `delete` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:85](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L85)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components` — `listByResourceGroup` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:94](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L94)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/components` — `list` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:103](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L103)), resolved as **not in resolver output**
- **Bicep:** [applicationinsights/microsoft.insights/2020-02-02](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2020-02-02/types.md)

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (1)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Insights/components`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components) · [Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L54) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-05-01
- **Problem:** `Microsoft.Insights/components` is defined in TypeSpec project `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components`, which does not have 2015-05-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}` — `get` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L54)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}` — `createOrUpdate` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L64)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}` — `updateTags` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:75](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L75)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}` — `delete` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:85](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L85)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components` — `listByResourceGroup` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:94](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L94)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/components` — `list` ([Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:103](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L103)), resolved as **not in resolver output**
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md)
