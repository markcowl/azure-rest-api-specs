# devtestlabs › Microsoft.DevTestLab/DevTestLabs

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs)
- **Bicep folders:** `devtestlabs`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.DevTestLab/labs/policysets`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.DevTestLab/labs/{labName}/policysets/{name}/evaluatePolicies` (`evaluatePolicies`) has no ARM operation decorator (only `@armOperationRoute`) although its interface is `@armResourceOperations`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2018-09-15
- **Problem:** Bicep function `evaluatePolicies` on `Microsoft.DevTestLab/labs/policysets`: the POST exists in TypeSpec but is an action on `Microsoft.DevTestLab/labs`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.DevTestLab/labs/policysets`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.DevTestLab/labs`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/policysets/{name}/evaluatePolicies` — `evaluatePolicies` ([Microsoft.DevTestLab/DevTestLabs/PolicySet.tsp:50](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/PolicySet.tsp#L50)), resolved as `Microsoft.DevTestLab/labs`
- **Bicep:** [devtestlabs/microsoft.devtestlab/2018-09-15](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/devtestlabs/microsoft.devtestlab/2018-09-15/types.md)
