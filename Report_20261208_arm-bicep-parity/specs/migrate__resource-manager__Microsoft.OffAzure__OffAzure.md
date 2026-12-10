# migrate › Microsoft.OffAzure/OffAzure

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure)
- **Bicep folders:** `migrate_14`
- **TypeSpec issues:** 2 (2 needing work) · **complexity:** 🟢 simple · **via PORO:** 2 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 2 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (2)

<a id="register-resource-1"></a>
#### 1. `Microsoft.OffAzure/importSites/exportJobs`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [migrate/resource-manager/Microsoft.OffAzure/OffAzure](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure) · [Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L61) · **Bicep folder:** [migrate_14](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_14)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-12-01-preview
- **Problem:** TypeSpec declares GET `getExportjob` for `Microsoft.OffAzure/importSites/exportJobs`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("exportJobs")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.OffAzure.ExportImportedMachinesJob` ([Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L22))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `exportJobs`, which matches Bicep ✓
  - Key: the model already declares `jobName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ImportSite)` (`Microsoft.OffAzure/importSites`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("exportJobs")` ✓.
  - [PORO-A7F0859C384E39E0](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L67) `unregistered-resource` on GET `listExportjobs`
  - [PORO-CA80F85903A026B5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L61) `unregistered-resource` on GET `getExportjob`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/exportJobs/{jobName}` — `getExportjob` ([Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L61)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/exportJobs` — `listExportjobs` ([Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L67)), resolved as **not in resolver output**
- **Bicep:** [migrate_14/microsoft.offazure/2024-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_14/microsoft.offazure/2024-12-01-preview/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.OffAzure/importSites/importJobs`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [migrate/resource-manager/Microsoft.OffAzure/OffAzure](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure) · [Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L61) · **Bicep folder:** [migrate_14](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_14)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-12-01-preview
- **Problem:** TypeSpec declares GET `getImportjob` for `Microsoft.OffAzure/importSites/importJobs`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("importJobs")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.OffAzure.ImportMachinesJob` ([Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L22))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `importJobs`, which matches Bicep ✓
  - Key: the model already declares `jobName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ImportSite)` (`Microsoft.OffAzure/importSites`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("importJobs")` ✓.
  - [PORO-A46A21DB921880C7](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L61) `unregistered-resource` on GET `getImportjob`
  - [PORO-F9A4A453B0EEA420](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L67) `unregistered-resource` on GET `listImportjobs`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/importJobs/{jobName}` — `getImportjob` ([Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L61)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/importJobs` — `listImportjobs` ([Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L67)), resolved as **not in resolver output**
- **Bicep:** [migrate_14/microsoft.offazure/2024-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_14/microsoft.offazure/2024-12-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-3"></a>
#### 3. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [migrate/resource-manager/Microsoft.OffAzure/OffAzure](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure) · **Bicep folder:** [migrate_14](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_14)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-01-01, 2020-07-07, 2023-06-06, 2023-10-01-preview, 2024-05-01-preview, 2024-07-01-preview
- **Problem:** 6/7 bicep api-versions have no TypeSpec version: 2020-01-01, 2020-07-07, 2023-06-06, 2023-10-01-preview, 2024-05-01-preview, 2024-07-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
