# security › Microsoft.Security/Security/SubAssessmentsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/SubAssessmentsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SubAssessmentsAPI)
- **Bicep folders:** `security`
- **Issues:** 3 · **estimated effort:** 10 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Deployment scopes differ](#scope) | 2 | 8 h |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="scope"></a>
## Deployment scopes differ (2)

<a id="scope-1"></a>
#### 1. `Microsoft.Security/assessments`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2019-01-01-preview
- **Problem:** bicep readable=All; typespec read ops derive None
- **Fix:** Bicep reads this resource but TypeSpec has no GET attached to it. Attach the GET (`ArmResourceRead<>` / `@armResourceRead`) to the resource's interface.
- **Sources:** [Microsoft.Security/Security/SubAssessmentsAPI/SecuritySubAssessment.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SubAssessmentsAPI/SecuritySubAssessment.tsp#L15)
- **Bicep:** [security/microsoft.security/2019-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01-preview/types.md)

<a id="scope-2"></a>
#### 2. `Microsoft.Security/assessments`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2019-01-01-preview
- **Problem:** bicep writable=All; typespec PUT ops derive None
- **Fix:** Bicep deploys this resource but TypeSpec has no PUT attached to it. Attach the PUT (`ArmResourceCreateOrReplaceAsync<>` / `@armResourceCreateOrUpdate`) to the resource's interface.
- **Sources:** [Microsoft.Security/Security/SubAssessmentsAPI/SecuritySubAssessment.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SubAssessmentsAPI/SecuritySubAssessment.tsp#L15)
- **Bicep:** [security/microsoft.security/2019-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01-preview/types.md)

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-3"></a>
#### 3. `Microsoft.Security/assessments`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2019-01-01-preview
- **Problem:** missing in typespec: links; extra in typespec: category, description, id, impact, remediation, timegenerated
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Security/Security/SubAssessmentsAPI/SecuritySubAssessment.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SubAssessmentsAPI/SecuritySubAssessment.tsp#L15)
- **Bicep:** [security/microsoft.security/2019-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01-preview/types.md)
