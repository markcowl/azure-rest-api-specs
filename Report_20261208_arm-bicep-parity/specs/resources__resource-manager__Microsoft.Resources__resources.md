# resources › Microsoft.Resources/resources

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/resources/resource-manager/Microsoft.Resources/resources](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources)
- **Bicep folders:** `resources_11`
- **TypeSpec issues:** 3 (3 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 3
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Deployment scopes differ](#scope) | 3 | 🟢 simple |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 1 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="scope"></a>
## Deployment scopes differ (3)

<a id="scope-1"></a>
#### 1. `Microsoft.Resources/resourceGroups`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **TypeSpec:** [resources/resource-manager/Microsoft.Resources/resources](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources) · [Microsoft.Resources/resources/ResourceGroup.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L13) · **Bicep folder:** [resources_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_11)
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
- **TypeSpec:** [resources/resource-manager/Microsoft.Resources/resources](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources) · [Microsoft.Resources/resources/ResourceGroup.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L13) · **Bicep folder:** [resources_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_11)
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
- **TypeSpec:** [resources/resource-manager/Microsoft.Resources/resources](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources) · [Microsoft.Resources/resources/ResourceGroup.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L13) · **Bicep folder:** [resources_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_11)
- **Verdict:** API not in TypeSpec — TypeSpec has no PUT on `Microsoft.Resources/resourceGroups`. · **needs consultation:** Resources not in TypeSpec (service team; likely next api-version)
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-04-01
- **Problem:** bicep writable=Subscription; typespec PUT ops derive None
- **Fix:** Bicep deploys this resource but TypeSpec has no PUT attached to it. Attach the PUT (`ArmResourceCreateOrReplaceAsync<>` / `@armResourceCreateOrUpdate`) to the resource's interface.
- **Sources:** [Microsoft.Resources/resources/ResourceGroup.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L13) · [Microsoft.Resources/resources/ResourceGroup.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L35) · [Microsoft.Resources/resources/ResourceGroup.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L51) · [Microsoft.Resources/resources/ResourceGroup.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/ResourceGroup.tsp#L61)
- **Bicep:** [resources_11/microsoft.resources/2025-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_11/microsoft.resources/2025-04-01/types.md)

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (1)

<a id="generator-filter-4"></a>
#### 4. `/`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [resources/resource-manager/Microsoft.Resources/resources](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources) · [Microsoft.Resources/resources/GenericResource.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/GenericResource.tsp#L16) · **Bicep folder:** [resources_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_11)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-04-01
- **Problem:** typespec-only resource (Tracked; ops: read,createOrUpdate,update,delete,checkExistence)
- **Fix:** Filter: Bicep expands parameterized type segments to literal values and skips by-id paths with no literal type; expand enum values or exclude.
- **Sources:** [Microsoft.Resources/resources/GenericResource.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/GenericResource.tsp#L16)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-5"></a>
#### 5. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [resources/resource-manager/Microsoft.Resources/resources](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources) · **Bicep folder:** [resources_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_11)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-11-01, 2016-02-01, 2016-07-01, 2016-09-01, 2017-05-10, 2018-02-01, 2018-05-01, 2019-03-01, 2019-05-01, 2019-05-10, 2019-07-01, 2019-08-01, 2019-10-01, 2020-06-01, 2020-08-01, 2020-10-01, 2021-01-01, 2021-04-01, 2022-09-01, 2023-07-01, 2024-03-01, 2024-07-01, 2024-11-01, 2025-03-01, 2025-08-01-preview
- **Problem:** 25/26 bicep api-versions have no TypeSpec version: 2015-11-01, 2016-02-01, 2016-07-01, 2016-09-01, 2017-05-10, 2018-02-01, 2018-05-01, 2019-03-01, 2019-05-01, 2019-05-10, 2019-07-01, 2019-08-01, 2019-10-01, 2020-06-01, 2020-08-01, 2020-10-01, 2021-01-01, 2021-04-01, 2022-09-01, 2023-07-01, 2024-03-01, 2024-07-01, 2024-11-01, 2025-03-01, 2025-08-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
