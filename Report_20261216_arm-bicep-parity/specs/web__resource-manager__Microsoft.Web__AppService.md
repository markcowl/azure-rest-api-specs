# web › Microsoft.Web/AppService

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService)
- **Bicep folders:** `web`
- **TypeSpec issues:** 22 (22 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 3 rule gap · **Bicep-specific:** 19
- **Other issues (library, emitter, missing resources; no spec change):** 6

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 3 | 🟢 simple |
| [list* function not a resource action](#list-function) | 2 | 🟢 simple |
| [Resource name constraint differs](#resource-name) | 5 | 🟢 simple |
| [Deployment scopes differ](#scope) | 2 | 🟢 simple |
| [Resource body properties differ](#properties) | 7 | 🟡 moderate |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 2 | — |
| [TypeSpec name stricter than Bicep (discuss with the Bicep team)](#generator-stricter-name) | 3 | — |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 3 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (3)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Web/sites/functions/keys`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/FunctionEnvelope.tsp:213](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L213) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🕳 PORO pattern, not flagged (rule gap)
- **Bicep api-versions:** 2025-03-01
- **Problem:** TypeSpec declares PUT `createOrUpdateFunctionSecret` for `Microsoft.Web/sites/functions/keys`, but as extra operations on the parent resource `Microsoft.Web/sites/functions`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Web.KeyInfo` ([Microsoft.Web/AppService/models.tsp:12076](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/models.tsp#L12076))
  - Base: ProxyResource; resource-group scoped
  - ⚠️ Bicep's body has no `properties` envelope → use `@Azure.ResourceManager.Legacy.customAzureResource` on the model instead of a resource template
  - Type segment: Bicep needs `keys`; the default from the model name is `keyInfos` → set `SegmentName = "keys"`
  - Key: set `KeyName = "keyName"` to keep the path parameter (default would be `keyInfoName`)
  - Parent: add `@parentResource(FunctionEnvelope)` (`Microsoft.Web/sites/functions`, already registered)
  - Bicep scopes: readable None; writable ResourceGroup
- **provider-or-resource-operation:** **Not flagged** — Rule gap: provider-or-resource-operation reports nothing for these operations. They are declared with ARM action templates (resource action on `Microsoft.Web/sites/functions`) using a GET/PUT verb on a resource instance path, which the rule exempts. Registering the resource as described fixes the Bicep issue; extending the rule to flag non-POST action templates would catch this pattern.
- **TypeSpec operations on this type's paths:**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}/keys/{keyName}` — `createOrUpdateFunctionSecret` ([Microsoft.Web/AppService/FunctionEnvelope.tsp:213](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L213)), resolved as `Microsoft.Web/sites/functions`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}/keys/{keyName}` — `deleteFunctionSecret` ([Microsoft.Web/AppService/FunctionEnvelope.tsp:232](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L232)), resolved as `Microsoft.Web/sites/functions`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Web/staticSites/builds/config`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp:81](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L81) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🕳 PORO pattern, not flagged (rule gap)
- **Bicep api-versions:** 2025-03-01
- **Problem:** TypeSpec declares PUT `createOrUpdateStaticSiteBuildAppSettings`, PUT `createOrUpdateStaticSiteBuildFunctionAppSettings` for `Microsoft.Web/staticSites/builds/config`, but as extra operations on the parent resource `Microsoft.Web/staticSites/builds`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Web.StringDictionary` ([Microsoft.Web/AppService/models.tsp:9134](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/models.tsp#L9134))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `config`; the default from the model name is `stringDictionaries` → set `SegmentName = "config"`
  - Name: literal `appsettings` → `@singleton("appsettings")`
  - Parent: add `@parentResource(StaticSiteBuildARMResource)` (`Microsoft.Web/staticSites/builds`, already registered)
  - Bicep scopes: readable None; writable ResourceGroup
- **provider-or-resource-operation:** **Not flagged** — Rule gap: provider-or-resource-operation reports nothing for these operations. They are declared with ARM action templates (resource action on `Microsoft.Web/staticSites/builds`) using a GET/PUT verb on a resource instance path, which the rule exempts. Registering the resource as described fixes the Bicep issue; extending the rule to flag non-POST action templates would catch this pattern.
- **TypeSpec operations on this type's paths:**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/config/appsettings` — `createOrUpdateStaticSiteBuildAppSettings` ([Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp:81](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L81)), resolved as `Microsoft.Web/staticSites/builds`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/config/functionappsettings` — `createOrUpdateStaticSiteBuildFunctionAppSettings` ([Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp:99](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L99)), resolved as `Microsoft.Web/staticSites/builds`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.Web/staticSites/config`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/StaticSiteARMResource.tsp:231](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L231) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🕳 PORO pattern, not flagged (rule gap)
- **Bicep api-versions:** 2025-03-01
- **Problem:** TypeSpec declares PUT `createOrUpdateStaticSiteAppSettings`, PUT `createOrUpdateStaticSiteFunctionAppSettings` for `Microsoft.Web/staticSites/config`, but as extra operations on the parent resource `Microsoft.Web/staticSites`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Web.StringDictionary` ([Microsoft.Web/AppService/models.tsp:9134](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/models.tsp#L9134))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `config`; the default from the model name is `stringDictionaries` → set `SegmentName = "config"`
  - Name: literal `appsettings` → `@singleton("appsettings")`
  - Parent: add `@parentResource(StaticSiteARMResource)` (`Microsoft.Web/staticSites`, already registered)
  - Bicep scopes: readable None; writable ResourceGroup
- **provider-or-resource-operation:** **Not flagged** — Rule gap: provider-or-resource-operation reports nothing for these operations. They are declared with ARM action templates (resource action on `Microsoft.Web/staticSites`) using a GET/PUT verb on a resource instance path, which the rule exempts. Registering the resource as described fixes the Bicep issue; extending the rule to flag non-POST action templates would catch this pattern.
- **TypeSpec operations on this type's paths:**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/config/appsettings` — `createOrUpdateStaticSiteAppSettings` ([Microsoft.Web/AppService/StaticSiteARMResource.tsp:231](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L231)), resolved as `Microsoft.Web/staticSites`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/config/functionappsettings` — `createOrUpdateStaticSiteFunctionAppSettings` ([Microsoft.Web/AppService/StaticSiteARMResource.tsp:249](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L249)), resolved as `Microsoft.Web/staticSites`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="list-function"></a>
## list* function not a resource action (2)

<a id="list-function-4"></a>
#### 4. `Microsoft.Web/sites/config`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/Site.tsp:271](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L271) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — Action path has resource segments between the decorated resource and the action · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Web/sites/{name}/config/appsettings/list` is an action on `Site` (`Microsoft.Web/sites/{name}`), but the action path has extra segments `/config/appsettings` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/config/authsettings/list` is an action on `Site` (`Microsoft.Web/sites/{name}`), but the action path has extra segments `/config/authsettings` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/config/azurestorageaccounts/list` is an action on `Site` (`Microsoft.Web/sites/{name}`), but the action path has extra segments `/config/azurestorageaccounts` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/config/backup/list` is an action on `Site` (`Microsoft.Web/sites/{name}`), but the action path has extra segments `/config/backup` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/config/connectionstrings/list` is an action on `Site` (`Microsoft.Web/sites/{name}`), but the action path has extra segments `/config/connectionstrings` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/config/metadata/list` is an action on `Site` (`Microsoft.Web/sites/{name}`), but the action path has extra segments `/config/metadata` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/config/publishingcredentials/list` is an action on `Site` (`Microsoft.Web/sites/{name}`), but the action path has extra segments `/config/publishingcredentials` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/config/pushsettings/list` is an action on `Site` (`Microsoft.Web/sites/{name}`), but the action path has extra segments `/config/pushsettings` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** Bicep function `list` on `Microsoft.Web/sites/config`: the POST exists in TypeSpec but is an action on `Microsoft.Web/sites`. `Microsoft.Web/sites/config` is a resource in Bicep and in TypeSpec, so the action is on the wrong resource.
- **Fix:** Move `list` from `Microsoft.Web/sites`'s interface to `Microsoft.Web/sites/config`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/appsettings/list` — `listApplicationSettings` ([Microsoft.Web/AppService/Site.tsp:271](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L271)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/authsettings/list` — `getAuthSettings` ([Microsoft.Web/AppService/Site.tsp:301](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L301)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/azurestorageaccounts/list` — `listAzureStorageAccounts` ([Microsoft.Web/AppService/Site.tsp:331](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L331)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/backup/list` — `getBackupConfiguration` ([Microsoft.Web/AppService/Site.tsp:377](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L377)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/connectionstrings/list` — `listConnectionStrings` ([Microsoft.Web/AppService/Site.tsp:407](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L407)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/metadata/list` — `listMetadata` ([Microsoft.Web/AppService/Site.tsp:437](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L437)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/publishingcredentials/list` — `listPublishingCredentials` ([Microsoft.Web/AppService/Site.tsp:451](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L451)), resolved as `Microsoft.Web/sites`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/config/pushsettings/list` — `listSitePushSettings` ([Microsoft.Web/AppService/Site.tsp:482](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482)), resolved as `Microsoft.Web/sites`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="list-function-5"></a>
#### 5. `Microsoft.Web/sites/slots/config`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/Site.tsp:1849](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1849) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — Action path has resource segments between the decorated resource and the action · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Web/sites/{name}/slots/{slot}/config/appsettings/list` is an action on `Site` (`Microsoft.Web/sites/{name}/slots/{slot}`), but the action path has extra segments `/config/appsettings` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/slots/{slot}/config/authsettings/list` is an action on `Site` (`Microsoft.Web/sites/{name}/slots/{slot}`), but the action path has extra segments `/config/authsettings` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/slots/{slot}/config/azurestorageaccounts/list` is an action on `Site` (`Microsoft.Web/sites/{name}/slots/{slot}`), but the action path has extra segments `/config/azurestorageaccounts` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/slots/{slot}/config/backup/list` is an action on `Site` (`Microsoft.Web/sites/{name}/slots/{slot}`), but the action path has extra segments `/config/backup` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/slots/{slot}/config/connectionstrings/list` is an action on `Site` (`Microsoft.Web/sites/{name}/slots/{slot}`), but the action path has extra segments `/config/connectionstrings` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/slots/{slot}/config/metadata/list` is an action on `Site` (`Microsoft.Web/sites/{name}/slots/{slot}`), but the action path has extra segments `/config/metadata` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/slots/{slot}/config/publishingcredentials/list` is an action on `Site` (`Microsoft.Web/sites/{name}/slots/{slot}`), but the action path has extra segments `/config/publishingcredentials` that are not modeled as a resource.
  - POST `Microsoft.Web/sites/{name}/slots/{slot}/config/pushsettings/list` is an action on `Site` (`Microsoft.Web/sites/{name}/slots/{slot}`), but the action path has extra segments `/config/pushsettings` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** Bicep function `list` on `Microsoft.Web/sites/slots/config`: the POST exists in TypeSpec but is an action on `Microsoft.Web/sites/slots`. `Microsoft.Web/sites/slots/config` is a resource in Bicep and in TypeSpec, so the action is on the wrong resource.
- **Fix:** Move `list` from `Microsoft.Web/sites/slots`'s interface to `Microsoft.Web/sites/slots/config`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/appsettings/list` — `listApplicationSettingsSlot` ([Microsoft.Web/AppService/Site.tsp:1849](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1849)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/authsettings/list` — `getAuthSettingsSlot` ([Microsoft.Web/AppService/Site.tsp:1879](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1879)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/azurestorageaccounts/list` — `listAzureStorageAccountsSlot` ([Microsoft.Web/AppService/Site.tsp:1909](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1909)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/backup/list` — `getBackupConfigurationSlot` ([Microsoft.Web/AppService/Site.tsp:1955](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1955)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/connectionstrings/list` — `listConnectionStringsSlot` ([Microsoft.Web/AppService/Site.tsp:1985](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1985)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/metadata/list` — `listMetadataSlot` ([Microsoft.Web/AppService/Site.tsp:2015](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2015)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/publishingcredentials/list` — `listPublishingCredentialsSlot` ([Microsoft.Web/AppService/Site.tsp:2029](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029)), resolved as `Microsoft.Web/sites/slots`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/pushsettings/list` — `listSitePushSettingsSlot` ([Microsoft.Web/AppService/Site.tsp:2068](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2068)), resolved as `Microsoft.Web/sites/slots`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="resource-name"></a>
## Resource name constraint differs (5)

<a id="resource-name-6"></a>
#### 6. `Microsoft.Web/sites/basicPublishingCredentialsPolicies`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — The paths exist on the wire; model each name as its own singleton resource. · cause: Fixed resource names are in the wire API but not modeled as singleton/literal names (proposed: enum-name-parameter-is-singleton)
  - `scm`: a literal path exists in the generated swagger.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep [ftp, scm] vs typespec [ftp]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="resource-name-7"></a>
#### 7. `Microsoft.Web/sites/config`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — The paths exist on the wire; model each name as its own singleton resource. · cause: Fixed resource names are in the wire API but not modeled as singleton/literal names (proposed: enum-name-parameter-is-singleton)
  - `appsettings`: a literal path exists in the generated swagger.
  - `authsettings`: a literal path exists in the generated swagger.
  - `azurestorageaccounts`: a literal path exists in the generated swagger.
  - `backup`: a literal path exists in the generated swagger.
  - `connectionstrings`: a literal path exists in the generated swagger.
  - `metadata`: a literal path exists in the generated swagger.
  - `pushsettings`: a literal path exists in the generated swagger.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep [appsettings, authsettings, authsettingsv2, azurestorageaccounts, backup, connectionstrings, logs, metadata, pushsettings, slotconfignames, web] vs typespec [authsettingsv2, logs, slotconfignames, web]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="resource-name-8"></a>
#### 8. `Microsoft.Web/sites/extensions`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — The paths exist on the wire; model each name as its own singleton resource. · cause: Fixed resource names are in the wire API but not modeled as singleton/literal names (proposed: enum-name-parameter-is-singleton)
  - `onedeploy`: a literal path exists in the generated swagger.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep [msdeploy, onedeploy] vs typespec [msdeploy]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="resource-name-9"></a>
#### 9. `Microsoft.Web/sites/slots/basicPublishingCredentialsPolicies`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — The paths exist on the wire; model each name as its own singleton resource. · cause: Fixed resource names are in the wire API but not modeled as singleton/literal names (proposed: enum-name-parameter-is-singleton)
  - `scm`: a literal path exists in the generated swagger.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep [ftp, scm] vs typespec [ftp]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/CsmPublishingCredentialsPoliciesEntity.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="resource-name-10"></a>
#### 10. `Microsoft.Web/sites/slots/config`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — The paths exist on the wire; model each name as its own singleton resource. · cause: Fixed resource names are in the wire API but not modeled as singleton/literal names (proposed: enum-name-parameter-is-singleton)
  - `appsettings`: a literal path exists in the generated swagger.
  - `authsettings`: a literal path exists in the generated swagger.
  - `azurestorageaccounts`: a literal path exists in the generated swagger.
  - `backup`: a literal path exists in the generated swagger.
  - `connectionstrings`: a literal path exists in the generated swagger.
  - `metadata`: a literal path exists in the generated swagger.
  - `pushsettings`: a literal path exists in the generated swagger.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep [appsettings, authsettings, authsettingsv2, azurestorageaccounts, backup, connectionstrings, logs, metadata, pushsettings, web] vs typespec [authsettingsv2, logs, web]
- **Fix:** Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="scope"></a>
## Deployment scopes differ (2)

<a id="scope-11"></a>
#### 11. `Microsoft.Web/sites/config`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Needs further research — TypeSpec reads at a scope Bicep does not expose; check how the Bicep generator derives readable scopes.
  - GET `Microsoft.Web/sites/{name}/config/authsettingsV2` is decorated `@legacyResourceOperation, @armResourceRead` on registered resource `SiteAuthSettingsV2` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Web/sites/config`.
  - GET `Microsoft.Web/sites/{name}/config/egress` is decorated `@legacyResourceOperation, @armResourceRead` on registered resource `EgressConfig` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Web/sites/config`.
  - GET `Microsoft.Web/sites/{name}/config/logs` is decorated `@legacyResourceOperation, @armResourceRead` on registered resource `SiteLogsConfig` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Web/sites/config`.
  - GET `Microsoft.Web/sites/{name}/config/slotConfigNames` is decorated `@armResourceRead` on registered resource `SlotConfigNamesResource` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Web/sites/config`.
  - GET `Microsoft.Web/sites/{name}/config/web` is decorated `@legacyResourceOperation, @armResourceRead` on registered resource `SiteConfigResource` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Web/sites/config`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep readable=None; typespec read ops derive ResourceGroup
- **Fix:** The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · [Microsoft.Web/AppService/SiteConfigResource.tsp:60](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L60) · [Microsoft.Web/AppService/SiteConfigResource.tsp:70](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L70) · [Microsoft.Web/AppService/SiteConfigResource.tsp:84](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L84) · [Microsoft.Web/AppService/SiteAuthSettingsV2.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteAuthSettingsV2.tsp#L61) · [Microsoft.Web/AppService/SiteAuthSettingsV2.tsp:71](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteAuthSettingsV2.tsp#L71) · [Microsoft.Web/AppService/SiteLogsConfig.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteLogsConfig.tsp#L63) · [Microsoft.Web/AppService/SiteLogsConfig.tsp:73](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteLogsConfig.tsp#L73) · [Microsoft.Web/AppService/SlotConfigNamesResource.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SlotConfigNamesResource.tsp#L39) · [Microsoft.Web/AppService/SlotConfigNamesResource.tsp:49](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SlotConfigNamesResource.tsp#L49)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="scope-12"></a>
#### 12. `Microsoft.Web/sites/slots/config`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Needs further research — TypeSpec reads at a scope Bicep does not expose; check how the Bicep generator derives readable scopes.
  - GET `Microsoft.Web/sites/{name}/slots/{slot}/config/authsettingsV2` is decorated `@legacyResourceOperation, @armResourceRead` on registered resource `SiteAuthSettingsV2` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Web/sites/slots/config`.
  - GET `Microsoft.Web/sites/{name}/slots/{slot}/config/egress` is decorated `@legacyResourceOperation, @armResourceRead` on registered resource `EgressConfig` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Web/sites/slots/config`.
  - GET `Microsoft.Web/sites/{name}/slots/{slot}/config/logs` is decorated `@legacyResourceOperation, @armResourceRead` on registered resource `SiteLogsConfig` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Web/sites/slots/config`.
  - GET `Microsoft.Web/sites/{name}/slots/{slot}/config/web` is decorated `@legacyResourceOperation, @armResourceRead` on registered resource `SiteConfigResource` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Web/sites/slots/config`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** bicep readable=None; typespec read ops derive ResourceGroup
- **Fix:** The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · [Microsoft.Web/AppService/SiteConfigResource.tsp:237](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L237) · [Microsoft.Web/AppService/SiteConfigResource.tsp:247](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L247) · [Microsoft.Web/AppService/SiteConfigResource.tsp:260](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L260) · [Microsoft.Web/AppService/SiteAuthSettingsV2.tsp:133](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteAuthSettingsV2.tsp#L133) · [Microsoft.Web/AppService/SiteAuthSettingsV2.tsp:143](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteAuthSettingsV2.tsp#L143) · [Microsoft.Web/AppService/SiteLogsConfig.tsp:121](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteLogsConfig.tsp#L121) · [Microsoft.Web/AppService/SiteLogsConfig.tsp:131](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteLogsConfig.tsp#L131)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties"></a>
## Resource body properties differ (7)

<a id="properties-13"></a>
#### 13. `Microsoft.Web/sites/config`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-03-01: TypeSpec-only properties —; Bicep-only properties `aadclaimsauthorization` present, `additionalloginparams` present, `allowedaudiences` present, `allowedexternalredirecturls` present, `authfilepath` present, `backupname` present, `backupschedule` present, `clientid` present, `clientsecret` present, `clientsecretcertificatethumbprint` present, `clientsecretsettingname` present, `configversion` present, `databases` present, `defaultprovider` present, `dynamictagsjson` present, `enabled` present, `facebookappid` present, `facebookappsecret` present, `facebookappsecretsettingname` present, `facebookoauthscopes` present, `githubclientid` present, `githubclientsecret` present, `githubclientsecretsettingname` present, `githuboauthscopes` present, `googleclientid` present, `googleclientsecret` present, `googleclientsecretsettingname` present, `googleoauthscopes` present, `isauthfromfile` present, `ispushenabled` present, `issuer` present, `microsoftaccountclientid` present, `microsoftaccountclientsecret` present, `microsoftaccountclientsecretsettingname` present, `microsoftaccountoauthscopes` present, `runtimeversion` present, `storageaccounturl` present, `tagwhitelistjson` present, `tagsrequiringauth` present, `tokenrefreshextensionhours` present, `tokenstoreenabled` present, `twitterconsumerkey` present, `twitterconsumersecret` present, `twitterconsumersecretsettingname` present, `unauthenticatedclientaction` present, `validateissuer` present.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** missing in typespec: aadclaimsauthorization, additionalloginparams, allowedaudiences, allowedexternalredirecturls, authfilepath, backupname, backupschedule, clientid, clientsecret, clientsecretcertificatethumbprint, clientsecretsettingname, configversion, databases, defaultprovider, dynamictagsjson, enabled, facebookappid, facebookappsecret, facebookappsecretsettingname, facebookoauthscopes, githubclientid, githubclientsecret, githubclientsecretsettingname, githuboauthscopes, googleclientid, googleclientsecret, googleclientsecretsettingname, googleoauthscopes, isauthfromfile, ispushenabled, issuer, microsoftaccountclientid, microsoftaccountclientsecret, microsoftaccountclientsecretsettingname, microsoftaccountoauthscopes, runtimeversion, storageaccounturl, tagwhitelistjson, tagsrequiringauth, tokenrefreshextensionhours, tokenstoreenabled, twitterconsumerkey, twitterconsumersecret, twitterconsumersecretsettingname, unauthenticatedclientaction, validateissuer
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-14"></a>
#### 14. `Microsoft.Web/sites/extensions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-03-01: TypeSpec-only properties `addonpackages` present; Bicep-only properties —.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** extra in typespec: addonpackages
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-15"></a>
#### 15. `Microsoft.Web/sites/instances/extensions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-03-01: TypeSpec-only properties `addonpackages` present; Bicep-only properties —.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** extra in typespec: addonpackages
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-16"></a>
#### 16. `Microsoft.Web/sites/slots/config`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-03-01: TypeSpec-only properties —; Bicep-only properties `aadclaimsauthorization` present, `additionalloginparams` present, `allowedaudiences` present, `allowedexternalredirecturls` present, `authfilepath` present, `backupname` present, `backupschedule` present, `clientid` present, `clientsecret` present, `clientsecretcertificatethumbprint` present, `clientsecretsettingname` present, `configversion` present, `databases` present, `defaultprovider` present, `dynamictagsjson` present, `enabled` present, `facebookappid` present, `facebookappsecret` present, `facebookappsecretsettingname` present, `facebookoauthscopes` present, `githubclientid` present, `githubclientsecret` present, `githubclientsecretsettingname` present, `githuboauthscopes` present, `googleclientid` present, `googleclientsecret` present, `googleclientsecretsettingname` present, `googleoauthscopes` present, `isauthfromfile` present, `ispushenabled` present, `issuer` present, `microsoftaccountclientid` present, `microsoftaccountclientsecret` present, `microsoftaccountclientsecretsettingname` present, `microsoftaccountoauthscopes` present, `runtimeversion` present, `storageaccounturl` present, `tagwhitelistjson` present, `tagsrequiringauth` present, `tokenrefreshextensionhours` present, `tokenstoreenabled` present, `twitterconsumerkey` present, `twitterconsumersecret` present, `twitterconsumersecretsettingname` present, `unauthenticatedclientaction` present, `validateissuer` present.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** missing in typespec: aadclaimsauthorization, additionalloginparams, allowedaudiences, allowedexternalredirecturls, authfilepath, backupname, backupschedule, clientid, clientsecret, clientsecretcertificatethumbprint, clientsecretsettingname, configversion, databases, defaultprovider, dynamictagsjson, enabled, facebookappid, facebookappsecret, facebookappsecretsettingname, facebookoauthscopes, githubclientid, githubclientsecret, githubclientsecretsettingname, githuboauthscopes, googleclientid, googleclientsecret, googleclientsecretsettingname, googleoauthscopes, isauthfromfile, ispushenabled, issuer, microsoftaccountclientid, microsoftaccountclientsecret, microsoftaccountclientsecretsettingname, microsoftaccountoauthscopes, runtimeversion, storageaccounturl, tagwhitelistjson, tagsrequiringauth, tokenrefreshextensionhours, tokenstoreenabled, twitterconsumerkey, twitterconsumersecret, twitterconsumersecretsettingname, unauthenticatedclientaction, validateissuer
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-17"></a>
#### 17. `Microsoft.Web/sites/slots/extensions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-03-01: TypeSpec-only properties `addonpackages` present; Bicep-only properties —.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** extra in typespec: addonpackages
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-18"></a>
#### 18. `Microsoft.Web/sites/slots/functions/keys`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/FunctionEnvelope.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** resolveArmResources bug (correct encoding) — resolveArmResources returns properties that the generated swagger for this version does not have. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6328](https://github.com/Azure/typespec-azure/issues/6328)
  - Generated swagger 2025-03-01: TypeSpec-only properties `kind` present, `properties Also: extra in typespec: config` absent, `config_href` present, `files` present, `function_app_id` present, `href` present, `invoke_url_template` present, `isdisabled` present, `language` present, `script_href` present, `script_root_path_href` present, `secrets_file_href` present, `test_data` present, `test_data_href` present; Bicep-only properties —.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** extra in typespec: kind, properties Also: extra in typespec: config, config_href, files, function_app_id, href, invoke_url_template, isdisabled, language, script_href, script_root_path_href, secrets_file_href, test_data, test_data_href
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/FunctionEnvelope.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="properties-19"></a>
#### 19. `Microsoft.Web/sites/slots/instances/extensions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-03-01: TypeSpec-only properties `addonpackages` present; Bicep-only properties —.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** extra in typespec: addonpackages
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Web/AppService/MSDeployStatus.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/MSDeployStatus.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (2)

<a id="generator-filter-20"></a>
#### 20. `Microsoft.Web/sites/slots/workflows`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/WorkflowEnvelope.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/WorkflowEnvelope.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-03-01
- **Problem:** typespec-only resource (Proxy; ops: read,list)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.Web/AppService/WorkflowEnvelope.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/WorkflowEnvelope.tsp#L14)

<a id="generator-filter-21"></a>
#### 21. `Microsoft.Web/sites/workflows`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/WorkflowEnvelope.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/WorkflowEnvelope.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-03-01
- **Problem:** typespec-only resource (Proxy; ops: read,list)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.Web/AppService/WorkflowEnvelope.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/WorkflowEnvelope.tsp#L14)

<a id="generator-stricter-name"></a>
## TypeSpec name stricter than Bicep (discuss with the Bicep team) (3)

<a id="generator-stricter-name-22"></a>
#### 22. `Microsoft.Web/hostingEnvironments/workerPools`

- **Fix type:** [TypeSpec name stricter than Bicep (discuss with the Bicep team)](../fix-guide.md#generator-stricter-name) · size —
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/WorkerPoolResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Discuss with the Bicep team — TypeSpec constrains the name to literal values; Bicep accepts any string. · tracked in [Azure/typespec-azure#6318](https://github.com/Azure/typespec-azure/issues/6318)
- **Bicep api-versions:** 2025-03-01
- **Problem:** typespec constrains name to [default]; bicep accepts any string
- **Fix:** No spec change; Bicep output gains a name constraint that the swagger lacked.
- **Sources:** [Microsoft.Web/AppService/WorkerPoolResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="generator-stricter-name-23"></a>
#### 23. `Microsoft.Web/sites/config/snapshots`

- **Fix type:** [TypeSpec name stricter than Bicep (discuss with the Bicep team)](../fix-guide.md#generator-stricter-name) · size —
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Discuss with the Bicep team — TypeSpec constrains the name to literal values; Bicep accepts any string. · tracked in [Azure/typespec-azure#6318](https://github.com/Azure/typespec-azure/issues/6318)
- **Bicep api-versions:** 2025-03-01
- **Problem:** typespec constrains name to [web]; bicep accepts any string
- **Fix:** No spec change; Bicep output gains a name constraint that the swagger lacked.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="generator-stricter-name-24"></a>
#### 24. `Microsoft.Web/sites/slots/config/snapshots`

- **Fix type:** [TypeSpec name stricter than Bicep (discuss with the Bicep team)](../fix-guide.md#generator-stricter-name) · size —
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** Discuss with the Bicep team — TypeSpec constrains the name to literal values; Bicep accepts any string. · tracked in [Azure/typespec-azure#6318](https://github.com/Azure/typespec-azure/issues/6318)
- **Bicep api-versions:** 2025-03-01
- **Problem:** typespec constrains name to [web]; bicep accepts any string
- **Fix:** No spec change; Bicep output gains a name constraint that the swagger lacked.
- **Sources:** [Microsoft.Web/AppService/SiteConfigResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/SiteConfigResource.tsp#L14)
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (3)

<a id="generator-function-owner-25"></a>
#### 25. `Microsoft.Web/sites/host`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/Site.tsp:597](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L597) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Web/sites/{name}/host/default/listkeys` is an action on `Site` (`Microsoft.Web/sites/{name}`), but the action path has extra segments `/host/default` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** Bicep function `listkeys` on `Microsoft.Web/sites/host`: the POST exists in TypeSpec but is an action on `Microsoft.Web/sites`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Web/sites/host`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Web/sites`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/host/default/listkeys` — `listHostKeys` ([Microsoft.Web/AppService/Site.tsp:597](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L597)), resolved as `Microsoft.Web/sites`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="generator-function-owner-26"></a>
#### 26. `Microsoft.Web/sites/slots/host`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/Site.tsp:2154](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2154) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Web/sites/{name}/slots/{slot}/host/default/listkeys` is an action on `Site` (`Microsoft.Web/sites/{name}/slots/{slot}`), but the action path has extra segments `/host/default` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** Bicep function `listkeys` on `Microsoft.Web/sites/slots/host`: the POST exists in TypeSpec but is an action on `Microsoft.Web/sites/slots`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Web/sites/slots/host`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Web/sites/slots`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/host/default/listkeys` — `listHostKeysSlot` ([Microsoft.Web/AppService/Site.tsp:2154](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2154)), resolved as `Microsoft.Web/sites/slots`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="generator-function-owner-27"></a>
#### 27. `Microsoft.Web/staticSites/authproviders`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · [Microsoft.Web/AppService/StaticSiteARMResource.tsp:157](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L157) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/listUsers` is an action on `StaticSiteARMResource` (`Microsoft.Web/staticSites/{name}`), but the action path has extra segments `/authproviders/{authprovider}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-01
- **Problem:** Bicep function `listUsers` on `Microsoft.Web/staticSites/authproviders`: the POST exists in TypeSpec but is an action on `Microsoft.Web/staticSites`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Web/staticSites/authproviders`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Web/staticSites`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/listUsers` — `listStaticSiteUsers` ([Microsoft.Web/AppService/StaticSiteARMResource.tsp:157](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L157)), resolved as `Microsoft.Web/staticSites`
- **Bicep:** [web/microsoft.web/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web/microsoft.web/2025-03-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-28"></a>
#### 28. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [web/resource-manager/Microsoft.Web/AppService](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService) · **Bicep folder:** [web](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/web)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-08-01, 2015-08-01-preview, 2016-03-01, 2016-06-01, 2016-08-01, 2016-09-01, 2018-02-01, 2018-11-01, 2019-08-01, 2020-06-01, 2020-09-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-01-15, 2021-02-01, 2021-03-01, 2022-03-01, 2022-09-01, 2023-01-01, 2023-12-01, 2024-04-01, 2024-11-01
- **Problem:** 23/24 bicep api-versions have no TypeSpec version: 2015-08-01, 2015-08-01-preview, 2016-03-01, 2016-06-01, 2016-08-01, 2016-09-01, 2018-02-01, 2018-11-01, 2019-08-01, 2020-06-01, 2020-09-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-01-15, 2021-02-01, 2021-03-01, 2022-03-01, 2022-09-01, 2023-01-01, 2023-12-01, 2024-04-01, 2024-11-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
