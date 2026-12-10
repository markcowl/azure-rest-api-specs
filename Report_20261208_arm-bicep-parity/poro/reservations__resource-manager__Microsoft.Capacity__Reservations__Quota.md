# PORO violations: reservations › Microsoft.Capacity/Reservations/Quota

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [reservations › Microsoft.Capacity/Reservations/Quota](../specs/reservations__resource-manager__Microsoft.Capacity__Reservations__Quota.md)

## Fixes a Bicep issue (2)

- [PORO-4F3442EE2A101BB3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L82) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests` — `list`
  - Resolving it fixes `Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests`.
  - Bicep issue: [specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota|register-resource|resource.not-recognized|Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests|TypeSpec declares GET `get` for `Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/reservations__resource-manager__Microsoft.Capacity__Reservations__Quota.md#register-resource-1)
- [PORO-CDB951C5E9EC0C33](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L76) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests/{id}` — `get`
  - Resolving it fixes `Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests`.
  - Bicep issue: [specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota|register-resource|resource.not-recognized|Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests|TypeSpec declares GET `get` for `Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/reservations__resource-manager__Microsoft.Capacity__Reservations__Quota.md#register-resource-1)
