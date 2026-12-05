# provider-or-resource-operation details

- Spec: `specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-381547FB8B860845

**Operation:** [`ComputeGallery.CommunityGalleries.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGallery.tsp#L34)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGallery.tsp:34:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGallery.tsp#L34)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}`  
**Diagnostic (warning, unregistered-resource):** The resource "CommunityGallery" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `CommunityGallery` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}`.
- The diagnostic names the referenced model `CommunityGallery`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-7BBD0019CDD058FD

**Operation:** [`ComputeGallery.CommunityGalleryImages.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp#L35)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp:35:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp#L35)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}`  
**Diagnostic (warning, unregistered-resource):** The resource "CommunityGalleryImage" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `CommunityGalleryImage` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}`.
- The diagnostic names the referenced model `CommunityGalleryImage`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-1A513BCDEAB118A5

**Operation:** [`ComputeGallery.CommunityGalleryImages.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp#L40)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp:40:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp#L40)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images`  
**Diagnostic (warning, unregistered-resource):** The resource "CommunityGalleryImage" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `CommunityGalleryImage` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images`.
- The diagnostic names the referenced model `CommunityGalleryImage`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-9BDA7E669AD1312B

**Operation:** [`ComputeGallery.CommunityGalleryImageVersions.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp#L35)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp:35:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp#L35)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}`  
**Diagnostic (warning, unregistered-resource):** The resource "CommunityGalleryImageVersion" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `CommunityGalleryImageVersion` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}`.
- The diagnostic names the referenced model `CommunityGalleryImageVersion`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-8495EA9171C69A7F

**Operation:** [`ComputeGallery.CommunityGalleryImageVersions.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp#L40)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp:40:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp#L40)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions`  
**Diagnostic (warning, unregistered-resource):** The resource "CommunityGalleryImageVersion" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `CommunityGalleryImageVersion` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions`.
- The diagnostic names the referenced model `CommunityGalleryImageVersion`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-501C1C856EDC22AF

**Operation:** [`ComputeGallery.Galleries.listByArtifactName`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L134)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp:134:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L134)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/softdeletedartifacttypes/{artifactType}/artifacts/{artifactName}/versions`  
**Diagnostic (warning, unregistered-resource):** The resource "GallerySoftDeletedResourceList" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `matched`  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GallerySoftDeletedResourceList` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/softdeletedartifacttypes/{artifactType}/artifacts/{artifactName}/versions`.
- The diagnostic names the referenced model `GallerySoftDeletedResourceList`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Compute/galleries`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L55) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L90) — `DELETE` (delete)
    - [`gallerySharingProfileUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L157) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L34) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L112) — `GET` (list)
    - [`listByArtifactName`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L121) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L103) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L77) — `PATCH` (update)

### PORO-FEA5547A69295843

**Operation:** [`ComputeGallery.SharedGalleries.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp#L34)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp:34:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp#L34)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}`  
**Diagnostic (warning, unregistered-resource):** The resource "SharedGallery" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SharedGallery` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}`.
- The diagnostic names the referenced model `SharedGallery`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-06DD9C1886A59257

**Operation:** [`ComputeGallery.SharedGalleries.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp#L42)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp:42:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp#L42)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries`  
**Diagnostic (warning, unregistered-resource):** The resource "SharedGallery" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SharedGallery` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries`.
- The diagnostic names the referenced model `SharedGallery`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-9CD58E9382C8626F

**Operation:** [`ComputeGallery.SharedGalleryImages.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp#L34)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp:34:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp#L34)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}`  
**Diagnostic (warning, unregistered-resource):** The resource "SharedGalleryImage" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SharedGalleryImage` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}`.
- The diagnostic names the referenced model `SharedGalleryImage`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-DDA31764DA4EA795

**Operation:** [`ComputeGallery.SharedGalleryImages.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp#L39)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp:39:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp#L39)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images`  
**Diagnostic (warning, unregistered-resource):** The resource "SharedGalleryImage" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SharedGalleryImage` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images`.
- The diagnostic names the referenced model `SharedGalleryImage`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-8FDA7F9C3D37F638

**Operation:** [`ComputeGallery.SharedGalleryImageVersions.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp#L35)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp:35:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp#L35)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}/versions/{galleryImageVersionName}`  
**Diagnostic (warning, unregistered-resource):** The resource "SharedGalleryImageVersion" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SharedGalleryImageVersion` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}/versions/{galleryImageVersionName}`.
- The diagnostic names the referenced model `SharedGalleryImageVersion`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-7D68DF2A5E78146B

**Operation:** [`ComputeGallery.SharedGalleryImageVersions.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp#L40)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp:40:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp#L40)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}/versions`  
**Diagnostic (warning, unregistered-resource):** The resource "SharedGalleryImageVersion" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SharedGalleryImageVersion` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}/versions`.
- The diagnostic names the referenced model `SharedGalleryImageVersion`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-EBF9787CBAF13DC7

**Operation:** [`ComputeGallery.SharedGalleryInvites.gallerySharingAccept`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L43)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp:43:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L43)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept`  
**Diagnostic (warning, unregistered-resource):** The resource "SharedGalleryInvite" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SharedGalleryInvite` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept`.
- The diagnostic names the referenced model `SharedGalleryInvite`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-BAC352F12345E9C2

**Operation:** [`ComputeGallery.SharedGalleryInvites.gallerySharingReject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L61)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp:61:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L61)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject`  
**Diagnostic (warning, unregistered-resource):** The resource "SharedGalleryInvite" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SharedGalleryInvite` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject`.
- The diagnostic names the referenced model `SharedGalleryInvite`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-A8CE6E094D5BACF6

**Operation:** [`ComputeGallery.TenantLevelSharedGalleryInvites.tenantLevelGallerySharingAccept`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L43)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp:43:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L43)  
**HTTP:** `POST /providers/Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept`  
**Diagnostic (warning, unregistered-resource):** The resource "TenantLevelSharedGalleryInvite" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `TenantLevelSharedGalleryInvite` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept`.
- The diagnostic names the referenced model `TenantLevelSharedGalleryInvite`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-52F8505C800E42D4

**Operation:** [`ComputeGallery.TenantLevelSharedGalleryInvites.tenantLevelGallerySharingReject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L61)  
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp:61:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L61)  
**HTTP:** `POST /providers/Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject`  
**Diagnostic (warning, unregistered-resource):** The resource "TenantLevelSharedGalleryInvite" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `TenantLevelSharedGalleryInvite` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject`.
- The diagnostic names the referenced model `TenantLevelSharedGalleryInvite`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
