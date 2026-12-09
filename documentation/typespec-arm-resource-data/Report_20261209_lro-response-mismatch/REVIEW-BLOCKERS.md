# Findings requiring contract or rule review

These are real diagnostics from the selected rule, **not confirmed service
defects**. The reviewed guidance here takes precedence over a mechanical
final-result alignment suggestion. Do not blanket-suppress them or change shipped
responses just to enable the rule.

## Cost Management: body-bearing 200 and 204

**Operation:** `GenerateCostDetailsReportOperationGroup.createOperation`.

**Evidence:** The
[TypeSpec declaration](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L544-L584)
includes `ArmResponse<CostDetailsOperationResults>`, the corresponding accepted
LRO response, and `NoContentResponse`. The
[stable 2026-06-01 OpenAPI operation](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/stable/2026-06-01/openapi.json#L1402)
also declares both a body-bearing 200 and a bodyless 204. This is not a typo
introduced by this report.

**Interpretation:** The native rule reports `conflictingResponses`. It resolves
the operation's HTTP metadata but cannot establish a unique owning resource in
the ARM inventory. That unmatched resource correlation does not invalidate the
diagnostic or justify inventing a resource association.

**Suggested resolution:** Ask the service owner which initial and final responses
are supported. If one response was mistakenly specified, correct only that
contract after compatibility review. If both responses are intentional, resolve
the rule/policy applicability before rollout; do not delete the 200 payload or
204 outcome automatically. A rule change or an explicitly approved legacy-policy
decision may be required. No such decision or suppression is made here.

[Raw diagnostic and suggested remediation](../../../specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/Report_20261209_lro-response-mismatch/README.md)

## Device Registry: rich polling result with a no-content response

**Operation:** `Groups.refreshMembers`.

**Evidence:** The
[result model](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L89-L113)
extends `ArmOperationStatus` and adds member counts and refresh timing.
`RefreshMembersLroHeaders` explicitly sets `FinalResult =
RefreshGroupMembersResult`. The
[operation](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L133-L140)
uses `@useFinalStateVia("azure-async-operation")` and
`ArmResourceActionNoContentAsync`; its existing response-code suppression explains
that a 204 final response is intentional.

**Interpretation:** The rule expects `void` for the 204 pattern and reports the
configured typed final result. The source also contains an intentional richer
polling model. The report alone does not establish whether the SDK should expose
that status model as the operation result.

**Suggested resolution:** Confirm where the counts are returned and whether the
SDK must expose them. If only a status monitor contains them and the public
operation's result is genuinely void, correct the final-result metadata while
preserving the status-monitor schema and polling headers. If the typed result is
an intentional supported SDK contract, investigate the rule/template modeling and
API/SDK compatibility before changing it. Do not blindly replace the shared header
alias or erase the typed result merely because the mechanical suggestion says
`FinalResult = void`.

[Raw diagnostic and suggested remediation](../../../specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/Report_20261209_lro-response-mismatch/README.md)
