# securityinsights › Microsoft.SecurityInsights/SecurityInsights

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights)
- **Bicep folders:** `securityinsights`
- **TypeSpec issues:** 6 (6 needing work) · **complexity:** 🟡 moderate · **via PORO:** 2 fixed, 4 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 2 | 🟢 simple |
| [Deployment scopes differ](#scope) | 2 | 🟢 simple |
| [Resource body properties differ](#properties) | 2 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (2)

<a id="list-function-1"></a>
#### 1. `Microsoft.SecurityInsights/enrichment`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/routes.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L74) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.SecurityInsights/enrichment/{enrichmentType}/listGeodataByIp` (`listGeodataByIp`) has no ARM operation decorator.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** Bicep function `listGeodataByIp` on `Microsoft.SecurityInsights/enrichment`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into `Microsoft.SecurityInsights/enrichment`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.SecurityInsights/enrichment` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.SecurityInsights/enrichment` the generator would need the generator-function-owner rule (attach functions by path type) to emit `listGeodataByIp`.
  - [PORO-18C64A65293787FE](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L74) `needs-review` on POST `listGeodataByIp`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listGeodataByIp` — `listGeodataByIp` ([Microsoft.SecurityInsights/SecurityInsights/routes.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L74)), resolved as **not in resolver output**
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.SecurityInsights/enrichment`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/routes.tsp:113](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L113) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.SecurityInsights/enrichment/{enrichmentType}/listWhoisByDomain` (`listWhoisByDomain`) has no ARM operation decorator.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** Bicep function `listWhoisByDomain` on `Microsoft.SecurityInsights/enrichment`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into `Microsoft.SecurityInsights/enrichment`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.SecurityInsights/enrichment` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.SecurityInsights/enrichment` the generator would need the generator-function-owner rule (attach functions by path type) to emit `listWhoisByDomain`.
  - [PORO-A9352CD7B6EB5CFF](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L113) `needs-review` on POST `listWhoisByDomain`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listWhoisByDomain` — `listWhoisByDomain` ([Microsoft.SecurityInsights/SecurityInsights/routes.tsp:113](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L113)), resolved as **not in resolver output**
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="scope"></a>
## Deployment scopes differ (2)

<a id="scope-3"></a>
#### 3. `Microsoft.SecurityInsights/alertRules/actions`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L13) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - PUT `Microsoft.SecurityInsights/alertRules/{ruleId}/actions/{actionId}` (`createOrUpdate`) has no ARM operation decorator although its interface is `@armResourceOperations`.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** bicep writable=All; typespec PUT ops derive None
- **Fix:** The PUT for this resource is declared without an ARM operation template/decorator, so it is not attached to the resource and contributes no writable scope. Declare it with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) on the resource's `@armResourceOperations` interface.
- **provider-or-resource-operation:** **Yes** — Yes: the violation is on this resource's own PUT; resolving it by declaring the operation with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) attaches it to the resource and yields the Bicep writable scope (All) from its path.
  - [PORO-83250B2A1B9BECC7](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L54) `no-operation-decorator` on PUT `createOrUpdate`
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L13) · [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L35)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="scope-4"></a>
#### 4. `Microsoft.SecurityInsights/threatIntelligence/indicators`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L14) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - PUT `Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}` names `ThreatIntelligenceIndicatorModel` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** bicep writable=All; typespec PUT ops derive None
- **Fix:** The PUT for this resource is declared without an ARM operation template/decorator, so it is not attached to the resource and contributes no writable scope. Declare it with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) on the resource's `@armResourceOperations` interface.
- **provider-or-resource-operation:** **Yes** — Yes: the violation is on this resource's own PUT; resolving it by declaring the operation with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) attaches it to the resource and yields the Bicep writable scope (All) from its path.
  - [PORO-88E30AE6D976F5A6](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L56) `unregistered-resource` on PUT `create`
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L14) · [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:38](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L38)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties"></a>
## Resource body properties differ (2)

<a id="properties-5"></a>
#### 5. `Microsoft.SecurityInsights/alertRules/actions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L13) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-10-01-preview: TypeSpec-only properties —; Bicep-only properties `triggeruri` present.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** missing in typespec: triggeruri
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **provider-or-resource-operation:** **Unknown** — Likely: Bicep's body includes the PUT request model, which resolveArmResources cannot see while the PUT is unattached. Resolving the PUT violation (see the scope issue) exposes the request model; re-run the comparison to confirm.
  - [PORO-83250B2A1B9BECC7](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L54) `no-operation-decorator` on PUT `createOrUpdate`
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L13)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="properties-6"></a>
#### 6. `Microsoft.SecurityInsights/threatIntelligence/indicators`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L14) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-10-01-preview: TypeSpec-only properties `kind` present; Bicep-only properties —.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-09-01, 2025-10-01-preview
- **Problem:** extra in typespec: kind
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **provider-or-resource-operation:** **Unknown** — Likely: Bicep's body includes the PUT request model, which resolveArmResources cannot see while the PUT is unattached. Resolving the PUT violation (see the scope issue) exposes the request model; re-run the comparison to confirm.
  - [PORO-88E30AE6D976F5A6](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L56) `unregistered-resource` on PUT `create`
- **Sources:** [Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L14)
- **Bicep:** [securityinsights/microsoft.securityinsights/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-09-01/types.md) · [securityinsights/microsoft.securityinsights/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights/microsoft.securityinsights/2025-10-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-7"></a>
#### 7. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights) · **Bicep folder:** [securityinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/securityinsights)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-01-01-preview, 2020-01-01, 2021-03-01-preview, 2021-04-01, 2021-09-01-preview, 2021-10-01, 2021-10-01-preview, 2022-01-01-preview, 2022-04-01-preview, 2022-05-01-preview, 2022-06-01-preview, 2022-07-01-preview, 2022-08-01, 2022-08-01-preview, 2022-09-01-preview, 2022-10-01-preview, 2022-11-01, 2022-11-01-preview, 2022-12-01-preview, 2023-02-01, 2023-02-01-preview, 2023-03-01-preview, 2023-04-01-preview, 2023-05-01-preview, 2023-06-01-preview, 2023-07-01-preview, 2023-08-01-preview, 2023-09-01-preview, 2023-10-01-preview, 2023-11-01, 2023-12-01-preview, 2024-01-01-preview, 2024-03-01, 2024-04-01-preview, 2024-09-01, 2024-10-01-preview, 2025-01-01-preview, 2025-03-01, 2025-04-01-preview, 2025-06-01, 2025-07-01-preview
- **Problem:** 41/43 bicep api-versions have no TypeSpec version: 2019-01-01-preview, 2020-01-01, 2021-03-01-preview, 2021-04-01, 2021-09-01-preview, 2021-10-01, 2021-10-01-preview, 2022-01-01-preview, 2022-04-01-preview, 2022-05-01-preview, 2022-06-01-preview, 2022-07-01-preview, 2022-08-01, 2022-08-01-preview, 2022-09-01-preview, 2022-10-01-preview, 2022-11-01, 2022-11-01-preview, 2022-12-01-preview, 2023-02-01, 2023-02-01-preview, 2023-03-01-preview, 2023-04-01-preview, 2023-05-01-preview, 2023-06-01-preview, 2023-07-01-preview, 2023-08-01-preview, 2023-09-01-preview, 2023-10-01-preview, 2023-11-01, 2023-12-01-preview, 2024-01-01-preview, 2024-03-01, 2024-04-01-preview, 2024-09-01, 2024-10-01-preview, 2025-01-01-preview, 2025-03-01, 2025-04-01-preview, 2025-06-01, 2025-07-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
