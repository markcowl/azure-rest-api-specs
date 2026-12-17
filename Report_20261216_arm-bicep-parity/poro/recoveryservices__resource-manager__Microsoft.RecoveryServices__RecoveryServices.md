# PORO violations: recoveryservices › Microsoft.RecoveryServices/RecoveryServices

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [recoveryservices › Microsoft.RecoveryServices/RecoveryServices](../specs/recoveryservices__resource-manager__Microsoft.RecoveryServices__RecoveryServices.md)

## No change to Bicep types (1)

- [PORO-DBBD09080A72E035](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/routes.tsp#L34) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/locations/{location}/checkNameAvailability` — `checkNameAvailability`
  - POST `checkNameAvailability` is not a list* action; Bicep only exposes list* actions as functions.
