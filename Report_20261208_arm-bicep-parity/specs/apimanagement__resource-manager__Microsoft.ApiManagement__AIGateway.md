# apimanagement › Microsoft.ApiManagement/AIGateway

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway)
- **Bicep folders:** `apimanagement_0`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.ApiManagement/aigateways/privateLinkResources`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway) · [Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp:121](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L121) · **Bicep folder:** [apimanagement_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_0)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2026-11-01
- **Problem:** TypeSpec declares GET `get` for `Microsoft.ApiManagement/aigateways/privateLinkResources`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `privateLinkResources` (the default from the model name would be `aiGatewayPrivateLinkResources`) (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.ApiManagement.AiGatewayPrivateLinkResource` ([Microsoft.ApiManagement/AIGateway/AIGateway.tsp:109](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGateway.tsp#L109))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `privateLinkResources`; the default from the model name is `aiGatewayPrivateLinkResources` → set `SegmentName = "privateLinkResources"`
  - Key: set `KeyName = "privateLinkResourceName"` to keep the path parameter (default would be `aiGatewayPrivateLinkResourceName`)
  - Parent: model already declares `@parentResource(AiGatewayResource)` (`Microsoft.ApiManagement/aigateways`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `privateLinkResources` (the default from the model name would be `aiGatewayPrivateLinkResources`).
  - [PORO-061B5F12C142C92C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L122) `no-operation-decorator` on GET `listByAiGateway`
  - [PORO-A6BEA7D3BF9BDD11](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L121) `needs-review` on GET `get`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/privateLinkResources/{privateLinkResourceName}` — `get` ([Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp:121](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L121)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/privateLinkResources` — `listByAiGateway` ([Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp:122](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L122)), resolved as provider operation
- **Bicep:** [apimanagement_0/microsoft.apimanagement/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_0/microsoft.apimanagement/2026-11-01/types.md)
