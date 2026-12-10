# PORO violations: confluent › Microsoft.Confluent/Confluent

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [confluent › Microsoft.Confluent/Confluent](../specs/confluent__resource-manager__Microsoft.Confluent__Confluent.md)

## No change to Bicep types (2)

- [PORO-2B6925810CDC008B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L61) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/validations/{organizationName}/orgvalidate` — `validateOrganization`
  - POST `orgvalidate` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-84A41F3766EE914B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L89) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/validations/{organizationName}/orgvalidateV2` — `validateOrganizationV2`
  - POST `orgvalidateV2` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (1)

- [PORO-36D873D2534DCD02](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/main.tsp#L97) `provider-operation` GET `/providers/Microsoft.Confluent/operations` — `list`
  - Bicep has no resource type `Microsoft.Confluent/operations` in `confluent_0`, `confluent_1`.
