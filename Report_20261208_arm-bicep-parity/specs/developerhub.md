# developerhub

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `developerhub`  
**Bicep sources (log.out):** `specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub` | same-dir | 2025-03-01-preview | ok |

## Versions

- Bicep api-versions (6): 2022-04-01-preview, 2022-10-11-preview, 2023-08-01, 2024-05-01-preview, 2024-08-01-preview, 2025-03-01-preview
- TypeSpec versions (1): 2025-03-01-preview
- Compared: 2025-03-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 5 | 5 | 5 | 0 | 2 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.DevHub/locations/generatePreviewArtifacts | * | 1 operation(s) not returned by resolveArmResources: POST generatePreviewArtifacts |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.DevHub/locations/githuboauth | 2025-03-01-preview | typespec-only resource (Proxy; ops: read,list,action) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 5/6 bicep api-versions have no TypeSpec version (2022-10-11-preview, 2023-08-01, 2024-05-01-preview, 2024-08-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.DevHub/locations | 2025-03-01-preview | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
