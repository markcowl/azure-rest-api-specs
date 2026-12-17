# monitor › Microsoft.Insights/Insights/NetworkSecurityPerimeterApi

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi)
- **Bicep folders:** `monitor_1`
- **TypeSpec issues:** 6 (3 needing work) · **complexity:** 🟢 simple · **via PORO:** 6 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 3 | 🟢 simple |
| [Resource action fixed by registering its resource (no extra work)](#fixed-by-registration) | 3 | — |

<a id="register-resource"></a>
## Register an unregistered resource (3)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi) · [Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:57](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L57) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2021-10-01
- **Problem:** TypeSpec declares GET `getNSP` for `Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; also register the parent `Microsoft.Insights/actionGroups` (see registration details).
- **Registration details:**
  - Resource model: `Azure.ResourceManager.CommonTypes.NetworkSecurityPerimeterConfiguration`
  - Base: ProxyResource; resource-group scoped
  - Type segment: default `networkSecurityPerimeterConfigurations` (from the model name) matches Bicep — no `SegmentName` needed
  - Key: path parameter `networkSecurityPerimeterConfigurationName` matches the default key name
  - Parent: `Microsoft.Insights/actionGroups` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; also register the parent `Microsoft.Insights/actionGroups`.
  - [PORO-6FB1BBE9D6265A7F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L64) `unregistered-resource` on GET `listNSP`
  - [PORO-BD5953EDF4FD45D5](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L57) `unregistered-resource` on GET `getNSP`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}` — `getNSP` ([Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:57](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L57)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations` — `listNSP` ([Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L64)), resolved as **not in resolver output**
- **Bicep:** [monitor_1/microsoft.insights/2021-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2021-10-01/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi) · [Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:117](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L117) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2021-10-01
- **Problem:** TypeSpec declares GET `getNSP` for `Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; also register the parent `Microsoft.Insights/dataCollectionEndpoints` (see registration details).
- **Registration details:**
  - Resource model: `Azure.ResourceManager.CommonTypes.NetworkSecurityPerimeterConfiguration`
  - Base: ProxyResource; resource-group scoped
  - Type segment: default `networkSecurityPerimeterConfigurations` (from the model name) matches Bicep — no `SegmentName` needed
  - Key: path parameter `networkSecurityPerimeterConfigurationName` matches the default key name
  - Parent: `Microsoft.Insights/dataCollectionEndpoints` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; also register the parent `Microsoft.Insights/dataCollectionEndpoints`.
  - [PORO-129BEC0B7519ADEC](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L117) `unregistered-resource` on GET `getNSP`
  - [PORO-7B365F92AE45DDC4](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L126) `unregistered-resource` on GET `listNSP`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}` — `getNSP` ([Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:117](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L117)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations` — `listNSP` ([Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:126](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L126)), resolved as **not in resolver output**
- **Bicep:** [monitor_1/microsoft.insights/2021-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2021-10-01/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.Insights/scheduledQueryRules/networkSecurityPerimeterConfigurations`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi) · [Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:180](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L180) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2021-10-01
- **Problem:** TypeSpec declares GET `getNSP` for `Microsoft.Insights/scheduledQueryRules/networkSecurityPerimeterConfigurations`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; also register the parent `Microsoft.Insights/scheduledQueryRules` (see registration details).
- **Registration details:**
  - Resource model: `Azure.ResourceManager.CommonTypes.NetworkSecurityPerimeterConfiguration`
  - Base: ProxyResource; resource-group scoped
  - Type segment: default `networkSecurityPerimeterConfigurations` (from the model name) matches Bicep — no `SegmentName` needed
  - Key: path parameter `networkSecurityPerimeterConfigurationName` matches the default key name
  - Parent: `Microsoft.Insights/scheduledQueryRules` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; also register the parent `Microsoft.Insights/scheduledQueryRules`.
  - [PORO-88EA98E31DFCD508](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L188) `unregistered-resource` on GET `listNSP`
  - [PORO-C8C20D564145BDEF](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L180) `unregistered-resource` on GET `getNSP`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}` — `getNSP` ([Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:180](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L180)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations` — `listNSP` ([Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:188](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L188)), resolved as **not in resolver output**
- **Bicep:** [monitor_1/microsoft.insights/2021-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2021-10-01/types.md)

<a id="fixed-by-registration"></a>
## Resource action fixed by registering its resource (no extra work) (3)

<a id="fixed-by-registration-4"></a>
#### 4. `Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi) · [Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:75](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L75) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2021-10-01
- **Problem:** Bicep function `reconcile` on `Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `reconcile` as a resource action on `Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("reconcile")` if they differ) - this also requires registering `Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations` (see the register-resource issue) yields function `reconcile`.
  - [PORO-BA7C5F04ACB1EE3F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L75) `unregistered-resource` on POST `reconcileNSP`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` — `reconcileNSP` ([Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:75](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L75)), resolved as **not in resolver output**
- **Bicep:** [monitor_1/microsoft.insights/2021-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2021-10-01/types.md)

<a id="fixed-by-registration-5"></a>
#### 5. `Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi) · [Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:139](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L139) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2021-10-01
- **Problem:** Bicep function `reconcile` on `Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `reconcile` as a resource action on `Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("reconcile")` if they differ) - this also requires registering `Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations` (see the register-resource issue) yields function `reconcile`.
  - [PORO-3DE17FA485DF0AE5](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L139) `unregistered-resource` on POST `reconcileNSP`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` — `reconcileNSP` ([Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:139](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L139)), resolved as **not in resolver output**
- **Bicep:** [monitor_1/microsoft.insights/2021-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2021-10-01/types.md)

<a id="fixed-by-registration-6"></a>
#### 6. `Microsoft.Insights/scheduledQueryRules/networkSecurityPerimeterConfigurations`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi) · [Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:200](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L200) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Insights/scheduledQueryRules/networkSecurityPerimeterConfigurations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2021-10-01
- **Problem:** Bicep function `reconcile` on `Microsoft.Insights/scheduledQueryRules/networkSecurityPerimeterConfigurations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Insights/scheduledQueryRules/networkSecurityPerimeterConfigurations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `reconcile` as a resource action on `Microsoft.Insights/scheduledQueryRules/networkSecurityPerimeterConfigurations` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("reconcile")` if they differ) - this also requires registering `Microsoft.Insights/scheduledQueryRules/networkSecurityPerimeterConfigurations` (see the register-resource issue) yields function `reconcile`.
  - [PORO-C54C910D094B9887](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L200) `unregistered-resource` on POST `reconcileNSP`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` — `reconcileNSP` ([Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:200](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L200)), resolved as **not in resolver output**
- **Bicep:** [monitor_1/microsoft.insights/2021-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2021-10-01/types.md)
