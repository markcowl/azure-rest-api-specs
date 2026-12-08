# _legacy/dns

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `dns`  
**Bicep sources (log.out):** `specification/dns/resource-manager/Microsoft.Network/Dns/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/dns/resource-manager/Microsoft.Network/Dns` | same-dir | 2023-07-01-preview | ok |

## Versions

- Bicep api-versions (6): 2015-05-04-preview, 2016-04-01, 2017-09-01, 2017-10-01, 2018-03-01-preview, 2018-05-01
- TypeSpec versions (1): 2023-07-01-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/dnsZones/{recordType} | * | 4 operation(s) not returned by resolveArmResources: GET RecordSets.get, PUT RecordSets.createOrUpdate, PATCH RecordSets.update, DELETE RecordSets.delete |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 6/6 bicep api-versions have no TypeSpec version (2017-09-01, 2017-10-01, 2018-03-01-preview, 2018-05-01, …) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
