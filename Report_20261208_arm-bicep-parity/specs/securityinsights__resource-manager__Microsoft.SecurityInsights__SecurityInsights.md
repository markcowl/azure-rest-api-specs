# securityinsights › Microsoft.SecurityInsights/SecurityInsights

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights)
- **Bicep folders:** `securityinsights`
- **TypeSpec issues:** 9 (9 needing work) · **complexity:** 🟢 simple · **via PORO:** 2 fixed, 2 related, 0 rule gap · **Bicep-specific:** 5
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 4 | 🟢 simple |
| [Deployment scopes differ](#scope) | 2 | 🟢 simple |
| [Operation attached to the wrong resource model](#wrong-model) | 2 | 🟢 simple |
| [Resource action missing from some TypeSpec versions](#function-versioning) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (4)

<a id="list-function-1"></a>
#### 1. `Microsoft.SecurityInsights/enrichment`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/routes.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L72) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.SecurityInsights/enrichment/{enrichmentType}/listGeodataByIp` (`listGeodataByIp`) has no ARM operation decorator.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** Bicep function `listGeodataByIp` on `Microsoft.SecurityInsights/enrichment`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into `Microsoft.SecurityInsights/enrichment`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.SecurityInsights/enrichment` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.SecurityInsights/enrichment` the generator would need the generator-function-owner rule (attach functions by path type) to emit `listGeodataByIp`.
  - [PORO-296BF62D8E5E1FAD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L72) `needs-review` on POST `listGeodataByIp`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listGeodataByIp` — `listGeodataByIp` ([Microsoft.SecurityInsights/SecurityInsights/routes.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L72)), resolved as **not in resolver output**
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.SecurityInsights/enrichment`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/routes.tsp:110](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L110) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.SecurityInsights/enrichment/{enrichmentType}/listWhoisByDomain` (`listWhoisByDomain`) has no ARM operation decorator.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** Bicep function `listWhoisByDomain` on `Microsoft.SecurityInsights/enrichment`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into `Microsoft.SecurityInsights/enrichment`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.SecurityInsights/enrichment` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.SecurityInsights/enrichment` the generator would need the generator-function-owner rule (attach functions by path type) to emit `listWhoisByDomain`.
  - [PORO-C66CB435A2B939FE](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L110) `needs-review` on POST `listWhoisByDomain`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listWhoisByDomain` — `listWhoisByDomain` ([Microsoft.SecurityInsights/SecurityInsights/routes.tsp:110](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L110)), resolved as **not in resolver output**
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.SecurityInsights/threatIntelligence`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/routes.tsp:203](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L203) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation in an interface without `@armResourceOperations` · cause: ARM operation in an interface without `@armResourceOperations` (`arm-resource-interface-requires-decorator` (exists; suppressed in these specs))
  - POST `Microsoft.SecurityInsights/threatIntelligence/main/createIndicator` is decorated `@extensionResourceOperation, @armResourceAction` on a registered resource, but interface `ThreatIntelligenceIndicatorOperationGroup` has no `@armResourceOperations`, and resolveArmResources drops it.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** Bicep function `createIndicator` on `Microsoft.SecurityInsights/threatIntelligence`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.SecurityInsights/threatIntelligence`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/createIndicator` — `createIndicator` ([Microsoft.SecurityInsights/SecurityInsights/routes.tsp:203](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L203)), resolved as **not in resolver output**
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="list-function-4"></a>
#### 4. `Microsoft.SecurityInsights/threatIntelligence`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/routes.tsp:219](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L219) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation in an interface without `@armResourceOperations` · cause: ARM operation in an interface without `@armResourceOperations` (`arm-resource-interface-requires-decorator` (exists; suppressed in these specs))
  - POST `Microsoft.SecurityInsights/threatIntelligence/main/queryIndicators` is decorated `@extensionResourceOperation, @armResourceAction` on a registered resource, but interface `ThreatIntelligenceIndicatorOperationGroup` has no `@armResourceOperations`, and resolveArmResources drops it.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** Bicep function `queryIndicators` on `Microsoft.SecurityInsights/threatIntelligence`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.SecurityInsights/threatIntelligence`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/queryIndicators` — `queryIndicators` ([Microsoft.SecurityInsights/SecurityInsights/routes.tsp:219](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L219)), resolved as **not in resolver output**
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="scope"></a>
## Deployment scopes differ (2)

<a id="scope-5"></a>
#### 5. `Microsoft.SecurityInsights/alertRules/actions`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L13) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - PUT `Microsoft.SecurityInsights/alertRules/{ruleId}/actions/{actionId}` (`createOrUpdate`) has no ARM operation decorator although its interface is `@armResourceOperations`.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** bicep writable=All; typespec PUT ops derive None
- **Fix:** The PUT for this resource is declared without an ARM operation template/decorator, so it is not attached to the resource and contributes no writable scope. Declare it with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) on the resource's `@armResourceOperations` interface.
- **provider-or-resource-operation:** **Yes** — Yes: the violation is on this resource's own PUT; resolving it by declaring the operation with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) attaches it to the resource and yields the Bicep writable scope (All) from its path.
  - [PORO-91C9EC672E614219](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L52) `no-operation-decorator` on PUT `createOrUpdate`
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L13) · [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L35)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="scope-6"></a>
#### 6. `Microsoft.SecurityInsights/threatIntelligence/indicators`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L14) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - PUT `Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}` names `ThreatIntelligenceIndicatorModel` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** bicep writable=All; typespec PUT ops derive None
- **Fix:** The PUT for this resource is declared without an ARM operation template/decorator, so it is not attached to the resource and contributes no writable scope. Declare it with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) on the resource's `@armResourceOperations` interface.
- **provider-or-resource-operation:** **Yes** — Yes: the violation is on this resource's own PUT; resolving it by declaring the operation with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) attaches it to the resource and yields the Bicep writable scope (All) from its path.
  - [PORO-F02A74A76015AF56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L53) `unregistered-resource` on PUT `create`
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L14) · [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:38](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L38)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="wrong-model"></a>
## Operation attached to the wrong resource model (2)

<a id="wrong-model-7"></a>
#### 7. `Microsoft.SecurityInsights/alertRules/actions`

- **Fix type:** [Operation attached to the wrong resource model](../fix-guide.md#wrong-model) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L13) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** missing in typespec: triggeruri
- **Root cause:** wrong-model-association: The alertRules/actions PUT is built from the raw Azure.ResourceManager.Foundations.ArmCreateOperation with @autoRoute and Request = ActionRequest, so resolveArmResources does not attach it to the ActionResponse resource (the resource only has read/delete/list). The TS side therefore has no PUT request bag, and triggerUri (write-only, only on ActionRequestProperties) is reported missing although the TypeSpec swagger and Bicep have it.
- **Fix:** Use a standard resource template (e.g. Extension.CreateOrReplaceSync<..., ActionResponse, Request = ActionRequest> or Legacy.CreateOrUpdateSync) for the PUT so it is registered as the resource's createOrUpdate; tool: also pick up PUT operations at the resource path from providerOperations.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L13)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="wrong-model-8"></a>
#### 8. `Microsoft.SecurityInsights/threatIntelligence/indicators`

- **Fix type:** [Operation attached to the wrong resource model](../fix-guide.md#wrong-model) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L14) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** extra in typespec: kind
- **Root cause:** wrong-model-association: The PUT is `create is Extension.CreateOrReplaceSync<OperationalInsights, ThreatIntelligenceIndicatorModel, Response = ThreatIntelligenceInformation, OverrideResourceName = ...>`, i.e. templated on a model that is not the registered resource, and resolveArmResources drops it entirely (the indicators resource only has read/delete/list/actions). The TS side is then just the kind-discriminated ThreatIntelligenceInformation base (kind, no properties), while Bicep uses the non-discriminated ThreatIntelligenceIndicatorModel PUT body with a write-only properties bag.
- **Fix:** Template the indicator PUT on the registered resource model (ThreatIntelligenceInformation, with Request = ThreatIntelligenceIndicatorModel) instead of making ThreatIntelligenceIndicatorModel the resource type argument; tool: union derived discriminated models for the GET side.
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L14)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="function-versioning"></a>
## Resource action missing from some TypeSpec versions (1)

<a id="function-versioning-9"></a>
#### 9. `Microsoft.SecurityInsights/entities`

- **Fix type:** [Resource action missing from some TypeSpec versions](../fix-guide.md#function-versioning) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/Entity.tsp:60](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Entity.tsp#L60) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** resolveArmResources bug (correct encoding) — The generated swagger for the version has the action, but the versioned resolveArmResources projection does not. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6316](https://github.com/Azure/typespec-azure/issues/6316)
  - Generated swagger 2025-09-01: POST `Microsoft.SecurityInsights/entities/{entityId}/runPlaybook` present.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-01
- **Problem:** Bicep function `runPlaybook` on `Microsoft.SecurityInsights/entities`: the POST exists in TypeSpec but is an action on `Microsoft.SecurityInsights/entities`. The action is declared on `Microsoft.SecurityInsights/entities` but is not part of the 2025-09-01 projection.
- **Fix:** Fix the versioning decorators (`@added`/`@removed`) on the `runPlaybook` action (and its request/response models) so it exists in every version where the swagger has it.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/entities/{entityId}/runPlaybook` — `runPlaybook` ([Microsoft.SecurityInsights/SecurityInsights/Entity.tsp:60](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Entity.tsp#L60)), resolved as `Microsoft.SecurityInsights/entities`
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-10"></a>
#### 10. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-01-01-preview, 2020-01-01, 2021-03-01-preview, 2021-04-01, 2021-09-01-preview, 2021-10-01, 2021-10-01-preview, 2022-01-01-preview, 2022-04-01-preview, 2022-05-01-preview, 2022-06-01-preview, 2022-07-01-preview, 2022-08-01, 2022-08-01-preview, 2022-09-01-preview, 2022-10-01-preview, 2022-11-01, 2022-11-01-preview, 2022-12-01-preview, 2023-02-01, 2023-02-01-preview, 2023-03-01-preview, 2023-04-01-preview, 2023-05-01-preview, 2023-06-01-preview, 2023-07-01-preview, 2023-08-01-preview, 2023-09-01-preview, 2023-10-01-preview, 2023-11-01, 2023-12-01-preview, 2024-01-01-preview, 2024-03-01, 2024-04-01-preview, 2024-09-01, 2024-10-01-preview, 2025-01-01-preview, 2025-03-01, 2025-04-01-preview, 2025-06-01, 2025-07-01-preview
- **Problem:** 41/43 bicep api-versions have no TypeSpec version: 2019-01-01-preview, 2020-01-01, 2021-03-01-preview, 2021-04-01, 2021-09-01-preview, 2021-10-01, 2021-10-01-preview, 2022-01-01-preview, 2022-04-01-preview, 2022-05-01-preview, 2022-06-01-preview, 2022-07-01-preview, 2022-08-01, 2022-08-01-preview, 2022-09-01-preview, 2022-10-01-preview, 2022-11-01, 2022-11-01-preview, 2022-12-01-preview, 2023-02-01, 2023-02-01-preview, 2023-03-01-preview, 2023-04-01-preview, 2023-05-01-preview, 2023-06-01-preview, 2023-07-01-preview, 2023-08-01-preview, 2023-09-01-preview, 2023-10-01-preview, 2023-11-01, 2023-12-01-preview, 2024-01-01-preview, 2024-03-01, 2024-04-01-preview, 2024-09-01, 2024-10-01-preview, 2025-01-01-preview, 2025-03-01, 2025-04-01-preview, 2025-06-01, 2025-07-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
