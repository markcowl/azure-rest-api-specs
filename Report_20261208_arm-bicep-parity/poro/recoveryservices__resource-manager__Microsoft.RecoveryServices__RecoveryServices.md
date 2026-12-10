# PORO violations: recoveryservices › Microsoft.RecoveryServices/RecoveryServices

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [recoveryservices › Microsoft.RecoveryServices/RecoveryServices](../specs/recoveryservices__resource-manager__Microsoft.RecoveryServices__RecoveryServices.md)

## No change to Bicep types (1)

- [PORO-E57602D31BBE5EB4](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/routes.tsp#L33) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/locations/{location}/checkNameAvailability` — `checkNameAvailability`
  - POST `checkNameAvailability` is not a list* action; Bicep only exposes list* actions as functions.
