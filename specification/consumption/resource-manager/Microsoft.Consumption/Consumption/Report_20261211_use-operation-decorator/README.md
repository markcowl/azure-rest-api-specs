# use-operation-decorator details

- Spec: `specification/consumption/resource-manager/Microsoft.Consumption/Consumption`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-A2B27C4378D592D0

**Operation:** [`Microsoft.Consumption.ReservationRecommendationDetailsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L594)  
**Location:** [`specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp:594:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L594)  
**HTTP:** `GET /{resourceScope}/providers/Microsoft.Consumption/reservationRecommendationDetails`  
**Diagnostic (warning, missing-provider-decorator):** Provider operations must be decorated with @providerOperation or @armResourceCollectionAction.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-provider-operation-decorator):** Only if this is genuinely provider-scoped, use `@providerOperation` or `@armResourceCollectionAction`, or a matching provider template. If it belongs to a resource, correct its resource parameter metadata and use the matching resource operation decorator/template instead. Review inherited decorators before changing the declaration. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /{resourceScope}/providers/Microsoft.Consumption/reservationRecommendationDetails`.
- The rule classified this operation as provider-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
