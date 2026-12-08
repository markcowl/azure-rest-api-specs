# deviceprovisioningservices

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `deviceprovisioningservices`  
**Bicep sources (log.out):** `specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices` | same-dir | 2025-02-01-preview, 2026-03-01-preview, 2026-06-01-preview, 2026-08-31, 2026-11-01 | ok |

## Versions

- Bicep api-versions (15): 2017-08-21-preview, 2017-11-15, 2018-01-22, 2020-01-01, 2020-03-01, 2020-09-01-preview, 2021-10-15, 2022-02-05, 2022-12-12, 2023-03-01-preview, 2025-02-01-preview, 2026-03-01-preview, 2026-06-01-preview, 2026-08-31, 2026-11-01
- TypeSpec versions (5): 2025-02-01-preview, 2026-03-01-preview, 2026-06-01-preview, 2026-08-31, 2026-11-01
- Compared: 2025-02-01-preview, 2026-03-01-preview, 2026-06-01-preview, 2026-08-31, 2026-11-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 20 | 20 | 20 | 0 | 5 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Devices/provisioningServices/keys | 5 versions (2026-11-01…) | bicep function listkeys on Microsoft.Devices/provisioningServices/keys has no POST action/list in TypeSpec resource operations |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Devices/provisioningServices/operationresults | 5 versions (2026-11-01…) | typespec-only resource (Tracked; ops: read) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 10/15 bicep api-versions have no TypeSpec version (2021-10-15, 2022-02-05, 2022-12-12, 2023-03-01-preview, …) |

## Recommendations

- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
