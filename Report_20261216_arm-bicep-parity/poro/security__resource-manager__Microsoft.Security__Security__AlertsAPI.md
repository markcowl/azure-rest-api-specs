# PORO violations: security › Microsoft.Security/Security/AlertsAPI

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [security › Microsoft.Security/Security/AlertsAPI](../specs/security__resource-manager__Microsoft.Security__Security__AlertsAPI.md)

## No change to Bicep types (1)

- [PORO-1E555134802AFA6E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/routes.tsp#L58) `needs-review` POST `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/default/simulate` — `simulate`
  - POST `simulate` is not a list* action; Bicep only exposes list* actions as functions.
