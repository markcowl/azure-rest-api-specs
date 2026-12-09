# solutions › Microsoft.Solutions/Solutions

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/solutions/resource-manager/Microsoft.Solutions/Solutions](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions)
- **Bicep folders:** `solutions_0`, `solutions_1`
- **Issues:** 8 · **estimated effort:** 10 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 3 | 9 h |
| [list* function not a resource action](#list-function) | 1 | 1 h |
| [Resource action fixed by registering its resource (no extra work)](#fixed-by-registration) | 4 | 0 h |

<a id="register-resource"></a>
## Register an unregistered resource (3)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Solutions/applicationDefinitions`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2023-12-01-preview
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate`, GET `getById`, PUT `createOrUpdateById` for `Microsoft.Solutions/applicationDefinitions`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("applicationDefinitions")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Solutions.ApplicationDefinition` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:20](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L20))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `applicationDefinitions`, which matches Bicep ✓
  - Key: the model already declares `applicationDefinitionName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("applicationDefinitions")` ✓.
  - [PORO-38AD7842494F65A5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L121) `unregistered-resource` on DELETE `deleteById`
  - [PORO-4013492220124F11](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L105) `unregistered-resource` on PUT `createOrUpdateById`
  - [PORO-47EE8611151B3174](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L96) `unregistered-resource` on GET `getById`
  - [PORO-58CE37B90652F561](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L112) `unregistered-resource` on PATCH `updateById`
  - [PORO-5A065F629E4A62C5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L76) `unregistered-resource` on PATCH `update`
  - [PORO-6D0DBE32A5D1BAEC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L85) `unregistered-resource` on DELETE `delete`
  - [PORO-81618957BB43EC82](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L69) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-C774B3BBD395A733](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L130) `unregistered-resource` on GET `listByResourceGroup`
  - [PORO-DBBE635D0F123535](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L60) `unregistered-resource` on GET `get`
  - [PORO-EA77620376D8C357](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L135) `unregistered-resource` on GET `listBySubscription`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}` — `get` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:60](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L60)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}` — `createOrUpdate` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:69](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L69)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}` — `update` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L76)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}` — `delete` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:85](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L85)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy` — `getById` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:96](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L96)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy` — `createOrUpdateById` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:105](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L105)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy` — `updateById` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:112](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L112)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy` — `deleteById` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:121](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L121)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions` — `listByResourceGroup` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:130](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L130)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Solutions/applicationDefinitions` — `listBySubscription` ([Microsoft.Solutions/Solutions/ApplicationDefinition.tsp:135](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L135)), resolved as **not in resolver output**
- **Bicep:** [solutions_0/microsoft.solutions/2023-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/solutions_0/microsoft.solutions/2023-12-01-preview/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Solutions/applications`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2023-12-01-preview
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Solutions/applications`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("applications")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Solutions.Application` ([Microsoft.Solutions/Solutions/Application.tsp:20](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L20))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `applications`, which matches Bicep ✓
  - Key: the model already declares `applicationName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("applications")` ✓.
  - [PORO-039B1A3D8E21F7B7](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L67) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-1108F44CB4CABE23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L76) `unregistered-resource` on PATCH `update`
  - [PORO-4B2566B93B1077E5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L59) `unregistered-resource` on GET `get`
  - [PORO-D9B74A86651E3631](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L106) `unregistered-resource` on GET `listByResourceGroup`
  - [PORO-E8BA988F86DFF522](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L94) `unregistered-resource` on DELETE `delete`
  - [PORO-FECE5A9220B9C97E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L111) `unregistered-resource` on GET `listBySubscription`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}` — `get` ([Microsoft.Solutions/Solutions/Application.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L59)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}` — `createOrUpdate` ([Microsoft.Solutions/Solutions/Application.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L67)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}` — `update` ([Microsoft.Solutions/Solutions/Application.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L76)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}` — `delete` ([Microsoft.Solutions/Solutions/Application.tsp:93](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L93)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications` — `listByResourceGroup` ([Microsoft.Solutions/Solutions/Application.tsp:106](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L106)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Solutions/applications` — `listBySubscription` ([Microsoft.Solutions/Solutions/Application.tsp:111](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L111)), resolved as **not in resolver output**
- **Bicep:** [solutions_0/microsoft.solutions/2023-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/solutions_0/microsoft.solutions/2023-12-01-preview/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.Solutions/jitRequests`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2023-12-01-preview
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Solutions/jitRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("jitRequests")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Solutions.JitRequestDefinition` ([Microsoft.Solutions/Solutions/JitRequestDefinition.tsp:30](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L30))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `jitRequests`, which matches Bicep ✓
  - Key: the model already declares `jitRequestName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("jitRequests")` ✓.
  - [PORO-23D549D2829B08D6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L91) `unregistered-resource` on GET `listBySubscription`
  - [PORO-318876ECAFA63EDB](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L84) `unregistered-resource` on GET `listByResourceGroup`
  - [PORO-6088C4B49F811530](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L51) `unregistered-resource` on GET `get`
  - [PORO-93D66603E1555D66](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L61) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-A3CC7A8070BAC93D](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L67) `unregistered-resource` on PATCH `update`
  - [PORO-D7F844BAABEA8535](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L77) `unregistered-resource` on DELETE `delete`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}` — `get` ([Microsoft.Solutions/Solutions/JitRequestDefinition.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L51)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}` — `createOrUpdate` ([Microsoft.Solutions/Solutions/JitRequestDefinition.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L61)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}` — `update` ([Microsoft.Solutions/Solutions/JitRequestDefinition.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L67)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}` — `delete` ([Microsoft.Solutions/Solutions/JitRequestDefinition.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L77)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests` — `listByResourceGroup` ([Microsoft.Solutions/Solutions/JitRequestDefinition.tsp:84](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L84)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Solutions/jitRequests` — `listBySubscription` ([Microsoft.Solutions/Solutions/JitRequestDefinition.tsp:91](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L91)), resolved as **not in resolver output**
- **Bicep:** [solutions_0/microsoft.solutions/2023-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/solutions_0/microsoft.solutions/2023-12-01-preview/types.md)

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-4"></a>
#### 4. `Microsoft.Solutions`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2023-12-01-preview
- **Problem:** Bicep function `portalRegistryPackage` on `Microsoft.Solutions`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.Solutions/portalRegistryPackage` — `portalRegistryPackage` ([Microsoft.Solutions/Solutions/routes.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/routes.tsp#L22)), resolved as **not in resolver output**
- **Bicep:** [solutions_0/microsoft.solutions/2023-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/solutions_0/microsoft.solutions/2023-12-01-preview/types.md)

<a id="fixed-by-registration"></a>
## Resource action fixed by registering its resource (no extra work) (4)

<a id="fixed-by-registration-5"></a>
#### 5. `Microsoft.Solutions/applications`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2023-12-01-preview
- **Problem:** Bicep function `listAllowedUpgradePlans` on `Microsoft.Solutions/applications`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Solutions/applications`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `listAllowedUpgradePlans` as a resource action on `Microsoft.Solutions/applications` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("listAllowedUpgradePlans")` if they differ) - this also requires registering `Microsoft.Solutions/applications` (see the register-resource issue) yields function `listAllowedUpgradePlans`.
  - [PORO-F6F36C1A5030C98C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L126) `unregistered-resource` on POST `listAllowedUpgradePlans`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/listAllowedUpgradePlans` — `listAllowedUpgradePlans` ([Microsoft.Solutions/Solutions/Application.tsp:126](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L126)), resolved as **not in resolver output**
- **Bicep:** [solutions_0/microsoft.solutions/2023-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/solutions_0/microsoft.solutions/2023-12-01-preview/types.md)

<a id="fixed-by-registration-6"></a>
#### 6. `Microsoft.Solutions/applications`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2023-12-01-preview
- **Problem:** Bicep function `listTokens` on `Microsoft.Solutions/applications`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Solutions/applications`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `listTokens` as a resource action on `Microsoft.Solutions/applications` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("listTokens")` if they differ) - this also requires registering `Microsoft.Solutions/applications` (see the register-resource issue) yields function `listTokens`.
  - [PORO-FF33FB9828E36A26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L152) `unregistered-resource` on POST `listTokens`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/listTokens` — `listTokens` ([Microsoft.Solutions/Solutions/Application.tsp:152](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L152)), resolved as **not in resolver output**
- **Bicep:** [solutions_0/microsoft.solutions/2023-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/solutions_0/microsoft.solutions/2023-12-01-preview/types.md)

<a id="fixed-by-registration-7"></a>
#### 7. `Microsoft.Solutions/applications`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2023-12-01-preview
- **Problem:** Bicep function `refreshPermissions` on `Microsoft.Solutions/applications`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Solutions/applications`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `refreshPermissions` as a resource action on `Microsoft.Solutions/applications` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("refreshPermissions")` if they differ) - this also requires registering `Microsoft.Solutions/applications` (see the register-resource issue) yields function `refreshPermissions`.
  - [PORO-56339785930AE779](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L116) `unregistered-resource` on POST `refreshPermissions`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/refreshPermissions` — `refreshPermissions` ([Microsoft.Solutions/Solutions/Application.tsp:116](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L116)), resolved as **not in resolver output**
- **Bicep:** [solutions_0/microsoft.solutions/2023-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/solutions_0/microsoft.solutions/2023-12-01-preview/types.md)

<a id="fixed-by-registration-8"></a>
#### 8. `Microsoft.Solutions/applications`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2023-12-01-preview
- **Problem:** Bicep function `updateAccess` on `Microsoft.Solutions/applications`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Solutions/applications`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `updateAccess` as a resource action on `Microsoft.Solutions/applications` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("updateAccess")` if they differ) - this also requires registering `Microsoft.Solutions/applications` (see the register-resource issue) yields function `updateAccess`.
  - [PORO-00BE65D838595A5B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L136) `unregistered-resource` on POST `updateAccess`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications/{applicationName}/updateAccess` — `updateAccess` ([Microsoft.Solutions/Solutions/Application.tsp:136](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L136)), resolved as **not in resolver output**
- **Bicep:** [solutions_0/microsoft.solutions/2023-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/solutions_0/microsoft.solutions/2023-12-01-preview/types.md)
