# netapp › Microsoft.NetApp/NetApp

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/netapp/resource-manager/Microsoft.NetApp/NetApp](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/netapp/resource-manager/Microsoft.NetApp/NetApp)
- **Bicep folders:** `netapp`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-1"></a>
#### 1. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [netapp/resource-manager/Microsoft.NetApp/NetApp](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/netapp/resource-manager/Microsoft.NetApp/NetApp) · **Bicep folder:** [netapp](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/netapp)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-15, 2019-05-01, 2019-06-01, 2019-07-01, 2019-08-01, 2019-10-01, 2019-11-01, 2020-02-01, 2020-03-01, 2020-05-01, 2020-06-01, 2020-07-01, 2020-08-01, 2020-09-01, 2020-11-01, 2020-12-01, 2021-02-01, 2021-04-01, 2021-04-01-preview, 2021-06-01, 2021-08-01, 2021-10-01, 2022-01-01, 2022-03-01, 2022-05-01, 2022-09-01, 2022-11-01, 2022-11-01-preview, 2023-05-01, 2023-05-01-preview, 2023-07-01, 2023-07-01-preview, 2023-11-01, 2023-11-01-preview, 2024-01-01, 2024-03-01, 2024-03-01-preview, 2024-05-01, 2024-05-01-preview, 2024-07-01, 2024-07-01-preview, 2024-09-01, 2024-09-01-preview, 2025-01-01, 2025-01-01-preview, 2025-03-01, 2025-03-01-preview, 2025-07-01-preview, 2025-08-01-preview, 2025-09-01-preview
- **Problem:** 50/71 bicep api-versions have no TypeSpec version: 2017-08-15, 2019-05-01, 2019-06-01, 2019-07-01, 2019-08-01, 2019-10-01, 2019-11-01, 2020-02-01, 2020-03-01, 2020-05-01, 2020-06-01, 2020-07-01, 2020-08-01, 2020-09-01, 2020-11-01, 2020-12-01, 2021-02-01, 2021-04-01, 2021-04-01-preview, 2021-06-01, 2021-08-01, 2021-10-01, 2022-01-01, 2022-03-01, 2022-05-01, 2022-09-01, 2022-11-01, 2022-11-01-preview, 2023-05-01, 2023-05-01-preview, 2023-07-01, 2023-07-01-preview, 2023-11-01, 2023-11-01-preview, 2024-01-01, 2024-03-01, 2024-03-01-preview, 2024-05-01, 2024-05-01-preview, 2024-07-01, 2024-07-01-preview, 2024-09-01, 2024-09-01-preview, 2025-01-01, 2025-01-01-preview, 2025-03-01, 2025-03-01-preview, 2025-07-01-preview, 2025-08-01-preview, 2025-09-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
