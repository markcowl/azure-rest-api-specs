# privatedns › Microsoft.Network/PrivateDns

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/privatedns/resource-manager/Microsoft.Network/PrivateDns](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns)
- **Bicep folders:** `privatedns`
- **Issues:** 1 · **estimated effort:** 8 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource type segment is a path parameter (not resolvable)](#parameterized-type) | 1 | 8 h |

<a id="parameterized-type"></a>
## Resource type segment is a path parameter (not resolvable) (1)

<a id="parameterized-type-1"></a>
#### 1. `Microsoft.Network/privateDnsZones/{recordType}`

- **Fix type:** [Resource type segment is a path parameter (not resolvable)](../fix-guide.md#parameterized-type) · effort ≈ 8 h
- **Bicep api-versions:** *, 2024-06-01, 2026-06-01-preview
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate`, PATCH `update`, DELETE `delete`, GET `listByType` on `Microsoft.Network/privateDnsZones/{recordType}`, where the resource type segment {recordType} is a path parameter. resolveArmResources does not return any resource for these operations, so the Bicep type(s) `Microsoft.Network/privateDnsZones/A`, `Microsoft.Network/privateDnsZones/AAAA`, `Microsoft.Network/privateDnsZones/CNAME`, `Microsoft.Network/privateDnsZones/MX`, `Microsoft.Network/privateDnsZones/PTR`, `Microsoft.Network/privateDnsZones/SOA`, `Microsoft.Network/privateDnsZones/SRV`, `Microsoft.Network/privateDnsZones/TXT`, `Microsoft.Network/privateDnsZones/virtualNetworkLinks` have no resource. The provider-or-resource-operation rule does not flag these operations.
- **Fix:** Either model each literal value as its own ARM resource (a model per value with `@segment("<value>")`, sharing a base model and interface template), or add ARM library support for a resource whose type segment is an enum-valued parameter and have resolveArmResources expand it. Decide the approach once for the provider before changing specs.
- **Sources:** [Microsoft.Network/PrivateDns/RecordSet.tsp:93](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/RecordSet.tsp#L93) · [Microsoft.Network/PrivateDns/RecordSet.tsp:98](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/RecordSet.tsp#L98) · [Microsoft.Network/PrivateDns/RecordSet.tsp:120](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/RecordSet.tsp#L120) · [Microsoft.Network/PrivateDns/RecordSet.tsp:138](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/RecordSet.tsp#L138) · [Microsoft.Network/PrivateDns/RecordSet.tsp:153](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/RecordSet.tsp#L153)
- **Bicep:** [privatedns/microsoft.network/2024-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/privatedns/microsoft.network/2024-06-01/types.md) · [privatedns/microsoft.network/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/privatedns/microsoft.network/2026-06-01-preview/types.md)
