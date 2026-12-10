# PORO violations: security › Microsoft.Security/Security/AlertsAPI

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [security › Microsoft.Security/Security/AlertsAPI](../specs/security__resource-manager__Microsoft.Security__Security__AlertsAPI.md)

## No change to Bicep types (1)

- [PORO-058A289B7F42E5CA](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/routes.tsp#L55) `needs-review` POST `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/default/simulate` — `simulate`
  - POST `simulate` is not a list* action; Bicep only exposes list* actions as functions.
