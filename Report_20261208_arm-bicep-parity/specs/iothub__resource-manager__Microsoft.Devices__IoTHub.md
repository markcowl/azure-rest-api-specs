# iothub › Microsoft.Devices/IoTHub

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/iothub/resource-manager/Microsoft.Devices/IoTHub](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub)
- **Bicep folders:** `iothub`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.Devices/IotHubs`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01
- **Problem:** extra in typespec: privateendpoint, privatelinkserviceconnectionstate
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Devices/IoTHub/IotHubDescription.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L13)
- **Bicep:** [iothub/microsoft.devices/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-03-01-preview/types.md) · [iothub/microsoft.devices/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-05-01-preview/types.md) · [iothub/microsoft.devices/2026-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-10-01-preview/types.md) · [iothub/microsoft.devices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-11-01/types.md)
