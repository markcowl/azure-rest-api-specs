# privatedns

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `privatedns`  
**Bicep sources (log.out):** `specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/privatedns/resource-manager/Microsoft.Network/PrivateDns` | same-dir | 2024-06-01, 2026-06-01-preview | ok |

## Versions

- Bicep api-versions (5): 2018-09-01, 2020-01-01, 2020-06-01, 2024-06-01, 2026-06-01-preview
- TypeSpec versions (2): 2024-06-01, 2026-06-01-preview
- Compared: 2024-06-01, 2026-06-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 20 | 4 | 4 | 16 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/privateDnsZones/A | 2024-06-01, 2026-06-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/privateDnsZones/AAAA | 2024-06-01, 2026-06-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/privateDnsZones/CNAME | 2024-06-01, 2026-06-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/privateDnsZones/MX | 2024-06-01, 2026-06-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/privateDnsZones/PTR | 2024-06-01, 2026-06-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/privateDnsZones/SOA | 2024-06-01, 2026-06-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/privateDnsZones/SRV | 2024-06-01, 2026-06-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/privateDnsZones/TXT | 2024-06-01, 2026-06-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/privateDnsZones/{recordType} | * | 5 operation(s) not returned by resolveArmResources: GET RecordSets.get, PUT RecordSets.createOrUpdate, PATCH RecordSets.update, DELETE RecordSets.delete, … |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 3/5 bicep api-versions have no TypeSpec version (2018-09-01, 2020-01-01, 2020-06-01) |

## Recommendations

- **Resource absent from TypeSpec** — Verify the swagger for that version; add the resource (often a separately-maintained swagger file pulled in by the readme tag).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
