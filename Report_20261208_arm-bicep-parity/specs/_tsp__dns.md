# _tsp/dns

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `dns`  
**Bicep sources (log.out):** `specification/dns/resource-manager/Microsoft.Network/Dns/tspconfig.yaml`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/dns/resource-manager/Microsoft.Network/Dns` | tsp-source | 2023-07-01-preview | ok |

## Versions

- Bicep api-versions (1): 2023-07-01-preview
- TypeSpec versions (1): 2023-07-01-preview
- Compared: 2023-07-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 15 | 2 | 2 | 13 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/A | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/AAAA | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/CAA | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/CNAME | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/DS | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/MX | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/NAPTR | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/NS | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/PTR | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/SOA | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/SRV | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/TLSA | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/dnsZones/TXT | 2023-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/dnsZones/{recordType} | * | 4 operation(s) not returned by resolveArmResources: GET RecordSets.get, PUT RecordSets.createOrUpdate, PATCH RecordSets.update, DELETE RecordSets.delete |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Network | 2023-07-01-preview | bicep function getByTargetResources on Microsoft.Network has no POST action/list in TypeSpec resource operations |

## Recommendations

- **Resource absent from TypeSpec** — Verify the swagger for that version; add the resource (often a separately-maintained swagger file pulled in by the readme tag).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
