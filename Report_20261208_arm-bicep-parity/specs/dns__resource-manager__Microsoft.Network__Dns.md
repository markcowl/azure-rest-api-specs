# dns › Microsoft.Network/Dns

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/dns/resource-manager/Microsoft.Network/Dns](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dns/resource-manager/Microsoft.Network/Dns)
- **Bicep folders:** `_legacy/dns`, `_tsp/dns`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Library issues (no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource type segment is an enum-valued path parameter (needs library/emitter design)](#parameterized-type) | 1 | 🔴 complex |

<a id="parameterized-type"></a>
## Resource type segment is an enum-valued path parameter (needs library/emitter design) (1)

<a id="parameterized-type-1"></a>
#### 1. `Microsoft.Network/dnsZones/{recordType}`

- **Fix type:** [Resource type segment is an enum-valued path parameter (needs library/emitter design)](../fix-guide.md#parameterized-type) · size 🔴 complex
- **Verdict:** Library / emitter design needed — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- **Bicep api-versions:** 2023-07-01-preview
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate`, PATCH `update`, DELETE `delete` on `Microsoft.Network/dnsZones/{recordType}`, where the resource type segment {recordType} is a path parameter. resolveArmResources does not return any resource for these operations, so the Bicep type(s) `Microsoft.Network/dnsZones/A`, `Microsoft.Network/dnsZones/AAAA`, `Microsoft.Network/dnsZones/CAA`, `Microsoft.Network/dnsZones/CNAME`, `Microsoft.Network/dnsZones/DS`, `Microsoft.Network/dnsZones/MX`, `Microsoft.Network/dnsZones/NAPTR`, `Microsoft.Network/dnsZones/NS`, `Microsoft.Network/dnsZones/PTR`, `Microsoft.Network/dnsZones/SOA`, `Microsoft.Network/dnsZones/SRV`, `Microsoft.Network/dnsZones/TLSA`, `Microsoft.Network/dnsZones/TXT` have no resource. The provider-or-resource-operation rule does not flag these operations.
- **Fix:** Either model each literal value as its own ARM resource (a model per value with `@segment("<value>")`, sharing a base model and interface template), or add ARM library support for a resource whose type segment is an enum-valued parameter and have resolveArmResources expand it. Decide the approach once for the provider before changing specs.
- **Sources:** [Microsoft.Network/Dns/RecordSet.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dns/resource-manager/Microsoft.Network/Dns/RecordSet.tsp#L35) · [Microsoft.Network/Dns/RecordSet.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dns/resource-manager/Microsoft.Network/Dns/RecordSet.tsp#L65) · [Microsoft.Network/Dns/RecordSet.tsp:115](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dns/resource-manager/Microsoft.Network/Dns/RecordSet.tsp#L115) · [Microsoft.Network/Dns/RecordSet.tsp:155](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dns/resource-manager/Microsoft.Network/Dns/RecordSet.tsp#L155)
- **Bicep:** [_tsp/dns/microsoft.network/2023-07-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/dns/microsoft.network/2023-07-01-preview/types.md)
