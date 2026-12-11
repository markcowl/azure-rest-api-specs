# use-operation-decorator details

- Spec: `specification/datadog/resource-manager/Microsoft.Datadog/Datadog`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-29FB4EF1B199626E

**Operation:** [`Microsoft.Datadog.DatadogMonitorResources.update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L57)  
**Location:** [`specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp:57:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L57)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}`  
**Diagnostic (warning, missing-resource-decorator):** Resource PATCH operation must be decorated with @armResourceUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "update".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"update"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Datadog/monitors`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}`
  - Operations:
    - [`billingInfoGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L224) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L43) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L70) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L37) — `GET` (read)
    - [`getDefaultApplicationKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L111) — `POST` (action)
    - [`getDefaultKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L133) — `POST` (action)
    - [`latestLinkedSaaS`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L143) — `POST` (action)
    - [`linkSaaS`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L154) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L92) — `GET` (list)
    - [`listApiKeys`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L122) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L83) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L181) — `POST` (action)
    - [`listLinkedResources`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L192) — `POST` (action)
    - [`listMonitoredResources`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L203) — `POST` (action)
    - [`manageSreAgentConnectors`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L101) — `POST` (action)
    - [`refreshSetPasswordLink`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L214) — `POST` (action)
    - [`resubscribe`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L235) — `POST` (action)
    - [`setDefaultKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L169) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L52) — `PATCH` (createOrUpdate)

### UOD-5052B2C83B296DBB

**Operation:** [`Microsoft.Datadog.MonitoredSubscriptions.update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L59)  
**Location:** [`specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp:59:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L59)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/monitoredSubscriptions/{configurationName}`  
**Diagnostic (warning, missing-resource-decorator):** Resource PATCH operation must be decorated with @armResourceUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "update".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"update"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/monitoredSubscriptions/{configurationName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Datadog/monitors/monitoredSubscriptions`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/monitoredSubscriptions/{configurationName}`
  - Operations:
    - [`createorUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L36) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L69) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L30) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L82) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L54) — `PATCH` (createOrUpdate)

### UOD-45137CA08810CB22

**Operation:** [`Microsoft.Datadog.MarketplaceAgreementsOperationGroup.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/routes.tsp#L38)  
**Location:** [`specification/datadog/resource-manager/Microsoft.Datadog/Datadog/routes.tsp:38:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/routes.tsp#L38)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/providers/Microsoft.Datadog/agreements/default`  
**Diagnostic (warning, invalid-provider-verb):** Provider PUT operation must use GET or POST.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-provider-operation-verb):** Confirm provider scope and the intended wire contract. A provider operation must use GET or POST; do not change the HTTP verb merely to silence the rule. If the reported `PUT` operation is resource-scoped, correct its classification and use the matching resource decorator/template. Otherwise review the provider API design. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/providers/Microsoft.Datadog/agreements/default`.
- The rule classified this operation as provider-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
