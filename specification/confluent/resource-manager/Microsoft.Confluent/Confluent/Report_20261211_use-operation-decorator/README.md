# use-operation-decorator details

- Spec: `specification/confluent/resource-manager/Microsoft.Confluent/Confluent`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-DE15DC9D719AB48C

**Operation:** [`Microsoft.Confluent.MarketplaceAgreementsOperationGroup.create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L39)  
**Location:** [`specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp:39:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L39)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/providers/Microsoft.Confluent/agreements/default`  
**Diagnostic (warning, invalid-provider-verb):** Provider PUT operation must use GET or POST.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-provider-operation-verb):** Confirm provider scope and the intended wire contract. A provider operation must use GET or POST; do not change the HTTP verb merely to silence the rule. If the reported `PUT` operation is resource-scoped, correct its classification and use the matching resource decorator/template. Otherwise review the provider API design. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/providers/Microsoft.Confluent/agreements/default`.
- The rule classified this operation as provider-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
