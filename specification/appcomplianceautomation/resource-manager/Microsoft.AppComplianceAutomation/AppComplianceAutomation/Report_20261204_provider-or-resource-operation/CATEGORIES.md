# Categorized ARM operation findings

- Spec: `specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (6)

### PORO-80BF8706DAA56ADD — Unregistered resource

**Operation:** [`Microsoft.AppComplianceAutomation.ProviderActions.checkNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L50)  
**HTTP:** `POST /providers/Microsoft.AppComplianceAutomation/checkNameAvailability`  
**Origin:** [Rule diagnostic](README.md#poro-80bf8706daa56add)  
**Diagnostic:** The resource "ProxyResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ProxyResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ProxyResource` is not registered.

### PORO-4FE22579C7D55033 — Unregistered resource

**Operation:** [`Microsoft.AppComplianceAutomation.ProviderActions.getCollectionCount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L56)  
**HTTP:** `POST /providers/Microsoft.AppComplianceAutomation/getCollectionCount`  
**Origin:** [Rule diagnostic](README.md#poro-4fe22579c7d55033)  
**Diagnostic:** The resource "ProxyResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ProxyResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ProxyResource` is not registered.

### PORO-3D01DD099D28DA80 — Unregistered resource

**Operation:** [`Microsoft.AppComplianceAutomation.ProviderActions.getOverviewStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L62)  
**HTTP:** `POST /providers/Microsoft.AppComplianceAutomation/getOverviewStatus`  
**Origin:** [Rule diagnostic](README.md#poro-3d01dd099d28da80)  
**Diagnostic:** The resource "ProxyResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ProxyResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ProxyResource` is not registered.

### PORO-A257E10A9CAB9353 — Unregistered resource

**Operation:** [`Microsoft.AppComplianceAutomation.ProviderActions.onboard`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L68)  
**HTTP:** `POST /providers/Microsoft.AppComplianceAutomation/onboard`  
**Origin:** [Rule diagnostic](README.md#poro-a257e10a9cab9353)  
**Diagnostic:** The resource "ProxyResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ProxyResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ProxyResource` is not registered.

### PORO-188235F684F54391 — Unregistered resource

**Operation:** [`Microsoft.AppComplianceAutomation.ProviderActions.triggerEvaluation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L71)  
**HTTP:** `POST /providers/Microsoft.AppComplianceAutomation/triggerEvaluation`  
**Origin:** [Rule diagnostic](README.md#poro-188235f684f54391)  
**Diagnostic:** The resource "ProxyResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ProxyResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ProxyResource` is not registered.

### PORO-6941046F891E2A9A — Unregistered resource

**Operation:** [`Microsoft.AppComplianceAutomation.ProviderActions.listInUseStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L77)  
**HTTP:** `POST /providers/Microsoft.AppComplianceAutomation/listInUseStorageAccounts`  
**Origin:** [Rule diagnostic](README.md#poro-6941046f891e2a9a)  
**Diagnostic:** The resource "ProxyResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ProxyResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ProxyResource` is not registered.
