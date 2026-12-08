# web

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `web`  
**Bicep sources (log.out):** `specification/web/resource-manager/Microsoft.Web/AppService/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/web/resource-manager/Microsoft.Web/AppService` | same-dir | 2025-03-01, 2025-05-01, 2026-03-01-preview, 2026-03-15, 2026-07-15, 2026-08-01, 2026-09-01 | ok |

## Versions

- Bicep api-versions (24): 2015-08-01, 2015-08-01-preview, 2016-03-01, 2016-06-01, 2016-08-01, 2016-09-01, 2018-02-01, 2018-11-01, 2019-08-01, 2020-06-01, 2020-09-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-01-15, 2021-02-01, 2021-03-01, 2022-03-01, 2022-09-01, 2023-01-01, 2023-12-01, 2024-04-01, 2024-11-01, 2025-03-01
- TypeSpec versions (7): 2025-03-01, 2025-05-01, 2026-03-01-preview, 2026-03-15, 2026-07-15, 2026-08-01, 2026-09-01
- Compared: 2025-03-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 130 | 127 | 117 | 3 | 10 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Web/sites/functions/keys | 2025-03-01 | bicep resource has operations in TypeSpec (action PUT createOrUpdateFunctionSecret on Microsoft.Web/sites/functions) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Web/staticSites/builds/config | 2025-03-01 | bicep resource has operations in TypeSpec (action PUT createOrUpdateStaticSiteBuildAppSettings on Microsoft.Web/staticSites/builds) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Web/staticSites/config | 2025-03-01 | bicep resource has operations in TypeSpec (action PUT createOrUpdateStaticSiteAppSettings on Microsoft.Web/staticSites) but resolveArmResources does not return it as a resource |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) |  | * | 1 operation(s) not returned by resolveArmResources: POST validateMove |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) |  | * | 1 operation(s) not returned by resolveArmResources: POST move |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/aseRegions | * | 1 operation(s) not returned by resolveArmResources: GET listAseRegions |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/billingMeters | * | 1 operation(s) not returned by resolveArmResources: GET listBillingMeters |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/checknameavailability | * | 1 operation(s) not returned by resolveArmResources: POST checkNameAvailability |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/customhostnameSites | * | 1 operation(s) not returned by resolveArmResources: GET listCustomHostNameSites |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/deploymentLocations | * | 1 operation(s) not returned by resolveArmResources: GET getSubscriptionDeploymentLocations |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/geoRegions | * | 1 operation(s) not returned by resolveArmResources: GET listGeoRegions |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/listSitesAssignedToHostName | * | 1 operation(s) not returned by resolveArmResources: POST listSiteIdentifiersAssignedToHostName |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/locations/checknameavailability | * | 1 operation(s) not returned by resolveArmResources: POST regionalCheckNameAvailability |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/premieraddonoffers | * | 1 operation(s) not returned by resolveArmResources: GET listPremierAddOnOffers |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/skus | * | 1 operation(s) not returned by resolveArmResources: GET listSkus |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/validate | * | 1 operation(s) not returned by resolveArmResources: POST validate |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Web/verifyHostingEnvironmentVnet | * | 1 operation(s) not returned by resolveArmResources: POST verifyHostingEnvironmentVnet |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Web/sites/config | 2025-03-01 | bicep function list on Microsoft.Web/sites/config has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Web/sites/host | 2025-03-01 | bicep function listkeys on Microsoft.Web/sites/host has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Web/sites/slots/config | 2025-03-01 | bicep function list on Microsoft.Web/sites/slots/config has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Web/sites/slots/host | 2025-03-01 | bicep function listkeys on Microsoft.Web/sites/slots/host has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Web/staticSites/authproviders | 2025-03-01 | bicep function listUsers on Microsoft.Web/staticSites/authproviders has no POST action/list in TypeSpec resource operations |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Web/hostingEnvironments/configurations | 2025-03-01 | extra: allownewprivateendpointconnections, externalinboundipaddresses, ftpenabled, inboundipaddressoverride, internalinboundipaddresses, linuxoutboundipaddresses, remotedebugenabled, windowsoutboundipaddresses |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Web/sites/basicPublishingCredentialsPolicies | 2025-03-01 | extra: allow |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Web/sites/config | 2025-03-01 | extra: acrusemanagedidentitycreds, acrusermanagedidentityid, alwayson, apidefinition, apimanagementconfig, appcommandline, appsettings, autohealenabled, autohealrules, autoswapslotname, azurestorageaccounts, connectionstrings… |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Web/sites/extensions | 2025-03-01 | extra: addonpackages, appoffline, connectionstring, dbtype, packageuri, setparameters, setparametersxmlfileuri, skipappdata, complete, deployer, endtime, provisioningstate… |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Web/sites/instances/extensions | 2025-03-01 | extra: addonpackages |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Web/sites/slots/basicPublishingCredentialsPolicies | 2025-03-01 | extra: allow |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Web/sites/slots/config | 2025-03-01 | extra: acrusemanagedidentitycreds, acrusermanagedidentityid, alwayson, apidefinition, apimanagementconfig, appcommandline, appsettings, autohealenabled, autohealrules, autoswapslotname, azurestorageaccounts, connectionstrings… |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Web/sites/slots/extensions | 2025-03-01 | extra: addonpackages |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Web/sites/slots/functions/keys | 2025-03-01 | extra: config, config_href, files, function_app_id, href, invoke_url_template, isdisabled, language, script_href, script_root_path_href, secrets_file_href, test_data… |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Web/sites/slots/instances/extensions | 2025-03-01 | extra: addonpackages |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Web/hostingEnvironments/configurations | 2025-03-01 | extra in typespec: kind, properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Web/sites/basicPublishingCredentialsPolicies | 2025-03-01 | extra in typespec: kind, properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Web/sites/config | 2025-03-01 | extra in typespec: kind, properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Web/sites/extensions | 2025-03-01 | extra in typespec: kind, properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Web/sites/slots/basicPublishingCredentialsPolicies | 2025-03-01 | extra in typespec: kind, properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Web/sites/slots/config | 2025-03-01 | extra in typespec: kind, properties |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Web/sites/slots/functions/keys | 2025-03-01 | extra in typespec: kind, properties |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Web/sites/slots/workflows | 2025-03-01 | typespec-only resource (Proxy; ops: read,list) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.Web/sites/workflows | 2025-03-01 | typespec-only resource (Proxy; ops: read,list) |
| minor | [Readable scopes differ](../issues.md#scopereadable-mismatch) | Microsoft.Web/sites/config | 2025-03-01 | bicep readable=None; typespec read ops derive ResourceGroup |
| minor | [Readable scopes differ](../issues.md#scopereadable-mismatch) | Microsoft.Web/sites/slots/config | 2025-03-01 | bicep readable=None; typespec read ops derive ResourceGroup |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 23/24 bicep api-versions have no TypeSpec version (2023-01-01, 2023-12-01, 2024-04-01, 2024-11-01, …) |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.Web/hostingEnvironments/configurations | 2025-03-01 | typespec constrains name to [networking]; bicep accepts any string |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.Web/hostingEnvironments/workerPools | 2025-03-01 | typespec constrains name to [default]; bicep accepts any string |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.Web/sites/basicPublishingCredentialsPolicies | 2025-03-01 | typespec constrains name to [ftp]; bicep accepts any string |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.Web/sites/config | 2025-03-01 | typespec constrains name to [web]; bicep accepts any string |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.Web/sites/config/snapshots | 2025-03-01 | typespec constrains name to [web]; bicep accepts any string |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.Web/sites/extensions | 2025-03-01 | typespec constrains name to [msdeploy]; bicep accepts any string |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.Web/sites/slots/basicPublishingCredentialsPolicies | 2025-03-01 | typespec constrains name to [ftp]; bicep accepts any string |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.Web/sites/slots/config | 2025-03-01 | typespec constrains name to [web]; bicep accepts any string |
| info | [TypeSpec name stricter than Bicep](../issues.md#nameliteral-extra) | Microsoft.Web/sites/slots/config/snapshots | 2025-03-01 | typespec constrains name to [web]; bicep accepts any string |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Web/locations | 2025-03-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Web/serverfarms/hybridConnectionNamespaces | 2025-03-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Web/sites/hostruntime | 2025-03-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Web/sites/hostruntime/webhooks | 2025-03-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Web/sites/hostruntime/webhooks/api | 2025-03-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Web/sites/hostruntime/webhooks/api/workflows | 2025-03-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Web/sites/hybridConnectionNamespaces | 2025-03-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Web/sites/slots/hybridConnectionNamespaces | 2025-03-01 | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
- **Readable scopes differ** — Add missing scoped GET routes (e.g. MG/tenant variants) or check `Extension` vs fixed-scope modeling.
