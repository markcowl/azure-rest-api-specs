# compute › Microsoft.Compute/Compute/ComputeGallery

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery)
- **Bicep folders:** `compute_1`
- **TypeSpec issues:** 4 (4 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 4 related, 0 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 4 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (4)

<a id="list-function-1"></a>
#### 1. `Microsoft.Compute/locations/sharedGallerySubscriptions/sharedGalleries`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept` names `SharedGalleryInvite` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-12-03, 2026-03-03
- **Problem:** Bicep function `accept` on `Microsoft.Compute/locations/sharedGallerySubscriptions/sharedGalleries`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Compute/locations/sharedGallerySubscriptions/sharedGalleries`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.Compute/locations/sharedGallerySubscriptions/sharedGalleries` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.Compute/locations/sharedGallerySubscriptions/sharedGalleries` the generator would need the generator-function-owner rule (attach functions by path type) to emit `accept`.
  - [PORO-EBF9787CBAF13DC7](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L43) `unregistered-resource` on POST `gallerySharingAccept`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept` — `gallerySharingAccept` ([Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp:43](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L43)), resolved as **not in resolver output**
- **Bicep:** [compute_1/microsoft.compute/2025-12-03](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2025-12-03/types.md) · [compute_1/microsoft.compute/2026-03-03](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2026-03-03/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.Compute/locations/sharedGallerySubscriptions/sharedGalleries`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject` names `SharedGalleryInvite` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-12-03, 2026-03-03
- **Problem:** Bicep function `reject` on `Microsoft.Compute/locations/sharedGallerySubscriptions/sharedGalleries`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Compute/locations/sharedGallerySubscriptions/sharedGalleries`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.Compute/locations/sharedGallerySubscriptions/sharedGalleries` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.Compute/locations/sharedGallerySubscriptions/sharedGalleries` the generator would need the generator-function-owner rule (attach functions by path type) to emit `reject`.
  - [PORO-BAC352F12345E9C2](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L61) `unregistered-resource` on POST `gallerySharingReject`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject` — `gallerySharingReject` ([Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L61)), resolved as **not in resolver output**
- **Bicep:** [compute_1/microsoft.compute/2025-12-03](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2025-12-03/types.md) · [compute_1/microsoft.compute/2026-03-03](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2026-03-03/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.Compute/locations/tenantLevelSharedGallerySubscriptions/sharedGalleries`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept` names `TenantLevelSharedGalleryInvite` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-12-03, 2026-03-03
- **Problem:** Bicep function `accept` on `Microsoft.Compute/locations/tenantLevelSharedGallerySubscriptions/sharedGalleries`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Compute/locations/tenantLevelSharedGallerySubscriptions/sharedGalleries`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.Compute/locations/tenantLevelSharedGallerySubscriptions/sharedGalleries` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.Compute/locations/tenantLevelSharedGallerySubscriptions/sharedGalleries` the generator would need the generator-function-owner rule (attach functions by path type) to emit `accept`.
  - [PORO-A8CE6E094D5BACF6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L43) `unregistered-resource` on POST `tenantLevelGallerySharingAccept`
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept` — `tenantLevelGallerySharingAccept` ([Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp:43](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L43)), resolved as **not in resolver output**
- **Bicep:** [compute_1/microsoft.compute/2025-12-03](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2025-12-03/types.md) · [compute_1/microsoft.compute/2026-03-03](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2026-03-03/types.md)

<a id="list-function-4"></a>
#### 4. `Microsoft.Compute/locations/tenantLevelSharedGallerySubscriptions/sharedGalleries`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject` names `TenantLevelSharedGalleryInvite` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-12-03, 2026-03-03
- **Problem:** Bicep function `reject` on `Microsoft.Compute/locations/tenantLevelSharedGallerySubscriptions/sharedGalleries`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Compute/locations/tenantLevelSharedGallerySubscriptions/sharedGalleries`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.Compute/locations/tenantLevelSharedGallerySubscriptions/sharedGalleries` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.Compute/locations/tenantLevelSharedGallerySubscriptions/sharedGalleries` the generator would need the generator-function-owner rule (attach functions by path type) to emit `reject`.
  - [PORO-52F8505C800E42D4](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L61) `unregistered-resource` on POST `tenantLevelGallerySharingReject`
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject` — `tenantLevelGallerySharingReject` ([Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L61)), resolved as **not in resolver output**
- **Bicep:** [compute_1/microsoft.compute/2025-12-03](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2025-12-03/types.md) · [compute_1/microsoft.compute/2026-03-03](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2026-03-03/types.md)
