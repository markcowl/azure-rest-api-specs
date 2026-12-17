# PORO violations: reservations › Microsoft.Capacity/Reservations/Quota

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [reservations › Microsoft.Capacity/Reservations/Quota](../specs/reservations__resource-manager__Microsoft.Capacity__Reservations__Quota.md)

## Fixes a Bicep issue (2)

- [PORO-49D64247F5929AF6](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L84) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests` — `list`
  - Resolving it fixes `Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests`.
  - Bicep issue: [specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota|register-resource|resource.not-recognized|Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests|TypeSpec declares GET `get` for `Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/reservations__resource-manager__Microsoft.Capacity__Reservations__Quota.md#register-resource-1)
- [PORO-542310CD4E6AF38D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L77) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests/{id}` — `get`
  - Resolving it fixes `Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests`.
  - Bicep issue: [specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota|register-resource|resource.not-recognized|Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests|TypeSpec declares GET `get` for `Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/reservations__resource-manager__Microsoft.Capacity__Reservations__Quota.md#register-resource-1)
