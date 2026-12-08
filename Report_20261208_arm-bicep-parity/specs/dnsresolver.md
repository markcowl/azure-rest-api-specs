# dnsresolver

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `dnsresolver`  
**Bicep sources (log.out):** `specification/dnsresolver/resource-manager/Microsoft.Network/DnsResolver/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/dnsresolver/resource-manager/Microsoft.Network/DnsResolver` | same-dir | 2025-05-01, 2025-10-01-preview | ok |

## Versions

- Bicep api-versions (5): 2020-04-01-preview, 2022-07-01, 2023-07-01-preview, 2025-05-01, 2025-10-01-preview
- TypeSpec versions (2): 2025-05-01, 2025-10-01-preview
- Compared: 2025-05-01, 2025-10-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 20 | 20 | 20 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/virtualNetworks/listDnsForwardingRulesets | * | 1 operation(s) not returned by resolveArmResources: POST DnsForwardingRulesetsOperationGroup.listByVirtualNetwork |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/virtualNetworks/listDnsResolverPolicies | * | 1 operation(s) not returned by resolveArmResources: POST DnsResolverPoliciesOperationGroup.listByVirtualNetwork |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/virtualNetworks/listDnsResolvers | * | 1 operation(s) not returned by resolveArmResources: POST DnsResolversOperationGroup.listByVirtualNetwork |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 3/5 bicep api-versions have no TypeSpec version (2020-04-01-preview, 2022-07-01, 2023-07-01-preview) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
