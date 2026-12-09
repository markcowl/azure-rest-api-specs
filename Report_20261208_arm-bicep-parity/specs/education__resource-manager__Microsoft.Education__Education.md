# education › Microsoft.Education/Education

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/education/resource-manager/Microsoft.Education/Education](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/education/resource-manager/Microsoft.Education/Education)
- **Bicep folders:** `education`
- **Issues:** 1 · **estimated effort:** 1 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 1 h |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.Education`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2021-12-01-preview
- **Problem:** Bicep function `redeemInvitationCode` on `Microsoft.Education`: TypeSpec has no POST `redeemInvitationCode` under that resource path.
- **Fix:** `redeemInvitationCode` is declared in TypeSpec (see sources) but resolveArmResources does not report it as a provider action: it is declared directly in the namespace, outside any interface, or with a path that does not match. Move it into an interface as `ArmProviderActionSync<>` (keep `@action("redeemInvitationCode")` if the operation name differs).
- **Sources:** [Microsoft.Education/Education/routes.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/education/resource-manager/Microsoft.Education/Education/routes.tsp#L26)
- **Bicep:** [education/microsoft.education/2021-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/education/microsoft.education/2021-12-01-preview/types.md)
