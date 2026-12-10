# security › Microsoft.Security/Security/ATPSettingsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource name constraint differs](#resource-name) | 1 | 🟢 simple |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 1 | — |

<a id="resource-name"></a>
## Resource name constraint differs (1)

<a id="resource-name-1"></a>
#### 1. `Microsoft.Security/advancedThreatProtectionSettings`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI) · [Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp#L15) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** Wire-API change (needs breaking-change approval) — TypeSpec and Bicep disagree on the literal name; aligning them changes the wire path. · cause: Resource name constraint is not in the wire API (—) · **needs consultation:** Breaking wire-API changes (need breaking-change approval)
  - `current`: no generated swagger to check.
  - TypeSpec-only names: `default`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2019-01-01
- **Problem:** bicep [current] vs typespec [default]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp#L15)
- **Bicep:** [security/microsoft.security/2019-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01/types.md)

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (1)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Security/advancedThreatProtectionSettings`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI) · [Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp:62](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp#L62) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-01-preview
- **Problem:** `Microsoft.Security/advancedThreatProtectionSettings` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI`, which does not have 2017-08-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/{resourceId}/providers/Microsoft.Security/advancedThreatProtectionSettings/{settingName}` — `get` ([Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp:62](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp#L62)), resolved as `Microsoft.Security/advancedThreatProtectionSettings`
  - PUT `/{resourceId}/providers/Microsoft.Security/advancedThreatProtectionSettings/{settingName}` — `create` ([Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp#L72)), resolved as `Microsoft.Security/advancedThreatProtectionSettings`
- **Bicep:** [security/microsoft.security/2017-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2017-08-01-preview/types.md)
