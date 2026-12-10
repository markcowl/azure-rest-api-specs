# applicationinsights › Microsoft.Insights/ApplicationInsights/Favorites

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites)
- **Bicep folders:** `applicationinsights`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Insights/components/favorites`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites) · [Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L24) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2015-05-01
- **Problem:** TypeSpec declares GET `get`, PUT `add` for `Microsoft.Insights/components/favorites`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `favorites` (the default from the model name would be `applicationInsightsComponentFavorites`); also register the parent `Microsoft.Insights/components`; Bicep's body has no `properties` envelope, so use `@Azure.ResourceManager.Legacy.customAzureResource` on the model (with `@armResourceOperations` on its interface) rather than `TrackedResource`/`ProxyResource` (see registration details).
- **Registration details:**
  - Resource model: `Favorites.ApplicationInsightsComponentFavorite` ([Microsoft.Insights/ApplicationInsights/Favorites/models.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/models.tsp#L76))
  - Base: ProxyResource; resource-group scoped
  - ⚠️ Bicep's body has no `properties` envelope → use `@Azure.ResourceManager.Legacy.customAzureResource` on the model instead of a resource template
  - Type segment: Bicep needs `favorites`; the default from the model name is `applicationInsightsComponentFavorites` → set `SegmentName = "favorites"`
  - Key: set `KeyName = "favoriteId"` to keep the path parameter (default would be `applicationInsightsComponentFavoriteName`)
  - Parent: `Microsoft.Insights/components` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `favorites` (the default from the model name would be `applicationInsightsComponentFavorites`); also register the parent `Microsoft.Insights/components`; Bicep's body has no `properties` envelope, so use `@Azure.ResourceManager.Legacy.customAzureResource` on the model (with `@armResourceOperations` on its interface) rather than `TrackedResource`/`ProxyResource`.
  - [PORO-13901C651D79944A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L121) `needs-review` on PATCH `update`
  - [PORO-15F0622AD5D02D3A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L68) `needs-review` on GET `get`
  - [PORO-BE5F26A3FEC10A08](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L150) `needs-review` on DELETE `delete`
  - [PORO-E36FB771F68FB2D9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L91) `needs-review` on PUT `add`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites` — `list` ([Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L24)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}` — `get` ([Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp:68](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L68)), resolved as provider operation
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}` — `add` ([Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp:91](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L91)), resolved as provider operation
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}` — `update` ([Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp:121](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L121)), resolved as provider operation
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}` — `delete` ([Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp:150](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L150)), resolved as provider operation
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md)
