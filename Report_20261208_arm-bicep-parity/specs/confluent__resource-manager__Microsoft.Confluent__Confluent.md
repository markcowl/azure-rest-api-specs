# confluent › Microsoft.Confluent/Confluent

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/confluent/resource-manager/Microsoft.Confluent/Confluent](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confluent/resource-manager/Microsoft.Confluent/Confluent)
- **Bicep folders:** `confluent_0`, `confluent_1`
- **Issues:** 1 · **estimated effort:** 3 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 3 h |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Confluent/agreements`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2024-07-01, 2025-07-17-preview, 2025-08-18-preview, 2026-05-01-preview, 2026-06-02-preview, 2026-10-21-preview
- **Problem:** TypeSpec declares PUT `create` for `Microsoft.Confluent/agreements`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `agreements` (the default from the model name would be `confluentAgreementResources`); mark it `@singleton("default")` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Confluent.ConfluentAgreementResource` ([Microsoft.Confluent/Confluent/models.tsp:226](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/models.tsp#L226))
  - Base: ProxyResource; subscription scoped (`@subscriptionResource`)
  - Type segment: Bicep needs `agreements`; the default from the model name is `confluentAgreementResources` → set `SegmentName = "agreements"`
  - Name: literal `default` → `@singleton("default")`
  - Bicep scopes: readable None; writable Subscription
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Confluent/agreements` — `list` ([Microsoft.Confluent/Confluent/routes.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L25)), resolved as provider operation
  - PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Confluent/agreements/default` — `create` ([Microsoft.Confluent/Confluent/routes.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L39)), resolved as provider operation
- **Bicep:** [confluent_0/microsoft.confluent/2024-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confluent_0/microsoft.confluent/2024-07-01/types.md) · [confluent_0/microsoft.confluent/2025-07-17-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confluent_0/microsoft.confluent/2025-07-17-preview/types.md) · [confluent_0/microsoft.confluent/2025-08-18-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confluent_0/microsoft.confluent/2025-08-18-preview/types.md) · [confluent_0/microsoft.confluent/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confluent_0/microsoft.confluent/2026-05-01-preview/types.md) · [confluent_0/microsoft.confluent/2026-06-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confluent_0/microsoft.confluent/2026-06-02-preview/types.md) · [confluent_0/microsoft.confluent/2026-10-21-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confluent_0/microsoft.confluent/2026-10-21-preview/types.md)
