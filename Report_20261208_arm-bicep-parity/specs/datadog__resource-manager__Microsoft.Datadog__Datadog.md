# datadog › Microsoft.Datadog/Datadog

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/datadog/resource-manager/Microsoft.Datadog/Datadog](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog)
- **Bicep folders:** `datadog_0`, `datadog_1`
- **Issues:** 1 · **estimated effort:** 3 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 3 h |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Datadog/agreements`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-06-11, 2025-11-03-preview, 2025-12-26-preview
- **Problem:** TypeSpec declares PUT `createOrUpdate` for `Microsoft.Datadog/agreements`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `agreements` (the default from the model name would be `datadogAgreementResources`); mark it `@singleton("default")` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Datadog.DatadogAgreementResource` ([Microsoft.Datadog/Datadog/models.tsp:177](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/models.tsp#L177))
  - Base: ProxyResource; subscription scoped (`@subscriptionResource`)
  - Type segment: Bicep needs `agreements`; the default from the model name is `datadogAgreementResources` → set `SegmentName = "agreements"`
  - Name: literal `default` → `@singleton("default")`
  - Bicep scopes: readable None; writable Subscription
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Datadog/agreements` — `list` ([Microsoft.Datadog/Datadog/routes.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/routes.tsp#L26)), resolved as provider operation
  - PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Datadog/agreements/default` — `createOrUpdate` ([Microsoft.Datadog/Datadog/routes.tsp:38](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/routes.tsp#L38)), resolved as provider operation
- **Bicep:** [datadog_0/microsoft.datadog/2025-06-11](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0/microsoft.datadog/2025-06-11/types.md) · [datadog_0/microsoft.datadog/2025-11-03-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0/microsoft.datadog/2025-11-03-preview/types.md) · [datadog_0/microsoft.datadog/2025-12-26-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0/microsoft.datadog/2025-12-26-preview/types.md)
