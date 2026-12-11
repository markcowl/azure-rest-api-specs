# use-operation-decorator details

- Spec: `specification/network/resource-manager/Microsoft.Network/Network`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-F4331F9D9FB29702

**Operation:** [`Microsoft.Network.ExpressRouteGateways.expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L164)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:164:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L164)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/expressRouteGateways`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L115) — `DELETE` (delete)
    - [`expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L156) — `PUT` (action)
    - [`expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L191) — `DELETE` (action)
    - [`expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L178) — `GET` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L84) — `GET` (read)
    - [`getFailoverAllTestsDetails`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L224) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L257) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L357) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L334) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L211) — `GET` (action)
    - [`startSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L289) — `POST` (action)
    - [`stopSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L314) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L100) — `PATCH` (update)

### UOD-6F0F0B7A3F070F61

**Operation:** [`Microsoft.Network.ExpressRouteGateways.expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L197)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:197:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L197)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/expressRouteGateways`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L115) — `DELETE` (delete)
    - [`expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L156) — `PUT` (action)
    - [`expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L191) — `DELETE` (action)
    - [`expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L178) — `GET` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L84) — `GET` (read)
    - [`getFailoverAllTestsDetails`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L224) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L257) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L357) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L334) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L211) — `GET` (action)
    - [`startSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L289) — `POST` (action)
    - [`stopSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L314) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L100) — `PATCH` (update)

### UOD-D0B617E5763F9121

**Operation:** [`Microsoft.Network.ExpressRouteLags.membersList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L254)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp:254:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L254)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}/members`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}/members`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-9D4D1D223E8FAFC8

**Operation:** [`Microsoft.Network.NetworkVirtualApplianceConnections.networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L72)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp:72:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L72)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkVirtualAppliances`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}`
  - Operations:
    - [`abortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L277) — `POST` (action)
    - [`commitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L262) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L149) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L170) — `DELETE` (delete)
    - [`executeMigration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L247) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L134) — `GET` (read)
    - [`getBootDiagnosticLogs`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L222) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L191) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L183) — `GET` (list)
    - [`networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L67) — `PUT` (action)
    - [`networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L98) — `DELETE` (action)
    - [`networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L86) — `GET` (action)
    - [`networkVirtualApplianceConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L116) — `GET` (action)
    - [`prepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L232) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L211) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L200) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L160) — `PATCH` (update)

### UOD-ED6525C73CC6F04A

**Operation:** [`Microsoft.Network.NetworkVirtualApplianceConnections.networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L103)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp:103:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L103)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkVirtualAppliances`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}`
  - Operations:
    - [`abortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L277) — `POST` (action)
    - [`commitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L262) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L149) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L170) — `DELETE` (delete)
    - [`executeMigration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L247) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L134) — `GET` (read)
    - [`getBootDiagnosticLogs`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L222) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L191) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L183) — `GET` (list)
    - [`networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L67) — `PUT` (action)
    - [`networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L98) — `DELETE` (action)
    - [`networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L86) — `GET` (action)
    - [`networkVirtualApplianceConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L116) — `GET` (action)
    - [`prepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L232) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L211) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L200) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L160) — `PATCH` (update)

### UOD-D21B663095EF7736

**Operation:** [`Microsoft.Network.NetworkWatchers.create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L376)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:376:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L376)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### UOD-F01739C168E8568E

**Operation:** [`Microsoft.Network.NetworkWatchers.packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:407:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### UOD-06D5D585E5A08983

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L477)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:477:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L477)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### UOD-9FC11B0F3096ABB9

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L512)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:512:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L512)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### UOD-78FC8AAF5FEB3EB9

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L527)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:527:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L527)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PATCH operation decorator @legacyResourceOperation must use operationType "update".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"update"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### UOD-B18DB9CB1CA01C4C

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L542)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:542:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L542)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-2737B25FA531C9D9

**Operation:** [`Microsoft.Network.PrivateEndpoints.privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L108)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp:108:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L108)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups/{privateDnsZoneGroupName}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups/{privateDnsZoneGroupName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/privateEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L59) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L69) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L42) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L84) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L91) — `GET` (list)
    - [`privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L135) — `PUT` (action)
    - [`privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L102) — `DELETE` (action)
    - [`privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L122) — `GET` (action)
    - [`privateDnsZoneGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L157) — `GET` (action)

### UOD-F23436718A3E3A2F

**Operation:** [`Microsoft.Network.PrivateEndpoints.privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L143)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp:143:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L143)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups/{privateDnsZoneGroupName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups/{privateDnsZoneGroupName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/privateEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L59) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L69) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L42) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L84) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L91) — `GET` (list)
    - [`privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L135) — `PUT` (action)
    - [`privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L102) — `DELETE` (action)
    - [`privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L122) — `GET` (action)
    - [`privateDnsZoneGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L157) — `GET` (action)

### UOD-8E4762E3DF3B793F

**Operation:** [`Microsoft.Network.RouteFilters.routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L145)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp:145:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L145)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/routeFilters`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L99) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L60) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L127) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L117) — `GET` (list)
    - [`listByRouteFilter`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L196) — `GET` (action)
    - [`routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L174) — `PUT` (action)
    - [`routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L138) — `DELETE` (action)
    - [`routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L161) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L87) — `PATCH` (update)

### UOD-CC171C85259608F7

**Operation:** [`Microsoft.Network.RouteFilters.routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L182)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp:182:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L182)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/routeFilters`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L99) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L60) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L127) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L117) — `GET` (list)
    - [`listByRouteFilter`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L196) — `GET` (action)
    - [`routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L174) — `PUT` (action)
    - [`routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L138) — `DELETE` (action)
    - [`routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L161) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L87) — `PATCH` (update)

### UOD-7BF44E879CC71998

**Operation:** [`Microsoft.Network.LoadBalancersOperationGroup.swapPublicIpAddresses`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L324)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:324:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L324)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/setLoadBalancerFrontendPublicIpAddresses`  
**Diagnostic (warning, missing-provider-decorator):** Provider operations must be decorated with @providerOperation or @armResourceCollectionAction.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-provider-operation-decorator):** Only if this is genuinely provider-scoped, use `@providerOperation` or `@armResourceCollectionAction`, or a matching provider template. If it belongs to a resource, correct its resource parameter metadata and use the matching resource operation decorator/template instead. Review inherited decorators before changing the declaration. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/setLoadBalancerFrontendPublicIpAddresses`.
- The rule classified this operation as provider-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-D5EEA1D5DE4FCFEE

**Operation:** [`Microsoft.Network.VirtualHubs.hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L199)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:199:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L199)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L120) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L155) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L168) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L180) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L192) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L213) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L232) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L144) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L134) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L108) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L270) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L291) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L258) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L309) — `GET` (action)

### UOD-441E7889E829CDE1

**Operation:** [`Microsoft.Network.VirtualHubs.hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L218)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:218:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L218)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L120) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L155) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L168) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L180) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L192) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L213) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L232) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L144) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L134) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L108) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L270) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L291) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L258) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L309) — `GET` (action)

### UOD-3CF566370E103F7D

**Operation:** [`Microsoft.Network.VirtualHubs.virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L277)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:277:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L277)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L120) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L155) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L168) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L180) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L192) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L213) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L232) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L144) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L134) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L108) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L270) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L291) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L258) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L309) — `GET` (action)

### UOD-477A52BAC6D4B734

**Operation:** [`Microsoft.Network.VirtualHubs.virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L295)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:295:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L295)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L120) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L155) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L168) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L180) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L192) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L213) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L232) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L144) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L134) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L108) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L270) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L291) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L258) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L309) — `GET` (action)

### UOD-A31DF9375E1EC041

**Operation:** [`Microsoft.Network.VirtualNetworkGatewayConnections.setSharedKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L112)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp:112:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L112)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}/sharedkey`  
**Diagnostic (warning, missing-resource-decorator):** Resource PUT operation must be decorated with @armResourceCreateOrUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceCreateOrUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"createOrUpdate"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}/sharedkey`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/connections`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L69) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L40) — `GET` (read)
    - [`getIkeSas`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L181) — `POST` (action)
    - [`getSharedKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L125) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L83) — `GET` (list)
    - [`resetConnection`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L197) — `POST` (action)
    - [`resetSharedKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L138) — `POST` (action)
    - [`setSharedKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L106) — `PUT` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L150) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L166) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L55) — `PATCH` (update)
    - [`vpnDeviceConfigurationScript`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGatewayConnection.tsp#L92) — `POST` (action)

### UOD-B62253BF3A9FD9F6

**Operation:** [`Microsoft.Network.VpnGateways.vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L225)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:225:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L225)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L90) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L114) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L138) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L128) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L292) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L149) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L170) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L188) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L99) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L218) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L239) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L206) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L258) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L275) — `POST` (action)

### UOD-9235E1D80D9836C0

**Operation:** [`Microsoft.Network.VpnGateways.vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L244)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:244:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L244)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L90) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L114) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L138) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L128) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L292) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L149) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L170) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L188) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L99) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L218) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L239) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L206) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L258) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L275) — `POST` (action)
