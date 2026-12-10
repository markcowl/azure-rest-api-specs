# datadog › Microsoft.Datadog/Datadog

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/datadog/resource-manager/Microsoft.Datadog/Datadog](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog)
- **Bicep folders:** `datadog_0`, `datadog_1`
- **TypeSpec issues:** 2 (2 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 1 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |
| [Resource body properties differ](#properties) | 1 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Datadog/agreements`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [datadog/resource-manager/Microsoft.Datadog/Datadog](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog) · [Microsoft.Datadog/Datadog/routes.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/routes.tsp#L26) · **Bicep folder:** [datadog_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🕳 PORO pattern, not flagged (rule gap)
- **Bicep api-versions:** 2025-06-11, 2025-11-03-preview, 2025-12-26-preview
- **Problem:** TypeSpec declares PUT `createOrUpdate` for `Microsoft.Datadog/agreements`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `agreements` (the default from the model name would be `datadogAgreementResources`); mark it `@singleton("default")` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Datadog.DatadogAgreementResource` ([Microsoft.Datadog/Datadog/models.tsp:177](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/models.tsp#L177))
  - Base: ProxyResource; subscription scoped (`@subscriptionResource`)
  - Type segment: Bicep needs `agreements`; the default from the model name is `datadogAgreementResources` → set `SegmentName = "agreements"`
  - Name: literal `default` → `@singleton("default")`
  - Bicep scopes: readable None; writable Subscription
- **provider-or-resource-operation:** **Not flagged** — Rule gap: provider-or-resource-operation reports nothing for these operations. They are declared with ARM action templates (provider action) using a GET/PUT verb on a resource instance path, which the rule exempts. Registering the resource as described fixes the Bicep issue; extending the rule to flag non-POST action templates would catch this pattern.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Datadog/agreements` — `list` ([Microsoft.Datadog/Datadog/routes.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/routes.tsp#L26)), resolved as provider operation
  - PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Datadog/agreements/default` — `createOrUpdate` ([Microsoft.Datadog/Datadog/routes.tsp:38](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/routes.tsp#L38)), resolved as provider operation
- **Bicep:** [datadog_0/microsoft.datadog/2025-06-11](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0/microsoft.datadog/2025-06-11/types.md) · [datadog_0/microsoft.datadog/2025-11-03-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0/microsoft.datadog/2025-11-03-preview/types.md) · [datadog_0/microsoft.datadog/2025-12-26-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0/microsoft.datadog/2025-12-26-preview/types.md)

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-2"></a>
#### 2. `Microsoft.Datadog/monitors`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [datadog/resource-manager/Microsoft.Datadog/Datadog](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog) · [Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L16) · **Bicep folder:** [datadog_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0)
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation decorator does not match the HTTP verb · cause: ARM operation decorator does not match the HTTP verb (operation-verb-agreement (#5843))
  - 2025-06-11: PATCH `update` is returned as a createOrUpdate operation (decorated `@armResourceCreateOrUpdate`), so its request body is merged into the resource's writable body.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-06-11, 2025-11-03-preview, 2025-12-26-preview
- **Problem:** extra in typespec: cspm, resourcecollection
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L16)
- **Bicep:** [datadog_0/microsoft.datadog/2025-06-11](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0/microsoft.datadog/2025-06-11/types.md) · [datadog_0/microsoft.datadog/2025-11-03-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0/microsoft.datadog/2025-11-03-preview/types.md) · [datadog_0/microsoft.datadog/2025-12-26-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0/microsoft.datadog/2025-12-26-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-3"></a>
#### 3. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [datadog/resource-manager/Microsoft.Datadog/Datadog](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog) · **Bicep folder:** [datadog_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datadog_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-02-01-preview, 2021-03-01, 2022-06-01, 2022-08-01, 2023-01-01, 2023-07-07, 2023-10-20, 2024-03-01, 2025-01-07
- **Problem:** 9/12 bicep api-versions have no TypeSpec version: 2020-02-01-preview, 2021-03-01, 2022-06-01, 2022-08-01, 2023-01-01, 2023-07-07, 2023-10-20, 2024-03-01, 2025-01-07
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
