# securityinsights

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `securityinsights`  
**Bicep sources (log.out):** `specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights` | same-dir | 2025-09-01, 2025-10-01-preview | ok |

## Versions

- Bicep api-versions (43): 2019-01-01-preview, 2020-01-01, 2021-03-01-preview, 2021-04-01, 2021-09-01-preview, 2021-10-01, 2021-10-01-preview, 2022-01-01-preview, 2022-04-01-preview, 2022-05-01-preview, 2022-06-01-preview, 2022-07-01-preview, 2022-08-01, 2022-08-01-preview, 2022-09-01-preview, 2022-10-01-preview, 2022-11-01, 2022-11-01-preview, 2022-12-01-preview, 2023-02-01, 2023-02-01-preview, 2023-03-01-preview, 2023-04-01-preview, 2023-05-01-preview, 2023-06-01-preview, 2023-07-01-preview, 2023-08-01-preview, 2023-09-01-preview, 2023-10-01-preview, 2023-11-01, 2023-12-01-preview, 2024-01-01-preview, 2024-03-01, 2024-04-01-preview, 2024-09-01, 2024-10-01-preview, 2025-01-01-preview, 2025-03-01, 2025-04-01-preview, 2025-06-01, 2025-07-01-preview, 2025-09-01, 2025-10-01-preview
- TypeSpec versions (2): 2025-09-01, 2025-10-01-preview
- Compared: 2025-09-01, 2025-10-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 63 | 63 | 59 | 0 | 4 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.SecurityInsights/enrichment/listGeodataByIp | * | 1 operation(s) not returned by resolveArmResources: POST listGeodataByIp |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.SecurityInsights/enrichment/listWhoisByDomain | * | 1 operation(s) not returned by resolveArmResources: POST listWhoisByDomain |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.SecurityInsights/threatIntelligence/createIndicator | * | 1 operation(s) not returned by resolveArmResources: POST ThreatIntelligenceIndicatorOperationGroup.createIndicator |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.SecurityInsights/threatIntelligence/indicators | * | 1 operation(s) not returned by resolveArmResources: PUT ThreatIntelligenceInformationOperations.create |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.SecurityInsights/threatIntelligence/metrics | * | 1 operation(s) not returned by resolveArmResources: GET ThreatIntelligenceIndicatorMetricsOperationGroup.list |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.SecurityInsights/threatIntelligence/queryIndicators | * | 1 operation(s) not returned by resolveArmResources: POST ThreatIntelligenceIndicatorOperationGroup.queryIndicators |
| major | [No writable scope (PUT not associated)](../issues.md#scopewritable-missing) | Microsoft.SecurityInsights/alertRules/actions | 2025-09-01, 2025-10-01-preview | bicep writable=All; typespec PUT ops derive None |
| major | [No writable scope (PUT not associated)](../issues.md#scopewritable-missing) | Microsoft.SecurityInsights/threatIntelligence/indicators | 2025-09-01, 2025-10-01-preview | bicep writable=All; typespec PUT ops derive None |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.SecurityInsights/entities | 2025-09-01 | bicep function runPlaybook on Microsoft.SecurityInsights/entities has no POST action/list in TypeSpec resource operations |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.SecurityInsights/alertRules/actions | 2025-09-01, 2025-10-01-preview | missing: triggeruri |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.SecurityInsights/threatIntelligence/indicators | 2025-09-01, 2025-10-01-preview | missing: additionaldata, confidence, created, createdbyref, defanged, description, displayname, extensions, externalid, externallastupdatedtimeutc, externalreferences, friendlyname… |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.SecurityInsights/threatIntelligence/indicators | 2025-09-01, 2025-10-01-preview | missing in typespec: properties; extra in typespec: kind |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 41/43 bicep api-versions have no TypeSpec version (2025-03-01, 2025-04-01-preview, 2025-06-01, 2025-07-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.OperationalInsights/workspaces | 2025-09-01, 2025-10-01-preview | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.SecurityInsights/threatIntelligence | 2025-09-01, 2025-10-01-preview | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **No writable scope (PUT not associated)** — Use `ArmResourceCreateOrReplaceAsync/Sync` (or `ArmResourceCreateOrUpdateAsync`) in the resource interface.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
