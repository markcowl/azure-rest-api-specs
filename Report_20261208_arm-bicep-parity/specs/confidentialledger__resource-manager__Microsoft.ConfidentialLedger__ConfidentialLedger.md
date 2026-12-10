# confidentialledger › Microsoft.ConfidentialLedger/ConfidentialLedger

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger)
- **Bicep folders:** `confidentialledger_0`, `confidentialledger_1`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.ConfidentialLedger`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger) · [Microsoft.ConfidentialLedger/ConfidentialLedger/routes.tsp:17](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger/routes.tsp#L17) · **Bicep folder:** [confidentialledger_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confidentialledger_0)
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.ConfidentialLedger/checkNameAvailability` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-06-10-preview, 2026-02-23, 2026-05-22-preview
- **Problem:** Bicep function `checkNameAvailability` on `Microsoft.ConfidentialLedger`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.ConfidentialLedger/checkNameAvailability` — `checkNameAvailability` ([Microsoft.ConfidentialLedger/ConfidentialLedger/routes.tsp:17](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger/routes.tsp#L17)), resolved as **not in resolver output**
- **Bicep:** [confidentialledger_0/microsoft.confidentialledger/2025-06-10-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confidentialledger_0/microsoft.confidentialledger/2025-06-10-preview/types.md) · [confidentialledger_0/microsoft.confidentialledger/2026-02-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confidentialledger_0/microsoft.confidentialledger/2026-02-23/types.md) · [confidentialledger_0/microsoft.confidentialledger/2026-05-22-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confidentialledger_0/microsoft.confidentialledger/2026-05-22-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger) · **Bicep folder:** [confidentialledger_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confidentialledger_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-12-01-preview, 2021-05-13-preview, 2022-05-13, 2022-09-08-preview, 2023-01-26-preview, 2023-06-28-preview, 2024-07-09-preview, 2024-09-19-preview
- **Problem:** 8/11 bicep api-versions have no TypeSpec version: 2020-12-01-preview, 2021-05-13-preview, 2022-05-13, 2022-09-08-preview, 2023-01-26-preview, 2023-06-28-preview, 2024-07-09-preview, 2024-09-19-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
