# applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems)
- **Bicep folders:** `applicationinsights`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Library issues (no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource type segment is an enum-valued path parameter (needs library/emitter design)](#parameterized-type) | 1 | 🔴 complex |

<a id="parameterized-type"></a>
## Resource type segment is an enum-valued path parameter (needs library/emitter design) (1)

<a id="parameterized-type-1"></a>
#### 1. `microsoft.insights/components/{scopePath}`

- **Fix type:** [Resource type segment is an enum-valued path parameter (needs library/emitter design)](../fix-guide.md#parameterized-type) · size 🔴 complex
- **Verdict:** Library / emitter design needed — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- **Bicep api-versions:** 2015-05-01
- **Problem:** TypeSpec declares GET `get`, PUT `put`, DELETE `delete` on `microsoft.insights/components/{scopePath}`, where the resource type segment {scopePath} is a path parameter. resolveArmResources does not return any resource for these operations, so the Bicep type(s) `microsoft.insights/components/analyticsItems`, `microsoft.insights/components/myanalyticsItems` have no resource. The provider-or-resource-operation rule does not flag these operations.
- **Fix:** Either model each literal value as its own ARM resource (a model per value with `@segment("<value>")`, sharing a base model and interface template), or add ARM library support for a resource whose type segment is an enum-valued parameter and have resolveArmResources expand it. Decide the approach once for the provider before changing specs.
- **Sources:** [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L56) · [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:90](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L90) · [Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:124](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L124)
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md)
