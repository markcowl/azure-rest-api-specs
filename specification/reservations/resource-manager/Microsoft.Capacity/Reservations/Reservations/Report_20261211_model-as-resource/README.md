# model-as-resource details

- Spec: `specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-FB20D184A2900588

**Operation:** [`Reservations.ReservationResponses.listRevisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp#L157)  
**Location:** [`specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp:157:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp#L157)  
**HTTP:** `GET /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}/revisions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}/revisions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Capacity/reservationOrders/reservations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp#L14)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}`
  - Operations:
    - [`archive`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp#L120) — `POST` (action)
    - [`availableScopes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp#L102) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp#L54) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp#L90) — `GET` (list)
    - [`listRevisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp#L149) — `GET` (action)
    - [`unarchive`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp#L134) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/ReservationResponse.tsp#L73) — `PATCH` (update)

### MAR-18C0F2CA03FAF0B2

**Operation:** [`Reservations.ReservationOperationGroup.listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/routes.tsp#L25)  
**Location:** [`specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/routes.tsp:25:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/routes.tsp#L25)  
**HTTP:** `GET /providers/Microsoft.Capacity/reservations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Capacity/reservations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
