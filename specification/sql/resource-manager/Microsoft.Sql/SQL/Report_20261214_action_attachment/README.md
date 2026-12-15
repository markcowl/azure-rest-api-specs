# arm-resource-action-attachment details

- Spec: `specification/sql/resource-manager/Microsoft.Sql/SQL`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-85ED3FFFB8EEA3DB

**Operation:** [`Microsoft.Sql.Databases.revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L232)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:232:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L232)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/encryptionProtector/{encryptionProtectorName}/revalidate`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'encryptionProtector/{encryptionProtectorName}' beyond the instance path of resource 'Database'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `encryptionProtector/{encryptionProtectorName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-10C36324C442ADC4; Bicep issue [`Microsoft.Sql/servers/databases/encryptionProtector`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/sql__resource-manager__Microsoft.Sql__SQL.md) — Bicep function `revalidate` on `Microsoft.Sql/servers/databases/encryptionProtector`: the POST exists in TypeSpec but is an action on `Microsoft.Sql/servers/databases`.
- Bicep analysis: POST `Microsoft.Sql/servers/{serverName}/databases/{databaseName}/encryptionProtector/{encryptionProtectorName}/revalidate` is an action on `Database` (`Microsoft.Sql/servers/{serverName}/databases/{databaseName}`), but the action path has extra segments `/encryptionProtector/{encryptionProtectorName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `encryptionProtector/{encryptionProtectorName}` names the same owner type as the Bicep issue (`Microsoft.Sql/servers/databases/encryptionProtector`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L222)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/encryptionProtector/{encryptionProtectorName}/revalidate`.
- The diagnostic names the referenced model `Database`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Sql/servers/databases` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L285) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L407) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L95) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L270) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L392) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L123) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L307) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L340) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L182) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L562) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L581) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L610) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L138) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L428) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L474) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L363) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L506) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L353) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L371) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L224) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L247) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L522) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L458) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L544) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L114) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L379) — `POST` (action)

### ARAA-77A2DB0EFD9AC386

**Operation:** [`Microsoft.Sql.Databases.revert`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L255)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:255:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L255)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/encryptionProtector/{encryptionProtectorName}/revert`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'encryptionProtector/{encryptionProtectorName}' beyond the instance path of resource 'Database'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `encryptionProtector/{encryptionProtectorName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-049FE1D447EBFE71; Bicep issue [`Microsoft.Sql/servers/databases/encryptionProtector`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/sql__resource-manager__Microsoft.Sql__SQL.md) — Bicep function `revert` on `Microsoft.Sql/servers/databases/encryptionProtector`: the POST exists in TypeSpec but is an action on `Microsoft.Sql/servers/databases`.
- Bicep analysis: POST `Microsoft.Sql/servers/{serverName}/databases/{databaseName}/encryptionProtector/{encryptionProtectorName}/revert` is an action on `Database` (`Microsoft.Sql/servers/{serverName}/databases/{databaseName}`), but the action path has extra segments `/encryptionProtector/{encryptionProtectorName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `encryptionProtector/{encryptionProtectorName}` names the same owner type as the Bicep issue (`Microsoft.Sql/servers/databases/encryptionProtector`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L245)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/encryptionProtector/{encryptionProtectorName}/revert`.
- The diagnostic names the referenced model `Database`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Sql/servers/databases` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L285) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L407) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L95) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L270) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L392) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L123) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L307) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L340) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L182) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L562) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L581) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L610) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L138) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L428) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L474) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L363) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L506) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L353) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L371) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L224) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L247) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L522) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L458) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L544) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L114) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L379) — `POST` (action)

### ARAA-B2FE9EC24142EACA

**Operation:** [`Microsoft.Sql.Databases.cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L292)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:292:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L292)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/operations/{operationId}/cancel`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'operations/{operationId}' beyond the instance path of resource 'Database'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `operations/{operationId}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-133845370501C557; Bicep issue [`Microsoft.Sql/servers/databases/operations`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/sql__resource-manager__Microsoft.Sql__SQL.md) — Bicep function `cancel` on `Microsoft.Sql/servers/databases/operations`: the POST exists in TypeSpec but is an action on `Microsoft.Sql/servers/databases`.
- Bicep analysis: POST `Microsoft.Sql/servers/{serverName}/databases/{databaseName}/operations/{operationId}/cancel` is an action on `Database` (`Microsoft.Sql/servers/{serverName}/databases/{databaseName}`), but the action path has extra segments `/operations/{operationId}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `operations/{operationId}` names the same owner type as the Bicep issue (`Microsoft.Sql/servers/databases/operations`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L283)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/operations/{operationId}/cancel`.
- The diagnostic names the referenced model `Database`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Sql/servers/databases` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L285) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L407) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L95) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L270) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L392) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L123) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L307) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L340) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L182) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L562) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L581) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L610) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L138) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L428) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L474) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L363) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L506) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L353) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L371) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L224) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L247) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L522) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L458) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L544) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L114) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L379) — `POST` (action)

### ARAA-82A8565DAE58C0B0

**Operation:** [`Microsoft.Sql.ElasticPools.cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L157)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp:157:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L157)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/operations/{operationId}/cancel`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'operations/{operationId}' beyond the instance path of resource 'ElasticPool'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `operations/{operationId}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-81EF62F342F47FB9; Bicep issue [`Microsoft.Sql/servers/elasticPools/operations`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/sql__resource-manager__Microsoft.Sql__SQL.md) — Bicep function `cancel` on `Microsoft.Sql/servers/elasticPools/operations`: the POST exists in TypeSpec but is an action on `Microsoft.Sql/servers/elasticPools`.
- Bicep analysis: POST `Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/operations/{operationId}/cancel` is an action on `ElasticPool` (`Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}`), but the action path has extra segments `/operations/{operationId}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `operations/{operationId}` names the same owner type as the Bicep issue (`Microsoft.Sql/servers/elasticPools/operations`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L150)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/operations/{operationId}/cancel`.
- The diagnostic names the referenced model `ElasticPool`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Sql/servers/elasticPools` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}`.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/elasticPools`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L150) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L88) — `DELETE` (delete)
    - [`elasticPoolOperationsListByElasticPool`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L135) — `GET` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L172) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L52) — `GET` (read)
    - [`listByElasticPool`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L120) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L103) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L79) — `PATCH` (update)
