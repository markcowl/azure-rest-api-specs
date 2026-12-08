# applicationinsights

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `applicationinsights`  
**Bicep sources (log.out):** `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems` | descendant | 2015-05-01 | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs` | descendant | 2015-05-01 | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi` | descendant | 2020-03-01-preview | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components` | descendant | 2020-02-02, 2025-01-23-preview | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/DeletedWorkbookApi` | descendant | 2024-02-01-preview | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites` | descendant | 2015-05-01 | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/LiveTokenApi` | descendant | 2021-10-14 | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestLocation` | descendant | 2015-05-01 | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi` | descendant | 2022-06-15 | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkBookOperations` | descendant | 2021-03-08 | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbooksApi` | descendant | 2023-06-01 | ok |
| `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkbookTemplatesApi` | descendant | 2020-11-20 | ok |

## Versions

- Bicep api-versions (16): 2015-05-01, 2017-10-01, 2018-05-01-preview, 2018-06-17-preview, 2019-10-17-preview, 2020-02-02, 2020-02-02-preview, 2020-03-01-preview, 2020-10-05-preview, 2020-10-20, 2020-11-20, 2021-03-08, 2021-08-01, 2022-04-01, 2022-06-15, 2023-06-01
- TypeSpec versions (10): 2015-05-01, 2020-02-02, 2020-03-01-preview, 2020-11-20, 2021-03-08, 2021-10-14, 2022-06-15, 2023-06-01, 2024-02-01-preview, 2025-01-23-preview
- Compared: 2015-05-01, 2020-02-02, 2020-03-01-preview, 2020-11-20, 2021-03-08, 2022-06-15, 2023-06-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 18 | 4 | 4 | 14 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | microsoft.insights/components/analyticsItems | 2015-05-01 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | microsoft.insights/components/myanalyticsItems | 2015-05-01 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Insights/myWorkbooks | 2015-05-01, 2021-03-08 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | microsoft.insights/workbooks | 2015-05-01 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Insights/workbooks | 2021-03-08 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Insights/workbooks/revisions | 2021-03-08 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Insights/components | 2015-05-01, 2020-02-02 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Insights/components/exportconfiguration | 2015-05-01 | bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Insights/components/favorites | 2015-05-01 | bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Insights/components/ProactiveDetectionConfigs | 2015-05-01 | bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Insights/webtests | 2015-05-01, 2022-06-15 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Insights/components/purge | * | 1 operation(s) not returned by resolveArmResources: POST ApplicationInsightsComponents.purge |
| minor | [Resource type casing differs](../issues.md#nametype-casing) | microsoft.insights/components/linkedStorageAccounts | 2020-03-01-preview | bicep 'microsoft.insights/components/linkedStorageAccounts' vs typespec 'Microsoft.Insights/components/linkedStorageAccounts' |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 9/16 bicep api-versions have no TypeSpec version (2020-10-05-preview, 2020-10-20, 2021-08-01, 2022-04-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Insights/components | 2020-03-01-preview | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Resource absent from TypeSpec** — Verify the swagger for that version; add the resource (often a separately-maintained swagger file pulled in by the readme tag).
- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource type casing differs** — Algorithmic mapping exists (case-insensitive key); align casing to avoid churn in Bicep type names.
