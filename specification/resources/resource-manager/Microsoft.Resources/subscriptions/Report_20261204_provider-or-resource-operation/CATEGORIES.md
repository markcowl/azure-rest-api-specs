# Categorized ARM operation findings

- Spec: `specification/resources/resource-manager/Microsoft.Resources/subscriptions`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (4)

### PORO-5FA610F20556F5F1 — Needs review

**Operation:** [`Microsoft.Resources.Subscriptions.listLocations`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/subscriptions/routes.tsp#L25)  
**HTTP:** `GET /subscriptions/{subscriptionId}/locations`  
**Origin:** [Rule diagnostic](README.md#poro-5fa610f20556f5f1)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.LocationListResult` (resource-list).

### PORO-765AFAC2F5D6AACF — Needs review

**Operation:** [`Microsoft.Resources.Subscriptions.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/subscriptions/routes.tsp#L45)  
**HTTP:** `GET /subscriptions/{subscriptionId}`  
**Origin:** [Rule diagnostic](README.md#poro-765afac2f5d6aacf)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.Subscription` (other).

### PORO-6A522FD5B8E12F05 — Needs review

**Operation:** [`Microsoft.Resources.Subscriptions.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/subscriptions/routes.tsp#L55)  
**HTTP:** `GET /subscriptions`  
**Origin:** [Rule diagnostic](README.md#poro-6a522fd5b8e12f05)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.SubscriptionListResult` (other).

### PORO-434F3CB3C11A97C5 — Needs review

**Operation:** [`Microsoft.Resources.Tenants.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/subscriptions/routes.tsp#L80)  
**HTTP:** `GET /tenants`  
**Origin:** [Rule diagnostic](README.md#poro-434f3cb3c11a97c5)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.TenantListResult` (other).
