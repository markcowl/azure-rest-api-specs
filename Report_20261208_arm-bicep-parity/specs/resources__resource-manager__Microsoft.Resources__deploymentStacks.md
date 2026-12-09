# resources › Microsoft.Resources/deploymentStacks

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/resources/resource-manager/Microsoft.Resources/deploymentStacks](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks)
- **Bicep folders:** `resources_9`
- **Issues:** 4 · **estimated effort:** 2.0 d

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Deployment scopes differ](#scope) | 4 | 2.0 d |

<a id="scope"></a>
## Deployment scopes differ (4)

<a id="scope-1"></a>
#### 1. `Microsoft.Resources/deploymentStacks`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2022-08-01-preview, 2024-03-01, 2025-07-01
- **Problem:** bicep readable=ManagementGroup|Subscription|ResourceGroup; typespec read ops derive All
- **Fix:** The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.
- **Sources:** [Microsoft.Resources/deploymentStacks/models.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/models.tsp#L14) · [Microsoft.Resources/deploymentStacks/routes.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/routes.tsp#L23) · [Microsoft.Resources/deploymentStacks/routes.tsp:52](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/routes.tsp#L52)
- **Bicep:** [resources_9/microsoft.resources/2022-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_9/microsoft.resources/2022-08-01-preview/types.md) · [resources_9/microsoft.resources/2024-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_9/microsoft.resources/2024-03-01/types.md) · [resources_9/microsoft.resources/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_9/microsoft.resources/2025-07-01/types.md)

<a id="scope-2"></a>
#### 2. `Microsoft.Resources/deploymentStacks`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2022-08-01-preview, 2024-03-01, 2025-07-01
- **Problem:** bicep writable=ManagementGroup|Subscription|ResourceGroup; typespec PUT ops derive All
- **Fix:** The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.
- **Sources:** [Microsoft.Resources/deploymentStacks/models.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/models.tsp#L14) · [Microsoft.Resources/deploymentStacks/routes.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/routes.tsp#L23) · [Microsoft.Resources/deploymentStacks/routes.tsp:52](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/routes.tsp#L52)
- **Bicep:** [resources_9/microsoft.resources/2022-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_9/microsoft.resources/2022-08-01-preview/types.md) · [resources_9/microsoft.resources/2024-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_9/microsoft.resources/2024-03-01/types.md) · [resources_9/microsoft.resources/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_9/microsoft.resources/2025-07-01/types.md)

<a id="scope-3"></a>
#### 3. `Microsoft.Resources/deploymentStacksWhatIfResults`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2025-07-01
- **Problem:** bicep readable=ManagementGroup|Subscription|ResourceGroup; typespec read ops derive All
- **Fix:** The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.
- **Sources:** [Microsoft.Resources/deploymentStacks/models-whatIf.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/models-whatIf.tsp#L14) · [Microsoft.Resources/deploymentStacks/routes-whatIf.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/routes-whatIf.tsp#L22) · [Microsoft.Resources/deploymentStacks/routes-whatIf.tsp:36](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/routes-whatIf.tsp#L36)
- **Bicep:** [resources_9/microsoft.resources/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_9/microsoft.resources/2025-07-01/types.md)

<a id="scope-4"></a>
#### 4. `Microsoft.Resources/deploymentStacksWhatIfResults`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2025-07-01
- **Problem:** bicep writable=ManagementGroup|Subscription|ResourceGroup; typespec PUT ops derive All
- **Fix:** The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.
- **Sources:** [Microsoft.Resources/deploymentStacks/models-whatIf.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/models-whatIf.tsp#L14) · [Microsoft.Resources/deploymentStacks/routes-whatIf.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/routes-whatIf.tsp#L22) · [Microsoft.Resources/deploymentStacks/routes-whatIf.tsp:36](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/routes-whatIf.tsp#L36)
- **Bicep:** [resources_9/microsoft.resources/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_9/microsoft.resources/2025-07-01/types.md)
