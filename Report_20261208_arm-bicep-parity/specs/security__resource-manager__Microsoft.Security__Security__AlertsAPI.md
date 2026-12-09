# security › Microsoft.Security/Security/AlertsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI)
- **Bicep folders:** `security`
- **Issues:** 4 · **estimated effort:** 6.0 d

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource not in TypeSpec (still only in hand-written swagger)](#add-resource) | 4 | 6.0 d |

<a id="add-resource"></a>
## Resource not in TypeSpec (still only in hand-written swagger) (4)

<a id="add-resource-1"></a>
#### 1. `Microsoft.Security/iotSecuritySolutions/iotAlerts`

- **Fix type:** [Resource not in TypeSpec (still only in hand-written swagger)](../fix-guide.md#add-resource) · effort ≈ 12 h
- **Bicep api-versions:** 2019-08-01
- **Problem:** `Microsoft.Security/iotSecuritySolutions/iotAlerts` is defined only in hand-written swagger (specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotAlerts.json) that Bicep includes for 2019-08-01; the TypeSpec project does not declare it.
- **Fix:** Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.
- **Sources:** [Microsoft.Security/Security/stable/2019-08-01/iotAlerts.json](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotAlerts.json)
- **Bicep:** [security/microsoft.security/2019-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-08-01/types.md)

<a id="add-resource-2"></a>
#### 2. `Microsoft.Security/iotSecuritySolutions/iotAlertTypes`

- **Fix type:** [Resource not in TypeSpec (still only in hand-written swagger)](../fix-guide.md#add-resource) · effort ≈ 12 h
- **Bicep api-versions:** 2019-08-01
- **Problem:** `Microsoft.Security/iotSecuritySolutions/iotAlertTypes` is defined only in hand-written swagger (specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotAlertTypes.json) that Bicep includes for 2019-08-01; the TypeSpec project does not declare it.
- **Fix:** Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.
- **Sources:** [Microsoft.Security/Security/stable/2019-08-01/iotAlertTypes.json](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotAlertTypes.json)
- **Bicep:** [security/microsoft.security/2019-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-08-01/types.md)

<a id="add-resource-3"></a>
#### 3. `Microsoft.Security/iotSecuritySolutions/iotRecommendations`

- **Fix type:** [Resource not in TypeSpec (still only in hand-written swagger)](../fix-guide.md#add-resource) · effort ≈ 12 h
- **Bicep api-versions:** 2019-08-01
- **Problem:** `Microsoft.Security/iotSecuritySolutions/iotRecommendations` is defined only in hand-written swagger (specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotRecommendations.json) that Bicep includes for 2019-08-01; the TypeSpec project does not declare it.
- **Fix:** Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.
- **Sources:** [Microsoft.Security/Security/stable/2019-08-01/iotRecommendations.json](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotRecommendations.json)
- **Bicep:** [security/microsoft.security/2019-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-08-01/types.md)

<a id="add-resource-4"></a>
#### 4. `Microsoft.Security/iotSecuritySolutions/iotRecommendationTypes`

- **Fix type:** [Resource not in TypeSpec (still only in hand-written swagger)](../fix-guide.md#add-resource) · effort ≈ 12 h
- **Bicep api-versions:** 2019-08-01
- **Problem:** `Microsoft.Security/iotSecuritySolutions/iotRecommendationTypes` is defined only in hand-written swagger (specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotRecommendationTypes.json) that Bicep includes for 2019-08-01; the TypeSpec project does not declare it.
- **Fix:** Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.
- **Sources:** [Microsoft.Security/Security/stable/2019-08-01/iotRecommendationTypes.json](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotRecommendationTypes.json)
- **Bicep:** [security/microsoft.security/2019-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-08-01/types.md)
