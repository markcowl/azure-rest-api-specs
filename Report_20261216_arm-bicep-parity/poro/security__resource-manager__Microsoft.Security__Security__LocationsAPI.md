# PORO violations: security › Microsoft.Security/Security/LocationsAPI

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [security › Microsoft.Security/Security/LocationsAPI](../specs/security__resource-manager__Microsoft.Security__Security__LocationsAPI.md)

## Fixes a Bicep issue (2)

- [PORO-B615933001C39383](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L55) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations` — `list`
  - Resolving it fixes `Microsoft.Security/locations`.
  - Bicep issue: [specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI|register-resource|resource.not-recognized|Microsoft.Security/locations|TypeSpec declares GET `get` for `Microsoft.Security/locations`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/security__resource-manager__Microsoft.Security__Security__LocationsAPI.md#register-resource-1)
- [PORO-877B9F074B8D4E32](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L44) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}` — `get`
  - Resolving it fixes `Microsoft.Security/locations`.
  - Bicep issue: [specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI|register-resource|resource.not-recognized|Microsoft.Security/locations|TypeSpec declares GET `get` for `Microsoft.Security/locations`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/security__resource-manager__Microsoft.Security__Security__LocationsAPI.md#register-resource-1)
