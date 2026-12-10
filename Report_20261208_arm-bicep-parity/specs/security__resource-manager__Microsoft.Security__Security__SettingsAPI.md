# security › Microsoft.Security/Security/SettingsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 1 | — |

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (1)

<a id="version-not-in-owning-project-1"></a>
#### 1. `Microsoft.Security/settings`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/SettingsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI) · [Microsoft.Security/Security/SettingsAPI/Setting.tsp:45](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI/Setting.tsp#L45) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-01-preview, 2019-01-01
- **Problem:** `Microsoft.Security/settings` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI`, which does not have 2017-08-01-preview, 2019-01-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/settings/{settingName}` — `get` ([Microsoft.Security/Security/SettingsAPI/Setting.tsp:45](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI/Setting.tsp#L45)), resolved as `Microsoft.Security/settings`
  - PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Security/settings/{settingName}` — `update` ([Microsoft.Security/Security/SettingsAPI/Setting.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI/Setting.tsp#L55)), resolved as `Microsoft.Security/settings`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/settings` — `list` ([Microsoft.Security/Security/SettingsAPI/Setting.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI/Setting.tsp#L65)), resolved as `Microsoft.Security/settings`
- **Bicep:** [security/microsoft.security/2017-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2017-08-01-preview/types.md) · [security/microsoft.security/2019-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01/types.md)
