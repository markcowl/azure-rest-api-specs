# arm-resource-action-attachment details

- Spec: `specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-7410677DD3B447F1

**Operation:** [`Microsoft.Marketplace.PrivateStores.acknowledgeOfferNotification`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L188)  
**Location:** [`specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp:188:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L188)  
**HTTP:** `POST /providers/Microsoft.Marketplace/privateStores/{privateStoreId}/offers/{offerId}/acknowledgeNotification`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'offers/{offerId}' beyond the instance path of resource 'PrivateStore'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `offers/{offerId}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-78CA5FEB3BCE1768; Bicep issue [`Microsoft.Marketplace/privateStores/offers`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/marketplace__resource-manager__Microsoft.Marketplace__Marketplace.md) — Bicep function `acknowledgeNotification` on `Microsoft.Marketplace/privateStores/offers`: the POST exists in TypeSpec but is an action on `Microsoft.Marketplace/privateStores`.
- Bicep analysis: POST `Microsoft.Marketplace/privateStores/{privateStoreId}/offers/{offerId}/acknowledgeNotification` is an action on `PrivateStore` (`Microsoft.Marketplace/privateStores/{privateStoreId}`), but the action path has extra segments `/offers/{offerId}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `offers/{offerId}` names the same owner type as the Bicep issue (`Microsoft.Marketplace/privateStores/offers`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L170)

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Marketplace/privateStores/{privateStoreId}/offers/{offerId}/acknowledgeNotification`.
- The diagnostic names the referenced model `PrivateStore`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Marketplace/privateStores` at `/providers/Microsoft.Marketplace/privateStores/{privateStoreId}`.

**Correlated resource records and operations:**

- [`Microsoft.Marketplace/privateStores`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L13)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Marketplace/privateStores/{privateStoreId}`
  - Operations:
    - [`acknowledgeOfferNotification`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L182) — `POST` (action)
    - [`anyExistingOffersInTheCollections`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L82) — `POST` (action)
    - [`billingAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L119) — `POST` (action)
    - [`bulkCollectionsAction`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L157) — `POST` (action)
    - [`collectionsToSubscriptionsMapping`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L131) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L39) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L53) — `DELETE` (delete)
    - [`fetchAllSubscriptionsInTenant`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L205) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L29) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L63) — `GET` (list)
    - [`listNewPlansNotifications`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L225) — `POST` (action)
    - [`listStopSellOffersPlansNotifications`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L237) — `POST` (action)
    - [`listSubscriptionsContext`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L250) — `POST` (action)
    - [`queryApprovedPlans`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L144) — `POST` (action)
    - [`queryNotificationsState`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L170) — `POST` (action)
    - [`queryOffers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L94) — `POST` (action)
    - [`queryUserOffers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L106) — `POST` (action)
    - [`queryUserRules`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L262) — `POST` (action)
