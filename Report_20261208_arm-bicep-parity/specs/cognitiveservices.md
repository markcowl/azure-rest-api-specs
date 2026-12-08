# cognitiveservices

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `cognitiveservices`  
**Bicep sources (log.out):** `specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices` | same-dir | 2025-10-01-preview, 2025-12-01, 2026-01-15-preview, 2026-03-01, 2026-03-15-preview, 2026-05-01, 2026-05-15-preview, 2026-07-01, 2026-07-15-preview, 2026-09-01, 2026-09-15-preview, 2026-11-01, 2026-11-15-preview | ok |

## Versions

- Bicep api-versions (29): 2016-02-01-preview, 2017-04-18, 2021-04-30, 2021-10-01, 2022-03-01, 2022-10-01, 2022-12-01, 2023-05-01, 2023-10-01-preview, 2024-04-01-preview, 2024-06-01-preview, 2024-10-01, 2025-04-01-preview, 2025-06-01, 2025-07-01-preview, 2025-09-01, 2025-10-01-preview, 2025-12-01, 2026-01-15-preview, 2026-03-01, 2026-03-15-preview, 2026-05-01, 2026-05-15-preview, 2026-07-01, 2026-07-15-preview, 2026-09-01, 2026-09-15-preview, 2026-11-01, 2026-11-15-preview
- TypeSpec versions (13): 2025-10-01-preview, 2025-12-01, 2026-01-15-preview, 2026-03-01, 2026-03-15-preview, 2026-05-01, 2026-05-15-preview, 2026-07-01, 2026-07-15-preview, 2026-09-01, 2026-09-15-preview, 2026-11-01, 2026-11-15-preview
- Compared: 2025-10-01-preview, 2025-12-01, 2026-01-15-preview, 2026-03-01, 2026-03-15-preview, 2026-05-01, 2026-05-15-preview, 2026-07-01, 2026-07-15-preview, 2026-09-01, 2026-09-15-preview, 2026-11-01, 2026-11-15-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 410 | 410 | 397 | 0 | 26 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.CognitiveServices/calculateModelCapacity | * | 1 operation(s) not returned by resolveArmResources: POST calculateModelCapacity |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.CognitiveServices/checkDomainAvailability | * | 1 operation(s) not returned by resolveArmResources: POST checkDomainAvailability |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.CognitiveServices/locations/checkSkuAvailability | * | 1 operation(s) not returned by resolveArmResources: POST checkSkuAvailability |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.CognitiveServices/accounts/testRaiExternalSafetyProvider | 8 versions (2026-07-01…) | extra: abusepenalty, allowprojectmanagement, allowedfqdnlist, amlworkspace, apiproperties, associatedprojects, callratelimit, capabilities, commitmentplanassociations, customsubdomainname, datecreated, defaultproject… |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.CognitiveServices/accounts/testRaiExternalSafetyProvider | 2026-07-15-preview, 2026-09-15-preview, 2026-11-15-preview | extra: a365loggingenabled, abusepenalty, agenthostingconfigurations, allowprojectmanagement, allowedfqdnlist, amlworkspace, apiproperties, associatedprojects, callratelimit, capabilities, capabilitysettings, commitmentplanassociations… |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.CognitiveServices/accounts/testRaiExternalSafetyProvider | 2026-09-01, 2026-11-01 | extra: a365loggingenabled, abusepenalty, allowprojectmanagement, allowedfqdnlist, amlworkspace, apiproperties, associatedprojects, callratelimit, capabilities, commitmentplanassociations, customsubdomainname, datecreated… |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.CognitiveServices/accounts/testRaiExternalSafetyProvider | 13 versions (2026-11-15-preview…) | extra in typespec: identity, kind, location, sku |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 16/29 bicep api-versions have no TypeSpec version (2025-04-01-preview, 2025-06-01, 2025-07-01-preview, 2025-09-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.CognitiveServices/locations | 13 versions (2026-11-15-preview…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.CognitiveServices/locations/resourceGroups | 13 versions (2026-11-15-preview…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
