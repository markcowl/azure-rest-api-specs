# security › Microsoft.Security/Security/LocationsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Security/locations`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/LocationsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI) · [Microsoft.Security/Security/LocationsAPI/AscLocation.tsp:43](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L43) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2015-06-01-preview
- **Problem:** TypeSpec declares GET `get` for `Microsoft.Security/locations`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("locations")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `LocationsAPI.AscLocation` ([Microsoft.Security/Security/LocationsAPI/AscLocation.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L26))
  - Base: ProxyResource; subscription scoped (`@subscriptionResource`)
  - Type segment: the model already declares `locations`, which matches Bicep ✓
  - Key: the model already declares `ascLocation`, matching the path parameter ✓
  - Bicep scopes: readable Subscription; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("locations")` ✓.
  - [PORO-DA61E5945228FF3A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L43) `unregistered-resource` on GET `get`
  - [PORO-E298517DD180F0C5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L53) `unregistered-resource` on GET `list`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}` — `get` ([Microsoft.Security/Security/LocationsAPI/AscLocation.tsp:43](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L43)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations` — `list` ([Microsoft.Security/Security/LocationsAPI/AscLocation.tsp:53](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L53)), resolved as **not in resolver output**
- **Bicep:** [security/microsoft.security/2015-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2015-06-01-preview/types.md)
