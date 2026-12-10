# resources › Microsoft.Resources/resources

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/resources/resource-manager/Microsoft.Resources/resources](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources)
- **Bicep folders:** `resources_11`
- **TypeSpec issues:** 3 (3 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Deployment scopes differ](#scope) | 3 | 🟢 simple |

<a id="scope"></a>
## Deployment scopes differ (3)

<a id="scope-1"></a>
#### 1. `Microsoft.Resources/resourceGroups`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **Verdict:** API not in TypeSpec — TypeSpec has no GET on `Microsoft.Resources/resourceGroups`. · **needs consultation:** Resources not in TypeSpec (service team; likely next api-version)
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-04-01
- **Problem:** no /providers/Microsoft.Resources segment in path
- **Fix:** The resource's instance path prefix doesn't map to a deployment scope. Use a standard parent/scope (`@subscriptionResource`, `@tenantResource`, `Extension.ScopeParameter`, resource-group default).
- **Sources:** [Microsoft.Resources/resources/ResourceGroup.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L13) · [Microsoft.Resources/resources/ResourceGroup.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L35) · [Microsoft.Resources/resources/ResourceGroup.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L51) · [Microsoft.Resources/resources/ResourceGroup.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L61)
- **Bicep:** [resources_11/microsoft.resources/2025-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_11/microsoft.resources/2025-04-01/types.md)

<a id="scope-2"></a>
#### 2. `Microsoft.Resources/resourceGroups`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **Verdict:** API not in TypeSpec — TypeSpec has no GET on `Microsoft.Resources/resourceGroups`. · **needs consultation:** Resources not in TypeSpec (service team; likely next api-version)
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-04-01
- **Problem:** bicep readable=Subscription; typespec read ops derive None
- **Fix:** Bicep reads this resource but TypeSpec has no GET attached to it. Attach the GET (`ArmResourceRead<>` / `@armResourceRead`) to the resource's interface.
- **Sources:** [Microsoft.Resources/resources/ResourceGroup.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L13) · [Microsoft.Resources/resources/ResourceGroup.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L35) · [Microsoft.Resources/resources/ResourceGroup.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L51) · [Microsoft.Resources/resources/ResourceGroup.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L61)
- **Bicep:** [resources_11/microsoft.resources/2025-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_11/microsoft.resources/2025-04-01/types.md)

<a id="scope-3"></a>
#### 3. `Microsoft.Resources/resourceGroups`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **Verdict:** API not in TypeSpec — TypeSpec has no PUT on `Microsoft.Resources/resourceGroups`. · **needs consultation:** Resources not in TypeSpec (service team; likely next api-version)
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-04-01
- **Problem:** bicep writable=Subscription; typespec PUT ops derive None
- **Fix:** Bicep deploys this resource but TypeSpec has no PUT attached to it. Attach the PUT (`ArmResourceCreateOrReplaceAsync<>` / `@armResourceCreateOrUpdate`) to the resource's interface.
- **Sources:** [Microsoft.Resources/resources/ResourceGroup.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L13) · [Microsoft.Resources/resources/ResourceGroup.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L35) · [Microsoft.Resources/resources/ResourceGroup.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L51) · [Microsoft.Resources/resources/ResourceGroup.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L61)
- **Bicep:** [resources_11/microsoft.resources/2025-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_11/microsoft.resources/2025-04-01/types.md)
