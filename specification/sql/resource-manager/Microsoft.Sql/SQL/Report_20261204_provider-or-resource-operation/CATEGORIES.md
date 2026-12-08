# Categorized ARM operation findings

- Spec: `specification/sql/resource-manager/Microsoft.Sql/SQL`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (8)

### PORO-593423B6E71D8D01 — Unregistered resource

**Operation:** [`Microsoft.Sql.FirewallRules.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L37)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules/{firewallRuleName}`  
**Origin:** [Rule diagnostic](README.md#poro-593423b6e71d8d01)  
**Diagnostic:** The resource "FirewallRule" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FirewallRule` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FirewallRule` is not registered.

### PORO-4D7F967CEDA8190D — Unregistered resource

**Operation:** [`Microsoft.Sql.FirewallRules.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L52)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules/{firewallRuleName}`  
**Origin:** [Rule diagnostic](README.md#poro-4d7f967ceda8190d)  
**Diagnostic:** The resource "FirewallRule" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FirewallRule` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FirewallRule` is not registered.

### PORO-86D812E57CB830E7 — Unregistered resource

**Operation:** [`Microsoft.Sql.FirewallRules.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L67)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules/{firewallRuleName}`  
**Origin:** [Rule diagnostic](README.md#poro-86d812e57cb830e7)  
**Diagnostic:** The resource "FirewallRule" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FirewallRule` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FirewallRule` is not registered.

### PORO-671E150BD9D66F4A — Unregistered resource

**Operation:** [`Microsoft.Sql.FirewallRules.listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L83)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules`  
**Origin:** [Rule diagnostic](README.md#poro-671e150bd9d66f4a)  
**Diagnostic:** The resource "FirewallRule" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `FirewallRule` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `FirewallRule` is not registered.

### PORO-EBC0E2E2810DBCD3 — Unregistered resource

**Operation:** [`Microsoft.Sql.IPv6FirewallRules.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L39)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/ipv6FirewallRules/{firewallRuleName}`  
**Origin:** [Rule diagnostic](README.md#poro-ebc0e2e2810dbcd3)  
**Diagnostic:** The resource "IPv6FirewallRule" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `IPv6FirewallRule` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `IPv6FirewallRule` is not registered.

### PORO-5787C849A3B55F2B — Unregistered resource

**Operation:** [`Microsoft.Sql.IPv6FirewallRules.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L54)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/ipv6FirewallRules/{firewallRuleName}`  
**Origin:** [Rule diagnostic](README.md#poro-5787c849a3b55f2b)  
**Diagnostic:** The resource "IPv6FirewallRule" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `IPv6FirewallRule` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `IPv6FirewallRule` is not registered.

### PORO-FB13A1769A9249B3 — Unregistered resource

**Operation:** [`Microsoft.Sql.IPv6FirewallRules.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L70)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/ipv6FirewallRules/{firewallRuleName}`  
**Origin:** [Rule diagnostic](README.md#poro-fb13a1769a9249b3)  
**Diagnostic:** The resource "IPv6FirewallRule" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `IPv6FirewallRule` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `IPv6FirewallRule` is not registered.

### PORO-A28EB733D73162E5 — Unregistered resource

**Operation:** [`Microsoft.Sql.IPv6FirewallRules.listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L86)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/ipv6FirewallRules`  
**Origin:** [Rule diagnostic](README.md#poro-a28eb733d73162e5)  
**Diagnostic:** The resource "IPv6FirewallRule" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `IPv6FirewallRule` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `IPv6FirewallRule` is not registered.

## No operation decorator (1)

### PORO-27A61E5BA92B4D66 — No operation decorator

**Operation:** [`Microsoft.Sql.ReaderEndpointsList.listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ReaderEndpoint.tsp#L264)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/readerEndpoints`  
**Origin:** [Rule diagnostic](README.md#poro-27a61e5ba92b4d66)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Associate this operation with `Database` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `Database` (`Microsoft.Sql/servers/databases`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15
