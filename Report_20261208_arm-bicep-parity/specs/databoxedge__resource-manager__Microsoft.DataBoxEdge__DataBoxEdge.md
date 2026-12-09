# databoxedge › Microsoft.DataBoxEdge/DataBoxEdge

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge)
- **Bicep folders:** `databoxedge`
- **Issues:** 3 · **estimated effort:** 6 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 3 | 6 h |

<a id="properties"></a>
## Resource body properties differ (3)

<a id="properties-1"></a>
#### 1. `Microsoft.DataBoxEdge/dataBoxEdgeDevices/roles`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2023-12-01
- **Problem:** missing in typespec: properties Also: missing in typespec: computeresource, connectionstring, controllerendpoint, edgeprofile, hostplatform, hostplatformtype, iotdevicedetails, iotedgeagentinfo, iotedgedevicedetails, kubernetesclusterinfo, kubernetesroleresources, localmanagementstatus, provisioningstate, resourceuniqueid, rolestatus, sharemappings
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.DataBoxEdge/DataBoxEdge/Role.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge/Role.tsp#L15)
- **Bicep:** [databoxedge/microsoft.databoxedge/2023-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databoxedge/microsoft.databoxedge/2023-12-01/types.md)

<a id="properties-2"></a>
#### 2. `Microsoft.DataBoxEdge/dataBoxEdgeDevices/roles/addons`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2023-12-01
- **Problem:** missing in typespec: properties Also: missing in typespec: hostplatform, hostplatformtype, iotdevicedetails, iotedgedevicedetails, provisioningstate, resourcegroupname, resourcelocation, resourcename, subscriptionid, version
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.DataBoxEdge/DataBoxEdge/Addon.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge/Addon.tsp#L16)
- **Bicep:** [databoxedge/microsoft.databoxedge/2023-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databoxedge/microsoft.databoxedge/2023-12-01/types.md)

<a id="properties-3"></a>
#### 3. `Microsoft.DataBoxEdge/dataBoxEdgeDevices/triggers`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2023-12-01
- **Problem:** missing in typespec: properties Also: missing in typespec: customcontexttag, sinkinfo, sourceinfo
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.DataBoxEdge/DataBoxEdge/Trigger.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge/Trigger.tsp#L15)
- **Bicep:** [databoxedge/microsoft.databoxedge/2023-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databoxedge/microsoft.databoxedge/2023-12-01/types.md)
