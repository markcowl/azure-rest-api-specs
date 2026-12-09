# resources › Microsoft.Resources/deploymentScripts

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/resources/resource-manager/Microsoft.Resources/deploymentScripts](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts)
- **Bicep folders:** `resources_8`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.Resources/deploymentScripts`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2019-10-01-preview, 2020-10-01, 2023-08-01
- **Problem:** missing in typespec: properties Also: missing in typespec: arguments, azcliversion, azpowershellversion, cleanuppreference, containersettings, environmentvariables, forceupdatetag, outputs, primaryscripturi, provisioningstate, retentioninterval, scriptcontent, status, storageaccountsettings, supportingscripturis, timeout
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Resources/deploymentScripts/DeploymentScript.tsp:33](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L33)
- **Bicep:** [resources_8/microsoft.resources/2019-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_8/microsoft.resources/2019-10-01-preview/types.md) · [resources_8/microsoft.resources/2020-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_8/microsoft.resources/2020-10-01/types.md) · [resources_8/microsoft.resources/2023-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_8/microsoft.resources/2023-08-01/types.md)
