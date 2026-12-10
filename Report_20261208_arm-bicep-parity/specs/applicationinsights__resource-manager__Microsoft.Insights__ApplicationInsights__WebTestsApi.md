# applicationinsights › Microsoft.Insights/ApplicationInsights/WebTestsApi

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi)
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
#### 1. `Microsoft.Insights/webtests`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi) · [Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:46](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L46) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2022-06-15
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Insights/webtests`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("webtests")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `WebTestsApi.WebTest` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L22))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `webtests`, which matches Bicep ✓
  - Key: the model already declares `webTestName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("webtests")` ✓.
  - [PORO-2ED4F77C949B75C5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L85) `unregistered-resource` on GET `list`
  - [PORO-56476634E4F67B83](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L71) `unregistered-resource` on DELETE `delete`
  - [PORO-5C7A072E2DCDCBC5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L62) `unregistered-resource` on PATCH `updateTags`
  - [PORO-AF8844E64EA7787C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L76) `unregistered-resource` on GET `listByResourceGroup`
  - [PORO-CC4BB96E8C404BE3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L46) `unregistered-resource` on GET `get`
  - [PORO-ED575961481FE15A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L52) `unregistered-resource` on PUT `createOrUpdate`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}` — `get` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:46](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L46)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}` — `createOrUpdate` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:52](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L52)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}` — `updateTags` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:62](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L62)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}` — `delete` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:71](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L71)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests` — `listByResourceGroup` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L76)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/webtests` — `list` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:85](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L85)), resolved as **not in resolver output**
- **Bicep:** [applicationinsights/microsoft.insights/2022-06-15](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2022-06-15/types.md)

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (1)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Insights/webtests`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi) · [Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:46](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L46) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-05-01
- **Problem:** `Microsoft.Insights/webtests` is defined in TypeSpec project `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi`, which does not have 2015-05-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}` — `get` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:46](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L46)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}` — `createOrUpdate` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:52](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L52)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}` — `updateTags` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:62](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L62)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}` — `delete` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:71](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L71)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests` — `listByResourceGroup` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L76)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/webtests` — `list` ([Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp:85](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L85)), resolved as **not in resolver output**
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md)
