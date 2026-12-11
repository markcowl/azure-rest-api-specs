# use-operation-decorator details

- Spec: `specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-DF2CD0CBA8796C0D

**Operation:** [`Microsoft.CostManagement.GenerateCostDetailsReportOperationGroup.createOperation`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L554)  
**Location:** [`specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp:554:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L554)  
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/generateCostDetailsReport`  
**Diagnostic (warning, missing-provider-decorator):** Provider operations must be decorated with @providerOperation or @armResourceCollectionAction.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-provider-operation-decorator):** Only if this is genuinely provider-scoped, use `@providerOperation` or `@armResourceCollectionAction`, or a matching provider template. If it belongs to a resource, correct its resource parameter metadata and use the matching resource operation decorator/template instead. Review inherited decorators before changing the declaration. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /{scope}/providers/Microsoft.CostManagement/generateCostDetailsReport`.
- The rule classified this operation as provider-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-1F31B4FE0EE4B2D3

**Operation:** [`Microsoft.CostManagement.GenerateDetailedCostReportOperationGroup.createOperation`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L588)  
**Location:** [`specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp:588:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L588)  
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/generateDetailedCostReport`  
**Diagnostic (warning, missing-provider-decorator):** Provider operations must be decorated with @providerOperation or @armResourceCollectionAction.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-provider-operation-decorator):** Only if this is genuinely provider-scoped, use `@providerOperation` or `@armResourceCollectionAction`, or a matching provider template. If it belongs to a resource, correct its resource parameter metadata and use the matching resource operation decorator/template instead. Review inherited decorators before changing the declaration. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /{scope}/providers/Microsoft.CostManagement/generateDetailedCostReport`.
- The rule classified this operation as provider-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-6FBA8DF8B6DA9BBB

**Operation:** [`Microsoft.CostManagement.ForecastOperationGroup.usage`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L657)  
**Location:** [`specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp:657:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L657)  
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/forecast`  
**Diagnostic (warning, missing-provider-decorator):** Provider operations must be decorated with @providerOperation or @armResourceCollectionAction.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-provider-operation-decorator):** Only if this is genuinely provider-scoped, use `@providerOperation` or `@armResourceCollectionAction`, or a matching provider template. If it belongs to a resource, correct its resource parameter metadata and use the matching resource operation decorator/template instead. Review inherited decorators before changing the declaration. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /{scope}/providers/Microsoft.CostManagement/forecast`.
- The rule classified this operation as provider-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-873AC31DF30483C5

**Operation:** [`Microsoft.CostManagement.DimensionsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L729)  
**Location:** [`specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp:729:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L729)  
**HTTP:** `GET /{scope}/providers/Microsoft.CostManagement/dimensions`  
**Diagnostic (warning, missing-provider-decorator):** Provider operations must be decorated with @providerOperation or @armResourceCollectionAction.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-provider-operation-decorator):** Only if this is genuinely provider-scoped, use `@providerOperation` or `@armResourceCollectionAction`, or a matching provider template. If it belongs to a resource, correct its resource parameter metadata and use the matching resource operation decorator/template instead. Review inherited decorators before changing the declaration. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /{scope}/providers/Microsoft.CostManagement/dimensions`.
- The rule classified this operation as provider-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-F9681708DD55D8FC

**Operation:** [`Microsoft.CostManagement.QueryOperationGroup.usage`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L833)  
**Location:** [`specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp:833:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L833)  
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/query`  
**Diagnostic (warning, missing-provider-decorator):** Provider operations must be decorated with @providerOperation or @armResourceCollectionAction.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-provider-operation-decorator):** Only if this is genuinely provider-scoped, use `@providerOperation` or `@armResourceCollectionAction`, or a matching provider template. If it belongs to a resource, correct its resource parameter metadata and use the matching resource operation decorator/template instead. Review inherited decorators before changing the declaration. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /{scope}/providers/Microsoft.CostManagement/query`.
- The rule classified this operation as provider-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-17690EADE77C82D9

**Operation:** [`Microsoft.CostManagement.ScheduledActionsOperationGroup.checkNameAvailabilityByScope`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L1159)  
**Location:** [`specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp:1159:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L1159)  
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/checkNameAvailability`  
**Diagnostic (warning, missing-resource-decorator):** Resource POST operation must be decorated with @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /{scope}/providers/Microsoft.CostManagement/checkNameAvailability`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
