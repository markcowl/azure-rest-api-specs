# azure-kusto › Microsoft.Kusto/Kusto

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto)
- **Bicep folders:** `azure-kusto`
- **Issues:** 9 · **estimated effort:** 13 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 2 | 6 h |
| [list* function not a resource action](#list-function) | 7 | 7 h |

<a id="register-resource"></a>
## Register an unregistered resource (2)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-02-14
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Kusto/clusters/databases`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("databases")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Kusto.Database` ([Microsoft.Kusto/Kusto/Database.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L26))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `databases`, which matches Bicep ✓
  - Key: the model already declares `databaseName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(Cluster)` (`Microsoft.Kusto/clusters`) ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("databases")` ✓.
  - [PORO-1593CFF064A1252B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L121) `unregistered-resource` on DELETE `delete`
  - [PORO-4E0928A8CFD6D7AF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L135) `unregistered-resource` on GET `listByCluster` (same resource type, different operation)
  - [PORO-9B73CCA8BDBA3251](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L90) `unregistered-resource` on PATCH `update`
  - [PORO-BF3048AA1DE5B322](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L53) `unregistered-resource` on GET `get`
  - [PORO-E33E191121FA71E3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L61) `unregistered-resource` on PUT `createOrUpdate`
- **Sources:** [Microsoft.Kusto/Kusto/DatabasePrincipalAssignment.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DatabasePrincipalAssignment.tsp#L14) · [Microsoft.Kusto/Kusto/Database.tsp:49](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L49) · [Microsoft.Kusto/Kusto/Database.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L55) · [Microsoft.Kusto/Kusto/Database.tsp:84](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L84) · [Microsoft.Kusto/Kusto/Database.tsp:116](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L116)
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Kusto/clusters/databases/dataConnections`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-02-14
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Kusto/clusters/databases/dataConnections`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("dataConnections")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Kusto.DataConnection` ([Microsoft.Kusto/Kusto/DataConnection.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L26))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `dataConnections`, which matches Bicep ✓
  - Key: the model already declares `dataConnectionName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(Database)` (`Microsoft.Kusto/clusters/databases`) ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("dataConnections")` ✓.
  - [PORO-2153DA6A853D3FED](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L52) `unregistered-resource` on GET `get`
  - [PORO-4CA2F08CBCAEE1F3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L107) `unregistered-resource` on DELETE `delete`
  - [PORO-AF225937E0C32EDD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L59) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-DE670C1F92E6D0CC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L81) `unregistered-resource` on PATCH `update`
  - [PORO-F3D22EC6C6E1307B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L120) `unregistered-resource` on GET `listByDatabase`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` — `get` ([Microsoft.Kusto/Kusto/DataConnection.tsp:52](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L52)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` — `createOrUpdate` ([Microsoft.Kusto/Kusto/DataConnection.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L59)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` — `update` ([Microsoft.Kusto/Kusto/DataConnection.tsp:81](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L81)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` — `delete` ([Microsoft.Kusto/Kusto/DataConnection.tsp:106](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L106)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections` — `listByDatabase` ([Microsoft.Kusto/Kusto/DataConnection.tsp:120](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L120)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="list-function"></a>
## list* function not a resource action (7)

<a id="list-function-3"></a>
#### 3. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `addPrincipals` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Kusto/clusters/databases`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `addPrincipals` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("addPrincipals")` if they differ) yields function `addPrincipals`.
  - [PORO-F825561D1F7D90AD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L169) `unregistered-resource` on POST `addPrincipals`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/addPrincipals` — `addPrincipals` ([Microsoft.Kusto/Kusto/Database.tsp:169](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L169)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="list-function-4"></a>
#### 4. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `listPrincipals` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Kusto/clusters/databases`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `listPrincipals` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("listPrincipals")` if they differ) yields function `listPrincipals`.
  - [PORO-BF4AA4CDFA72CA7F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L159) `unregistered-resource` on POST `listPrincipals`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/listPrincipals` — `listPrincipals` ([Microsoft.Kusto/Kusto/Database.tsp:159](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L159)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="list-function-5"></a>
#### 5. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `removePrincipals` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Kusto/clusters/databases`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `removePrincipals` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("removePrincipals")` if they differ) yields function `removePrincipals`.
  - [PORO-5708AFA408AE8865](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L179) `unregistered-resource` on POST `removePrincipals`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/removePrincipals` — `removePrincipals` ([Microsoft.Kusto/Kusto/Database.tsp:179](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L179)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="list-function-6"></a>
#### 6. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `dataConnectionValidation` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Kusto/clusters/databases`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `dataConnectionValidation` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("dataConnectionValidation")` if they differ) yields function `dataConnectionValidation`.
  - [PORO-C33947B1652F5C38](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L222) `unregistered-resource` on POST `dataConnectionValidation`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnectionValidation` — `dataConnectionValidation` ([Microsoft.Kusto/Kusto/Database.tsp:222](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L222)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="list-function-7"></a>
#### 7. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `checkPrincipalAssignmentNameAvailability` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Kusto/clusters/databases`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `checkPrincipalAssignmentNameAvailability` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("checkPrincipalAssignmentNameAvailability")` if they differ) yields function `checkPrincipalAssignmentNameAvailability`.
  - [PORO-B4AC9ACFC8DB86BF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L200) `unregistered-resource` on POST `checkNameAvailability`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/checkPrincipalAssignmentNameAvailability` — `checkNameAvailability` ([Microsoft.Kusto/Kusto/Database.tsp:200](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L200)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="list-function-8"></a>
#### 8. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `inviteFollower` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Kusto/clusters/databases`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `inviteFollower` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("inviteFollower")` if they differ) yields function `inviteFollower`.
  - [PORO-2984176539520320](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L189) `unregistered-resource` on POST `inviteFollower`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/inviteFollower` — `inviteFollower` ([Microsoft.Kusto/Kusto/Database.tsp:189](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L189)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)

<a id="list-function-9"></a>
#### 9. `Microsoft.Kusto/clusters/databases`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-02-14
- **Problem:** Bicep function `scriptsCheckNameAvailability` on `Microsoft.Kusto/clusters/databases`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Kusto/clusters/databases`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `scriptsCheckNameAvailability` as a resource action on `Microsoft.Kusto/clusters/databases` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("scriptsCheckNameAvailability")` if they differ) yields function `scriptsCheckNameAvailability`.
  - [PORO-2A7EED2467A0FF68](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L210) `unregistered-resource` on POST `scriptsCheckNameAvailability`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scriptsCheckNameAvailability` — `scriptsCheckNameAvailability` ([Microsoft.Kusto/Kusto/Database.tsp:210](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L210)), resolved as **not in resolver output**
- **Bicep:** [azure-kusto/microsoft.kusto/2025-02-14](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azure-kusto/microsoft.kusto/2025-02-14/types.md)
