# management › Microsoft.Management/ManagementGroups

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/management/resource-manager/Microsoft.Management/ManagementGroups](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/management/resource-manager/Microsoft.Management/ManagementGroups)
- **Bicep folders:** `management_0`
- **TypeSpec issues:** 3 (3 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 3 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (3)

<a id="list-function-1"></a>
#### 1. `Microsoft.Management`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.Management/checkNameAvailability` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2023-04-01
- **Problem:** Bicep function `checkNameAvailability` on `Microsoft.Management`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.Management/checkNameAvailability` — `checkNameAvailability` ([Microsoft.Management/ManagementGroups/routes.tsp:124](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/management/resource-manager/Microsoft.Management/ManagementGroups/routes.tsp#L124)), resolved as **not in resolver output**
- **Bicep:** [management_0/microsoft.management/2023-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/management_0/microsoft.management/2023-04-01/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.Management`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.Management/startTenantBackfill` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2023-04-01
- **Problem:** Bicep function `startTenantBackfill` on `Microsoft.Management`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.Management/startTenantBackfill` — `startTenantBackfill` ([Microsoft.Management/ManagementGroups/routes.tsp:132](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/management/resource-manager/Microsoft.Management/ManagementGroups/routes.tsp#L132)), resolved as **not in resolver output**
- **Bicep:** [management_0/microsoft.management/2023-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/management_0/microsoft.management/2023-04-01/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.Management`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.Management/tenantBackfillStatus` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2023-04-01
- **Problem:** Bicep function `tenantBackfillStatus` on `Microsoft.Management`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.Management/tenantBackfillStatus` — `tenantBackfillStatus` ([Microsoft.Management/ManagementGroups/routes.tsp:137](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/management/resource-manager/Microsoft.Management/ManagementGroups/routes.tsp#L137)), resolved as **not in resolver output**
- **Bicep:** [management_0/microsoft.management/2023-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/management_0/microsoft.management/2023-04-01/types.md)
