# PORO violations: security › Microsoft.Security/Security/LocationsAPI

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [security › Microsoft.Security/Security/LocationsAPI](../specs/security__resource-manager__Microsoft.Security__Security__LocationsAPI.md)

## Fixes a Bicep issue (2)

- [PORO-E298517DD180F0C5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L53) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations` — `list`
  - Resolving it fixes `Microsoft.Security/locations`.
  - Bicep issue: [specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI|register-resource|resource.not-recognized|Microsoft.Security/locations|TypeSpec declares GET `get` for `Microsoft.Security/locations`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/security__resource-manager__Microsoft.Security__Security__LocationsAPI.md#register-resource-1)
- [PORO-DA61E5945228FF3A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L43) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}` — `get`
  - Resolving it fixes `Microsoft.Security/locations`.
  - Bicep issue: [specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI|register-resource|resource.not-recognized|Microsoft.Security/locations|TypeSpec declares GET `get` for `Microsoft.Security/locations`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/security__resource-manager__Microsoft.Security__Security__LocationsAPI.md#register-resource-1)
