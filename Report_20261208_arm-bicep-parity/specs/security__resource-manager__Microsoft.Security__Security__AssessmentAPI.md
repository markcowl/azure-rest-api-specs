# security › Microsoft.Security/Security/AssessmentAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 2 | — |

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (2)

<a id="version-not-in-owning-project-1"></a>
#### 1. `Microsoft.Security/assessmentMetadata`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AssessmentAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI) · [Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp:100](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp#L100) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-01-01-preview, 2020-01-01
- **Problem:** `Microsoft.Security/assessmentMetadata` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI`, which does not have 2019-01-01-preview, 2020-01-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/assessmentMetadata/{assessmentMetadataName}` — `getInSubscription` ([Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp:100](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp#L100)), resolved as `Microsoft.Security/assessmentMetadata`
  - PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Security/assessmentMetadata/{assessmentMetadataName}` — `createInSubscription` ([Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp:110](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp#L110)), resolved as `Microsoft.Security/assessmentMetadata`
  - DELETE `/subscriptions/{subscriptionId}/providers/Microsoft.Security/assessmentMetadata/{assessmentMetadataName}` — `deleteInSubscription` ([Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp:121](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp#L121)), resolved as `Microsoft.Security/assessmentMetadata`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/assessmentMetadata` — `listBySubscription` ([Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp:131](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp#L131)), resolved as `Microsoft.Security/assessmentMetadata`
  - GET `/providers/Microsoft.Security/assessmentMetadata/{assessmentMetadataName}` — `get` ([Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp:57](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp#L57)), resolved as `Microsoft.Security/assessmentMetadata`
  - GET `/providers/Microsoft.Security/assessmentMetadata` — `list` ([Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp:66](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentMetadataResponse.tsp#L66)), resolved as `Microsoft.Security/assessmentMetadata`
- **Bicep:** [security/microsoft.security/2019-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01-preview/types.md) · [security/microsoft.security/2020-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2020-01-01/types.md)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Security/assessments`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AssessmentAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI) · [Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentResponse.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentResponse.tsp#L39) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-01-01-preview, 2020-01-01
- **Problem:** `Microsoft.Security/assessments` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI`, which does not have 2019-01-01-preview, 2020-01-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/{resourceId}/providers/Microsoft.Security/assessments/{assessmentName}` — `get` ([Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentResponse.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentResponse.tsp#L39)), resolved as `Microsoft.Security/assessments`
  - PUT `/{resourceId}/providers/Microsoft.Security/assessments/{assessmentName}` — `createOrUpdate` ([Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentResponse.tsp:56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentResponse.tsp#L56)), resolved as `Microsoft.Security/assessments`
  - DELETE `/{resourceId}/providers/Microsoft.Security/assessments/{assessmentName}` — `delete` ([Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentResponse.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentResponse.tsp#L67)), resolved as `Microsoft.Security/assessments`
  - GET `/{scope}/providers/Microsoft.Security/assessments` — `list` ([Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentResponse.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AssessmentAPI/SecurityAssessmentResponse.tsp#L77)), resolved as `Microsoft.Security/assessments`
- **Bicep:** [security/microsoft.security/2019-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01-preview/types.md) · [security/microsoft.security/2020-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2020-01-01/types.md)
