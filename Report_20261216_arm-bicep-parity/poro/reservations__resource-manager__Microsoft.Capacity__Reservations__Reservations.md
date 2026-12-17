# PORO violations: reservations › Microsoft.Capacity/Reservations/Reservations

[← PORO correlation](../lint-correlation.md)

## Type/function not in Bicep (2)

- [PORO-9A85320D5FF461A4](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/main.tsp#L62) `provider-operation` GET `/providers/Microsoft.Capacity/operations` — `list`
  - Bicep has no resource type `Microsoft.Capacity/operations` in `reservations`.
- [PORO-9207C4B850B4508C](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/routes.tsp#L81) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/catalogs` — `getCatalog`
  - Bicep has no resource type `Microsoft.Capacity/catalogs` in `reservations`.
