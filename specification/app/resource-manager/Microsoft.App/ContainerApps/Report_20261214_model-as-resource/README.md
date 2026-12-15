# model-as-resource details

- Spec: `specification/app/resource-manager/Microsoft.App/ContainerApps`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-543594E690810E15

**Operation:** [`Microsoft.App.ContainerAppsAuthConfigs.listByContainerApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L62)  
**Location:** [`specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp:62:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L62)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.App/containerApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L90) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L67) — `GET` (read)
    - [`getAuthToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L149) — `POST` (action)
    - [`listByContainerApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L54) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L103) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L112) — `GET` (list)
    - [`listCustomHostNameAnalysis`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L121) — `POST` (action)
    - [`listRevisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/Diagnostic.tsp#L113) — `GET` (action)
    - [`listSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L139) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L162) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L168) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerApp.tsp#L83) — `PATCH` (update)

### MAR-80B199B920CBC512

**Operation:** [`Microsoft.App.ManagedEnvironments.listWorkloadProfileStates`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L130)  
**Location:** [`specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp:130:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L130)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/workloadProfileStates`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/workloadProfileStates`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.App/managedEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}`
  - Operations:
    - [`checkMigrationEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L146) — `POST` (action)
    - [`checkNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L136) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L81) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L55) — `GET` (read)
    - [`getAuthToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L112) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L160) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L94) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L103) — `GET` (list)
    - [`listWorkloadProfileStates`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L123) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L71) — `PATCH` (update)

### MAR-8306AF255836EFEC

**Operation:** [`Microsoft.App.ManagedEnvironments.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L168)  
**Location:** [`specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp:168:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L168)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.App/managedEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}`
  - Operations:
    - [`checkMigrationEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L146) — `POST` (action)
    - [`checkNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L136) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L81) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L55) — `GET` (read)
    - [`getAuthToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L112) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L160) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L94) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L103) — `GET` (list)
    - [`listWorkloadProfileStates`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L123) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/ManagedEnvironment.tsp#L71) — `PATCH` (update)

### MAR-B395D1920CD91BF3

**Operation:** [`Microsoft.App.AvailableWorkloadProfilesOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp#L38)  
**Location:** [`specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp:38:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp#L38)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.App/locations/{location}/availableManagedEnvironmentsWorkloadProfileTypes`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.App/locations/{location}/availableManagedEnvironmentsWorkloadProfileTypes`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-742CAF3FFF9C56BC

**Operation:** [`Microsoft.App.AvailableEnvironmentModesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp#L58)  
**Location:** [`specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp:58:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp#L58)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.App/locations/{location}/availableManagedEnvironmentsModes`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.App/locations/{location}/availableManagedEnvironmentsModes`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-A1B1762E1B0A721C

**Operation:** [`Microsoft.App.BillingMetersOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp#L77)  
**Location:** [`specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp:77:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/app/resource-manager/Microsoft.App/ContainerApps/routes.tsp#L77)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.App/locations/{location}/billingMeters`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.App/locations/{location}/billingMeters`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
