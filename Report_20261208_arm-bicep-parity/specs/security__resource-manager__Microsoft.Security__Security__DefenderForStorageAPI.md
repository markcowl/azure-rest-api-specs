# security › Microsoft.Security/Security/DefenderForStorageAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.Security/defenderForStorageSettings/malwareScans`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.Security/defenderForStorageSettings/{settingName}/malwareScans/{scanId}/cancelMalwareScan` (`cancelMalwareScan`) has no ARM operation decorator (only `@armOperationRoute`) although its interface is `@armResourceOperations`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-09-01
- **Problem:** Bicep function `cancelMalwareScan` on `Microsoft.Security/defenderForStorageSettings/malwareScans`: the POST exists in TypeSpec but is an action on `Microsoft.Security/defenderForStorageSettings`. `Microsoft.Security/defenderForStorageSettings/malwareScans` is a resource in Bicep and in TypeSpec, so the action is on the wrong resource.
- **Fix:** Move `cancelMalwareScan` from `Microsoft.Security/defenderForStorageSettings`'s interface to `Microsoft.Security/defenderForStorageSettings/malwareScans`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}/malwareScans/{scanId}/cancelMalwareScan` — `cancelMalwareScan` ([Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp:152](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L152)), resolved as `Microsoft.Security/defenderForStorageSettings`
- **Bicep:** [security/microsoft.security/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2025-09-01-preview/types.md) · [security/microsoft.security/2026-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2026-01-01-preview/types.md) · [security/microsoft.security/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2026-03-01-preview/types.md) · [security/microsoft.security/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2026-09-01/types.md)
