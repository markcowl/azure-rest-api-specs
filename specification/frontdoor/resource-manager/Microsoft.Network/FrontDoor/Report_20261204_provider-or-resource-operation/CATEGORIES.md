# Categorized ARM operation findings

- Spec: `specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (35)

### PORO-E83D9DC94824CF57 — Unregistered resource

**Operation:** [`Microsoft.Network.Experiments.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L40)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}`  
**Origin:** [Rule diagnostic](README.md#poro-e83d9dc94824cf57)  
**Diagnostic:** The resource "Experiment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Experiment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Experiment` is not registered.

### PORO-7B2C5739E61ABCBE — Unregistered resource

**Operation:** [`Microsoft.Network.Experiments.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L49)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}`  
**Origin:** [Rule diagnostic](README.md#poro-7b2c5739e61abcbe)  
**Diagnostic:** The resource "Experiment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Experiment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Experiment` is not registered.

### PORO-19DACB4FB2B73AA9 — Unregistered resource

**Operation:** [`Microsoft.Network.Experiments.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L72)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}`  
**Origin:** [Rule diagnostic](README.md#poro-19dacb4fb2b73aa9)  
**Diagnostic:** The resource "Experiment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Experiment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Experiment` is not registered.

### PORO-75DF6A14DD9120F6 — Unregistered resource

**Operation:** [`Microsoft.Network.Experiments.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L91)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}`  
**Origin:** [Rule diagnostic](README.md#poro-75df6a14dd9120f6)  
**Diagnostic:** The resource "Experiment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Experiment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Experiment` is not registered.

### PORO-C509A2AFCA14B664 — Unregistered resource

**Operation:** [`Microsoft.Network.Experiments.listByProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L105)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments`  
**Origin:** [Rule diagnostic](README.md#poro-c509a2afca14b664)  
**Diagnostic:** The resource "Experiment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Experiment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Experiment` is not registered.

### PORO-641B22712D57E48B — Unregistered resource

**Operation:** [`Microsoft.Network.Experiments.getLatencyScorecards`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L118)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}/latencyScorecard`  
**Origin:** [Rule diagnostic](README.md#poro-641b22712d57e48b)  
**Diagnostic:** The resource "Experiment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Experiment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Experiment` is not registered.

### PORO-0A45414960BBEA43 — Unregistered resource

**Operation:** [`Microsoft.Network.Experiments.getTimeseries`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L133)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}/timeseries`  
**Origin:** [Rule diagnostic](README.md#poro-0a45414960bbea43)  
**Diagnostic:** The resource "Experiment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Experiment` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Experiment` is not registered.

### PORO-B6A0166FDC3E7424 — Unregistered resource

**Operation:** [`Microsoft.Network.FrontDoors.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L36)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}`  
**Origin:** [Rule diagnostic](README.md#poro-b6a0166fdc3e7424)  
**Diagnostic:** The resource "FrontDoor" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontDoor` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontDoor` is not registered.

### PORO-56C10471A9A846CC — Unregistered resource

**Operation:** [`Microsoft.Network.FrontDoors.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L44)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}`  
**Origin:** [Rule diagnostic](README.md#poro-56c10471a9a846cc)  
**Diagnostic:** The resource "FrontDoor" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontDoor` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontDoor` is not registered.

### PORO-B854BBD4CD4D6B9A — Unregistered resource

**Operation:** [`Microsoft.Network.FrontDoors.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L65)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}`  
**Origin:** [Rule diagnostic](README.md#poro-b854bbd4cd4d6b9a)  
**Diagnostic:** The resource "FrontDoor" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontDoor` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontDoor` is not registered.

### PORO-2508F1A09F7D378A — Unregistered resource

**Operation:** [`Microsoft.Network.FrontDoors.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L75)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors`  
**Origin:** [Rule diagnostic](README.md#poro-2508f1a09f7d378a)  
**Diagnostic:** The resource "FrontDoor" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontDoor` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontDoor` is not registered.

### PORO-508A1D6D1D232A31 — Unregistered resource

**Operation:** [`Microsoft.Network.FrontDoors.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L84)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/frontDoors`  
**Origin:** [Rule diagnostic](README.md#poro-508a1d6d1d232a31)  
**Diagnostic:** The resource "FrontDoor" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontDoor` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontDoor` is not registered.

### PORO-1B4EAD80A9829D41 — Unregistered resource

**Operation:** [`Microsoft.Network.FrontDoors.validateCustomDomain`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L93)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/validateCustomDomain`  
**Origin:** [Rule diagnostic](README.md#poro-1b4ead80a9829d41)  
**Diagnostic:** The resource "FrontDoor" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontDoor` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontDoor` is not registered.

### PORO-6A5964D81426C8B7 — Unregistered resource

**Operation:** [`Microsoft.Network.FrontDoors.purgeContent`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L105)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/purge`  
**Origin:** [Rule diagnostic](README.md#poro-6a5964d81426c8b7)  
**Diagnostic:** The resource "FrontDoor" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontDoor` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontDoor` is not registered.

### PORO-1314D4D729174D0E — Unregistered resource

**Operation:** [`Microsoft.Network.FrontendEndpoints.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L39)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}`  
**Origin:** [Rule diagnostic](README.md#poro-1314d4d729174d0e)  
**Diagnostic:** The resource "FrontendEndpoint" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontendEndpoint` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontendEndpoint` is not registered.

### PORO-A378929AE28E2107 — Unregistered resource

**Operation:** [`Microsoft.Network.FrontendEndpoints.listByFrontDoor`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L45)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints`  
**Origin:** [Rule diagnostic](README.md#poro-a378929ae28e2107)  
**Diagnostic:** The resource "FrontendEndpoint" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontendEndpoint` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontendEndpoint` is not registered.

### PORO-31A4A2A313D426CF — Unregistered resource

**Operation:** [`Microsoft.Network.FrontendEndpoints.enableHttps`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L56)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}/enableHttps`  
**Origin:** [Rule diagnostic](README.md#poro-31a4a2a313d426cf)  
**Diagnostic:** The resource "FrontendEndpoint" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontendEndpoint` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontendEndpoint` is not registered.

### PORO-EB8CDBA3D0EFD933 — Unregistered resource

**Operation:** [`Microsoft.Network.FrontendEndpoints.disableHttps`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L70)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}/disableHttps`  
**Origin:** [Rule diagnostic](README.md#poro-eb8cdba3d0efd933)  
**Diagnostic:** The resource "FrontendEndpoint" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FrontendEndpoint` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FrontendEndpoint` is not registered.

### PORO-5BF8F2907E649548 — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L44)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}`  
**Origin:** [Rule diagnostic](README.md#poro-5bf8f2907e649548)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-C2D6EBCAF0089CDC — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L53)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}`  
**Origin:** [Rule diagnostic](README.md#poro-c2d6ebcaf0089cdc)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-CFE65593EFDD15AC — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L76)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}`  
**Origin:** [Rule diagnostic](README.md#poro-cfe65593efdd15ac)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-22C77BD30AC0E6F2 — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L95)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}`  
**Origin:** [Rule diagnostic](README.md#poro-22c77bd30ac0e6f2)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-CD4AC87870F5F43F — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L109)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles`  
**Origin:** [Rule diagnostic](README.md#poro-cd4ac87870f5f43f)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-27FBFA75F669271A — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L120)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/NetworkExperimentProfiles`  
**Origin:** [Rule diagnostic](README.md#poro-27fbfa75f669271a)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-DAC37D5656114AE4 — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.preconfiguredEndpointsList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L134)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/preconfiguredEndpoints`  
**Origin:** [Rule diagnostic](README.md#poro-dac37d5656114ae4)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-D13A17B83CEF5A5D — Unregistered resource

**Operation:** [`Microsoft.Network.RulesEngines.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L39)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}`  
**Origin:** [Rule diagnostic](README.md#poro-d13a17b83cef5a5d)  
**Diagnostic:** The resource "RulesEngine" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `RulesEngine` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `RulesEngine` is not registered.

### PORO-48C7F0E87B2784F8 — Unregistered resource

**Operation:** [`Microsoft.Network.RulesEngines.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L48)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}`  
**Origin:** [Rule diagnostic](README.md#poro-48c7f0e87b2784f8)  
**Diagnostic:** The resource "RulesEngine" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `RulesEngine` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `RulesEngine` is not registered.

### PORO-10ECAB7997E54D94 — Unregistered resource

**Operation:** [`Microsoft.Network.RulesEngines.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L70)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}`  
**Origin:** [Rule diagnostic](README.md#poro-10ecab7997e54d94)  
**Diagnostic:** The resource "RulesEngine" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `RulesEngine` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `RulesEngine` is not registered.

### PORO-F5ADAB11258F6693 — Unregistered resource

**Operation:** [`Microsoft.Network.RulesEngines.listByFrontDoor`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L81)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines`  
**Origin:** [Rule diagnostic](README.md#poro-f5adab11258f6693)  
**Diagnostic:** The resource "RulesEngine" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `RulesEngine` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `RulesEngine` is not registered.

### PORO-E3839A9BC262D5A1 — Unregistered resource

**Operation:** [`Microsoft.Network.WebApplicationFirewallPolicies.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L47)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}`  
**Origin:** [Rule diagnostic](README.md#poro-e3839a9bc262d5a1)  
**Diagnostic:** The resource "WebApplicationFirewallPolicy" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebApplicationFirewallPolicy` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebApplicationFirewallPolicy` is not registered.

### PORO-F84DCC9995BBA150 — Unregistered resource

**Operation:** [`Microsoft.Network.WebApplicationFirewallPolicies.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L54)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}`  
**Origin:** [Rule diagnostic](README.md#poro-f84dcc9995bba150)  
**Diagnostic:** The resource "WebApplicationFirewallPolicy" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebApplicationFirewallPolicy` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebApplicationFirewallPolicy` is not registered.

### PORO-B74AA7669AAED383 — Unregistered resource

**Operation:** [`Microsoft.Network.WebApplicationFirewallPolicies.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L74)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}`  
**Origin:** [Rule diagnostic](README.md#poro-b74aa7669aaed383)  
**Diagnostic:** The resource "WebApplicationFirewallPolicy" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebApplicationFirewallPolicy` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebApplicationFirewallPolicy` is not registered.

### PORO-BD298AECADF488A8 — Unregistered resource

**Operation:** [`Microsoft.Network.WebApplicationFirewallPolicies.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L87)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}`  
**Origin:** [Rule diagnostic](README.md#poro-bd298aecadf488a8)  
**Diagnostic:** The resource "WebApplicationFirewallPolicy" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebApplicationFirewallPolicy` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebApplicationFirewallPolicy` is not registered.

### PORO-77F2DFDDFF709D79 — Unregistered resource

**Operation:** [`Microsoft.Network.WebApplicationFirewallPolicies.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L99)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies`  
**Origin:** [Rule diagnostic](README.md#poro-77f2dfddff709d79)  
**Diagnostic:** The resource "WebApplicationFirewallPolicy" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebApplicationFirewallPolicy` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebApplicationFirewallPolicy` is not registered.

### PORO-45E634D7C3C9E366 — Unregistered resource

**Operation:** [`Microsoft.Network.WebApplicationFirewallPolicies.listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L108)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies`  
**Origin:** [Rule diagnostic](README.md#poro-45e634d7c3c9e366)  
**Diagnostic:** The resource "WebApplicationFirewallPolicy" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `WebApplicationFirewallPolicy` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `WebApplicationFirewallPolicy` is not registered.
