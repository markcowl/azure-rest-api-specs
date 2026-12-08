# Categorized ARM operation findings

- Spec: `specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (16)

### PORO-381547FB8B860845 — Unregistered resource

**Operation:** [`ComputeGallery.CommunityGalleries.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGallery.tsp#L34)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}`  
**Origin:** [Rule diagnostic](README.md#poro-381547fb8b860845)  
**Diagnostic:** The resource "CommunityGallery" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `CommunityGallery` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `CommunityGallery` is not registered.

### PORO-7BBD0019CDD058FD — Unregistered resource

**Operation:** [`ComputeGallery.CommunityGalleryImages.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp#L35)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}`  
**Origin:** [Rule diagnostic](README.md#poro-7bbd0019cdd058fd)  
**Diagnostic:** The resource "CommunityGalleryImage" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `CommunityGalleryImage` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `CommunityGalleryImage` is not registered.

### PORO-1A513BCDEAB118A5 — Unregistered resource

**Operation:** [`ComputeGallery.CommunityGalleryImages.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp#L40)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images`  
**Origin:** [Rule diagnostic](README.md#poro-1a513bcdeab118a5)  
**Diagnostic:** The resource "CommunityGalleryImage" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `CommunityGalleryImage` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `CommunityGalleryImage` is not registered.

### PORO-9BDA7E669AD1312B — Unregistered resource

**Operation:** [`ComputeGallery.CommunityGalleryImageVersions.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp#L35)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}`  
**Origin:** [Rule diagnostic](README.md#poro-9bda7e669ad1312b)  
**Diagnostic:** The resource "CommunityGalleryImageVersion" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `CommunityGalleryImageVersion` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `CommunityGalleryImageVersion` is not registered.

### PORO-8495EA9171C69A7F — Unregistered resource

**Operation:** [`ComputeGallery.CommunityGalleryImageVersions.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp#L40)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions`  
**Origin:** [Rule diagnostic](README.md#poro-8495ea9171c69a7f)  
**Diagnostic:** The resource "CommunityGalleryImageVersion" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `CommunityGalleryImageVersion` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `CommunityGalleryImageVersion` is not registered.

### PORO-501C1C856EDC22AF — Unregistered resource

**Operation:** [`ComputeGallery.Galleries.listByArtifactName`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L134)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/softdeletedartifacttypes/{artifactType}/artifacts/{artifactName}/versions`  
**Origin:** [Rule diagnostic](README.md#poro-501c1c856edc22af)  
**Diagnostic:** The resource "GallerySoftDeletedResourceList" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GallerySoftDeletedResourceList` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GallerySoftDeletedResourceList` is not registered.

### PORO-FEA5547A69295843 — Unregistered resource

**Operation:** [`ComputeGallery.SharedGalleries.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp#L34)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}`  
**Origin:** [Rule diagnostic](README.md#poro-fea5547a69295843)  
**Diagnostic:** The resource "SharedGallery" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SharedGallery` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SharedGallery` is not registered.

### PORO-06DD9C1886A59257 — Unregistered resource

**Operation:** [`ComputeGallery.SharedGalleries.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp#L42)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries`  
**Origin:** [Rule diagnostic](README.md#poro-06dd9c1886a59257)  
**Diagnostic:** The resource "SharedGallery" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SharedGallery` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SharedGallery` is not registered.

### PORO-9CD58E9382C8626F — Unregistered resource

**Operation:** [`ComputeGallery.SharedGalleryImages.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp#L34)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}`  
**Origin:** [Rule diagnostic](README.md#poro-9cd58e9382c8626f)  
**Diagnostic:** The resource "SharedGalleryImage" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SharedGalleryImage` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SharedGalleryImage` is not registered.

### PORO-DDA31764DA4EA795 — Unregistered resource

**Operation:** [`ComputeGallery.SharedGalleryImages.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp#L39)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images`  
**Origin:** [Rule diagnostic](README.md#poro-dda31764da4ea795)  
**Diagnostic:** The resource "SharedGalleryImage" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SharedGalleryImage` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SharedGalleryImage` is not registered.

### PORO-8FDA7F9C3D37F638 — Unregistered resource

**Operation:** [`ComputeGallery.SharedGalleryImageVersions.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp#L35)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}/versions/{galleryImageVersionName}`  
**Origin:** [Rule diagnostic](README.md#poro-8fda7f9c3d37f638)  
**Diagnostic:** The resource "SharedGalleryImageVersion" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SharedGalleryImageVersion` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SharedGalleryImageVersion` is not registered.

### PORO-7D68DF2A5E78146B — Unregistered resource

**Operation:** [`ComputeGallery.SharedGalleryImageVersions.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp#L40)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}/versions`  
**Origin:** [Rule diagnostic](README.md#poro-7d68df2a5e78146b)  
**Diagnostic:** The resource "SharedGalleryImageVersion" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SharedGalleryImageVersion` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SharedGalleryImageVersion` is not registered.

### PORO-EBF9787CBAF13DC7 — Unregistered resource

**Operation:** [`ComputeGallery.SharedGalleryInvites.gallerySharingAccept`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L43)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept`  
**Origin:** [Rule diagnostic](README.md#poro-ebf9787cbaf13dc7)  
**Diagnostic:** The resource "SharedGalleryInvite" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SharedGalleryInvite` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SharedGalleryInvite` is not registered.

### PORO-BAC352F12345E9C2 — Unregistered resource

**Operation:** [`ComputeGallery.SharedGalleryInvites.gallerySharingReject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L61)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject`  
**Origin:** [Rule diagnostic](README.md#poro-bac352f12345e9c2)  
**Diagnostic:** The resource "SharedGalleryInvite" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SharedGalleryInvite` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SharedGalleryInvite` is not registered.

### PORO-A8CE6E094D5BACF6 — Unregistered resource

**Operation:** [`ComputeGallery.TenantLevelSharedGalleryInvites.tenantLevelGallerySharingAccept`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L43)  
**HTTP:** `POST /providers/Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept`  
**Origin:** [Rule diagnostic](README.md#poro-a8ce6e094d5bacf6)  
**Diagnostic:** The resource "TenantLevelSharedGalleryInvite" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `TenantLevelSharedGalleryInvite` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `TenantLevelSharedGalleryInvite` is not registered.

### PORO-52F8505C800E42D4 — Unregistered resource

**Operation:** [`ComputeGallery.TenantLevelSharedGalleryInvites.tenantLevelGallerySharingReject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L61)  
**HTTP:** `POST /providers/Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject`  
**Origin:** [Rule diagnostic](README.md#poro-52f8505c800e42d4)  
**Diagnostic:** The resource "TenantLevelSharedGalleryInvite" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `TenantLevelSharedGalleryInvite` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `TenantLevelSharedGalleryInvite` is not registered.
