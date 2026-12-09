# security › Microsoft.Security/Security/SettingsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI)
- **Bicep folders:** `security`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.Security/settings`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2022-05-01
- **Problem:** missing in typespec: properties Also: missing in typespec: enabled
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Security/Security/SettingsAPI/Setting.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SettingsAPI/Setting.tsp#L16)
- **Bicep:** [security/microsoft.security/2022-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2022-05-01/types.md)
