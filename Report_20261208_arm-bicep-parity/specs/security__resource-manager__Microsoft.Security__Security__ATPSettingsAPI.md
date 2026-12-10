# security › Microsoft.Security/Security/ATPSettingsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource name constraint differs](#resource-name) | 1 | 🟢 simple |

<a id="resource-name"></a>
## Resource name constraint differs (1)

<a id="resource-name-1"></a>
#### 1. `Microsoft.Security/advancedThreatProtectionSettings`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **Verdict:** Wire-API change (needs breaking-change approval) — TypeSpec and Bicep disagree on the literal name; aligning them changes the wire path. · cause: Resource name constraint is not in the wire API (—) · **needs consultation:** Breaking wire-API changes (need breaking-change approval)
  - `current`: no generated swagger to check.
  - TypeSpec-only names: `default`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2019-01-01
- **Problem:** bicep [current] vs typespec [default]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ATPSettingsAPI/AdvancedThreatProtectionSetting.tsp#L15)
- **Bicep:** [security/microsoft.security/2019-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01/types.md)
