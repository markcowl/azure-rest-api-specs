# model-as-resource details

- Spec: `specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-0EB4065BD59CEA7E

**Operation:** [`Microsoft.OffAzure.WebAppSites.listByWebAppSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L130)  
**Location:** [`specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp:130:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L130)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/webApplications`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/webApplications`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.OffAzure/masterSites/webAppSites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L34) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L47) — `DELETE` (delete)
    - [`errorSummary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L66) — `POST` (action)
    - [`exportInventory`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L76) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L28) — `GET` (read)
    - [`listByMasterSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L60) — `GET` (list)
    - [`listByWebAppSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L123) — `GET` (action)
    - [`refresh`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L88) — `POST` (action)
    - [`summary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L100) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L40) — `PATCH` (update)
    - [`updateProperties`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L110) — `POST` (action)
    - [`webServersControllerListByWebAppSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L161) — `GET` (action)

### MAR-FCA237F58D73924E

**Operation:** [`Microsoft.OffAzure.WebAppSites.webServersControllerListByWebAppSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L168)  
**Location:** [`specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp:168:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L168)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/webServers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}/webServers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.OffAzure/masterSites/webAppSites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/masterSites/{siteName}/webAppSites/{webAppSiteName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L34) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L47) — `DELETE` (delete)
    - [`errorSummary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L66) — `POST` (action)
    - [`exportInventory`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L76) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L28) — `GET` (read)
    - [`listByMasterSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L60) — `GET` (list)
    - [`listByWebAppSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L123) — `GET` (action)
    - [`refresh`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L88) — `POST` (action)
    - [`summary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L100) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L40) — `PATCH` (update)
    - [`updateProperties`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L110) — `POST` (action)
    - [`webServersControllerListByWebAppSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/WebAppSite.tsp#L161) — `GET` (action)
