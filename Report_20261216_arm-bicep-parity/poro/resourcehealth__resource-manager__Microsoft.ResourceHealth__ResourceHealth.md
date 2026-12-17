# PORO violations: resourcehealth › Microsoft.ResourceHealth/ResourceHealth

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [resourcehealth › Microsoft.ResourceHealth/ResourceHealth](../specs/resourcehealth__resource-manager__Microsoft.ResourceHealth__ResourceHealth.md)

## Type/function not in Bicep (7)

- [PORO-0F8E1705B480D9F9](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L93) `needs-review` GET `/{resourceUri}/providers/Microsoft.ResourceHealth/availabilityStatuses` — `list`
  - Bicep has no resource type `Microsoft.ResourceHealth/availabilityStatuses` in `resourcehealth`.
- [PORO-BA03E151DF22AC6B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L38) `needs-review` GET `/{resourceUri}/providers/Microsoft.ResourceHealth/availabilityStatuses/current` — `getByResource`
  - Bicep has no resource type `Microsoft.ResourceHealth/availabilityStatuses` in `resourcehealth`.
- [PORO-5AD0D94E5F59CF92](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L182) `needs-review` GET `/{resourceUri}/providers/Microsoft.ResourceHealth/childAvailabilityStatuses` — `list`
  - Bicep has no resource type `Microsoft.ResourceHealth/childAvailabilityStatuses` in `resourcehealth`.
- [PORO-51E97CAFDB384CAD](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L153) `needs-review` GET `/{resourceUri}/providers/Microsoft.ResourceHealth/childAvailabilityStatuses/current` — `getByResource`
  - Bicep has no resource type `Microsoft.ResourceHealth/childAvailabilityStatuses` in `resourcehealth`.
- [PORO-B957A77A7231DC7F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/main.tsp#L66) `provider-operation` GET `/providers/Microsoft.ResourceHealth/operations` — `list`
  - Bicep has no resource type `Microsoft.ResourceHealth/operations` in `resourcehealth`.
- [PORO-492728AAF14DCD5D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L67) `needs-review` GET `/subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/availabilityStatuses` — `listBySubscriptionId`
  - Bicep has no resource type `Microsoft.ResourceHealth/availabilityStatuses` in `resourcehealth`.
- [PORO-28B1FE84E21DBFEB](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L122) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceHealth/availabilityStatuses` — `listByResourceGroup`
  - Bicep has no resource type `Microsoft.ResourceHealth/availabilityStatuses` in `resourcehealth`.
