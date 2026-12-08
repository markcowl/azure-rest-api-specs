# sql_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `sql`  
**Bicep sources (log.out):** `specification/sql/resource-manager/Microsoft.Sql/SQL/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/sql/resource-manager/Microsoft.Sql/SQL` | same-dir | 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview | ok |

## Versions

- Bicep api-versions (28): 2015-05-01, 2015-05-01-preview, 2017-03-01-preview, 2017-10-01-preview, 2018-06-01-preview, 2019-06-01-preview, 2020-02-02-preview, 2020-08-01-preview, 2020-11-01-preview, 2021-02-01-preview, 2021-05-01-preview, 2021-08-01-preview, 2021-11-01, 2021-11-01-preview, 2022-02-01-preview, 2022-05-01-preview, 2022-08-01-preview, 2022-11-01-preview, 2023-02-01-preview, 2023-05-01-preview, 2023-08-01, 2023-08-01-preview, 2024-05-01-preview, 2024-11-01-preview, 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- TypeSpec versions (4): 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- Compared: 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 492 | 480 | 424 | 12 | 52 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Sql/servers/databases/dataMaskingPolicies/rules | 4 versions (2026-08-01-preview…) | bicep resource has operations in TypeSpec (action GET listByDatabase on Microsoft.Sql/servers/databases/dataMaskingPolicies) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Sql/servers/firewallRules | 4 versions (2026-08-01-preview…) | bicep resource has operations in TypeSpec (action PUT replace on Microsoft.Sql/servers) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Sql/servers/ipv6FirewallRules | 4 versions (2026-08-01-preview…) | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Sql/managedInstances/databases/schemas/tables/columns/sensitivityLabels | 4 versions (2026-08-01-preview…) | bicep name is constrained to [current, recommended]; typespec resource has no @singleton or literal name |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Sql/managedInstances/databases/vulnerabilityAssessments/rules/baselines | 4 versions (2026-08-01-preview…) | bicep name is constrained to [default, master]; typespec resource has no @singleton or literal name |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Sql/servers/auditingSettings | 4 versions (2026-08-01-preview…) | bicep name is constrained to [default]; typespec resource has no @singleton or literal name |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Sql/servers/databases/auditingSettings | 4 versions (2026-08-01-preview…) | bicep name is constrained to [default]; typespec resource has no @singleton or literal name |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Sql/servers/databases/extendedAuditingSettings | 4 versions (2026-08-01-preview…) | bicep name is constrained to [default]; typespec resource has no @singleton or literal name |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Sql/servers/databases/schemas/tables/columns/sensitivityLabels | 4 versions (2026-08-01-preview…) | bicep name is constrained to [current, recommended]; typespec resource has no @singleton or literal name |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Sql/servers/databases/sqlVulnerabilityAssessments | 4 versions (2026-08-01-preview…) | bicep name is constrained to [default]; typespec resource has no @singleton or literal name |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Sql/servers/databases/vulnerabilityAssessments/rules/baselines | 4 versions (2026-08-01-preview…) | bicep name is constrained to [default, master]; typespec resource has no @singleton or literal name |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Sql/servers/extendedAuditingSettings | 4 versions (2026-08-01-preview…) | bicep name is constrained to [default]; typespec resource has no @singleton or literal name |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.Sql/servers/sqlVulnerabilityAssessments | 4 versions (2026-08-01-preview…) | bicep name is constrained to [default]; typespec resource has no @singleton or literal name |
| major | [TypeSpec-only resource with GET/PUT](../issues.md#resourceextra-unexplained) | Microsoft.Sql/servers/databases/maintenanceWindows | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: read,createOrUpdate) |
| major | [TypeSpec-only resource with GET/PUT](../issues.md#resourceextra-unexplained) | Microsoft.Sql/servers/sqlVulnerabilityAssessments/baselines | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: read,createOrUpdate,list) |
| major | [TypeSpec-only resource with GET/PUT](../issues.md#resourceextra-unexplained) | Microsoft.Sql/servers/sqlVulnerabilityAssessments/baselines/rules | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: read,createOrUpdate,delete,list) |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Sql/servers/databases/encryptionProtector | 4 versions (2026-08-01-preview…) | bicep function revalidate on Microsoft.Sql/servers/databases/encryptionProtector has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Sql/servers/databases/encryptionProtector | 4 versions (2026-08-01-preview…) | bicep function revert on Microsoft.Sql/servers/databases/encryptionProtector has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Sql/servers/databases/operations | 4 versions (2026-08-01-preview…) | bicep function cancel on Microsoft.Sql/servers/databases/operations has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Sql/servers/elasticPools/operations | 4 versions (2026-08-01-preview…) | bicep function cancel on Microsoft.Sql/servers/elasticPools/operations has no POST action/list in TypeSpec resource operations |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Sql/servers/databases/extensions | 4 versions (2026-08-01-preview…) | extra: bloburi, databasename, errormessage, lastmodifiedtime, privateendpointconnections, queuedtime, requestid, requesttype, servername, status |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Sql/managedInstances/databases/schemas | 4 versions (2026-08-01-preview…) | extra in typespec: properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Sql/servers/databases/schemas | 4 versions (2026-08-01-preview…) | extra in typespec: properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Sql/servers/jobAgents/jobs/versions | 4 versions (2026-08-01-preview…) | extra in typespec: properties |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Sql/servers/databases/maintenanceWindowOptions | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Sql/servers/sqlVulnerabilityAssessments/scans | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: read,list) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Sql/servers/sqlVulnerabilityAssessments/scans/scanResults | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: read,list) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 24/28 bicep api-versions have no TypeSpec version (2023-08-01, 2023-08-01-preview, 2024-05-01-preview, 2024-11-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Sql/locations | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Sql/locations/longTermRetentionManagedInstances | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Sql/locations/longTermRetentionManagedInstances/longTermRetentionDatabases | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Sql/locations/longTermRetentionServers | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Sql/locations/longTermRetentionServers/longTermRetentionDatabases | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Sql/managedInstances/databases/vulnerabilityAssessments/rules | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Sql/servers/databases/vulnerabilityAssessments/rules | 4 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Singleton name not encoded** — Put the closed set on the resource key: `@singleton("default")`, or `ResourceNameParameter<..., Type = ChannelName>` / a literal-union key type, and drop per-operation key overrides.
- **TypeSpec-only resource with GET/PUT** — Usually the swagger for that version is missing the path (TypeSpec is a superset), a readme tag excludes the file, or the type key differs. Review per spec.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
