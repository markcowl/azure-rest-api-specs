# azure-kusto › Microsoft.Kusto/Kusto

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto)
- **Bicep folders:** `azure-kusto`
- **TypeSpec issues:** 9 (2 needing work) · **complexity:** 🟢 simple · **via PORO:** 9 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 2 | 🟢 simple |
| [Resource action fixed by registering its resource (no extra work)](#fixed-by-registration) | 7 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (2)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto) · [Microsoft.Kusto/Kusto/Database.tsp:53](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L53) · **Bicep folder:** [azure-kusto](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-02-14
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Kusto/clusters/databases`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("databases")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Kusto.Database` ([Microsoft.Kusto/Kusto/Database.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L26))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `databases`, which matches Bicep ✓
  - Key: the model already declares `databaseName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(Cluster)` (`Microsoft.Kusto/clusters`) ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("databases")` ✓.
  - [PORO-6DAF98E424C0FD64](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L137) `unregistered-resource` on GET `listByCluster`
  - [PORO-A59E03C46208E0C5](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L91) `unregistered-resource` on PATCH `update`
  - [PORO-BEA1BB5F7BD5E649](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L123) `unregistered-resource` on DELETE `delete`
  - [PORO-BF3048AA1DE5B322](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L53) `unregistered-resource` on GET `get`
  - [PORO-E33E191121FA71E3](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L61) `unregistered-resource` on PUT `createOrUpdate`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}` — `get` ([Microsoft.Kusto/Kusto/Database.tsp:53](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L53)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}` — `createOrUpdate` ([Microsoft.Kusto/Kusto/Database.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L61)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}` — `update` ([Microsoft.Kusto/Kusto/Database.tsp:91](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L91)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}` — `delete` ([Microsoft.Kusto/Kusto/Database.tsp:121](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L121)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases` — `listByCluster` ([Microsoft.Kusto/Kusto/Database.tsp:137](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L137)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Kusto/clusters/databases/dataConnections`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto) · [Microsoft.Kusto/Kusto/DataConnection.tsp:52](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L52) · **Bicep folder:** [azure-kusto](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-02-14
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Kusto/clusters/databases/dataConnections`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("dataConnections")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Kusto.DataConnection` ([Microsoft.Kusto/Kusto/DataConnection.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L26))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `dataConnections`, which matches Bicep ✓
  - Key: the model already declares `dataConnectionName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(Database)` (`Microsoft.Kusto/clusters/databases`) ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("dataConnections")` ✓.
  - [PORO-2153DA6A853D3FED](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L52) `unregistered-resource` on GET `get`
  - [PORO-4CA2F08CBCAEE1F3](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L107) `unregistered-resource` on DELETE `delete`
  - [PORO-AF225937E0C32EDD](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L59) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-DE670C1F92E6D0CC](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L81) `unregistered-resource` on PATCH `update`
  - [PORO-F3D22EC6C6E1307B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L120) `unregistered-resource` on GET `listByDatabase`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` — `get` ([Microsoft.Kusto/Kusto/DataConnection.tsp:52](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L52)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` — `createOrUpdate` ([Microsoft.Kusto/Kusto/DataConnection.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L59)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` — `update` ([Microsoft.Kusto/Kusto/DataConnection.tsp:81](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L81)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` — `delete` ([Microsoft.Kusto/Kusto/DataConnection.tsp:106](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L106)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections` — `listByDatabase` ([Microsoft.Kusto/Kusto/DataConnection.tsp:120](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L120)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="fixed-by-registration"></a>
## Resource action fixed by registering its resource (no extra work) (7)

<a id="fixed-by-registration-3"></a>
#### 3. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto) · [Microsoft.Kusto/Kusto/Database.tsp:171](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L171) · **Bicep folder:** [azure-kusto](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `addPrincipals` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `addPrincipals` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("addPrincipals")` if they differ) - this also requires registering `Microsoft.Kusto/clusters/databases` (see the register-resource issue) yields function `addPrincipals`.
  - [PORO-0A50FEB765C9B5D6](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L171) `unregistered-resource` on POST `addPrincipals`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/addPrincipals` — `addPrincipals` ([Microsoft.Kusto/Kusto/Database.tsp:171](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L171)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="fixed-by-registration-4"></a>
#### 4. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto) · [Microsoft.Kusto/Kusto/Database.tsp:161](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L161) · **Bicep folder:** [azure-kusto](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `listPrincipals` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `listPrincipals` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("listPrincipals")` if they differ) - this also requires registering `Microsoft.Kusto/clusters/databases` (see the register-resource issue) yields function `listPrincipals`.
  - [PORO-4FB3305B701F288D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L161) `unregistered-resource` on POST `listPrincipals`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/listPrincipals` — `listPrincipals` ([Microsoft.Kusto/Kusto/Database.tsp:161](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L161)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="fixed-by-registration-5"></a>
#### 5. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto) · [Microsoft.Kusto/Kusto/Database.tsp:181](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L181) · **Bicep folder:** [azure-kusto](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `removePrincipals` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `removePrincipals` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("removePrincipals")` if they differ) - this also requires registering `Microsoft.Kusto/clusters/databases` (see the register-resource issue) yields function `removePrincipals`.
  - [PORO-557C9195DF29057B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L181) `unregistered-resource` on POST `removePrincipals`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/removePrincipals` — `removePrincipals` ([Microsoft.Kusto/Kusto/Database.tsp:181](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L181)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="fixed-by-registration-6"></a>
#### 6. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto) · [Microsoft.Kusto/Kusto/Database.tsp:224](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L224) · **Bicep folder:** [azure-kusto](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `dataConnectionValidation` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `dataConnectionValidation` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("dataConnectionValidation")` if they differ) - this also requires registering `Microsoft.Kusto/clusters/databases` (see the register-resource issue) yields function `dataConnectionValidation`.
  - [PORO-CAED33781013B24E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L224) `unregistered-resource` on POST `dataConnectionValidation`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnectionValidation` — `dataConnectionValidation` ([Microsoft.Kusto/Kusto/Database.tsp:224](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L224)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="fixed-by-registration-7"></a>
#### 7. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto) · [Microsoft.Kusto/Kusto/Database.tsp:202](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L202) · **Bicep folder:** [azure-kusto](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `checkPrincipalAssignmentNameAvailability` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `checkPrincipalAssignmentNameAvailability` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("checkPrincipalAssignmentNameAvailability")` if they differ) - this also requires registering `Microsoft.Kusto/clusters/databases` (see the register-resource issue) yields function `checkPrincipalAssignmentNameAvailability`.
  - [PORO-310BA71DFFBF6600](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L202) `unregistered-resource` on POST `checkNameAvailability`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/checkPrincipalAssignmentNameAvailability` — `checkNameAvailability` ([Microsoft.Kusto/Kusto/Database.tsp:202](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L202)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="fixed-by-registration-8"></a>
#### 8. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto) · [Microsoft.Kusto/Kusto/Database.tsp:191](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L191) · **Bicep folder:** [azure-kusto](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `inviteFollower` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `inviteFollower` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("inviteFollower")` if they differ) - this also requires registering `Microsoft.Kusto/clusters/databases` (see the register-resource issue) yields function `inviteFollower`.
  - [PORO-FBB679E3AFD6BE54](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L191) `unregistered-resource` on POST `inviteFollower`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/inviteFollower` — `inviteFollower` ([Microsoft.Kusto/Kusto/Database.tsp:191](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L191)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="fixed-by-registration-9"></a>
#### 9. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto) · [Microsoft.Kusto/Kusto/Database.tsp:212](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L212) · **Bicep folder:** [azure-kusto](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `scriptsCheckNameAvailability` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Kusto/clusters/databases`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `scriptsCheckNameAvailability` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("scriptsCheckNameAvailability")` if they differ) - this also requires registering `Microsoft.Kusto/clusters/databases` (see the register-resource issue) yields function `scriptsCheckNameAvailability`.
  - [PORO-117DD2FD15103BBF](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L212) `unregistered-resource` on POST `scriptsCheckNameAvailability`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scriptsCheckNameAvailability` — `scriptsCheckNameAvailability` ([Microsoft.Kusto/Kusto/Database.tsp:212](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L212)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-10"></a>
#### 10. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto) · **Bicep folder:** [azure-kusto](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2018-09-07-preview, 2019-01-21, 2019-05-15, 2019-09-07, 2019-11-09, 2020-02-15, 2020-06-14, 2020-09-18, 2021-01-01, 2021-08-27, 2022-02-01, 2022-07-07, 2022-11-11, 2022-12-29, 2023-05-02, 2023-08-15, 2024-04-13
- **Problem:** 17/18 bicep api-versions have no TypeSpec version: 2018-09-07-preview, 2019-01-21, 2019-05-15, 2019-09-07, 2019-11-09, 2020-02-15, 2020-06-14, 2020-09-18, 2021-01-01, 2021-08-27, 2022-02-01, 2022-07-07, 2022-11-11, 2022-12-29, 2023-05-02, 2023-08-15, 2024-04-13
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
