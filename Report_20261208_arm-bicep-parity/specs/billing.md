# billing

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `billing`  
**Bicep sources (log.out):** `specification/billing/resource-manager/Microsoft.Billing/Billing/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/billing/resource-manager/Microsoft.Billing/Billing` | same-dir | 2024-04-01 | ok |

## Versions

- Bicep api-versions (11): 2017-02-27-preview, 2017-04-24-preview, 2018-03-01-preview, 2018-11-01-preview, 2019-10-01-preview, 2020-05-01, 2020-09-01-preview, 2020-11-01-preview, 2021-10-01, 2024-04-01, 2024-08-01-preview
- TypeSpec versions (1): 2024-04-01
- Compared: 2024-04-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 47 | 45 | 44 | 2 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Billing/billingAccounts/availableBalance | 2024-04-01 | bicep resource has operations in TypeSpec (provider operation GET getByBillingAccount) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Billing/billingAccounts/billingProfiles/availableBalance | 2024-04-01 | bicep resource has operations in TypeSpec (provider operation GET getByBillingProfile) but resolveArmResources does not return it as a resource |
| major | [No writable scope (PUT not associated)](../issues.md#scopewritable-missing) | Microsoft.Billing/billingAccounts/billingProfiles/customers/policies | 2024-04-01 | bicep writable=Tenant; typespec PUT ops derive None |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 10/11 bicep api-versions have no TypeSpec version (2020-09-01-preview, 2020-11-01-preview, 2021-10-01, 2024-08-01-preview, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **No writable scope (PUT not associated)** — Use `ArmResourceCreateOrReplaceAsync/Sync` (or `ArmResourceCreateOrUpdateAsync`) in the resource interface.
