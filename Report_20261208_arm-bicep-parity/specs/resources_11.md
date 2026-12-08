# resources_11

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `resources`  
**Bicep sources (log.out):** `specification/resources/resource-manager/Microsoft.Resources/resources/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/resources/resource-manager/Microsoft.Resources/resources` | same-dir | 2025-04-01 | ok |

## Versions

- Bicep api-versions (26): 2015-11-01, 2016-02-01, 2016-07-01, 2016-09-01, 2017-05-10, 2018-02-01, 2018-05-01, 2019-03-01, 2019-05-01, 2019-05-10, 2019-07-01, 2019-08-01, 2019-10-01, 2020-06-01, 2020-08-01, 2020-10-01, 2021-01-01, 2021-04-01, 2022-09-01, 2023-07-01, 2024-03-01, 2024-07-01, 2024-11-01, 2025-03-01, 2025-04-01, 2025-08-01-preview
- TypeSpec versions (1): 2025-04-01
- Compared: 2025-04-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 2 | 2 | 1 | 0 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) |  | * | 5 operation(s) not returned by resolveArmResources: HEAD SpecificResources.checkExistence, GET SpecificResources.get, PUT SpecificResources.createOrUpdate, PATCH SpecificResources.update, … |
| major | [No readable scope (GET not associated)](../issues.md#scopereadable-missing) | Microsoft.Resources/resourceGroups | 2025-04-01 | bicep readable=Subscription; typespec read ops derive None |
| major | [Scope not derivable from instance path](../issues.md#scopeunderivable) | Microsoft.Resources/resourceGroups | 2025-04-01 | no /providers/Microsoft.Resources segment in path |
| major | [No writable scope (PUT not associated)](../issues.md#scopewritable-missing) | Microsoft.Resources/resourceGroups | 2025-04-01 | bicep writable=Subscription; typespec PUT ops derive None |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 25/26 bicep api-versions have no TypeSpec version (2024-07-01, 2024-11-01, 2025-03-01, 2025-08-01-preview, …) |
| info | [Parameterized type segment](../issues.md#resourceextra-parameterized) | / | 2025-04-01 | typespec-only resource (Tracked; ops: read,createOrUpdate,update,delete,checkExistence) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **No readable scope (GET not associated)** — Put `get is ArmResourceRead<T>` in the resource's interface (not as an action or custom op).
- **Scope not derivable from instance path** — Use standard parent/scope templates; avoid hand-written route prefixes.
- **No writable scope (PUT not associated)** — Use `ArmResourceCreateOrReplaceAsync/Sync` (or `ArmResourceCreateOrUpdateAsync`) in the resource interface.
