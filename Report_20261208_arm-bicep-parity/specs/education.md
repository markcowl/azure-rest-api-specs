# education

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `education`  
**Bicep sources (log.out):** `specification/education/resource-manager/Microsoft.Education/Education/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/education/resource-manager/Microsoft.Education/Education` | same-dir | 2021-12-01-preview | ok |

## Versions

- Bicep api-versions (1): 2021-12-01-preview
- TypeSpec versions (1): 2021-12-01-preview
- Compared: 2021-12-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 5 | 5 | 5 | 0 | 3 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.ThisWillBeReplaced/redeemInvitationCode | * | 1 operation(s) not returned by resolveArmResources: POST redeemInvitationCode |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Education/operations | * | 1 operation(s) not returned by resolveArmResources: GET Operations.list |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Billing/billingAccounts | 2021-12-01-preview | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Billing/billingAccounts/billingProfiles | 2021-12-01-preview | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Billing/billingAccounts/billingProfiles/invoiceSections | 2021-12-01-preview | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
