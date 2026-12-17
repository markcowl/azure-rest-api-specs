# PORO violations: portalservices › Microsoft.PortalServices/extensions

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [portalservices › Microsoft.PortalServices/extensions](../specs/portalservices__resource-manager__Microsoft.PortalServices__extensions.md)

## No change to Bicep types (1)

- [PORO-5E157AC399BC2876](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/portalservices/resource-manager/Microsoft.PortalServices/extensions/ExtensionTenantCompileFile.tsp#L14) `provider-operation` POST `/providers/Microsoft.PortalServices/compilefile` — `compilefile`
  - POST `compilefile` is not a list* action; Bicep only exposes list* actions as functions.
