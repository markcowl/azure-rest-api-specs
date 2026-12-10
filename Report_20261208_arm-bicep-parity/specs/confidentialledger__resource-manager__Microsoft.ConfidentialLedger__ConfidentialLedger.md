# confidentialledger › Microsoft.ConfidentialLedger/ConfidentialLedger

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger)
- **Bicep folders:** `confidentialledger_0`, `confidentialledger_1`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.ConfidentialLedger`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.ConfidentialLedger/checkNameAvailability` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-06-10-preview, 2026-02-23, 2026-05-22-preview
- **Problem:** Bicep function `checkNameAvailability` on `Microsoft.ConfidentialLedger`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.ConfidentialLedger/checkNameAvailability` — `checkNameAvailability` ([Microsoft.ConfidentialLedger/ConfidentialLedger/routes.tsp:17](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger/routes.tsp#L17)), resolved as **not in resolver output**
- **Bicep:** [confidentialledger_0/microsoft.confidentialledger/2025-06-10-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confidentialledger_0/microsoft.confidentialledger/2025-06-10-preview/types.md) · [confidentialledger_0/microsoft.confidentialledger/2026-02-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confidentialledger_0/microsoft.confidentialledger/2026-02-23/types.md) · [confidentialledger_0/microsoft.confidentialledger/2026-05-22-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confidentialledger_0/microsoft.confidentialledger/2026-05-22-preview/types.md)
