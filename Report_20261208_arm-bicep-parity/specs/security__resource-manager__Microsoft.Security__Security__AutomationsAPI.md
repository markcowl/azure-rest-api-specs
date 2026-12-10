# security › Microsoft.Security/Security/AutomationsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI)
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
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AutomationsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI) · [Microsoft.Security/Security/AutomationsAPI/Automation.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L54) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-01-01-preview
- **Problem:** `Microsoft.Security/automations` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI`, which does not have 2019-01-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}` — `get` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L54)), resolved as `Microsoft.Security/automations`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}` — `createOrUpdate` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L59)), resolved as `Microsoft.Security/automations`
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}` — `update` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:69](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L69)), resolved as `Microsoft.Security/automations`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}` — `delete` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:78](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L78)), resolved as `Microsoft.Security/automations`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations` — `listByResourceGroup` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:83](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L83)), resolved as `Microsoft.Security/automations`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/automations` — `list` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:92](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L92)), resolved as `Microsoft.Security/automations`
- **Bicep:** [security/microsoft.security/2019-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01-preview/types.md)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Security/automations`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AutomationsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI) · [Microsoft.Security/Security/AutomationsAPI/Automation.tsp:101](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L101) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-01-01-preview
- **Problem:** `Microsoft.Security/automations` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI`, which does not have 2019-01-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/automations/{automationName}/validate` — `validate` ([Microsoft.Security/Security/AutomationsAPI/Automation.tsp:101](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/Automation.tsp#L101)), resolved as `Microsoft.Security/automations`
- **Bicep:** [security/microsoft.security/2019-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01-preview/types.md)

<a id="version-not-in-owning-project-3"></a>
#### 3. `Microsoft.Security/securityContacts`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AutomationsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI) · [Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp:36](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp#L36) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-01-preview
- **Problem:** `Microsoft.Security/securityContacts` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI`, which does not have 2017-08-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}` — `get` ([Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp:36](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp#L36)), resolved as `Microsoft.Security/securityContacts`
  - PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}` — `create` ([Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp:45](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp#L45)), resolved as `Microsoft.Security/securityContacts`
  - DELETE `/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts/{securityContactName}` — `delete` ([Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp#L54)), resolved as `Microsoft.Security/securityContacts`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityContacts` — `list` ([Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/AutomationsAPI/SecurityContact.tsp#L63)), resolved as `Microsoft.Security/securityContacts`
- **Bicep:** [security/microsoft.security/2017-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2017-08-01-preview/types.md)
