# hdinsight › Microsoft.HDInsight/HDInsight

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight)
- **Bicep folders:** `hdinsight`
- **TypeSpec issues:** 2 (2 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 2
- **Other issues (library, emitter, missing resources; no spec change):** 8

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 5 | — |
| [TypeSpec-only resources with no clear filter rule](#generator-filter-unclear) | 2 | — |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 2 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (5)

<a id="generator-filter-1"></a>
#### 1. `Microsoft.HDInsight/clusters/applications/azureasyncoperations`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight) · [Microsoft.HDInsight/HDInsight/Application.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L14) · **Bicep folder:** [hdinsight](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** typespec-only resource (Proxy; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.HDInsight/HDInsight/Application.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L14)

<a id="generator-filter-2"></a>
#### 2. `Microsoft.HDInsight/clusters/azureasyncoperations`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight) · [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13) · **Bicep folder:** [hdinsight](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)

<a id="generator-filter-3"></a>
#### 3. `Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight) · [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13) · **Bicep folder:** [hdinsight](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)

<a id="generator-filter-4"></a>
#### 4. `Microsoft.HDInsight/clusters/scriptActions`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight) · [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13) · **Bicep folder:** [hdinsight](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** typespec-only resource (Tracked; ops: delete)
- **Fix:** Filter rule: emit a Bicep resource only when it has a lifecycle GET or PUT (resolveArmResources creates synthetic resources from list/action paths).
- **Sources:** [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)

<a id="generator-filter-5"></a>
#### 5. `Microsoft.HDInsight/clusters/scriptExecutionHistory`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight) · [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13) · **Bicep folder:** [hdinsight](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** typespec-only resource (Tracked; ops: read,action)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)

<a id="generator-filter-unclear"></a>
## TypeSpec-only resources with no clear filter rule (2)

<a id="generator-filter-unclear-6"></a>
#### 6. `Microsoft.HDInsight/clusters/configurations`

- **Fix type:** [TypeSpec-only resources with no clear filter rule](../fix-guide.md#generator-filter-unclear) · size —
- **TypeSpec:** [hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight) · [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13) · **Bicep folder:** [hdinsight](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight)
- **Verdict:** Needs further research — Operations are correctly decorated on a registered resource; why Bicep omits this type needs research.
  - GET `Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}` is decorated `@armResourceRead` on registered resource `Cluster` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.HDInsight/clusters/configurations`.
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** typespec-only resource (Tracked; ops: read,createOrUpdate)
- **Fix:** Has GET and PUT in TypeSpec but Bicep does not emit it. Check the Bicep readme tag/exclusion list for this version; if Bicep excludes it deliberately the generator needs an explicit exclusion list.
- **Sources:** [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)

<a id="generator-filter-unclear-7"></a>
#### 7. `Microsoft.HDInsight/clusters/extensions`

- **Fix type:** [TypeSpec-only resources with no clear filter rule](../fix-guide.md#generator-filter-unclear) · size —
- **TypeSpec:** [hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight) · [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13) · **Bicep folder:** [hdinsight](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight)
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation decorator does not match the HTTP verb · cause: ARM operation decorator does not match the HTTP verb (operation-verb-agreement (#5843))
  - PUT `Microsoft.HDInsight/clusters/{clusterName}/extensions/clustermonitoring` is decorated `@armResourceAction`, which does not match the PUT verb.
  - GET `Microsoft.HDInsight/clusters/{clusterName}/extensions/clustermonitoring` is decorated `@armResourceAction`, which does not match the GET verb.
  - PUT `Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor` is decorated `@armResourceAction`, which does not match the PUT verb.
  - GET `Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor` is decorated `@armResourceAction`, which does not match the GET verb.
  - PUT `Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitorAgent` is decorated `@armResourceAction`, which does not match the PUT verb.
  - GET `Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitorAgent` is decorated `@armResourceAction`, which does not match the GET verb.
  - PUT `Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}` is decorated `@armResourceCreateOrUpdate` on registered resource `Cluster` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.HDInsight/clusters/extensions`.
  - GET `Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}` is decorated `@armResourceRead` on registered resource `Cluster` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.HDInsight/clusters/extensions`.
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** typespec-only resource (Tracked; ops: read,createOrUpdate,delete)
- **Fix:** Has GET and PUT in TypeSpec but Bicep does not emit it. Check the Bicep readme tag/exclusion list for this version; if Bicep excludes it deliberately the generator needs an explicit exclusion list.
- **Sources:** [Microsoft.HDInsight/HDInsight/Cluster.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (2)

<a id="generator-function-owner-8"></a>
#### 8. `Microsoft.HDInsight/clusters/roles`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight) · [Microsoft.HDInsight/HDInsight/Cluster.tsp:131](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L131) · **Bicep folder:** [hdinsight](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/autoscale` is an action on `Cluster` (`Microsoft.HDInsight/clusters/{clusterName}`), but the action path has extra segments `/roles/{roleName}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** Bicep function `autoscale` on `Microsoft.HDInsight/clusters/roles`: the POST exists in TypeSpec but is an action on `Microsoft.HDInsight/clusters`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.HDInsight/clusters/roles`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.HDInsight/clusters`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/autoscale` — `updateAutoScaleConfiguration` ([Microsoft.HDInsight/HDInsight/Cluster.tsp:131](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L131)), resolved as `Microsoft.HDInsight/clusters`
- **Bicep:** [hdinsight/microsoft.hdinsight/2025-01-15-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight/microsoft.hdinsight/2025-01-15-preview/types.md)

<a id="generator-function-owner-9"></a>
#### 9. `Microsoft.HDInsight/clusters/roles`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight) · [Microsoft.HDInsight/HDInsight/Cluster.tsp:109](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L109) · **Bicep folder:** [hdinsight](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/resize` is an action on `Cluster` (`Microsoft.HDInsight/clusters/{clusterName}`), but the action path has extra segments `/roles/{roleName}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** Bicep function `resize` on `Microsoft.HDInsight/clusters/roles`: the POST exists in TypeSpec but is an action on `Microsoft.HDInsight/clusters`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.HDInsight/clusters/roles`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.HDInsight/clusters`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/resize` — `resize` ([Microsoft.HDInsight/HDInsight/Cluster.tsp:109](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L109)), resolved as `Microsoft.HDInsight/clusters`
- **Bicep:** [hdinsight/microsoft.hdinsight/2025-01-15-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight/microsoft.hdinsight/2025-01-15-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-10"></a>
#### 10. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight) · **Bicep folder:** [hdinsight](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-03-01-preview, 2018-06-01-preview, 2021-06-01, 2023-04-15-preview, 2023-08-15-preview, 2024-08-01-preview
- **Problem:** 6/7 bicep api-versions have no TypeSpec version: 2015-03-01-preview, 2018-06-01-preview, 2021-06-01, 2023-04-15-preview, 2023-08-15-preview, 2024-08-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
