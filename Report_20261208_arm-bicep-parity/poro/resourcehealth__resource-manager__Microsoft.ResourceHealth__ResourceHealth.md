# PORO violations: resourcehealth › Microsoft.ResourceHealth/ResourceHealth

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [resourcehealth › Microsoft.ResourceHealth/ResourceHealth](../specs/resourcehealth__resource-manager__Microsoft.ResourceHealth__ResourceHealth.md)

## Type/function not in Bicep (7)

- [PORO-0EFE94A5925EF537](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L90) `needs-review` GET `/{resourceUri}/providers/Microsoft.ResourceHealth/availabilityStatuses` — `list`
  - Bicep has no resource type `Microsoft.ResourceHealth/availabilityStatuses` in `resourcehealth`.
- [PORO-057953479C053D76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L37) `needs-review` GET `/{resourceUri}/providers/Microsoft.ResourceHealth/availabilityStatuses/current` — `getByResource`
  - Bicep has no resource type `Microsoft.ResourceHealth/availabilityStatuses` in `resourcehealth`.
- [PORO-A0641665E3934A8E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L176) `needs-review` GET `/{resourceUri}/providers/Microsoft.ResourceHealth/childAvailabilityStatuses` — `list`
  - Bicep has no resource type `Microsoft.ResourceHealth/childAvailabilityStatuses` in `resourcehealth`.
- [PORO-B47A6E5A4046A494](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L148) `needs-review` GET `/{resourceUri}/providers/Microsoft.ResourceHealth/childAvailabilityStatuses/current` — `getByResource`
  - Bicep has no resource type `Microsoft.ResourceHealth/childAvailabilityStatuses` in `resourcehealth`.
- [PORO-B582670CA3F54A79](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/main.tsp#L65) `provider-operation` GET `/providers/Microsoft.ResourceHealth/operations` — `list`
  - Bicep has no resource type `Microsoft.ResourceHealth/operations` in `resourcehealth`.
- [PORO-EDB3DDFAE89A0C5A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L65) `needs-review` GET `/subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/availabilityStatuses` — `listBySubscriptionId`
  - Bicep has no resource type `Microsoft.ResourceHealth/availabilityStatuses` in `resourcehealth`.
- [PORO-ED09AEB4B7E583B1](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L118) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceHealth/availabilityStatuses` — `listByResourceGroup`
  - Bicep has no resource type `Microsoft.ResourceHealth/availabilityStatuses` in `resourcehealth`.
