# PORO violations: portalservices › Microsoft.PortalServices/extensions

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [portalservices › Microsoft.PortalServices/extensions](../specs/portalservices__resource-manager__Microsoft.PortalServices__extensions.md)

## No change to Bicep types (1)

- [PORO-5E157AC399BC2876](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/portalservices/resource-manager/Microsoft.PortalServices/extensions/ExtensionTenantCompileFile.tsp#L14) `provider-operation` POST `/providers/Microsoft.PortalServices/compilefile` — `compilefile`
  - POST `compilefile` is not a list* action; Bicep only exposes list* actions as functions.
