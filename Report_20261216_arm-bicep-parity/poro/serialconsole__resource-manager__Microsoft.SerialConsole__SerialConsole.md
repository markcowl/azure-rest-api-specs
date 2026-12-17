# PORO violations: serialconsole › Microsoft.SerialConsole/SerialConsole

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [serialconsole › Microsoft.SerialConsole/SerialConsole](../specs/serialconsole__resource-manager__Microsoft.SerialConsole__SerialConsole.md)

## Type/function not in Bicep (2)

- [PORO-8887A8B91049D71B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole/main.tsp#L55) `provider-operation` GET `/providers/Microsoft.SerialConsole/operations` — `list`
  - Bicep has no resource type `Microsoft.SerialConsole/operations` in `serialconsole`.
- [PORO-7AF38EF59C7E38B6](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole/routes.tsp#L28) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.SerialConsole/consoleServices/{default}` — `getConsoleStatus`
  - Bicep has no resource type `Microsoft.SerialConsole/consoleServices` in `serialconsole`.
