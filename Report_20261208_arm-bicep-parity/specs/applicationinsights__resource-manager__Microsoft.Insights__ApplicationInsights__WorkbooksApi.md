# applicationinsights › Microsoft.Insights/ApplicationInsights/WorkbooksApi

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi)
- **Bicep folders:** `applicationinsights`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 3 | — |

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (3)

<a id="version-not-in-owning-project-1"></a>
#### 1. `microsoft.insights/workbooks`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi) · [Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L65) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-05-01
- **Problem:** `microsoft.insights/workbooks` is defined in TypeSpec project `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi`, which does not have 2015-05-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}` — `get` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L65)), resolved as `Microsoft.Insights/workbooks`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}` — `createOrUpdate` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:79](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L79)), resolved as `Microsoft.Insights/workbooks`
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}` — `update` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:94](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L94)), resolved as `Microsoft.Insights/workbooks`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}` — `delete` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:113](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L113)), resolved as `Microsoft.Insights/workbooks`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/workbooks` — `listBySubscription` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:118](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L118)), resolved as `Microsoft.Insights/workbooks`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks` — `listByResourceGroup` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:184](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L184)), resolved as `Microsoft.Insights/workbooks`
- **Bicep:** [applicationinsights/microsoft.insights/2015-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2015-05-01/types.md)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Insights/workbooks`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi) · [Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L65) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2021-03-08
- **Problem:** `Microsoft.Insights/workbooks` is defined in TypeSpec project `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi`, which does not have 2021-03-08; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}` — `get` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L65)), resolved as `Microsoft.Insights/workbooks`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}` — `createOrUpdate` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:79](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L79)), resolved as `Microsoft.Insights/workbooks`
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}` — `update` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:94](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L94)), resolved as `Microsoft.Insights/workbooks`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}` — `delete` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:113](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L113)), resolved as `Microsoft.Insights/workbooks`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/workbooks` — `listBySubscription` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:118](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L118)), resolved as `Microsoft.Insights/workbooks`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks` — `listByResourceGroup` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:184](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L184)), resolved as `Microsoft.Insights/workbooks`
- **Bicep:** [applicationinsights/microsoft.insights/2021-03-08](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2021-03-08/types.md)

<a id="version-not-in-owning-project-3"></a>
#### 3. `Microsoft.Insights/workbooks/revisions`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi) · [Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:146](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L146) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2021-03-08
- **Problem:** `Microsoft.Insights/workbooks/revisions` is defined in TypeSpec project `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi`, which does not have 2021-03-08; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}/revisions` — `revisionsList` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:146](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L146)), resolved as `Microsoft.Insights/workbooks/revisions`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}/revisions/{revisionId}` — `revisionGet` ([Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp:179](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi/Workbook.tsp#L179)), resolved as `Microsoft.Insights/workbooks/revisions`
- **Bicep:** [applicationinsights/microsoft.insights/2021-03-08](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2021-03-08/types.md)
