# web › Microsoft.Web/AppService

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService)
- **Bicep folders:** `web`
- **Issues:** 19 · **estimated effort:** 4.8 d

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 3 | 9 h |
| [Resource name constraint differs](#resource-name) | 5 | 5 h |
| [Deployment scopes differ](#scope) | 2 | 8 h |
| [Resource body properties differ](#properties) | 7 | 14 h |
| [list* function not a resource action](#list-function) | 2 | 2 h |

<a id="register-resource"></a>
## Register an unregistered resource (3)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Web/sites/functions/keys`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** TypeSpec declares PUT `createOrUpdateFunctionSecret` for `Microsoft.Web/sites/functions/keys`, but as extra operations on the parent resource `Microsoft.Web/sites/functions`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Web.KeyInfo` ([Microsoft.Web/AppService/models.tsp:12074](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/models.tsp#L12074))
  - Base: ProxyResource; resource-group scoped
  - ⚠️ Bicep's body has no `properties` envelope → use `@Azure.ResourceManager.Legacy.customAzureResource` on the model instead of a resource template
  - Type segment: Bicep needs `keys`; the default from the model name is `keyInfos` → set `SegmentName = "keys"`
  - Key: set `KeyName = "keyName"` to keep the path parameter (default would be `keyInfoName`)
  - Parent: add `@parentResource(FunctionEnvelope)` (`Microsoft.Web/sites/functions`, already registered)
  - Bicep scopes: readable None; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}/keys/{keyName}` — `createOrUpdateFunctionSecret` ([Microsoft.Web/AppService/FunctionEnvelope.tsp:207](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L207)), resolved as `Microsoft.Web/sites/functions`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}/keys/{keyName}` — `deleteFunctionSecret` ([Microsoft.Web/AppService/FunctionEnvelope.tsp:225](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L225)), resolved as `Microsoft.Web/sites/functions`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Web/staticSites/builds/config`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** TypeSpec declares PUT `createOrUpdateStaticSiteBuildAppSettings`, PUT `createOrUpdateStaticSiteBuildFunctionAppSettings` for `Microsoft.Web/staticSites/builds/config`, but as extra operations on the parent resource `Microsoft.Web/staticSites/builds`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Web.StringDictionary` ([Microsoft.Web/AppService/models.tsp:9132](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/models.tsp#L9132))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `config`; the default from the model name is `stringDictionaries` → set `SegmentName = "config"`
  - Name: literal `appsettings` → `@singleton("appsettings")`
  - Parent: add `@parentResource(StaticSiteBuildARMResource)` (`Microsoft.Web/staticSites/builds`, already registered)
  - Bicep scopes: readable None; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/config/appsettings` — `createOrUpdateStaticSiteBuildAppSettings` ([Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp:79](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L79)), resolved as `Microsoft.Web/staticSites/builds`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/config/functionappsettings` — `createOrUpdateStaticSiteBuildFunctionAppSettings` ([Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp:93](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L93)), resolved as `Microsoft.Web/staticSites/builds`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.Web/staticSites/config`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** TypeSpec declares PUT `createOrUpdateStaticSiteAppSettings`, PUT `createOrUpdateStaticSiteFunctionAppSettings` for `Microsoft.Web/staticSites/config`, but as extra operations on the parent resource `Microsoft.Web/staticSites`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Web.StringDictionary` ([Microsoft.Web/AppService/models.tsp:9132](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/models.tsp#L9132))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `config`; the default from the model name is `stringDictionaries` → set `SegmentName = "config"`
  - Name: literal `appsettings` → `@singleton("appsettings")`
  - Parent: add `@parentResource(StaticSiteARMResource)` (`Microsoft.Web/staticSites`, already registered)
  - Bicep scopes: readable None; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/config/appsettings` — `createOrUpdateStaticSiteAppSettings` ([Microsoft.Web/AppService/StaticSiteARMResource.tsp:217](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L217)), resolved as `Microsoft.Web/staticSites`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/config/functionappsettings` — `createOrUpdateStaticSiteFunctionAppSettings` ([Microsoft.Web/AppService/StaticSiteARMResource.tsp:231](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L231)), resolved as `Microsoft.Web/staticSites`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="resource-name"></a>
## Resource name constraint differs (5)

<a id="resource-name-4"></a>
#### 4. `Microsoft.Web/sites/basicPublishingCredentialsPolicies`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep [ftp, scm] vs typespec [ftp]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="resource-name-5"></a>
#### 5. `Microsoft.Web/sites/config`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep [appsettings, authsettings, authsettingsv2, azurestorageaccounts, backup, connectionstrings, logs, metadata, pushsettings, slotconfignames, web] vs typespec [authsettingsv2, logs, slotconfignames, web]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="resource-name-6"></a>
#### 6. `Microsoft.Web/sites/extensions`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep [msdeploy, onedeploy] vs typespec [msdeploy]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="resource-name-7"></a>
#### 7. `Microsoft.Web/sites/slots/basicPublishingCredentialsPolicies`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep [ftp, scm] vs typespec [ftp]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="resource-name-8"></a>
#### 8. `Microsoft.Web/sites/slots/config`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep [appsettings, authsettings, authsettingsv2, azurestorageaccounts, backup, connectionstrings, logs, metadata, pushsettings, web] vs typespec [authsettingsv2, logs, web]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="scope"></a>
## Deployment scopes differ (2)

<a id="scope-9"></a>
#### 9. `Microsoft.Web/sites/config`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep readable=None; typespec read ops derive ResourceGroup
- **Fix:** The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · [Microsoft.Web/AppService/SiteConfigResource.tsp:60](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L60) · [Microsoft.Web/AppService/SiteConfigResource.tsp:69](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L69) · [Microsoft.Web/AppService/SiteConfigResource.tsp:81](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L81) · [Microsoft.Web/AppService/SiteAuthSettingsV2.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteAuthSettingsV2.tsp#L61) · [Microsoft.Web/AppService/SiteAuthSettingsV2.tsp:70](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteAuthSettingsV2.tsp#L70) · [Microsoft.Web/AppService/SiteLogsConfig.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteLogsConfig.tsp#L63) · [Microsoft.Web/AppService/SiteLogsConfig.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteLogsConfig.tsp#L72) · [Microsoft.Web/AppService/SlotConfigNamesResource.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SlotConfigNamesResource.tsp#L39) · [Microsoft.Web/AppService/SlotConfigNamesResource.tsp:48](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SlotConfigNamesResource.tsp#L48)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="scope-10"></a>
#### 10. `Microsoft.Web/sites/slots/config`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep readable=None; typespec read ops derive ResourceGroup
- **Fix:** The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · [Microsoft.Web/AppService/SiteConfigResource.tsp:229](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L229) · [Microsoft.Web/AppService/SiteConfigResource.tsp:238](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L238) · [Microsoft.Web/AppService/SiteConfigResource.tsp:249](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L249) · [Microsoft.Web/AppService/SiteAuthSettingsV2.tsp:129](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteAuthSettingsV2.tsp#L129) · [Microsoft.Web/AppService/SiteAuthSettingsV2.tsp:138](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteAuthSettingsV2.tsp#L138) · [Microsoft.Web/AppService/SiteLogsConfig.tsp:118](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteLogsConfig.tsp#L118) · [Microsoft.Web/AppService/SiteLogsConfig.tsp:127](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteLogsConfig.tsp#L127)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties"></a>
## Resource body properties differ (7)

<a id="properties-11"></a>
#### 11. `Microsoft.Web/sites/config`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** missing in typespec: aadclaimsauthorization, additionalloginparams, allowedaudiences, allowedexternalredirecturls, authfilepath, backupname, backupschedule, clientid, clientsecret, clientsecretcertificatethumbprint, clientsecretsettingname, configversion, databases, defaultprovider, dynamictagsjson, enabled, facebookappid, facebookappsecret, facebookappsecretsettingname, facebookoauthscopes, githubclientid, githubclientsecret, githubclientsecretsettingname, githuboauthscopes, googleclientid, googleclientsecret, googleclientsecretsettingname, googleoauthscopes, isauthfromfile, ispushenabled, issuer, microsoftaccountclientid, microsoftaccountclientsecret, microsoftaccountclientsecretsettingname, microsoftaccountoauthscopes, runtimeversion, storageaccounturl, tagwhitelistjson, tagsrequiringauth, tokenrefreshextensionhours, tokenstoreenabled, twitterconsumerkey, twitterconsumersecret, twitterconsumersecretsettingname, unauthenticatedclientaction, validateissuer
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-12"></a>
#### 12. `Microsoft.Web/sites/extensions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** extra in typespec: addonpackages
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-13"></a>
#### 13. `Microsoft.Web/sites/instances/extensions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** extra in typespec: addonpackages
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-14"></a>
#### 14. `Microsoft.Web/sites/slots/config`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** missing in typespec: aadclaimsauthorization, additionalloginparams, allowedaudiences, allowedexternalredirecturls, authfilepath, backupname, backupschedule, clientid, clientsecret, clientsecretcertificatethumbprint, clientsecretsettingname, configversion, databases, defaultprovider, dynamictagsjson, enabled, facebookappid, facebookappsecret, facebookappsecretsettingname, facebookoauthscopes, githubclientid, githubclientsecret, githubclientsecretsettingname, githuboauthscopes, googleclientid, googleclientsecret, googleclientsecretsettingname, googleoauthscopes, isauthfromfile, ispushenabled, issuer, microsoftaccountclientid, microsoftaccountclientsecret, microsoftaccountclientsecretsettingname, microsoftaccountoauthscopes, runtimeversion, storageaccounturl, tagwhitelistjson, tagsrequiringauth, tokenrefreshextensionhours, tokenstoreenabled, twitterconsumerkey, twitterconsumersecret, twitterconsumersecretsettingname, unauthenticatedclientaction, validateissuer
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-15"></a>
#### 15. `Microsoft.Web/sites/slots/extensions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** extra in typespec: addonpackages
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-16"></a>
#### 16. `Microsoft.Web/sites/slots/functions/keys`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** extra in typespec: kind, properties Also: extra in typespec: config, config_href, files, function_app_id, href, invoke_url_template, isdisabled, language, script_href, script_root_path_href, secrets_file_href, test_data, test_data_href
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/FunctionEnvelope.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-17"></a>
#### 17. `Microsoft.Web/sites/slots/instances/extensions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** extra in typespec: addonpackages
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="list-function"></a>
## list* function not a resource action (2)

<a id="list-function-18"></a>
#### 18. `Microsoft.Web/sites/config`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** Bicep function `list` on `Microsoft.Web/sites/config`: the POST exists in TypeSpec but is an action on `Microsoft.Web/sites`. `Microsoft.Web/sites/config` is a resource in Bicep and in TypeSpec, so the action is on the wrong resource.
- **Fix:** Move `list` from `Microsoft.Web/sites`'s interface to `Microsoft.Web/sites/config`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/appsettings/list` — `listApplicationSettings` ([Microsoft.Web/AppService/Site.tsp:256](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L256)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/authsettings/list` — `getAuthSettings` ([Microsoft.Web/AppService/Site.tsp:282](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/azurestorageaccounts/list` — `listAzureStorageAccounts` ([Microsoft.Web/AppService/Site.tsp:308](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L308)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/backup/list` — `getBackupConfiguration` ([Microsoft.Web/AppService/Site.tsp:349](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L349)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/connectionstrings/list` — `listConnectionStrings` ([Microsoft.Web/AppService/Site.tsp:375](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L375)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/metadata/list` — `listMetadata` ([Microsoft.Web/AppService/Site.tsp:401](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L401)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/publishingcredentials/list` — `listPublishingCredentials` ([Microsoft.Web/AppService/Site.tsp:414](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L414)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/pushsettings/list` — `listSitePushSettings` ([Microsoft.Web/AppService/Site.tsp:441](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L441)), resolved as `Microsoft.Web/sites`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="list-function-19"></a>
#### 19. `Microsoft.Web/sites/slots/config`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-03-01
- **Problem:** Bicep function `list` on `Microsoft.Web/sites/slots/config`: the POST exists in TypeSpec but is an action on `Microsoft.Web/sites/slots`. `Microsoft.Web/sites/slots/config` is a resource in Bicep and in TypeSpec, so the action is on the wrong resource.
- **Fix:** Move `list` from `Microsoft.Web/sites/slots`'s interface to `Microsoft.Web/sites/slots/config`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/appsettings/list` — `listApplicationSettingsSlot` ([Microsoft.Web/AppService/Site.tsp:1727](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1727)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/authsettings/list` — `getAuthSettingsSlot` ([Microsoft.Web/AppService/Site.tsp:1753](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1753)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/azurestorageaccounts/list` — `listAzureStorageAccountsSlot` ([Microsoft.Web/AppService/Site.tsp:1779](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/backup/list` — `getBackupConfigurationSlot` ([Microsoft.Web/AppService/Site.tsp:1820](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1820)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/connectionstrings/list` — `listConnectionStringsSlot` ([Microsoft.Web/AppService/Site.tsp:1846](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1846)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/metadata/list` — `listMetadataSlot` ([Microsoft.Web/AppService/Site.tsp:1872](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1872)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/publishingcredentials/list` — `listPublishingCredentialsSlot` ([Microsoft.Web/AppService/Site.tsp:1885](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1885)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/pushsettings/list` — `listSitePushSettingsSlot` ([Microsoft.Web/AppService/Site.tsp:1920](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1920)), resolved as `Microsoft.Web/sites/slots`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)
