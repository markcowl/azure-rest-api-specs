# Categorized ARM operation findings

- Spec: `specification/solutions/resource-manager/Microsoft.Solutions/Solutions`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (26)

### PORO-4B2566B93B1077E5 — Unregistered resource

**Operation:** [`Microsoft.Solutions.Applications.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L59)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}`  
**Origin:** [Rule diagnostic](README.md#poro-4b2566b93b1077e5)  
**Diagnostic:** The resource "Application" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Application` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Application` is not registered.

### PORO-039B1A3D8E21F7B7 — Unregistered resource

**Operation:** [`Microsoft.Solutions.Applications.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L67)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}`  
**Origin:** [Rule diagnostic](README.md#poro-039b1a3d8e21f7b7)  
**Diagnostic:** The resource "Application" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Application` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Application` is not registered.

### PORO-1108F44CB4CABE23 — Unregistered resource

**Operation:** [`Microsoft.Solutions.Applications.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L76)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}`  
**Origin:** [Rule diagnostic](README.md#poro-1108f44cb4cabe23)  
**Diagnostic:** The resource "Application" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Application` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Application` is not registered.

### PORO-E8BA988F86DFF522 — Unregistered resource

**Operation:** [`Microsoft.Solutions.Applications.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L94)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}`  
**Origin:** [Rule diagnostic](README.md#poro-e8ba988f86dff522)  
**Diagnostic:** The resource "Application" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Application` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Application` is not registered.

### PORO-D9B74A86651E3631 — Unregistered resource

**Operation:** [`Microsoft.Solutions.Applications.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L106)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications`  
**Origin:** [Rule diagnostic](README.md#poro-d9b74a86651e3631)  
**Diagnostic:** The resource "Application" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Application` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Application` is not registered.

### PORO-FECE5A9220B9C97E — Unregistered resource

**Operation:** [`Microsoft.Solutions.Applications.listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L111)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Solutions/applications`  
**Origin:** [Rule diagnostic](README.md#poro-fece5a9220b9c97e)  
**Diagnostic:** The resource "Application" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Application` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Application` is not registered.

### PORO-56339785930AE779 — Unregistered resource

**Operation:** [`Microsoft.Solutions.Applications.refreshPermissions`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L116)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/refreshPermissions`  
**Origin:** [Rule diagnostic](README.md#poro-56339785930ae779)  
**Diagnostic:** The resource "Application" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Application` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Application` is not registered.

### PORO-F6F36C1A5030C98C — Unregistered resource

**Operation:** [`Microsoft.Solutions.Applications.listAllowedUpgradePlans`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L126)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/listAllowedUpgradePlans`  
**Origin:** [Rule diagnostic](README.md#poro-f6f36c1a5030c98c)  
**Diagnostic:** The resource "Application" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Application` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Application` is not registered.

### PORO-00BE65D838595A5B — Unregistered resource

**Operation:** [`Microsoft.Solutions.Applications.updateAccess`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L136)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/updateAccess`  
**Origin:** [Rule diagnostic](README.md#poro-00be65d838595a5b)  
**Diagnostic:** The resource "Application" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Application` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Application` is not registered.

### PORO-FF33FB9828E36A26 — Unregistered resource

**Operation:** [`Microsoft.Solutions.Applications.listTokens`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L152)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/listTokens`  
**Origin:** [Rule diagnostic](README.md#poro-ff33fb9828e36a26)  
**Diagnostic:** The resource "Application" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Application` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Application` is not registered.

### PORO-DBBE635D0F123535 — Unregistered resource

**Operation:** [`Microsoft.Solutions.ApplicationDefinitions.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L60)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}`  
**Origin:** [Rule diagnostic](README.md#poro-dbbe635d0f123535)  
**Diagnostic:** The resource "ApplicationDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationDefinition` is not registered.

### PORO-81618957BB43EC82 — Unregistered resource

**Operation:** [`Microsoft.Solutions.ApplicationDefinitions.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L69)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}`  
**Origin:** [Rule diagnostic](README.md#poro-81618957bb43ec82)  
**Diagnostic:** The resource "ApplicationDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationDefinition` is not registered.

### PORO-5A065F629E4A62C5 — Unregistered resource

**Operation:** [`Microsoft.Solutions.ApplicationDefinitions.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L76)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}`  
**Origin:** [Rule diagnostic](README.md#poro-5a065f629e4a62c5)  
**Diagnostic:** The resource "ApplicationDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationDefinition` is not registered.

### PORO-6D0DBE32A5D1BAEC — Unregistered resource

**Operation:** [`Microsoft.Solutions.ApplicationDefinitions.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L85)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}`  
**Origin:** [Rule diagnostic](README.md#poro-6d0dbe32a5d1baec)  
**Diagnostic:** The resource "ApplicationDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationDefinition` is not registered.

### PORO-47EE8611151B3174 — Unregistered resource

**Operation:** [`Microsoft.Solutions.ApplicationDefinitionOpsById.getById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L96)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy`  
**Origin:** [Rule diagnostic](README.md#poro-47ee8611151b3174)  
**Diagnostic:** The resource "ApplicationDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationDefinition` is not registered.

### PORO-4013492220124F11 — Unregistered resource

**Operation:** [`Microsoft.Solutions.ApplicationDefinitionOpsById.createOrUpdateById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L105)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy`  
**Origin:** [Rule diagnostic](README.md#poro-4013492220124f11)  
**Diagnostic:** The resource "ApplicationDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationDefinition` is not registered.

### PORO-58CE37B90652F561 — Unregistered resource

**Operation:** [`Microsoft.Solutions.ApplicationDefinitionOpsById.updateById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L112)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy`  
**Origin:** [Rule diagnostic](README.md#poro-58ce37b90652f561)  
**Diagnostic:** The resource "ApplicationDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationDefinition` is not registered.

### PORO-38AD7842494F65A5 — Unregistered resource

**Operation:** [`Microsoft.Solutions.ApplicationDefinitionOpsById.deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L121)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy`  
**Origin:** [Rule diagnostic](README.md#poro-38ad7842494f65a5)  
**Diagnostic:** The resource "ApplicationDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationDefinition` is not registered.

### PORO-C774B3BBD395A733 — Unregistered resource

**Operation:** [`Microsoft.Solutions.ApplicationDefinitionListOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L130)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions`  
**Origin:** [Rule diagnostic](README.md#poro-c774b3bbd395a733)  
**Diagnostic:** The resource "ApplicationDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationDefinition` is not registered.

### PORO-EA77620376D8C357 — Unregistered resource

**Operation:** [`Microsoft.Solutions.ApplicationDefinitionListOperationGroup.listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L135)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Solutions/applicationDefinitions`  
**Origin:** [Rule diagnostic](README.md#poro-ea77620376d8c357)  
**Diagnostic:** The resource "ApplicationDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationDefinition` is not registered.

### PORO-6088C4B49F811530 — Unregistered resource

**Operation:** [`Microsoft.Solutions.JitRequestDefinitions.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L51)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}`  
**Origin:** [Rule diagnostic](README.md#poro-6088c4b49f811530)  
**Diagnostic:** The resource "JitRequestDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `JitRequestDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `JitRequestDefinition` is not registered.

### PORO-93D66603E1555D66 — Unregistered resource

**Operation:** [`Microsoft.Solutions.JitRequestDefinitions.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L61)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}`  
**Origin:** [Rule diagnostic](README.md#poro-93d66603e1555d66)  
**Diagnostic:** The resource "JitRequestDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `JitRequestDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `JitRequestDefinition` is not registered.

### PORO-A3CC7A8070BAC93D — Unregistered resource

**Operation:** [`Microsoft.Solutions.JitRequestDefinitions.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L67)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}`  
**Origin:** [Rule diagnostic](README.md#poro-a3cc7a8070bac93d)  
**Diagnostic:** The resource "JitRequestDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `JitRequestDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `JitRequestDefinition` is not registered.

### PORO-D7F844BAABEA8535 — Unregistered resource

**Operation:** [`Microsoft.Solutions.JitRequestDefinitions.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L77)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}`  
**Origin:** [Rule diagnostic](README.md#poro-d7f844baabea8535)  
**Diagnostic:** The resource "JitRequestDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `JitRequestDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `JitRequestDefinition` is not registered.

### PORO-318876ECAFA63EDB — Unregistered resource

**Operation:** [`Microsoft.Solutions.JitRequestDefinitions.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L84)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests`  
**Origin:** [Rule diagnostic](README.md#poro-318876ecafa63edb)  
**Diagnostic:** The resource "JitRequestDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `JitRequestDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `JitRequestDefinition` is not registered.

### PORO-23D549D2829B08D6 — Unregistered resource

**Operation:** [`Microsoft.Solutions.JitRequestDefinitions.listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L91)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Solutions/jitRequests`  
**Origin:** [Rule diagnostic](README.md#poro-23d549d2829b08d6)  
**Diagnostic:** The resource "JitRequestDefinition" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `JitRequestDefinition` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `JitRequestDefinition` is not registered.

## Needs review (4)

### PORO-D39B7ADB6E732F1F — Needs review

**Operation:** [`Microsoft.Solutions.ApplicationsOperationGroup.getById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/routes.tsp#L35)  
**HTTP:** `GET /{applicationId}`  
**Origin:** [Rule diagnostic](README.md#poro-d39b7adb6e732f1f)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Solutions.Application` (resource).

### PORO-1DA0AF1F162C4B1C — Needs review

**Operation:** [`Microsoft.Solutions.ApplicationsOperationGroup.createOrUpdateById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/routes.tsp#L52)  
**HTTP:** `PUT /{applicationId}`  
**Origin:** [Rule diagnostic](README.md#poro-1da0af1f162c4b1c)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Solutions.Application` (resource).
- Successful response 201 body: `Microsoft.Solutions.Application` (resource).

### PORO-DC4A167AE20E8275 — Needs review

**Operation:** [`Microsoft.Solutions.ApplicationsOperationGroup.updateById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/routes.tsp#L84)  
**HTTP:** `PATCH /{applicationId}`  
**Origin:** [Rule diagnostic](README.md#poro-dc4a167ae20e8275)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Solutions.Application` (resource).
- Successful response 202 body: `Microsoft.Solutions.Application` (resource).

### PORO-D164D2BA591BBC59 — Needs review

**Operation:** [`Microsoft.Solutions.ApplicationsOperationGroup.deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/routes.tsp#L115)  
**HTTP:** `DELETE /{applicationId}`  
**Origin:** [Rule diagnostic](README.md#poro-d164d2ba591bbc59)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
