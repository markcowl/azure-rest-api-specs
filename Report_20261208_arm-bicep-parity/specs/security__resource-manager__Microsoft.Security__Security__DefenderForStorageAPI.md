# security › Microsoft.Security/Security/DefenderForStorageAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.Security/defenderForStorageSettings/malwareScans`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI) · [Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp:152](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L152) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** TypeSpec encoding (API-neutral) — Action path has resource segments between the decorated resource and the action · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Security/defenderForStorageSettings/{settingName}/malwareScans/{scanId}/cancelMalwareScan` is an action on `DefenderForStorageSetting` (`Microsoft.Security/defenderForStorageSettings/{settingName}`), but the action path has extra segments `/malwareScans/{scanId}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-09-01
- **Problem:** Bicep function `cancelMalwareScan` on `Microsoft.Security/defenderForStorageSettings/malwareScans`: the POST exists in TypeSpec but is an action on `Microsoft.Security/defenderForStorageSettings`. `Microsoft.Security/defenderForStorageSettings/malwareScans` is a resource in Bicep and in TypeSpec, so the action is on the wrong resource.
- **Fix:** Move `cancelMalwareScan` from `Microsoft.Security/defenderForStorageSettings`'s interface to `Microsoft.Security/defenderForStorageSettings/malwareScans`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}/malwareScans/{scanId}/cancelMalwareScan` — `cancelMalwareScan` ([Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp:152](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L152)), resolved as `Microsoft.Security/defenderForStorageSettings`
- **Bicep:** [security/microsoft.security/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2025-09-01-preview/types.md) · [security/microsoft.security/2026-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2026-01-01-preview/types.md) · [security/microsoft.security/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2026-03-01-preview/types.md) · [security/microsoft.security/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2026-09-01/types.md)

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (1)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Security/defenderForStorageSettings`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI) · [Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp:121](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L121) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2024-08-01-preview
- **Problem:** `Microsoft.Security/defenderForStorageSettings` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI`, which does not have 2024-08-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}` — `get` ([Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp:121](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L121)), resolved as `Microsoft.Security/defenderForStorageSettings`
  - PUT `/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}` — `create` ([Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp:129](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L129)), resolved as `Microsoft.Security/defenderForStorageSettings`
  - GET `/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings` — `list` ([Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp:138](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L138)), resolved as `Microsoft.Security/defenderForStorageSettings`
- **Bicep:** [security/microsoft.security/2024-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2024-08-01-preview/types.md)
