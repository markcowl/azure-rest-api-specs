# search › Microsoft.Search/Search

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/search/resource-manager/Microsoft.Search/Search](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/search/resource-manager/Microsoft.Search/Search)
- **Bicep folders:** `search`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec-only resources with no clear filter rule](#generator-filter-unclear) | 1 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-filter-unclear"></a>
## TypeSpec-only resources with no clear filter rule (1)

<a id="generator-filter-unclear-1"></a>
#### 1. `Microsoft.Search/searchServices/createQueryKey`

- **Fix type:** [TypeSpec-only resources with no clear filter rule](../fix-guide.md#generator-filter-unclear) · size —
- **TypeSpec:** [search/resource-manager/Microsoft.Search/Search](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/search/resource-manager/Microsoft.Search/Search) · [Microsoft.Search/Search/SearchService.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L13) · **Bicep folder:** [search](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/search)
- **Verdict:** Needs further research — No instance GET/PUT on the type in TypeSpec.
- **Bicep api-versions:** 2025-05-01, 2026-03-01-preview, 2026-09-01-preview, 2026-11-01
- **Problem:** typespec-only resource (Tracked; ops: createOrUpdate)
- **Fix:** Has GET and PUT in TypeSpec but Bicep does not emit it. Check the Bicep readme tag/exclusion list for this version; if Bicep excludes it deliberately the generator needs an explicit exclusion list.
- **Sources:** [Microsoft.Search/Search/SearchService.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L13)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [search/resource-manager/Microsoft.Search/Search](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/search/resource-manager/Microsoft.Search/Search) · **Bicep folder:** [search](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/search)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-02-28, 2015-08-19, 2019-10-01-preview, 2020-03-13, 2020-08-01, 2020-08-01-preview, 2021-04-01-preview, 2022-09-01, 2023-11-01, 2024-03-01-preview, 2024-06-01-preview, 2025-02-01-preview
- **Problem:** 12/16 bicep api-versions have no TypeSpec version: 2015-02-28, 2015-08-19, 2019-10-01-preview, 2020-03-13, 2020-08-01, 2020-08-01-preview, 2021-04-01-preview, 2022-09-01, 2023-11-01, 2024-03-01-preview, 2024-06-01-preview, 2025-02-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
