# Categorized ARM operation findings

- Spec: `specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-3C425572DA7C0FE6 — Unregistered resource

**Operation:** [`Microsoft.ComputeSchedule.Occurrences.listResources`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/occurrenceroutes.tsp#L27)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/occurrences/{occurrenceId}/resources`  
**Origin:** [Rule diagnostic](README.md#poro-3c425572da7c0fe6)  
**Diagnostic:** The resource "OccurrenceResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OccurrenceResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OccurrenceResource` is not registered.
