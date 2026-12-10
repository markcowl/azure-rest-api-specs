# PORO violations: reservations › Microsoft.Capacity/Reservations/Reservations

[← PORO correlation](../lint-correlation.md)

## Type/function not in Bicep (2)

- [PORO-84C9A1D1835D0C7E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/main.tsp#L61) `provider-operation` GET `/providers/Microsoft.Capacity/operations` — `list`
  - Bicep has no resource type `Microsoft.Capacity/operations` in `reservations`.
- [PORO-282C6892FB478AC6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/routes.tsp#L79) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/catalogs` — `getCatalog`
  - Bicep has no resource type `Microsoft.Capacity/catalogs` in `reservations`.
