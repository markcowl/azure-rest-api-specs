# maintenance › Microsoft.Maintenance/Maintenance

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance)
- **Bicep folders:** `maintenance`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec-only resources with no clear filter rule](#generator-filter-unclear) | 1 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-filter-unclear"></a>
## TypeSpec-only resources with no clear filter rule (1)

<a id="generator-filter-unclear-1"></a>
#### 1. `Microsoft.Maintenance/applyUpdates`

- **Fix type:** [TypeSpec-only resources with no clear filter rule](../fix-guide.md#generator-filter-unclear) · size —
- **TypeSpec:** [maintenance/resource-manager/Microsoft.Maintenance/Maintenance](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance) · [Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L13) · **Bicep folder:** [maintenance](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/maintenance)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - GET `Microsoft.Maintenance/applyUpdates/{applyUpdateName}` is decorated `@legacyExtensionResourceOperation, @armResourceRead` on registered resource `ApplyUpdate` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Maintenance/applyUpdates`.
  - GET `Microsoft.Maintenance/applyUpdates/{applyUpdateName}` is decorated `@legacyExtensionResourceOperation, @armResourceRead` on registered resource `ApplyUpdate` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Maintenance/applyUpdates`.
  - PUT `Microsoft.Maintenance/applyUpdates/{applyUpdateName}` is decorated `@legacyExtensionResourceOperation, @armResourceCreateOrUpdate` on registered resource `ApplyUpdate` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Maintenance/applyUpdates`.
  - PUT `Microsoft.Maintenance/applyUpdates/default` (`createOrUpdateParent`) has no ARM operation decorator.
  - PUT `Microsoft.Maintenance/applyUpdates/default` (`createOrUpdate`) has no ARM operation decorator.
- **Bicep api-versions:** 2023-10-01-preview, 2025-10-01-preview
- **Problem:** typespec-only resource (Proxy; ops: read,createOrUpdate,list)
- **Fix:** Has GET and PUT in TypeSpec but Bicep does not emit it. Check the Bicep readme tag/exclusion list for this version; if Bicep excludes it deliberately the generator needs an explicit exclusion list.
- **Sources:** [Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L13)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [maintenance/resource-manager/Microsoft.Maintenance/Maintenance](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance) · **Bicep folder:** [maintenance](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/maintenance)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2018-06-01-preview, 2020-04-01, 2020-07-01-preview, 2021-04-01-preview, 2021-05-01, 2021-09-01-preview, 2022-07-01-preview, 2022-11-01-preview, 2023-04-01, 2023-09-01-preview
- **Problem:** 10/12 bicep api-versions have no TypeSpec version: 2018-06-01-preview, 2020-04-01, 2020-07-01-preview, 2021-04-01-preview, 2021-05-01, 2021-09-01-preview, 2022-07-01-preview, 2022-11-01-preview, 2023-04-01, 2023-09-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
