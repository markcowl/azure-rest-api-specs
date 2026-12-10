# cdn › Microsoft.Cdn/Cdn

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/cdn/resource-manager/Microsoft.Cdn/Cdn](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cdn/resource-manager/Microsoft.Cdn/Cdn)
- **Bicep folders:** `cdn_0`
- **TypeSpec issues:** 3 (3 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 3 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (3)

<a id="list-function-1"></a>
#### 1. `Microsoft.Cdn`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.Cdn/checkNameAvailability` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
  - POST `Microsoft.Cdn/checkNameAvailability` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-06-01, 2025-09-01-preview, 2025-12-01, 2026-07-01, 2026-10-01
- **Problem:** Bicep function `checkNameAvailability` on `Microsoft.Cdn`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.Cdn/checkNameAvailability` — `checkNameAvailability` ([Microsoft.Cdn/Cdn/routes.tsp:41](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L41)), resolved as **not in resolver output**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Cdn/checkNameAvailability` — `checkNameAvailabilityWithSubscription` ([Microsoft.Cdn/Cdn/routes.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L51)), resolved as **not in resolver output**
- **Bicep:** [cdn_0/microsoft.cdn/2025-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-06-01/types.md) · [cdn_0/microsoft.cdn/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-09-01-preview/types.md) · [cdn_0/microsoft.cdn/2025-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-12-01/types.md) · [cdn_0/microsoft.cdn/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2026-07-01/types.md) · [cdn_0/microsoft.cdn/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2026-10-01/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.Cdn`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.Cdn/validateProbe` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-06-01, 2025-09-01-preview, 2025-12-01, 2026-07-01, 2026-10-01
- **Problem:** Bicep function `validateProbe` on `Microsoft.Cdn`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Cdn/validateProbe` — `validateProbe` ([Microsoft.Cdn/Cdn/routes.tsp:62](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L62)), resolved as **not in resolver output**
- **Bicep:** [cdn_0/microsoft.cdn/2025-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-06-01/types.md) · [cdn_0/microsoft.cdn/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-09-01-preview/types.md) · [cdn_0/microsoft.cdn/2025-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-12-01/types.md) · [cdn_0/microsoft.cdn/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2026-07-01/types.md) · [cdn_0/microsoft.cdn/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2026-10-01/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.Cdn`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.Cdn/checkEndpointNameAvailability` (`checkEndpointNameAvailability`) has no ARM operation decorator.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-06-01, 2025-09-01-preview, 2025-12-01, 2026-07-01, 2026-10-01
- **Problem:** Bicep function `checkEndpointNameAvailability` on `Microsoft.Cdn`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `checkEndpointNameAvailability` as a provider action (`ArmProviderActionSync<>` / `@armProviderAction`) yields provider function `checkEndpointNameAvailability`.
  - [PORO-62FB5666D45772E9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L25) `needs-review` on POST `checkEndpointNameAvailability`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/checkEndpointNameAvailability` — `checkEndpointNameAvailability` ([Microsoft.Cdn/Cdn/routes.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L25)), resolved as **not in resolver output**
- **Bicep:** [cdn_0/microsoft.cdn/2025-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-06-01/types.md) · [cdn_0/microsoft.cdn/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-09-01-preview/types.md) · [cdn_0/microsoft.cdn/2025-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-12-01/types.md) · [cdn_0/microsoft.cdn/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2026-07-01/types.md) · [cdn_0/microsoft.cdn/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2026-10-01/types.md)
