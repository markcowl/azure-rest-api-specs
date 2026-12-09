# lro-response-mismatch details

- Spec: `specification/cdn/resource-manager/Microsoft.Cdn/Cdn`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-655742A5EDAECAE6

**Operation:** [`Microsoft.Cdn.CustomDomains.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/CustomDomain.tsp#L63)<br>
**Location:** [`specification/cdn/resource-manager/Microsoft.Cdn/Cdn/CustomDomain.tsp:63:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/CustomDomain.tsp#L63)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/customDomains/{customDomainName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.Cdn.CustomDomain`.
- HTTP responses: `200: void`, `202: Microsoft.Cdn.CustomDomain`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Deletes an existing custom domain within an endpoint.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  #suppress "@azure-tools/typespec-azure-resource-manager/arm-delete-operation-response-codes" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  delete is ArmResourceDeleteWithoutOkAsync<
    CustomDomain,
    Response =
      | ArmDeletedResponse
      | (ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = CustomDomain>> & {
          @bodyRoot
          _: CustomDomain;
        })
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.Cdn/profiles/endpoints/customDomains`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/CustomDomain.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/customDomains/{customDomainName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/CustomDomain.tsp#L35) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/CustomDomain.tsp#L58) — `DELETE` (delete)
    - [`disableCustomHttps`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/CustomDomain.tsp#L80) — `POST` (action)
    - [`enableCustomHttps`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/CustomDomain.tsp#L95) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/CustomDomain.tsp#L30) — `GET` (read)
    - [`listByEndpoint`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/CustomDomain.tsp#L74) — `GET` (list)

### LRO-969C21C61A732EFF

**Operation:** [`Microsoft.Cdn.DeploymentVersions.approve`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/DeploymentVersion.tsp#L58)<br>
**Location:** [`specification/cdn/resource-manager/Microsoft.Cdn/Cdn/DeploymentVersion.tsp:58:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/DeploymentVersion.tsp#L58)<br>
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/deploymentVersions/{versionName}/approve`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.Cdn.DeploymentVersion` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.Cdn.DeploymentVersion>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `202: void`, `200: Microsoft.Cdn.DeploymentVersion`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.Cdn.DeploymentVersion`.

**Authored declaration:**

```tsp
/**
   * Approve the deployment of the version
   */
  approve is ArmResourceActionAsync<
    DeploymentVersion,
    void,
    ArmResponse<DeploymentVersion>,
    LroHeaders = ArmLroLocationHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.Cdn/profiles/deploymentVersions`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/DeploymentVersion.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/deploymentVersions/{versionName}`
  - Operations:
    - [`approve`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/DeploymentVersion.tsp#L55) — `POST` (action)
    - [`compare`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/DeploymentVersion.tsp#L65) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/DeploymentVersion.tsp#L36) — `GET` (read)
    - [`listByProfile`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/DeploymentVersion.tsp#L50) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/DeploymentVersion.tsp#L41) — `PATCH` (update)

### LRO-2B0CBB9DB96E0BA6

**Operation:** [`Microsoft.Cdn.KeyGroups.createUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L60)<br>
**Location:** [`specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp:60:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L60)<br>
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/keyGroups/{keyGroupName}`<br>
**Diagnostic (warning, mismatchedPutOperation):** The final result type of operation createUpdate does not match the resource type. Please use standard Async templates or set the FinalResult type in the 201 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.Cdn.KeyGroup` in the 201 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.Cdn.KeyGroup>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.Cdn.KeyGroup`, `201: Microsoft.Cdn.KeyGroup`, `202: Microsoft.Cdn.KeyGroup`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.Cdn.KeyGroup`.

**Authored declaration:**

```tsp
/**
   * Creates or updates a new KeyGroup within the specified profile.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/arm-put-operation-response-codes" "For backward compatibility"
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "For backward compatibility"
  createUpdate is ArmResourceCreateOrReplaceAsync<
    KeyGroup,
    Response =
      | ArmResourceUpdatedResponse<KeyGroup>
      | ArmResourceCreatedResponse<KeyGroup>
      | (ArmAcceptedLroResponse<LroHeaders = ArmLroLocationHeader> &
          KeyGroupAcceptedBody)
  >
```

**Correlated resource records and operations:**

- [`Microsoft.Cdn/profiles/keyGroups`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/keyGroups/{keyGroupName}`
  - Operations:
    - [`createUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L55) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L83) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L50) — `GET` (read)
    - [`listByProfile`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L93) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L69) — `PATCH` (update)

### LRO-ADF3974A0E41EEBB

**Operation:** [`Microsoft.Cdn.KeyGroups.update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L74)<br>
**Location:** [`specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp:74:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L74)<br>
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/keyGroups/{keyGroupName}`<br>
**Diagnostic (warning, mismatchedPatchOperation):** The final result type of operation update does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.Cdn.KeyGroup` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.Cdn.KeyGroup>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.Cdn.KeyGroup`, `202: Microsoft.Cdn.KeyGroup`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.Cdn.KeyGroup`.

**Authored declaration:**

```tsp
/**
   * Updates an existing KeyGroup within the specified profile.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "For backward compatibility"
  @patch(#{ implicitOptionality: false })
  update is ArmCustomPatchAsync<
    KeyGroup,
    PatchModel = KeyGroupUpdatePropertiesParameters,
    Response =
      | ArmResponse<KeyGroup>
      | (ArmAcceptedLroResponse<LroHeaders = ArmLroLocationHeader> &
          KeyGroupAcceptedBody)
  >
```

**Correlated resource records and operations:**

- [`Microsoft.Cdn/profiles/keyGroups`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/keyGroups/{keyGroupName}`
  - Operations:
    - [`createUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L55) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L83) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L50) — `GET` (read)
    - [`listByProfile`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L93) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KeyGroup.tsp#L69) — `PATCH` (update)

### LRO-FB09B8F3156E0BE0

**Operation:** [`Microsoft.Cdn.KnowledgeSources.update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KnowledgeSource.tsp#L75)<br>
**Location:** [`specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KnowledgeSource.tsp:75:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KnowledgeSource.tsp#L75)<br>
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/webAgents/{webAgentName}/knowledgeSources/{knowledgeSourceName}`<br>
**Diagnostic (warning, mismatchedPatchOperation):** The final result type of operation update does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.Cdn.KnowledgeSource` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.Cdn.KnowledgeSource>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.Cdn.KnowledgeSource`, `202: Microsoft.Cdn.KnowledgeSource`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.Cdn.KnowledgeSource`.

**Authored declaration:**

```tsp
/**
   * Updates an existing knowledge source with the specified name within a web agent.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "For backward compatibility"
  @patch(#{ implicitOptionality: false })
  update is ArmCustomPatchAsync<
    KnowledgeSource,
    PatchModel = KnowledgeSourceUpdateParameters,
    Response =
      | ArmResponse<KnowledgeSource>
      | (ArmAcceptedLroResponse<LroHeaders = ArmLroLocationHeader> &
          KnowledgeSourceAcceptedBody)
  >
```

**Correlated resource records and operations:**

- [`Microsoft.Cdn/webAgents/knowledgeSources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KnowledgeSource.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/webAgents/{webAgentName}/knowledgeSources/{knowledgeSourceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KnowledgeSource.tsp#L56) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KnowledgeSource.tsp#L84) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KnowledgeSource.tsp#L51) — `GET` (read)
    - [`listByWebAgent`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KnowledgeSource.tsp#L96) — `GET` (list)
    - [`purge`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KnowledgeSource.tsp#L104) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/KnowledgeSource.tsp#L70) — `PATCH` (update)

### LRO-7C871AF1AC817B80

**Operation:** [`Microsoft.Cdn.ProfileAgents.update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/ProfileAgent.tsp#L75)<br>
**Location:** [`specification/cdn/resource-manager/Microsoft.Cdn/Cdn/ProfileAgent.tsp:75:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/ProfileAgent.tsp#L75)<br>
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/agents/{agentName}`<br>
**Diagnostic (warning, mismatchedPatchOperation):** The final result type of operation update does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.Cdn.ProfileAgent` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.Cdn.ProfileAgent>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.Cdn.ProfileAgent`, `202: Microsoft.Cdn.ProfileAgent`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.Cdn.ProfileAgent`.

**Authored declaration:**

```tsp
/**
   * Updates an existing agent link (web agent association) within a CDN profile.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  @patch(#{ implicitOptionality: false })
  update is ArmCustomPatchAsync<
    ProfileAgent,
    PatchModel = ProfileAgentUpdateParameters,
    Response =
      | ArmResponse<ProfileAgent>
      | (ArmAcceptedLroResponse<LroHeaders = ArmLroLocationHeader> &
          ProfileAgentAcceptedBody)
  >
```

**Correlated resource records and operations:**

- [`Microsoft.Cdn/profiles/agents`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/ProfileAgent.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/agents/{agentName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/ProfileAgent.tsp#L56) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/ProfileAgent.tsp#L84) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/ProfileAgent.tsp#L51) — `GET` (read)
    - [`listByProfile`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/ProfileAgent.tsp#L96) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/ProfileAgent.tsp#L70) — `PATCH` (update)
