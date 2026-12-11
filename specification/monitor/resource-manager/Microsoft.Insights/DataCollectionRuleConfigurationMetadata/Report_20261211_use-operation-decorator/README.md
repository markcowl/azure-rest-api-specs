# use-operation-decorator details

- Spec: `specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-2A25E4AC5E147C1C

**Operation:** [`Microsoft.Insights.DataCollectionRuleConfigurationMetadata.fetch`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata/main.tsp#L44)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata/main.tsp:44:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata/main.tsp#L44)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Insights/locations/{location}/fetchDataCollectionRuleConfigurationMetadata`  
**Diagnostic (warning, missing-resource-decorator):** Resource POST operation must be decorated with @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Insights/locations/{location}/fetchDataCollectionRuleConfigurationMetadata`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
