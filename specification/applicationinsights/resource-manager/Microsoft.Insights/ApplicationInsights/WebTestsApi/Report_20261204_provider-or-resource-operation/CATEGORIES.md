# Categorized ARM operation findings

- Spec: `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (6)

### PORO-CC4BB96E8C404BE3 — Unregistered resource

**Operation:** [`WebTestsApi.WebTests.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L46)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}`  
**Origin:** [Rule diagnostic](README.md#poro-cc4bb96e8c404be3)  
**Diagnostic:** The resource "WebTest" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebTest` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebTest` is not registered.

### PORO-ED575961481FE15A — Unregistered resource

**Operation:** [`WebTestsApi.WebTests.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L52)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}`  
**Origin:** [Rule diagnostic](README.md#poro-ed575961481fe15a)  
**Diagnostic:** The resource "WebTest" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebTest` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebTest` is not registered.

### PORO-5C7A072E2DCDCBC5 — Unregistered resource

**Operation:** [`WebTestsApi.WebTests.updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L62)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}`  
**Origin:** [Rule diagnostic](README.md#poro-5c7a072e2dcdcbc5)  
**Diagnostic:** The resource "WebTest" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebTest` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebTest` is not registered.

### PORO-56476634E4F67B83 — Unregistered resource

**Operation:** [`WebTestsApi.WebTests.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L71)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}`  
**Origin:** [Rule diagnostic](README.md#poro-56476634e4f67b83)  
**Diagnostic:** The resource "WebTest" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebTest` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebTest` is not registered.

### PORO-AF8844E64EA7787C — Unregistered resource

**Operation:** [`WebTestsApi.WebTests.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L76)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests`  
**Origin:** [Rule diagnostic](README.md#poro-af8844e64ea7787c)  
**Diagnostic:** The resource "WebTest" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebTest` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebTest` is not registered.

### PORO-2ED4F77C949B75C5 — Unregistered resource

**Operation:** [`WebTestsApi.WebTests.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L85)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Insights/webtests`  
**Origin:** [Rule diagnostic](README.md#poro-2ed4f77c949b75c5)  
**Diagnostic:** The resource "WebTest" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebTest` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebTest` is not registered.

## Needs review (1)

### PORO-6AB817E080DBA666 — Needs review

**Operation:** [`WebTestsApi.WebTestsOperationGroup.listByComponent`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/routes.tsp#L27)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{componentName}/webtests`  
**Origin:** [Rule diagnostic](README.md#poro-6ab817e080dba666)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `WebTestsApi.webTestListResult` (resource-list).
