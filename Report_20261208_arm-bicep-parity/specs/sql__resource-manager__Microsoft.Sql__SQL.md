# sql › Microsoft.Sql/SQL

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/sql/resource-manager/Microsoft.Sql/SQL](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL)
- **Bicep folders:** `sql_1`
- **Issues:** 17 · **estimated effort:** 3.4 d

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 3 | 9 h |
| [Resource name constraint differs](#resource-name) | 10 | 10 h |
| [Resource body properties differ](#properties) | 4 | 8 h |

<a id="register-resource"></a>
## Register an unregistered resource (3)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Sql/servers/databases/dataMaskingPolicies/rules`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** TypeSpec declares PUT `dataMaskingRulesCreateOrUpdate` for `Microsoft.Sql/servers/databases/dataMaskingPolicies/rules`, but as extra operations on the parent resource `Microsoft.Sql/servers/databases/dataMaskingPolicies`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Sql.DataMaskingRule` ([Microsoft.Sql/SQL/models.tsp:7463](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/models.tsp#L7463))
  - Base: TrackedResource; resource-group scoped
  - Type segment: Bicep needs `rules`; the default from the model name is `dataMaskingRules` → set `SegmentName = "rules"`
  - Key: path parameter `dataMaskingRuleName` matches the default key name
  - Parent: add `@parentResource(DataMaskingPolicy)` (`Microsoft.Sql/servers/databases/dataMaskingPolicies`, already registered)
  - Bicep scopes: readable None; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules` — `listByDatabase` ([Microsoft.Sql/SQL/DataMaskingPolicy.tsp:122](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L122)), resolved as `Microsoft.Sql/servers/databases/dataMaskingPolicies`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules/{dataMaskingRuleName}` — `dataMaskingRulesCreateOrUpdate` ([Microsoft.Sql/SQL/DataMaskingPolicy.tsp:144](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L144)), resolved as `Microsoft.Sql/servers/databases/dataMaskingPolicies`
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Sql/servers/firewallRules`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Sql/servers/firewallRules`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Sql.FirewallRule` ([Microsoft.Sql/SQL/FirewallRule.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L23))
  - Base: ProxyResource; resource-group scoped
  - Type segment: default `firewallRules` (from the model name) matches Bicep — no `SegmentName` needed
  - Key: path parameter `firewallRuleName` matches the default key name
  - Parent: model already declares `@parentResource(Server)` (`Microsoft.Sql/servers`) ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource (defaults produce the Bicep type).
  - [PORO-4D7F967CEDA8190D](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L52) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-593423B6E71D8D01](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L37) `unregistered-resource` on GET `get`
  - [PORO-671E150BD9D66F4A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L83) `unregistered-resource` on GET `listByServer`
  - [PORO-86D812E57CB830E7](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L67) `unregistered-resource` on DELETE `delete`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules/{firewallRuleName}` — `get` ([Microsoft.Sql/SQL/FirewallRule.tsp:37](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L37)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules/{firewallRuleName}` — `createOrUpdate` ([Microsoft.Sql/SQL/FirewallRule.tsp:52](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L52)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules/{firewallRuleName}` — `delete` ([Microsoft.Sql/SQL/FirewallRule.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L67)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules` — `listByServer` ([Microsoft.Sql/SQL/FirewallRule.tsp:83](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L83)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules` — `replace` ([Microsoft.Sql/SQL/Server.tsp:161](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L161)), resolved as `Microsoft.Sql/servers`
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.Sql/servers/ipv6FirewallRules`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Sql/servers/ipv6FirewallRules`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `ipv6FirewallRules` (the default from the model name would be `iPv6FirewallRules`) (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Sql.IPv6FirewallRule` ([Microsoft.Sql/SQL/IPv6FirewallRule.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L24))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `ipv6FirewallRules`; the default from the model name is `iPv6FirewallRules` → set `SegmentName = "ipv6FirewallRules"`
  - Key: set `KeyName = "firewallRuleName"` to keep the path parameter (default would be `iPv6FirewallRuleName`)
  - Parent: model already declares `@parentResource(Server)` (`Microsoft.Sql/servers`) ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `ipv6FirewallRules` (the default from the model name would be `iPv6FirewallRules`).
  - [PORO-5787C849A3B55F2B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L54) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-A28EB733D73162E5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L86) `unregistered-resource` on GET `listByServer`
  - [PORO-EBC0E2E2810DBCD3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L39) `unregistered-resource` on GET `get`
  - [PORO-FB13A1769A9249B3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L70) `unregistered-resource` on DELETE `delete`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/ipv6FirewallRules/{firewallRuleName}` — `get` ([Microsoft.Sql/SQL/IPv6FirewallRule.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L39)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/ipv6FirewallRules/{firewallRuleName}` — `createOrUpdate` ([Microsoft.Sql/SQL/IPv6FirewallRule.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L54)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/ipv6FirewallRules/{firewallRuleName}` — `delete` ([Microsoft.Sql/SQL/IPv6FirewallRule.tsp:70](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L70)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/ipv6FirewallRules` — `listByServer` ([Microsoft.Sql/SQL/IPv6FirewallRule.tsp:86](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L86)), resolved as **not in resolver output**
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="resource-name"></a>
## Resource name constraint differs (10)

<a id="resource-name-4"></a>
#### 4. `Microsoft.Sql/managedInstances/databases/schemas/tables/columns/sensitivityLabels`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** bicep name is constrained to [current, recommended]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.Sql/SQL/SensitivityLabel.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/SensitivityLabel.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="resource-name-5"></a>
#### 5. `Microsoft.Sql/managedInstances/databases/vulnerabilityAssessments/rules/baselines`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** bicep name is constrained to [default, master]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.Sql/SQL/DatabaseVulnerabilityAssessmentRuleBaseline.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/DatabaseVulnerabilityAssessmentRuleBaseline.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="resource-name-6"></a>
#### 6. `Microsoft.Sql/servers/auditingSettings`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** bicep name is constrained to [default]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.Sql/SQL/ServerBlobAuditingPolicy.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/ServerBlobAuditingPolicy.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="resource-name-7"></a>
#### 7. `Microsoft.Sql/servers/databases/auditingSettings`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** bicep name is constrained to [default]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.Sql/SQL/DatabaseBlobAuditingPolicy.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/DatabaseBlobAuditingPolicy.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="resource-name-8"></a>
#### 8. `Microsoft.Sql/servers/databases/extendedAuditingSettings`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** bicep name is constrained to [default]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.Sql/SQL/ExtendedDatabaseBlobAuditingPolicy.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/ExtendedDatabaseBlobAuditingPolicy.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="resource-name-9"></a>
#### 9. `Microsoft.Sql/servers/databases/schemas/tables/columns/sensitivityLabels`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** bicep name is constrained to [current, recommended]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.Sql/SQL/SensitivityLabel.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/SensitivityLabel.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="resource-name-10"></a>
#### 10. `Microsoft.Sql/servers/databases/sqlVulnerabilityAssessments`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** bicep name is constrained to [default]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.Sql/SQL/SqlVulnerabilityAssessment.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/SqlVulnerabilityAssessment.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="resource-name-11"></a>
#### 11. `Microsoft.Sql/servers/databases/vulnerabilityAssessments/rules/baselines`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** bicep name is constrained to [default, master]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.Sql/SQL/DatabaseVulnerabilityAssessmentRuleBaseline.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/DatabaseVulnerabilityAssessmentRuleBaseline.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="resource-name-12"></a>
#### 12. `Microsoft.Sql/servers/extendedAuditingSettings`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** bicep name is constrained to [default]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.Sql/SQL/ExtendedServerBlobAuditingPolicy.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/ExtendedServerBlobAuditingPolicy.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="resource-name-13"></a>
#### 13. `Microsoft.Sql/servers/sqlVulnerabilityAssessments`

- **Fix type:** [Resource name constraint differs](../fix-guide.md#resource-name) · effort ≈ 1 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** bicep name is constrained to [default]; typespec resource has no @singleton or literal name
- **Fix:** Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton("<value>")` (one value) or type the name parameter as a union/enum of the literals (several values).
- **Sources:** [Microsoft.Sql/SQL/SqlVulnerabilityAssessment.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/SqlVulnerabilityAssessment.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="properties"></a>
## Resource body properties differ (4)

<a id="properties-14"></a>
#### 14. `Microsoft.Sql/managedInstances/databases/schemas`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** extra in typespec: properties
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.Sql/SQL/DatabaseSchema.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/DatabaseSchema.tsp#L15)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="properties-15"></a>
#### 15. `Microsoft.Sql/servers/databases/extensions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** extra in typespec: bloburi, databasename, errormessage, lastmodifiedtime, privateendpointconnections, queuedtime, requestid, requesttype, servername, status
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Sql/SQL/ImportExportExtensionsOperationResult.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/ImportExportExtensionsOperationResult.tsp#L14)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="properties-16"></a>
#### 16. `Microsoft.Sql/servers/databases/schemas`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** extra in typespec: properties
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.Sql/SQL/DatabaseSchema.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/DatabaseSchema.tsp#L15)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)

<a id="properties-17"></a>
#### 17. `Microsoft.Sql/servers/jobAgents/jobs/versions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-01-01, 2025-02-01-preview, 2025-08-01-preview, 2026-08-01-preview
- **Problem:** extra in typespec: properties
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.Sql/SQL/JobVersion.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/JobVersion.tsp#L15)
- **Bicep:** [sql_1/microsoft.sql/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-01-01/types.md) · [sql_1/microsoft.sql/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-02-01-preview/types.md) · [sql_1/microsoft.sql/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2025-08-01-preview/types.md) · [sql_1/microsoft.sql/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/sql_1/microsoft.sql/2026-08-01-preview/types.md)
