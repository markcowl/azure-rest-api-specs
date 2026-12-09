# subscription › Microsoft.Subscription/Subscription

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/subscription/resource-manager/Microsoft.Subscription/Subscription](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/subscription/resource-manager/Microsoft.Subscription/Subscription)
- **Bicep folders:** `subscription`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.Subscription/policies`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-11-01-preview
- **Problem:** extra in typespec: allowtransfers, servicetenants
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp#L13)
- **Bicep:** [subscription/microsoft.subscription/2025-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/subscription/microsoft.subscription/2025-11-01-preview/types.md)
