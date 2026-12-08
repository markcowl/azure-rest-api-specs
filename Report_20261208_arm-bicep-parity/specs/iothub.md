# iothub

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `iothub`  
**Bicep sources (log.out):** `specification/iothub/resource-manager/Microsoft.Devices/IoTHub/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/iothub/resource-manager/Microsoft.Devices/IoTHub` | same-dir | 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01 | ok |

## Versions

- Bicep api-versions (33): 2016-02-03, 2017-01-19, 2017-07-01, 2018-01-22, 2018-04-01, 2018-12-01-preview, 2019-03-22, 2019-03-22-preview, 2019-07-01-preview, 2019-11-04, 2020-03-01, 2020-04-01, 2020-06-15, 2020-07-10-preview, 2020-08-01, 2020-08-31, 2020-08-31-preview, 2021-02-01-preview, 2021-03-03-preview, 2021-03-31, 2021-07-01, 2021-07-01-preview, 2021-07-02, 2021-07-02-preview, 2022-04-30-preview, 2022-11-15-preview, 2023-06-30, 2023-06-30-preview, 2025-08-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01
- TypeSpec versions (4): 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01
- Compared: 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 16 | 16 | 16 | 0 | 8 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Devices/iotHubs/privateLinkResources | * | 2 operation(s) not returned by resolveArmResources: GET GroupIdInformations.get, GET GroupIdInformations.list |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Devices/IotHubs/IotHubKeys | 4 versions (2026-11-01…) | bicep function listkeys on Microsoft.Devices/IotHubs/IotHubKeys has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Devices/IotHubs/routing | 4 versions (2026-11-01…) | bicep function $testall on Microsoft.Devices/IotHubs/routing has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Devices/IotHubs/routing | 4 versions (2026-11-01…) | bicep function $testnew on Microsoft.Devices/IotHubs/routing has no POST action/list in TypeSpec resource operations |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Devices/IotHubs/jobs | 4 versions (2026-11-01…) | typespec-only resource (Tracked; ops: read) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 29/33 bicep api-versions have no TypeSpec version (2022-11-15-preview, 2023-06-30, 2023-06-30-preview, 2025-08-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Devices/IotHubs/eventHubEndpoints | 4 versions (2026-11-01…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
