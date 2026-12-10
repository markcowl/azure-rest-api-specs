# hdinsight › Microsoft.HDInsight/HDInsight

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight)
- **Bicep folders:** `hdinsight`
- **TypeSpec issues:** 2 (2 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 2 | 🟡 moderate |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (2)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.HDInsight/clusters/roles`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Operation attached to a resource whose instance path does not prefix the operation path (PORO `wrong-resource` (#5842, #6198))
  - POST `Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/autoscale` is attached to `Cluster`, whose instance path `Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}` does not prefix the operation path.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** Bicep function `autoscale` on `Microsoft.HDInsight/clusters/roles`: the POST exists in TypeSpec but is an action on `Microsoft.HDInsight/clusters`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.HDInsight/clusters/roles`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.HDInsight/clusters`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/autoscale` — `updateAutoScaleConfiguration` ([Microsoft.HDInsight/HDInsight/Cluster.tsp:122](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L122)), resolved as `Microsoft.HDInsight/clusters`
- **Bicep:** [hdinsight/microsoft.hdinsight/2025-01-15-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight/microsoft.hdinsight/2025-01-15-preview/types.md)

<a id="generator-function-owner-2"></a>
#### 2. `Microsoft.HDInsight/clusters/roles`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Operation attached to a resource whose instance path does not prefix the operation path (PORO `wrong-resource` (#5842, #6198))
  - POST `Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/resize` is attached to `Cluster`, whose instance path `Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}` does not prefix the operation path.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-01-15-preview
- **Problem:** Bicep function `resize` on `Microsoft.HDInsight/clusters/roles`: the POST exists in TypeSpec but is an action on `Microsoft.HDInsight/clusters`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.HDInsight/clusters/roles`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.HDInsight/clusters`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/resize` — `resize` ([Microsoft.HDInsight/HDInsight/Cluster.tsp:101](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L101)), resolved as `Microsoft.HDInsight/clusters`
- **Bicep:** [hdinsight/microsoft.hdinsight/2025-01-15-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hdinsight/microsoft.hdinsight/2025-01-15-preview/types.md)
