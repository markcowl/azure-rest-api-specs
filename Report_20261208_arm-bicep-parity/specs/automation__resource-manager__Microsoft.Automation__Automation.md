# automation › Microsoft.Automation/Automation

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/automation/resource-manager/Microsoft.Automation/Automation](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation)
- **Bicep folders:** `automation`
- **Issues:** 6 · **estimated effort:** 9 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 3 h |
| [Deployment scopes differ](#scope) | 1 | 4 h |
| [Resource body properties differ](#properties) | 1 | 2 h |
| [Resource action fixed by registering its resource (no extra work)](#fixed-by-registration) | 3 | 0 h |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Automation/automationAccounts/runbooks/draft`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2024-10-23
- **Problem:** TypeSpec declares GET `getContent`, PUT `replaceContent`, PUT `create`, GET `testJobGet` for `Microsoft.Automation/automationAccounts/runbooks/draft`, but as extra operations on the parent resource `Microsoft.Automation/automationAccounts/runbooks`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `string` ([Microsoft.Automation/Automation/models.tsp:5128](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/models.tsp#L5128))
  - Base: ProxyResource; resource-group scoped
  - ⚠️ Bicep's body has no `properties` envelope → use `@Azure.ResourceManager.Legacy.customAzureResource` on the model instead of a resource template
  - Type segment: Bicep needs `draft`; the default from the model name is `strings` → set `SegmentName = "draft"`
  - Name: literal `content` → `@singleton("content")`
  - Parent: add `@parentResource(Runbook)` (`Microsoft.Automation/automationAccounts/runbooks`, already registered)
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/content` — `getContent` ([Microsoft.Automation/Automation/Runbook.tsp:103](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L103)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/content` — `replaceContent` ([Microsoft.Automation/Automation/Runbook.tsp:129](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L129)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft` — `runbookDraftGet` ([Microsoft.Automation/Automation/Runbook.tsp:159](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L159)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/undoEdit` — `undoEdit` ([Microsoft.Automation/Automation/Runbook.tsp:172](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L172)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob` — `create` ([Microsoft.Automation/Automation/Runbook.tsp:263](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L263)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob` — `testJobGet` ([Microsoft.Automation/Automation/Runbook.tsp:277](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L277)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)

<a id="scope"></a>
## Deployment scopes differ (1)

<a id="scope-2"></a>
#### 2. `Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2024-10-23
- **Problem:** bicep writable=ResourceGroup; typespec PUT ops derive None
- **Fix:** Bicep deploys this resource but TypeSpec has no PUT attached to it. Attach the PUT (`ArmResourceCreateOrReplaceAsync<>` / `@armResourceCreateOrUpdate`) to the resource's interface.
- **Sources:** [Microsoft.Automation/Automation/SourceControl.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14) · [Microsoft.Automation/Automation/SourceControl.tsp:98](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L98) · [Microsoft.Automation/Automation/SourceControl.tsp:118](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L118)
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-3"></a>
#### 3. `Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2024-10-23
- **Problem:** missing in typespec: commitid, endtime, exception, provisioningstate, sourcecontrolsyncjobid, starttime, synctype; extra in typespec: autosync, branch, description, folderpath, lastmodifiedtime, publishrunbook, repourl, sourcetype
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Automation/Automation/SourceControl.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14)
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)

<a id="fixed-by-registration"></a>
## Resource action fixed by registering its resource (no extra work) (3)

<a id="fixed-by-registration-4"></a>
#### 4. `Microsoft.Automation/automationAccounts/runbooks/draft`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2024-10-23
- **Problem:** Bicep function `resume` on `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST exists in TypeSpec but is an action on `Microsoft.Automation/automationAccounts/runbooks`. `Microsoft.Automation/automationAccounts/runbooks/draft` is a resource in Bicep (unregistered in TypeSpec), so the action is on the wrong resource.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/resume` — `resume` ([Microsoft.Automation/Automation/Runbook.tsp:286](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L286)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)

<a id="fixed-by-registration-5"></a>
#### 5. `Microsoft.Automation/automationAccounts/runbooks/draft`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2024-10-23
- **Problem:** Bicep function `stop` on `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST exists in TypeSpec but is an action on `Microsoft.Automation/automationAccounts/runbooks`. `Microsoft.Automation/automationAccounts/runbooks/draft` is a resource in Bicep (unregistered in TypeSpec), so the action is on the wrong resource.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/stop` — `stop` ([Microsoft.Automation/Automation/Runbook.tsp:295](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L295)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)

<a id="fixed-by-registration-6"></a>
#### 6. `Microsoft.Automation/automationAccounts/runbooks/draft`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2024-10-23
- **Problem:** Bicep function `suspend` on `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST exists in TypeSpec but is an action on `Microsoft.Automation/automationAccounts/runbooks`. `Microsoft.Automation/automationAccounts/runbooks/draft` is a resource in Bicep (unregistered in TypeSpec), so the action is on the wrong resource.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/suspend` — `suspend` ([Microsoft.Automation/Automation/Runbook.tsp:304](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L304)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)
