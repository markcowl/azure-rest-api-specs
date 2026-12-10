# applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems)
- **Bicep folders:** `applicationinsights`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource type segment is an enum-valued path parameter (needs library/emitter design)](#parameterized-type) | 1 | 🔴 complex |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |
| [Resource not in TypeSpec (still only in hand-written swagger)](#add-resource) | 1 | — |

<a id="parameterized-type"></a>
## Resource type segment is an enum-valued path parameter (needs library/emitter design) (1)

<a id="parameterized-type-1"></a>
#### 1. `microsoft.insights/components/{scopePath}`

- **Fix type:** [Resource type segment is an enum-valued path parameter (needs library/emitter design)](../fix-guide.md#parameterized-type) · size 🔴 complex
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems) · [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L56) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** Library / emitter design needed — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- **Bicep api-versions:** 2015-05-01
- **Problem:** TypeSpec declares GET `get`, PUT `put`, DELETE `delete` on `microsoft.insights/components/{scopePath}`, where the resource type segment {scopePath} is a path parameter. resolveArmResources does not return any resource for these operations, so the Bicep type(s) `microsoft.insights/components/analyticsItems`, `microsoft.insights/components/myanalyticsItems` have no resource. The provider-or-resource-operation rule does not flag these operations.
- **Fix:** Either model each literal value as its own ARM resource (a model per value with `@segment("<value>")`, sharing a base model and interface template), or add ARM library support for a resource whose type segment is an enum-valued parameter and have resolveArmResources expand it. Decide the approach once for the provider before changing specs.
- **Sources:** [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L56) · [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:90](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L90) · [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:124](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L124)
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-10-01, 2018-05-01-preview, 2018-06-17-preview, 2019-10-17-preview, 2020-02-02-preview, 2020-10-05-preview, 2020-10-20, 2021-08-01, 2022-04-01
- **Problem:** 9/16 bicep api-versions have no TypeSpec version: 2017-10-01, 2018-05-01-preview, 2018-06-17-preview, 2019-10-17-preview, 2020-02-02-preview, 2020-10-05-preview, 2020-10-20, 2021-08-01, 2022-04-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).

<a id="add-resource"></a>
## Resource not in TypeSpec (still only in hand-written swagger) (1)

<a id="add-resource-3"></a>
#### 3. `Microsoft.Insights/myWorkbooks`

- **Fix type:** [Resource not in TypeSpec (still only in hand-written swagger)](../fix-guide.md#add-resource) · size —
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems) · [Microsoft.Insights/ApplicationInsights/stable/2015-05-01/myworkbooks_API.json](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/stable/2015-05-01/myworkbooks_API.json) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** API not in TypeSpec — The resource is only in hand-written swagger. · **needs consultation:** Resources not in TypeSpec (service team; likely next api-version)
- **Bicep api-versions:** 2015-05-01, 2021-03-08
- **Problem:** `Microsoft.Insights/myWorkbooks` is defined only in hand-written swagger (specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/stable/2015-05-01/myworkbooks_API.json, specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/stable/2021-03-08/myworkbooks_API.json) that Bicep includes for 2015-05-01, 2021-03-08; the TypeSpec project does not declare it.
- **Fix:** Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.
- **Sources:** [Microsoft.Insights/ApplicationInsights/stable/2015-05-01/myworkbooks_API.json](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/stable/2015-05-01/myworkbooks_API.json) · [Microsoft.Insights/ApplicationInsights/stable/2021-03-08/myworkbooks_API.json](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/stable/2021-03-08/myworkbooks_API.json)
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md) · [applicationinsights/microsoft.insights/2021-03-08](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2021-03-08/types.md)
