# use-operation-decorator details

- Spec: `specification/batch/resource-manager/Microsoft.Batch/Batch`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-92DEF296894185F4

**Operation:** [`Microsoft.Batch.NetworkSecurityPerimeterConfigurations.reconcileConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/batch/resource-manager/Microsoft.Batch/Batch/NetworkSecurityPerimeterConfiguration.tsp#L51)  
**Location:** [`specification/batch/resource-manager/Microsoft.Batch/Batch/NetworkSecurityPerimeterConfiguration.tsp:51:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/batch/resource-manager/Microsoft.Batch/Batch/NetworkSecurityPerimeterConfiguration.tsp#L51)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`  
**Diagnostic (warning, invalid-operation-type):** Resource POST operation decorator @builtInResourceOperation must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@builtInResourceOperation` to `"action"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
