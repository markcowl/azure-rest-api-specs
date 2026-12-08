# Categorized ARM operation findings

- Spec: `specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (2)

### PORO-93A46C9E3FD7CD92 — Provider operation

**Operation:** [`Microsoft.SerialConsole.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole/main.tsp#L54)  
**HTTP:** `GET /providers/Microsoft.SerialConsole/operations`  
**Origin:** [Rule diagnostic](README.md#poro-93a46c9e3fd7cd92)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.SerialConsole.SerialConsoleOperations` (other).

### PORO-666227B719A116D3 — Provider operation

**Operation:** [`Microsoft.SerialConsole.getConsoleStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole/routes.tsp#L27)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.SerialConsole/consoleServices/{default}`  
**Origin:** [Rule diagnostic](README.md#poro-666227b719a116d3)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.SerialConsole.SerialConsoleStatus` (other).
