# alertsmanagement › Microsoft.AlertsManagement/PreviewAlertRule

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule)
- **Bicep folders:** `alertsmanagement_4`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.AlertsManagement`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule) · [Microsoft.AlertsManagement/PreviewAlertRule/routes.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule/routes.tsp#L23) · **Bicep folder:** [alertsmanagement_4](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/alertsmanagement_4)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.AlertsManagement/previewAlertRule` (`previewAlertRule`) has no ARM operation decorator.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-07-01-preview
- **Problem:** Bicep function `previewAlertRule` on `Microsoft.AlertsManagement`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `previewAlertRule` as a provider action (`ArmProviderActionSync<>` / `@armProviderAction`) yields provider function `previewAlertRule`.
  - [PORO-A14874B65613E5BD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule/routes.tsp#L23) `needs-review` on POST `previewAlertRule`
- **TypeSpec operations on this type's paths:**
  - POST `/{resourceId}/providers/Microsoft.AlertsManagement/previewAlertRule` — `previewAlertRule` ([Microsoft.AlertsManagement/PreviewAlertRule/routes.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule/routes.tsp#L23)), resolved as **not in resolver output**
- **Bicep:** [alertsmanagement_4/microsoft.alertsmanagement/2025-07-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/alertsmanagement_4/microsoft.alertsmanagement/2025-07-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule) · **Bicep folder:** [alertsmanagement_4](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/alertsmanagement_4)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2025-05-01-preview
- **Problem:** 1/2 bicep api-versions have no TypeSpec version: 2025-05-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
