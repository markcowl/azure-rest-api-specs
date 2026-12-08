# apimanagement_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `apimanagement`  
**Bicep sources (log.out):** `specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement` | same-dir | 2025-09-01-preview | ok |

## Versions

- Bicep api-versions (25): 2016-07-07, 2016-10-10, 2017-03-01, 2018-01-01, 2018-06-01-preview, 2019-01-01, 2019-12-01, 2019-12-01-preview, 2020-06-01-preview, 2020-12-01, 2021-01-01-preview, 2021-04-01-preview, 2021-08-01, 2021-12-01-preview, 2022-04-01-preview, 2022-08-01, 2022-09-01-preview, 2023-03-01-preview, 2023-05-01-preview, 2023-09-01-preview, 2024-05-01, 2024-06-01-preview, 2024-10-01-preview, 2025-03-01-preview, 2025-09-01-preview
- TypeSpec versions (1): 2025-09-01-preview
- Compared: 2025-09-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 109 | 106 | 99 | 3 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.ApiManagement/service/gateways/apis | 2025-09-01-preview | bicep resource has operations in TypeSpec (action GET gatewayApiListByService on Microsoft.ApiManagement/service/gateways) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.ApiManagement/service/notifications/recipientEmails | 2025-09-01-preview | bicep resource has operations in TypeSpec (action GET notificationRecipientEmailListByNotification on Microsoft.ApiManagement/service/notifications) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.ApiManagement/service/notifications/recipientUsers | 2025-09-01-preview | bicep resource has operations in TypeSpec (action GET listByNotification on Microsoft.ApiManagement/service/notifications) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis | * | 1 operation(s) not returned by resolveArmResources: HEAD ApiContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/diagnostics | * | 1 operation(s) not returned by resolveArmResources: HEAD DiagnosticContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/issues | * | 1 operation(s) not returned by resolveArmResources: HEAD IssueContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/operations | * | 1 operation(s) not returned by resolveArmResources: HEAD OperationContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/operations/policies | * | 1 operation(s) not returned by resolveArmResources: HEAD PolicyContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/operations/tags | * | 1 operation(s) not returned by resolveArmResources: HEAD TagContracts.getEntityStateByOperation |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/policies | * | 1 operation(s) not returned by resolveArmResources: HEAD ApiPolicy.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/releases | * | 1 operation(s) not returned by resolveArmResources: HEAD ApiReleaseContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/resolvers/policies | * | 1 operation(s) not returned by resolveArmResources: HEAD GraphQLApiResolverPolicy.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/schemas | * | 1 operation(s) not returned by resolveArmResources: HEAD SchemaContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/tags | * | 1 operation(s) not returned by resolveArmResources: HEAD Tag.getEntityStateByApi |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apis/wikis | * | 1 operation(s) not returned by resolveArmResources: HEAD WikiContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/apiVersionSets | * | 1 operation(s) not returned by resolveArmResources: HEAD ApiVersionSetContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/backends | * | 1 operation(s) not returned by resolveArmResources: HEAD BackendContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/certificates | * | 1 operation(s) not returned by resolveArmResources: HEAD CertificateContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/diagnostics | * | 1 operation(s) not returned by resolveArmResources: HEAD Diagnostic.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/groups | * | 1 operation(s) not returned by resolveArmResources: HEAD GroupContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/loggers | * | 1 operation(s) not returned by resolveArmResources: HEAD LoggerContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/namedValues | * | 1 operation(s) not returned by resolveArmResources: HEAD NamedValueContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/policies | * | 1 operation(s) not returned by resolveArmResources: HEAD Policy.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/products | * | 1 operation(s) not returned by resolveArmResources: HEAD ProductContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/products/policies | * | 1 operation(s) not returned by resolveArmResources: HEAD ProductPolicy.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/products/tags | * | 1 operation(s) not returned by resolveArmResources: HEAD TagContractOperation.getEntityStateByProduct |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/products/wikis | * | 1 operation(s) not returned by resolveArmResources: HEAD ProductWiki.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/schemas | * | 1 operation(s) not returned by resolveArmResources: HEAD GlobalSchemaContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/subscriptions | * | 1 operation(s) not returned by resolveArmResources: HEAD SubscriptionContracts.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/tags | * | 1 operation(s) not returned by resolveArmResources: HEAD TagContractOperationGroup.getEntityState |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/apis | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceApi.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/apis/diagnostics | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceApiDiagnostic.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/apis/operations | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceApiOperation.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/apis/operations/policies | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceApiOperationPolicy.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/apis/policies | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceApiPolicy.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/apis/releases | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceApiRelease.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/apis/schemas | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceApiSchema.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/apiVersionSets | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceApiVersionSet.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/backends | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceBackend.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/certificates | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceCertificate.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/diagnostics | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceDiagnostic.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/groups | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceGroup.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/loggers | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceLogger.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/namedValues | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceNamedValue.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/policies | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspacePolicy.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/policyFragments | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspacePolicyFragment.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/products | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceProduct.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/products/policies | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceProductPolicy.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/schemas | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceGlobalSchema.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/subscriptions | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceSubscription.getEntityTag |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ApiManagement/service/workspaces/tags | * | 1 operation(s) not returned by resolveArmResources: HEAD WorkspaceTag.getEntityState |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.ApiManagement/service/users/confirmations | 2025-09-01-preview | bicep function send on Microsoft.ApiManagement/service/users/confirmations has no POST action/list in TypeSpec resource operations |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.ApiManagement/service/groups/users | 2025-09-01-preview | extra: builtin, description, displayname, externalid, type |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.ApiManagement/service/portalsettings | 2025-09-01-preview | extra: enabled |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.ApiManagement/service/products/apis | 2025-09-01-preview | extra: application, approvalrequired, authenticationtype, description, displayname, state, subscriptionrequired, subscriptionslimit, terms |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.ApiManagement/service/products/groups | 2025-09-01-preview | extra: application, approvalrequired, authenticationtype, description, displayname, state, subscriptionrequired, subscriptionslimit, terms |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.ApiManagement/service/workspaces/groups/users | 2025-09-01-preview | extra: builtin, description, displayname, externalid, type |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.ApiManagement/service/workspaces/notifications/recipientEmails | 2025-09-01-preview | extra: description, recipients, title |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.ApiManagement/service/workspaces/notifications/recipientUsers | 2025-09-01-preview | extra: description, recipients, title |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.ApiManagement/service/groups/users | 2025-09-01-preview | extra in typespec: properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.ApiManagement/service/portalsettings | 2025-09-01-preview | extra in typespec: properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.ApiManagement/service/products/apis | 2025-09-01-preview | extra in typespec: properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.ApiManagement/service/products/groups | 2025-09-01-preview | extra in typespec: properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.ApiManagement/service/workspaces/groups/users | 2025-09-01-preview | extra in typespec: properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.ApiManagement/service/workspaces/notifications/recipientEmails | 2025-09-01-preview | extra in typespec: properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.ApiManagement/service/workspaces/notifications/recipientUsers | 2025-09-01-preview | extra in typespec: properties |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 24/25 bicep api-versions have no TypeSpec version (2024-05-01, 2024-06-01-preview, 2024-10-01-preview, 2025-03-01-preview, …) |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.ApiManagement/service/portalsettings | 2025-09-01-preview | typespec constrains name to [signin]; bicep accepts any string |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.ApiManagement/service/workspaces/notifications/recipientEmails | 2025-09-01-preview | typespec constrains name to [accountclosedpublisher, bcc, newapplicationnotificationmessage, newissuepublishernotificationmessage, purchasepublishernotificationmessage, quotalimitapproachingpublishernotificationmessage, requestpublishernotificationmessage]; bicep accepts any string |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.ApiManagement/service/workspaces/notifications/recipientUsers | 2025-09-01-preview | typespec constrains name to [accountclosedpublisher, bcc, newapplicationnotificationmessage, newissuepublishernotificationmessage, purchasepublishernotificationmessage, quotalimitapproachingpublishernotificationmessage, requestpublishernotificationmessage]; bicep accepts any string |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ApiManagement/locations | 2025-09-01-preview | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
