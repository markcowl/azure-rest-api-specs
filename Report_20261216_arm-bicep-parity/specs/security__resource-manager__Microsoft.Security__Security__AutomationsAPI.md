# security › Microsoft.Security/Security/AutomationsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 3 | — |

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (3)

<a id="version-not-in-owning-project-1"></a>
#### 1. `Microsoft.Security/automations`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AutomationsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI) · [Microsoft.Security/Security/AutomationsAPI/Automation.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L55) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-01-01-preview
- **Problem:** `Microsoft.Security/automations` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI`, which does not have 2019-01-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}` — `get` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L55)), resolved as `Microsoft.Security/automations`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}` — `createOrUpdate` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L61)), resolved as `Microsoft.Security/automations`
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}` — `update` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L72)), resolved as `Microsoft.Security/automations`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}` — `delete` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:82](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L82)), resolved as `Microsoft.Security/automations`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations` — `listByResourceGroup` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:88](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L88)), resolved as `Microsoft.Security/automations`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/automations` — `list` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:98](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L98)), resolved as `Microsoft.Security/automations`
- **Bicep:** [security/microsoft.security/2019-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01-preview/types.md)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Security/automations`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AutomationsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI) · [Microsoft.Security/Security/AutomationsAPI/Automation.tsp:108](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L108) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-01-01-preview
- **Problem:** `Microsoft.Security/automations` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI`, which does not have 2019-01-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}/validate` — `validate` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:108](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L108)), resolved as `Microsoft.Security/automations`
- **Bicep:** [security/microsoft.security/2019-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01-preview/types.md)

<a id="version-not-in-owning-project-3"></a>
#### 3. `Microsoft.Security/securityContacts`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AutomationsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI) · [Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp:37](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp#L37) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-01-preview
- **Problem:** `Microsoft.Security/securityContacts` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI`, which does not have 2017-08-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}` — `get` ([Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp:37](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp#L37)), resolved as `Microsoft.Security/securityContacts`
  - PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}` — `create` ([Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp:47](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp#L47)), resolved as `Microsoft.Security/securityContacts`
  - DELETE `/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}` — `delete` ([Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp:57](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp#L57)), resolved as `Microsoft.Security/securityContacts`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts` — `list` ([Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp#L67)), resolved as `Microsoft.Security/securityContacts`
- **Bicep:** [security/microsoft.security/2017-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2017-08-01-preview/types.md)
