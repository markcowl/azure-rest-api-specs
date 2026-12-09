# applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems)
- **Bicep folders:** `applicationinsights`
- **Issues:** 2 · **estimated effort:** 2.5 d

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource not in TypeSpec (still only in hand-written swagger)](#add-resource) | 1 | 12 h |
| [Resource type segment is a path parameter (not resolvable)](#parameterized-type) | 1 | 8 h |

<a id="add-resource"></a>
## Resource not in TypeSpec (still only in hand-written swagger) (1)

<a id="add-resource-1"></a>
#### 1. `Microsoft.Insights/myWorkbooks`

- **Fix type:** [Resource not in TypeSpec (still only in hand-written swagger)](../fix-guide.md#add-resource) · effort ≈ 12 h
- **Bicep api-versions:** 2015-05-01, 2021-03-08
- **Problem:** `Microsoft.Insights/myWorkbooks` is defined only in hand-written swagger (specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/stable/2015-05-01/myworkbooks_API.json, specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/stable/2021-03-08/myworkbooks_API.json) that Bicep includes for 2015-05-01, 2021-03-08; the TypeSpec project does not declare it.
- **Fix:** Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.
- **Sources:** [Microsoft.Insights/ApplicationInsights/stable/2015-05-01/myworkbooks_API.json](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/stable/2015-05-01/myworkbooks_API.json) · [Microsoft.Insights/ApplicationInsights/stable/2021-03-08/myworkbooks_API.json](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/stable/2021-03-08/myworkbooks_API.json)
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md) · [applicationinsights/microsoft.insights/2021-03-08](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2021-03-08/types.md)

<a id="parameterized-type"></a>
## Resource type segment is a path parameter (not resolvable) (1)

<a id="parameterized-type-2"></a>
#### 2. `microsoft.insights/components/{scopePath}`

- **Fix type:** [Resource type segment is a path parameter (not resolvable)](../fix-guide.md#parameterized-type) · effort ≈ 8 h
- **Bicep api-versions:** 2015-05-01
- **Problem:** TypeSpec declares GET `get`, PUT `put`, DELETE `delete` on `microsoft.insights/components/{scopePath}`, where the resource type segment {scopePath} is a path parameter. resolveArmResources does not return any resource for these operations, so the Bicep type(s) `microsoft.insights/components/analyticsItems`, `microsoft.insights/components/myanalyticsItems` have no resource. The provider-or-resource-operation rule does not flag these operations.
- **Fix:** Either model each literal value as its own ARM resource (a model per value with `@segment("<value>")`, sharing a base model and interface template), or add ARM library support for a resource whose type segment is an enum-valued parameter and have resolveArmResources expand it. Decide the approach once for the provider before changing specs.
- **Sources:** [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L56) · [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:90](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L90) · [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:124](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L124)
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md)
