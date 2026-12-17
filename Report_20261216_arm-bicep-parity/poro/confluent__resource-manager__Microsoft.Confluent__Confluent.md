# PORO violations: confluent › Microsoft.Confluent/Confluent

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [confluent › Microsoft.Confluent/Confluent](../specs/confluent__resource-manager__Microsoft.Confluent__Confluent.md)

## No change to Bicep types (2)

- [PORO-37B66490B7FDCCE4](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L65) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/validations/{organizationName}/orgvalidate` — `validateOrganization`
  - POST `orgvalidate` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-142335188D0785D2](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L94) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/validations/{organizationName}/orgvalidateV2` — `validateOrganizationV2`
  - POST `orgvalidateV2` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (1)

- [PORO-37B555E13C0D52C5](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/main.tsp#L104) `provider-operation` GET `/providers/Microsoft.Confluent/operations` — `list`
  - Bicep has no resource type `Microsoft.Confluent/operations` in `confluent_0`, `confluent_1`.
