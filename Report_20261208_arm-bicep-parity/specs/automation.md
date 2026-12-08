# automation

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `automation`  
**Bicep sources (log.out):** `specification/automation/resource-manager/Microsoft.Automation/Automation/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/automation/resource-manager/Microsoft.Automation/Automation` | same-dir | 2024-10-23 | ok |

## Versions

- Bicep api-versions (12): 2015-10-31, 2017-05-15-preview, 2018-01-15, 2018-06-30, 2019-06-01, 2020-01-13-preview, 2021-06-22, 2022-02-22, 2022-08-08, 2023-05-15-preview, 2023-11-01, 2024-10-23
- TypeSpec versions (1): 2024-10-23
- Compared: 2024-10-23

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 27 | 26 | 25 | 1 | 7 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Automation/automationAccounts/runbooks/draft | 2024-10-23 | bicep resource has operations in TypeSpec (action GET getContent on Microsoft.Automation/automationAccounts/runbooks) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Automation/automationAccounts/nodes/reports/content | * | 1 operation(s) not returned by resolveArmResources: GET DscNodes.getContent |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Automation/automationAccounts/objectDataTypes/fields | * | 1 operation(s) not returned by resolveArmResources: GET AutomationAccounts.listFieldsByType |
| major | [No writable scope (PUT not associated)](../issues.md#scopewritable-missing) | Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs | 2024-10-23 | bicep writable=ResourceGroup; typespec PUT ops derive None |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Automation/automationAccounts/runbooks/draft | 2024-10-23 | bicep function resume on Microsoft.Automation/automationAccounts/runbooks/draft has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Automation/automationAccounts/runbooks/draft | 2024-10-23 | bicep function stop on Microsoft.Automation/automationAccounts/runbooks/draft has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Automation/automationAccounts/runbooks/draft | 2024-10-23 | bicep function suspend on Microsoft.Automation/automationAccounts/runbooks/draft has no POST action/list in TypeSpec resource operations |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs | 2024-10-23 | missing: commitid, endtime, exception, provisioningstate, sourcecontrolsyncjobid, starttime, synctype; extra: autosync, branch, description, folderpath, lastmodifiedtime, publishrunbook, repourl, sourcetype |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Automation/automationAccounts/jobs/streams | 2024-10-23 | typespec-only resource (Proxy; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Automation/automationAccounts/modules/activities | 2024-10-23 | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Automation/automationAccounts/nodecounts | 2024-10-23 | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Automation/automationAccounts/nodes/reports | 2024-10-23 | typespec-only resource (Proxy; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Automation/automationAccounts/softwareUpdateConfigurationMachineRuns | 2024-10-23 | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Automation/automationAccounts/softwareUpdateConfigurationRuns | 2024-10-23 | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs/streams | 2024-10-23 | typespec-only resource (Proxy; ops: read) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 11/12 bicep api-versions have no TypeSpec version (2022-02-22, 2022-08-08, 2023-05-15-preview, 2023-11-01, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **No writable scope (PUT not associated)** — Use `ArmResourceCreateOrReplaceAsync/Sync` (or `ArmResourceCreateOrUpdateAsync`) in the resource interface.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
