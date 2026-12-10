# automation › Microsoft.Automation/Automation

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/automation/resource-manager/Microsoft.Automation/Automation](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation)
- **Bicep folders:** `automation`
- **TypeSpec issues:** 6 (3 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 1 rule gap · **Bicep-specific:** 5

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |
| [Resource action fixed by registering its resource (no extra work)](#fixed-by-registration) | 3 | — |
| [Deployment scopes differ](#scope) | 1 | 🟢 simple |
| [Operation attached to the wrong resource model](#wrong-model) | 1 | 🟢 simple |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Automation/automationAccounts/runbooks/draft`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🕳 PORO pattern, not flagged (rule gap)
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
- **provider-or-resource-operation:** **Not flagged** — Rule gap: provider-or-resource-operation reports nothing for these operations. They are declared with ARM action templates (resource action on `Microsoft.Automation/automationAccounts/runbooks`) using a GET/PUT verb on a resource instance path, which the rule exempts. Registering the resource as described fixes the Bicep issue; extending the rule to flag non-POST action templates would catch this pattern.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/content` — `getContent` ([Microsoft.Automation/Automation/Runbook.tsp:103](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L103)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/content` — `replaceContent` ([Microsoft.Automation/Automation/Runbook.tsp:129](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L129)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft` — `runbookDraftGet` ([Microsoft.Automation/Automation/Runbook.tsp:159](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L159)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/undoEdit` — `undoEdit` ([Microsoft.Automation/Automation/Runbook.tsp:172](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L172)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob` — `create` ([Microsoft.Automation/Automation/Runbook.tsp:263](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L263)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob` — `testJobGet` ([Microsoft.Automation/Automation/Runbook.tsp:277](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L277)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)

<a id="fixed-by-registration"></a>
## Resource action fixed by registering its resource (no extra work) (3)

<a id="fixed-by-registration-2"></a>
#### 2. `Microsoft.Automation/automationAccounts/runbooks/draft`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-10-23
- **Problem:** Bicep function `resume` on `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST exists in TypeSpec but is an action on `Microsoft.Automation/automationAccounts/runbooks`. `Microsoft.Automation/automationAccounts/runbooks/draft` is a resource in Bicep (unregistered in TypeSpec), so the action is on the wrong resource.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/resume` — `resume` ([Microsoft.Automation/Automation/Runbook.tsp:286](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L286)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)

<a id="fixed-by-registration-3"></a>
#### 3. `Microsoft.Automation/automationAccounts/runbooks/draft`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-10-23
- **Problem:** Bicep function `stop` on `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST exists in TypeSpec but is an action on `Microsoft.Automation/automationAccounts/runbooks`. `Microsoft.Automation/automationAccounts/runbooks/draft` is a resource in Bicep (unregistered in TypeSpec), so the action is on the wrong resource.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/stop` — `stop` ([Microsoft.Automation/Automation/Runbook.tsp:295](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L295)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)

<a id="fixed-by-registration-4"></a>
#### 4. `Microsoft.Automation/automationAccounts/runbooks/draft`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-10-23
- **Problem:** Bicep function `suspend` on `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST exists in TypeSpec but is an action on `Microsoft.Automation/automationAccounts/runbooks`. `Microsoft.Automation/automationAccounts/runbooks/draft` is a resource in Bicep (unregistered in TypeSpec), so the action is on the wrong resource.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Automation/automationAccounts/runbooks/draft`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/suspend` — `suspend` ([Microsoft.Automation/Automation/Runbook.tsp:304](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/Runbook.tsp#L304)), resolved as `Microsoft.Automation/automationAccounts/runbooks`
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)

<a id="scope"></a>
## Deployment scopes differ (1)

<a id="scope-5"></a>
#### 5. `Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation decorator does not match the HTTP verb · cause: ARM operation decorator does not match the HTTP verb (operation-verb-agreement (#5843))
  - PUT `Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}/sourceControlSyncJobs/{sourceControlSyncJobId}` is decorated `@armResourceRead`, which does not match the PUT verb.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-10-23
- **Problem:** bicep writable=ResourceGroup; typespec PUT ops derive None
- **Fix:** Bicep deploys this resource but TypeSpec has no PUT attached to it. Attach the PUT (`ArmResourceCreateOrReplaceAsync<>` / `@armResourceCreateOrUpdate`) to the resource's interface.
- **Sources:** [Microsoft.Automation/Automation/SourceControl.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14) · [Microsoft.Automation/Automation/SourceControl.tsp:98](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L98) · [Microsoft.Automation/Automation/SourceControl.tsp:118](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L118)
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)

<a id="wrong-model"></a>
## Operation attached to the wrong resource model (1)

<a id="wrong-model-6"></a>
#### 6. `Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs`

- **Fix type:** [Operation attached to the wrong resource model](../fix-guide.md#wrong-model) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-10-23
- **Problem:** missing in typespec: commitid, endtime, exception, provisioningstate, sourcecontrolsyncjobid, starttime, synctype; extra in typespec: autosync, branch, description, folderpath, lastmodifiedtime, publishrunbook, repourl, sourcetype
- **Root cause:** wrong-model-association: SourceControl.tsp declares the sync-job PUT as `@put create is ArmResourceRead<SourceControl, Response = SourceControlSyncJob, parameters: SourceControlSyncJobCreateParameters>` and the GET as ArmResourceRead<SourceControl, Response = SourceControlSyncJobById>, so resolveArmResources types sourceControlSyncJobs with the SourceControl model and classifies the PUT as a read. The tool compares SourceControl's bag (repoUrl, branch, ...) against Bicep's SourceControlSyncJobCreateProperties/ById properties.
- **Fix:** Declare a SourceControlSyncJob child resource of SourceControl and use ArmResourceCreateOrReplaceSync/ArmResourceRead templated on it; never use ArmResourceRead with @put. Tool: also use request bags of PUT operations even when kind != createOrUpdate.
- **Sources:** [Microsoft.Automation/Automation/SourceControl.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14)
- **Bicep:** [automation/microsoft.automation/2024-10-23](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/automation/microsoft.automation/2024-10-23/types.md)
