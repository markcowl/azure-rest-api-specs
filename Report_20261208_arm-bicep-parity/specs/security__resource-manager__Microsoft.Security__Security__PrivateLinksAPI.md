# security › Microsoft.Security/Security/PrivateLinksAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 3 | — |

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (3)

<a id="version-not-in-owning-project-1"></a>
#### 1. `Microsoft.Security/privateLinks`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI) · [Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp:34](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp#L34) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2025-09-01-preview
- **Problem:** `Microsoft.Security/privateLinks` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI`, which does not have 2025-09-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}` — `get` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp:34](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp#L34)), resolved as `Microsoft.Security/privateLinks`
  - HEAD `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}` — `head` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp#L39)), resolved as `Microsoft.Security/privateLinks`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}` — `create` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp:45](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp#L45)), resolved as `Microsoft.Security/privateLinks`
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}` — `update` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp:52](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp#L52)), resolved as `Microsoft.Security/privateLinks`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}` — `delete` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp#L63)), resolved as `Microsoft.Security/privateLinks`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks` — `list` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp#L72)), resolved as `Microsoft.Security/privateLinks`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/privateLinks` — `listBySubscription` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp:81](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkResource.tsp#L81)), resolved as `Microsoft.Security/privateLinks`
- **Bicep:** [security/microsoft.security/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2025-09-01-preview/types.md)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Security/privateLinks/privateEndpointConnections`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI) · [Microsoft.Security/Security/PrivateLinksAPI/PrivateEndpointConnection.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateEndpointConnection.tsp#L25) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2025-09-01-preview
- **Problem:** `Microsoft.Security/privateLinks/privateEndpointConnections` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI`, which does not have 2025-09-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}/privateEndpointConnections/{privateEndpointConnectionName}` — `get` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateEndpointConnection.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateEndpointConnection.tsp#L25)), resolved as `Microsoft.Security/privateLinks/privateEndpointConnections`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}/privateEndpointConnections/{privateEndpointConnectionName}` — `createOrUpdate` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateEndpointConnection.tsp:33](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateEndpointConnection.tsp#L33)), resolved as `Microsoft.Security/privateLinks/privateEndpointConnections`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}/privateEndpointConnections/{privateEndpointConnectionName}` — `delete` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateEndpointConnection.tsp:43](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateEndpointConnection.tsp#L43)), resolved as `Microsoft.Security/privateLinks/privateEndpointConnections`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}/privateEndpointConnections` — `list` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateEndpointConnection.tsp:52](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateEndpointConnection.tsp#L52)), resolved as `Microsoft.Security/privateLinks/privateEndpointConnections`
- **Bicep:** [security/microsoft.security/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2025-09-01-preview/types.md)

<a id="version-not-in-owning-project-3"></a>
#### 3. `Microsoft.Security/privateLinks/privateLinkResources`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI) · [Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkGroupResource.tsp:34](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkGroupResource.tsp#L34) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2025-09-01-preview
- **Problem:** `Microsoft.Security/privateLinks/privateLinkResources` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI`, which does not have 2025-09-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}/privateLinkResources/{groupId}` — `get` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkGroupResource.tsp:34](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkGroupResource.tsp#L34)), resolved as `Microsoft.Security/privateLinks/privateLinkResources`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/privateLinks/{privateLinkName}/privateLinkResources` — `list` ([Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkGroupResource.tsp:40](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PrivateLinksAPI/PrivateLinkGroupResource.tsp#L40)), resolved as `Microsoft.Security/privateLinks/privateLinkResources`
- **Bicep:** [security/microsoft.security/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2025-09-01-preview/types.md)
