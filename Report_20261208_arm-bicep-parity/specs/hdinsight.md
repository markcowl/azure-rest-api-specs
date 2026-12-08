# hdinsight

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `hdinsight`  
**Bicep sources (log.out):** `specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight` | same-dir | 2025-01-15-preview | ok |

## Versions

- Bicep api-versions (7): 2015-03-01-preview, 2018-06-01-preview, 2021-06-01, 2023-04-15-preview, 2023-08-15-preview, 2024-08-01-preview, 2025-01-15-preview
- TypeSpec versions (1): 2025-01-15-preview
- Compared: 2025-01-15-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 4 | 4 | 4 | 0 | 6 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.HDInsight/clusters/executeScriptActions/{operationId} | * | 1 operation(s) not returned by resolveArmResources: GET ScriptActions.getExecutionAsyncOperationStatus |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.HDInsight/clusters/restartHosts/{operationId} | * | 1 operation(s) not returned by resolveArmResources: GET VirtualMachines.getAsyncOperationStatus |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.HDInsight/clusters/scriptActions | * | 1 operation(s) not returned by resolveArmResources: DELETE ScriptActions.delete |
| major | [TypeSpec-only resource with GET/PUT](../issues.md#resourceextra-unexplained) | Microsoft.HDInsight/clusters/configurations | 2025-01-15-preview | typespec-only resource (Tracked; ops: read,createOrUpdate) |
| major | [TypeSpec-only resource with GET/PUT](../issues.md#resourceextra-unexplained) | Microsoft.HDInsight/clusters/extensions | 2025-01-15-preview | typespec-only resource (Tracked; ops: read,createOrUpdate,delete) |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.HDInsight/clusters/roles | 2025-01-15-preview | bicep function autoscale on Microsoft.HDInsight/clusters/roles has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.HDInsight/clusters/roles | 2025-01-15-preview | bicep function resize on Microsoft.HDInsight/clusters/roles has no POST action/list in TypeSpec resource operations |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.HDInsight/clusters/applications/azureasyncoperations | 2025-01-15-preview | typespec-only resource (Proxy; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.HDInsight/clusters/azureasyncoperations | 2025-01-15-preview | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.HDInsight/clusters/extensions/azureAsyncOperations | 2025-01-15-preview | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.HDInsight/clusters/scriptExecutionHistory | 2025-01-15-preview | typespec-only resource (Tracked; ops: read,action) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 6/7 bicep api-versions have no TypeSpec version (2021-06-01, 2023-04-15-preview, 2023-08-15-preview, 2024-08-01-preview, …) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **TypeSpec-only resource with GET/PUT** — Usually the swagger for that version is missing the path (TypeSpec is a superset), a readme tag excludes the file, or the type key differs. Review per spec.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
