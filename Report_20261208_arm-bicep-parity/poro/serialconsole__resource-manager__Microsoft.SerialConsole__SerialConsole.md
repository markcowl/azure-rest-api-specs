# PORO violations: serialconsole › Microsoft.SerialConsole/SerialConsole

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [serialconsole › Microsoft.SerialConsole/SerialConsole](../specs/serialconsole__resource-manager__Microsoft.SerialConsole__SerialConsole.md)

## Type/function not in Bicep (2)

- [PORO-93A46C9E3FD7CD92](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole/main.tsp#L54) `provider-operation` GET `/providers/Microsoft.SerialConsole/operations` — `list`
  - Bicep has no resource type `Microsoft.SerialConsole/operations` in `serialconsole`.
- [PORO-666227B719A116D3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole/routes.tsp#L27) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.SerialConsole/consoleServices/{default}` — `getConsoleStatus`
  - Bicep has no resource type `Microsoft.SerialConsole/consoleServices` in `serialconsole`.
