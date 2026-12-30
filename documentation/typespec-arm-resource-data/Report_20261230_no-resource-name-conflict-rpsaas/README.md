# no-resource-name-conflict report

## Source, rule, and tool metadata

- Repository: `Azure/azure-rest-api-specs-pr`
- Source commit: `64f63169796b004ff32d546e12649097967dc565`
- Source timestamp: `2026-12-29T10:42:52-08:00`
- Generation timestamp: `2026-12-30T03:15:15.361Z`
- Report ID: `Report_20261230_no-resource-name-conflict-rpsaas`
- Source lock SHA-256: `3d022e618f2c345beae770e9dfbc45bdf84be22faed6e1ca3526499aff6d1873`
- Report-branch lock SHA-256: `b514085ce65ffdd418fcaf2f1f55acbe8de0cce3c8821b7dbbb38d15afe3920f`
- Report tool: `@azure-tools/typespec-arm-resource-data-report@1.8.0`
- Report tool reference commit: `3ba9641a2e33328c2a7154b62d73080405c0ea3c`
- Report tool source ref: `991895ea98ad3281594fbdb3ac298571ef55f151` (uncommitted tool changes are represented by the source hash)
- Report tool source SHA-256: `9c97a52484e7b8bd222d7bdeccf4cd57a56fc8931c781618d8fe7c94867153b1`
- Node.js: `v26.13.0`
- pnpm: `12.26.0`
- TypeSpec compiler: `@typespec/compiler@1.19.0`
- ARM library: `@azure-tools/typespec-azure-resource-manager@0.75.1`
- Ruleset: `@azure-tools/typespec-azure-rulesets@0.75.1`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Rule documentation: https://azure.github.io/typespec-azure/docs/libraries/azure-resource-manager/rules/no-resource-name-conflict
- Rule severity: `warning`
- Enabled by the installed ARM `all` ruleset: `true`
- Rule behavior verification commit: `6a4865808cd7429cdb1ae1758ecc6b24212f89c9`
- Selected rule source commit: `6a4865808cd7429cdb1ae1758ecc6b24212f89c9` (rule-baseline)
- Operation correlation mode: `logical-name-and-path`
- Linter execution: `selected-rule-only`; configured ruleset validated without running its other rules.
- ARM package provenance: not supplied; installed package version is recorded, but its source commit and artifact bytes are not independently verified.

## Executive summary

The installed rule emitted 9 diagnostics, retained as 9 deduplicated findings across 3 affected projects and 5 project-qualified logical resource names.

Correlation matched 9 findings, partially matched 0, and left 0 unmatched.

## Coverage

- Discovered projects: 202
- Attempted projects: 201
- Succeeded with findings: 3
- Succeeded clean: 182
- Zero-resource: 15
- Failed compilation or analysis: 1
- Timed out: 0
- Skipped client-only: 1
- Blocked because the installed toolchain lacks the rule: 0
- Discovered projects not included in this report: 0
- Validation inventory projects missing from report discovery: 0
- Resolved resources: 1001
- Resolved operations: 5103
- Correlated resource records: 14

Validation inventory found 499 total TypeSpec projects and 202 ARM projects; Git-backed report discovery found 202.

The configured ARM validation inventory and the Git-backed report inventory match.

## Affected specs

### `specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices`

- `CognitiveServicesAccount` (NRNC-CA49989EB7A4) — 2 resolved resources; [spec details](../../../specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Report_20261230_no-resource-name-conflict-rpsaas/README.md) · [conflict details](../../../specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Report_20261230_no-resource-name-conflict-rpsaas/README.md#nrnc-ca49989eb7a4)

### `specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance`

- `ApplyUpdate` (NRNC-2E99435B7C92) — 3 resolved resources; [spec details](../../../specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/Report_20261230_no-resource-name-conflict-rpsaas/README.md) · [conflict details](../../../specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/Report_20261230_no-resource-name-conflict-rpsaas/README.md#nrnc-2e99435b7c92)
- `ApplyUpdate` (NRNC-074B9D98E2E0) — 3 resolved resources; [spec details](../../../specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/Report_20261230_no-resource-name-conflict-rpsaas/README.md) · [conflict details](../../../specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/Report_20261230_no-resource-name-conflict-rpsaas/README.md#nrnc-074b9d98e2e0)
- `ConfigurationAssignment` (NRNC-7D40CFCC667A) — 2 resolved resources; [spec details](../../../specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/Report_20261230_no-resource-name-conflict-rpsaas/README.md) · [conflict details](../../../specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/Report_20261230_no-resource-name-conflict-rpsaas/README.md#nrnc-7d40cfcc667a)

### `specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi`

- `PolicyAttestation` (NRNC-62D402899987) — 3 resolved resources; [spec details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-rpsaas/README.md) · [conflict details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-rpsaas/README.md#nrnc-62d402899987)
- `PolicyAttestation` (NRNC-923151AD0B18) — 3 resolved resources; [spec details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-rpsaas/README.md) · [conflict details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-rpsaas/README.md#nrnc-923151ad0b18)
- `PolicyRemediation` (NRNC-836C68F3BC81) — 4 resolved resources; [spec details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-rpsaas/README.md) · [conflict details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-rpsaas/README.md#nrnc-836c68f3bc81)
- `PolicyRemediation` (NRNC-F68EC7E0B51F) — 4 resolved resources; [spec details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-rpsaas/README.md) · [conflict details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-rpsaas/README.md#nrnc-f68ec7e0b51f)
- `PolicyRemediation` (NRNC-480F026D2F06) — 4 resolved resources; [spec details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-rpsaas/README.md) · [conflict details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-rpsaas/README.md#nrnc-480f026d2f06)

## Unmatched or partially matched diagnostics

- None

## Failed and timed-out projects

- [`specification/managedsc/resource-manager/Microsoft.ManagedStorageClass/cadl`](../../../specification/managedsc/resource-manager/Microsoft.ManagedStorageClass/cadl/Report_20261230_no-resource-name-conflict-rpsaas/errors.md) - `failed-compilation`

## Zero-resource projects

- [`specification/aiinfraoptimization/resource-manager/Microsoft.AIInfraOptimization/AIInfraOptimization`](../../../specification/aiinfraoptimization/resource-manager/Microsoft.AIInfraOptimization/AIInfraOptimization/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/carbon/resource-manager/Microsoft.Carbon/Carbon`](../../../specification/carbon/resource-manager/Microsoft.Carbon/Carbon/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/containervulnerabilityscanning/resource-manager/Microsoft.ContainerVulnerabilityScanning/ContainerVulnerabilityScanning`](../../../specification/containervulnerabilityscanning/resource-manager/Microsoft.ContainerVulnerabilityScanning/ContainerVulnerabilityScanning/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/edge/resource-manager/Microsoft.Edge/edge`](../../../specification/edge/resource-manager/Microsoft.Edge/edge/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/edgeoperator/resource-manager/Microsoft.EdgeOperator/ScopedAccessKeys`](../../../specification/edgeoperator/resource-manager/Microsoft.EdgeOperator/ScopedAccessKeys/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/facilitymanagerinventory/resource-manager/Microsoft.FacilityManagerInventory/FacilityManagerInventory`](../../../specification/facilitymanagerinventory/resource-manager/Microsoft.FacilityManagerInventory/FacilityManagerInventory/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/monitor/resource-manager/Microsoft.Monitor/SliSignalPreview`](../../../specification/monitor/resource-manager/Microsoft.Monitor/SliSignalPreview/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/partnerprocurement/resource-manager/Microsoft.PartnerProcurement/PartnerProcurement`](../../../specification/partnerprocurement/resource-manager/Microsoft.PartnerProcurement/PartnerProcurement/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi`](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/portalservices/resource-manager/Microsoft.PortalServices/azurecoreexperiencesassistant`](../../../specification/portalservices/resource-manager/Microsoft.PortalServices/azurecoreexperiencesassistant/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/powerplatformusage/resource-manager/Microsoft.PowerPlatformUsage/PowerPlatformUsage`](../../../specification/powerplatformusage/resource-manager/Microsoft.PowerPlatformUsage/PowerPlatformUsage/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/securityscanningservice/resource-manager/Microsoft.SecurityScanningService/SecurityScanningService`](../../../specification/securityscanningservice/resource-manager/Microsoft.SecurityScanningService/SecurityScanningService/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/solutions/resource-manager/Microsoft.Solutions/Solutions`](../../../specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/terraform/resource-manager/Microsoft.AzureTerraform/AzureTerraform`](../../../specification/terraform/resource-manager/Microsoft.AzureTerraform/AzureTerraform/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`
- [`specification/udi/resource-manager/Microsoft.Udi/Udi`](../../../specification/udi/resource-manager/Microsoft.Udi/Udi/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `zero-resource`

## Skipped client-only projects

- [`specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights`](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/Report_20261230_no-resource-name-conflict-rpsaas/status.json) - `skipped-client-only`

## Machine-readable report

- [Manifest](manifest.json)

## Reproduction

```powershell
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --root . --source-ref 64f63169796b004ff32d546e12649097967dc565 --source-repository Azure/azure-rest-api-specs-pr --tool-source-commit 991895ea98ad3281594fbdb3ac298571ef55f151 --report-directory Report_20261230_no-resource-name-conflict-rpsaas --rule @azure-tools/typespec-azure-resource-manager/no-resource-name-conflict --timeout 300 --concurrency 4 --resume
```

## Limitations

Coverage is incomplete: 1 failed, 0 timed out, 1 client-only, 0 blocked, 0 discovered but not included, and 0 validation-inventory projects not discovered were not successfully assessed. They are not classified as clean.

Recommendations are derived from the resolved resources, associated operations, HTTP verbs, and linked TypeSpec declarations. A recommendation is explicitly marked indeterminate when that evidence does not establish one safe remediation.

The generation timestamp is the only intentionally time-varying field in a rerun at the same source, lockfile, tool source, and installed package versions.
