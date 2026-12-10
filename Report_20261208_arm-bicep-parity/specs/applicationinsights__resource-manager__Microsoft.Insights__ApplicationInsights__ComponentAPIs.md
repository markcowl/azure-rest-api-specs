# applicationinsights › Microsoft.Insights/ApplicationInsights/ComponentAPIs

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs)
- **Bicep folders:** `applicationinsights`
- **TypeSpec issues:** 2 (2 needing work) · **complexity:** 🟢 simple · **via PORO:** 2 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 2 | 🟢 simple |

<a id="register-resource"></a>
## Register an unregistered resource (2)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Insights/components/exportconfiguration`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs) · [Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:219](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L219) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2015-05-01
- **Problem:** TypeSpec declares GET `get`, PUT `update` for `Microsoft.Insights/components/exportconfiguration`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `exportconfiguration` (the default from the model name would be `applicationInsightsComponentExportConfigurations`); also register the parent `Microsoft.Insights/components`; Bicep's body has no `properties` envelope, so use `@Azure.ResourceManager.Legacy.customAzureResource` on the model (with `@armResourceOperations` on its interface) rather than `TrackedResource`/`ProxyResource` (see registration details).
- **Registration details:**
  - Resource model: `ComponentAPIs.ApplicationInsightsComponentExportConfiguration` ([Microsoft.Insights/ApplicationInsights/ComponentAPIs/models.tsp:190](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/models.tsp#L190))
  - Base: ProxyResource; resource-group scoped
  - ⚠️ Bicep's body has no `properties` envelope → use `@Azure.ResourceManager.Legacy.customAzureResource` on the model instead of a resource template
  - Type segment: Bicep needs `exportconfiguration`; the default from the model name is `applicationInsightsComponentExportConfigurations` → set `SegmentName = "exportconfiguration"`
  - Key: set `KeyName = "exportId"` to keep the path parameter (default would be `applicationInsightsComponentExportConfigurationName`)
  - Parent: `Microsoft.Insights/components` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `exportconfiguration` (the default from the model name would be `applicationInsightsComponentExportConfigurations`); also register the parent `Microsoft.Insights/components`; Bicep's body has no `properties` envelope, so use `@Azure.ResourceManager.Legacy.customAzureResource` on the model (with `@armResourceOperations` on its interface) rather than `TrackedResource`/`ProxyResource`.
  - [PORO-473F4889BA5F5390](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L264) `needs-review` on DELETE `delete`
  - [PORO-BED133822C68020A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L310) `needs-review` on PUT `update`
  - [PORO-F890B38A36B9E8EF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L287) `needs-review` on GET `get`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration` — `list` ([Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:219](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L219)), resolved as provider operation
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration` — `create` ([Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:241](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L241)), resolved as provider operation
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}` — `delete` ([Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:264](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L264)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}` — `get` ([Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:287](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L287)), resolved as provider operation
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}` — `update` ([Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:310](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L310)), resolved as provider operation
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Insights/components/ProactiveDetectionConfigs`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs) · [Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:455](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L455) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2015-05-01
- **Problem:** TypeSpec declares GET `get`, PUT `update` for `Microsoft.Insights/components/ProactiveDetectionConfigs`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `ProactiveDetectionConfigs` (the default from the model name would be `applicationInsightsComponentProactiveDetectionConfigurations`); also register the parent `Microsoft.Insights/components`; Bicep's body has no `properties` envelope, so use `@Azure.ResourceManager.Legacy.customAzureResource` on the model (with `@armResourceOperations` on its interface) rather than `TrackedResource`/`ProxyResource` (see registration details).
- **Registration details:**
  - Resource model: `ComponentAPIs.ApplicationInsightsComponentProactiveDetectionConfiguration` ([Microsoft.Insights/ApplicationInsights/ComponentAPIs/models.tsp:719](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/models.tsp#L719))
  - Base: ProxyResource; resource-group scoped
  - ⚠️ Bicep's body has no `properties` envelope → use `@Azure.ResourceManager.Legacy.customAzureResource` on the model instead of a resource template
  - Type segment: Bicep needs `ProactiveDetectionConfigs`; the default from the model name is `applicationInsightsComponentProactiveDetectionConfigurations` → set `SegmentName = "ProactiveDetectionConfigs"`
  - Key: set `KeyName = "ConfigurationId"` to keep the path parameter (default would be `applicationInsightsComponentProactiveDetectionConfigurationName`)
  - Parent: `Microsoft.Insights/components` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `ProactiveDetectionConfigs` (the default from the model name would be `applicationInsightsComponentProactiveDetectionConfigurations`); also register the parent `Microsoft.Insights/components`; Bicep's body has no `properties` envelope, so use `@Azure.ResourceManager.Legacy.customAzureResource` on the model (with `@armResourceOperations` on its interface) rather than `TrackedResource`/`ProxyResource`.
  - [PORO-5E73962069BB6314](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L477) `needs-review` on GET `get`
  - [PORO-62B8AB2018AC1F9F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L503) `needs-review` on PUT `update`
  - [PORO-FAFFD68FA5E3EC4B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L455) `needs-review` on GET `list`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs` — `list` ([Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:455](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L455)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}` — `get` ([Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:477](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L477)), resolved as provider operation
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}` — `update` ([Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:503](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L503)), resolved as provider operation
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md)
