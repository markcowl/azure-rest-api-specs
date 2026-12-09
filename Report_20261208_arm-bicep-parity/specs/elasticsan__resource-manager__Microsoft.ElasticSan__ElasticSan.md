# elasticsan › Microsoft.ElasticSan/ElasticSan

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/elasticsan/resource-manager/Microsoft.ElasticSan/ElasticSan](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/elasticsan/resource-manager/Microsoft.ElasticSan/ElasticSan)
- **Bicep folders:** `elasticsan`
- **Issues:** 1 · **estimated effort:** 1 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 1 h |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.ElasticSan/elasticSans/volumegroups/volumes`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-05-01-preview
- **Problem:** Bicep function `restore` on `Microsoft.ElasticSan/elasticSans/volumegroups/volumes`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into `Microsoft.ElasticSan/elasticSans/volumegroups/volumes`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/volumes/{volumeName}/restore` — `restoreVolume` ([Microsoft.ElasticSan/ElasticSan/Volume.tsp:113](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/elasticsan/resource-manager/Microsoft.ElasticSan/ElasticSan/Volume.tsp#L113)), resolved as **not in resolver output**
- **Bicep:** [elasticsan/microsoft.elasticsan/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/elasticsan/microsoft.elasticsan/2026-05-01-preview/types.md)
