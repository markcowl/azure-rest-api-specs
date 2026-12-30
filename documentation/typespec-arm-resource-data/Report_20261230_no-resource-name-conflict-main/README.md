# no-resource-name-conflict report

## Source, rule, and tool metadata

- Repository: `Azure/azure-rest-api-specs`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Source timestamp: `2026-12-30T10:31:29+08:00`
- Generation timestamp: `2026-12-30T03:15:23.977Z`
- Report ID: `Report_20261230_no-resource-name-conflict-main`
- Source lock SHA-256: `184f49adab2ea4cd1561b0b765eb99a8f6f15d0e2a2adfb1ec9fb8a9e5c1ca0c`
- Report-branch lock SHA-256: `d03bb001b4e565438b27c05268dbcc8ad0ead6e90b918c6544eace525738e5c6`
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

The installed rule emitted 57 diagnostics, retained as 57 deduplicated findings across 21 affected projects and 42 project-qualified logical resource names.

Correlation matched 57 findings, partially matched 0, and left 0 unmatched.

## Coverage

- Discovered projects: 381
- Attempted projects: 372
- Succeeded with findings: 21
- Succeeded clean: 306
- Zero-resource: 45
- Failed compilation or analysis: 0
- Timed out: 0
- Skipped client-only: 9
- Blocked because the installed toolchain lacks the rule: 0
- Discovered projects not included in this report: 0
- Validation inventory projects missing from report discovery: 0
- Resolved resources: 2914
- Resolved operations: 13898
- Correlated resource records: 100

Validation inventory found 626 total TypeSpec projects and 381 ARM projects; Git-backed report discovery found 381.

The configured ARM validation inventory and the Git-backed report inventory match.

## Affected specs

### `specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement`

- `ApiManagementGroup` (NRNC-BCCE12187908) — 2 resolved resources; [spec details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-bcce12187908)
- `ServiceWorkspaceGroup` (NRNC-AF9B188EF525) — 2 resolved resources; [spec details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-af9b188ef525)
- `ServiceWorkspaceNotification` (NRNC-EF9B51299389) — 3 resolved resources; [spec details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-ef9b51299389)
- `ServiceWorkspaceNotification` (NRNC-B3DA9F7769E9) — 3 resolved resources; [spec details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-b3da9f7769e9)
- `ApiManagementProduct` (NRNC-71BC249C5F73) — 3 resolved resources; [spec details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-71bc249c5f73)
- `ApiManagementProduct` (NRNC-FD5EFDAD9020) — 3 resolved resources; [spec details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-fd5efdad9020)

### `specification/app/resource-manager/Microsoft.App/ContainerApps`

- `ContainerAppLabelHistory` (NRNC-B9BA76D3D136) — 2 resolved resources; [spec details](../../../specification/app/resource-manager/Microsoft.App/ContainerApps/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/app/resource-manager/Microsoft.App/ContainerApps/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-b9ba76d3d136)

### `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/DenyAssignment`

- `DenyAssignment` (NRNC-D1395B591722) — 2 resolved resources; [spec details](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/DenyAssignment/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/DenyAssignment/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-d1395b591722)

### `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment`

- `RoleAssignment` (NRNC-40D733F7C03F) — 2 resolved resources; [spec details](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-40d733f7c03f)

### `specification/automation/resource-manager/Microsoft.Automation/Automation`

- `AutomationAccount` (NRNC-DE64D948EB28) — 4 resolved resources; [spec details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-de64d948eb28)
- `AutomationAccount` (NRNC-68307085AF1B) — 4 resolved resources; [spec details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-68307085af1b)
- `AutomationAccount` (NRNC-2667E0F96139) — 4 resolved resources; [spec details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-2667e0f96139)
- `DscNode` (NRNC-410C2BDC8ADA) — 2 resolved resources; [spec details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-410c2bdc8ada)
- `Job` (NRNC-26BE2077A29D) — 2 resolved resources; [spec details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-26be2077a29d)
- `SourceControl` (NRNC-B3E04F037A8E) — 3 resolved resources; [spec details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-b3e04f037a8e)
- `SourceControl` (NRNC-71F6DD2B8FB9) — 3 resolved resources; [spec details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-71f6dd2b8fb9)

### `specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices`

- `CognitiveServicesAccount` (NRNC-CA49989EB7A4) — 2 resolved resources; [spec details](../../../specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-ca49989eb7a4)

### `specification/compute/resource-manager/Microsoft.Compute/Compute/Compute`

- `VirtualMachinesDiagnosticRunCommands` (NRNC-304BED8444ED) — 2 resolved resources; [spec details](../../../specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-304bed8444ed)
- `VirtualMachinesRunCommands` (NRNC-DFE0C5F7B988) — 2 resolved resources; [spec details](../../../specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-dfe0c5f7b988)

### `specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB`

- `ClusterResource` (NRNC-6F37822FDE8A) — 3 resolved resources; [spec details](../../../specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-6f37822fde8a)
- `ClusterResource` (NRNC-A1889D853735) — 3 resolved resources; [spec details](../../../specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-a1889d853735)

### `specification/devcenter/resource-manager/Microsoft.DevCenter/DevCenter`

- `CatalogsImageDefinitions` (NRNC-CD7DC82E78F9) — 2 resolved resources; [spec details](../../../specification/devcenter/resource-manager/Microsoft.DevCenter/DevCenter/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/devcenter/resource-manager/Microsoft.DevCenter/DevCenter/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-cd7dc82e78f9)
- `ImageDefinitionsBuilds` (NRNC-FCBEE75CB4F1) — 2 resolved resources; [spec details](../../../specification/devcenter/resource-manager/Microsoft.DevCenter/DevCenter/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/devcenter/resource-manager/Microsoft.DevCenter/DevCenter/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-fcbee75cb4f1)

### `specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory`

- `ExternalResourceApplication` (NRNC-16349D3BEC17) — 2 resolved resources; [spec details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-16349d3bec17)
- `ExternalResourceCertificate` (NRNC-47B4FA8E1671) — 2 resolved resources; [spec details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-47b4fa8e1671)
- `ExternalResourceWindowsRole` (NRNC-F86B63FDB89D) — 2 resolved resources; [spec details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-f86b63fdb89d)
- `ExternalResourceUser` (NRNC-702954012656) — 2 resolved resources; [spec details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-702954012656)
- `ExternalResourceService` (NRNC-5C6A1D07EAF4) — 2 resolved resources; [spec details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-5c6a1d07eaf4)
- `ExternalResourceGroup` (NRNC-18E59C389215) — 2 resolved resources; [spec details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-18e59c389215)
- `ExternalResourceDeviceInfo` (NRNC-C5BAEC959571) — 2 resolved resources; [spec details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-c5baec959571)
- `ExternalResourceFirmwareResource` (NRNC-5360F1BC2BD5) — 2 resolved resources; [spec details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Inventory/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-5360f1bc2bd5)

### `specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight`

- `Application` (NRNC-B6889DC3902D) — 2 resolved resources; [spec details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-b6889dc3902d)
- `Cluster` (NRNC-AC5F337D4404) — 7 resolved resources; [spec details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-ac5f337d4404)
- `Cluster` (NRNC-0BB96E485E8D) — 7 resolved resources; [spec details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-0bb96e485e8d)
- `Cluster` (NRNC-90D480201314) — 7 resolved resources; [spec details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-90d480201314)
- `Cluster` (NRNC-CFB0D67FDBF0) — 7 resolved resources; [spec details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-cfb0d67fdbf0)
- `Cluster` (NRNC-6B7E3A3EE1D4) — 7 resolved resources; [spec details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-6b7e3a3ee1d4)

### `specification/iothub/resource-manager/Microsoft.Devices/IoTHub`

- `IotHubDescription` (NRNC-AFFCD9805E83) — 2 resolved resources; [spec details](../../../specification/iothub/resource-manager/Microsoft.Devices/IoTHub/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/iothub/resource-manager/Microsoft.Devices/IoTHub/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-affcd9805e83)

### `specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault`

- `KeysVersions` (NRNC-2F73957960E0) — 2 resolved resources; [spec details](../../../specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-2f73957960e0)

### `specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products`

- `ProductSingle` (NRNC-E9B3152DBB0C) — 4 resolved resources; [spec details](../../../specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-e9b3152dbb0c)
- `ProductSingle` (NRNC-28186CD31852) — 4 resolved resources; [spec details](../../../specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-28186cd31852)
- `ProductSingle` (NRNC-6DCD2E0CCDC7) — 4 resolved resources; [spec details](../../../specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-6dcd2e0ccdc7)

### `specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus`

- `Sku` (NRNC-F046603454E1) — 2 resolved resources; [spec details](../../../specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-f046603454e1)

### `specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi`

- `PolicyAttestation` (NRNC-62D402899987) — 3 resolved resources; [spec details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-62d402899987)
- `PolicyAttestation` (NRNC-923151AD0B18) — 3 resolved resources; [spec details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-923151ad0b18)
- `PolicyRemediation` (NRNC-836C68F3BC81) — 4 resolved resources; [spec details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-836c68f3bc81)
- `PolicyRemediation` (NRNC-F68EC7E0B51F) — 4 resolved resources; [spec details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-f68ec7e0b51f)
- `PolicyRemediation` (NRNC-480F026D2F06) — 4 resolved resources; [spec details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-480f026d2f06)

### `specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery`

- `SiteRecoveryReplicationProtectionClusterResource` (NRNC-F310EE6A6C27) — 2 resolved resources; [spec details](../../../specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-f310ee6a6c27)

### `specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI`

- `LocationsAlerts` (NRNC-181E1E42E510) — 2 resolved resources; [spec details](../../../specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-181e1e42e510)

### `specification/security/resource-manager/Microsoft.Security/Security/TasksAPI`

- `LocationsTasks` (NRNC-99F8C886B464) — 2 resolved resources; [spec details](../../../specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-99f8c886b464)

### `specification/sql/resource-manager/Microsoft.Sql/SQL`

- `ManagedBackupShortTermRetentionPolicy` (NRNC-7B416D50E18C) — 2 resolved resources; [spec details](../../../specification/sql/resource-manager/Microsoft.Sql/SQL/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/sql/resource-manager/Microsoft.Sql/SQL/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-7b416d50e18c)

### `specification/support/resource-manager/Microsoft.Support/Support`

- `SupportTicketsChatTranscripts` (NRNC-9C9A815AD9F6) — 2 resolved resources; [spec details](../../../specification/support/resource-manager/Microsoft.Support/Support/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/support/resource-manager/Microsoft.Support/Support/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-9c9a815ad9f6)
- `SupportTicketsCommunications` (NRNC-B7E92876F475) — 2 resolved resources; [spec details](../../../specification/support/resource-manager/Microsoft.Support/Support/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/support/resource-manager/Microsoft.Support/Support/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-b7e92876f475)
- `FileWorkspacesFiles` (NRNC-4BB1800F4C2B) — 2 resolved resources; [spec details](../../../specification/support/resource-manager/Microsoft.Support/Support/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/support/resource-manager/Microsoft.Support/Support/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-4bb1800f4c2b)
- `FileWorkspaces` (NRNC-5635EB591719) — 2 resolved resources; [spec details](../../../specification/support/resource-manager/Microsoft.Support/Support/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/support/resource-manager/Microsoft.Support/Support/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-5635eb591719)
- `SupportTickets` (NRNC-F07F90E864A3) — 2 resolved resources; [spec details](../../../specification/support/resource-manager/Microsoft.Support/Support/Report_20261230_no-resource-name-conflict-main/README.md) · [conflict details](../../../specification/support/resource-manager/Microsoft.Support/Support/Report_20261230_no-resource-name-conflict-main/README.md#nrnc-f07f90e864a3)

## Unmatched or partially matched diagnostics

- None

## Failed and timed-out projects

- None

## Zero-resource projects

- [`specification/aiinfraoptimization/resource-manager/Microsoft.AIInfraOptimization/AIInfraOptimization`](../../../specification/aiinfraoptimization/resource-manager/Microsoft.AIInfraOptimization/AIInfraOptimization/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/AlertRuleRecommendations`](../../../specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/AlertRuleRecommendations/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule`](../../../specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/DeletedWorkbookApi`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/DeletedWorkbookApi/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/LiveTokenApi`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/LiveTokenApi/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestLocation`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestLocation/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkBookOperations`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WorkBookOperations/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ClassicAdmin`](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ClassicAdmin/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess`](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations`](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/carbon/resource-manager/Microsoft.Carbon/Carbon`](../../../specification/carbon/resource-manager/Microsoft.Carbon/Carbon/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/commerce/resource-manager/Microsoft.Commerce/Commerce`](../../../specification/commerce/resource-manager/Microsoft.Commerce/Commerce/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeSku`](../../../specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeSku/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/cost-management/resource-manager/Microsoft.CostManagement/PriceEstimation`](../../../specification/cost-management/resource-manager/Microsoft.CostManagement/PriceEstimation/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/edge/resource-manager/Microsoft.Edge/edge`](../../../specification/edge/resource-manager/Microsoft.Edge/edge/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor`](../../../specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/gcpconnector/resource-manager/Microsoft.GcpConnector/GcpConnector`](../../../specification/gcpconnector/resource-manager/Microsoft.GcpConnector/GcpConnector/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments`](../../../specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/operations`](../../../specification/kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/operations/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Reviews`](../../../specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Reviews/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata`](../../../specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogsApi`](../../../specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogsApi/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/monitor/resource-manager/Microsoft.Insights/Insights/AlertRulesIncidentsApi`](../../../specification/monitor/resource-manager/Microsoft.Insights/Insights/AlertRulesIncidentsApi/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricBaselinesApi`](../../../specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricBaselinesApi/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricsApi`](../../../specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricsApi/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi`](../../../specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi`](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/portalservices/resource-manager/Microsoft.PortalServices/extensions`](../../../specification/portalservices/resource-manager/Microsoft.PortalServices/extensions/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/purviewpolicy/resource-manager/Microsoft.Purview/PurviewPolicy`](../../../specification/purviewpolicy/resource-manager/Microsoft.Purview/PurviewPolicy/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceChanges`](../../../specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceChanges/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceGraphApi`](../../../specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceGraphApi/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceHistory`](../../../specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceHistory/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/resources/resource-manager/Microsoft.Resources/bicep`](../../../specification/resources/resource-manager/Microsoft.Resources/bicep/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/resources/resource-manager/Microsoft.Resources/resourceValidator`](../../../specification/resources/resource-manager/Microsoft.Resources/resourceValidator/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/resources/resource-manager/Microsoft.Resources/subscriptions`](../../../specification/resources/resource-manager/Microsoft.Resources/subscriptions/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI`](../../../specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/security/resource-manager/Microsoft.Security/Security/OperationsAPI`](../../../specification/security/resource-manager/Microsoft.Security/Security/OperationsAPI/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/solutions/resource-manager/Microsoft.Solutions/Solutions`](../../../specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/terraform/resource-manager/Microsoft.AzureTerraform/AzureTerraform`](../../../specification/terraform/resource-manager/Microsoft.AzureTerraform/AzureTerraform/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`
- [`specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager`](../../../specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Report_20261230_no-resource-name-conflict-main/status.json) - `zero-resource`

## Skipped client-only projects

- [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights`](../../../specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Report_20261230_no-resource-name-conflict-main/status.json) - `skipped-client-only`
- [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization`](../../../specification/authorization/resource-manager/Microsoft.Authorization/Authorization/Report_20261230_no-resource-name-conflict-main/status.json) - `skipped-client-only`
- [`specification/compute/resource-manager/Microsoft.Compute/Compute`](../../../specification/compute/resource-manager/Microsoft.Compute/Compute/Report_20261230_no-resource-name-conflict-main/status.json) - `skipped-client-only`
- [`specification/monitor/resource-manager/Microsoft.Insights/Insights`](../../../specification/monitor/resource-manager/Microsoft.Insights/Insights/Report_20261230_no-resource-name-conflict-main/status.json) - `skipped-client-only`
- [`specification/networksecurity/resource-manager/Microsoft.NetworkSecurity`](../../../specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/Report_20261230_no-resource-name-conflict-main/status.json) - `skipped-client-only`
- [`specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights`](../../../specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/Report_20261230_no-resource-name-conflict-main/status.json) - `skipped-client-only`
- [`specification/reservations/resource-manager/Microsoft.Capacity/Reservations`](../../../specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Report_20261230_no-resource-name-conflict-main/status.json) - `skipped-client-only`
- [`specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph`](../../../specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/Report_20261230_no-resource-name-conflict-main/status.json) - `skipped-client-only`
- [`specification/security/resource-manager/Microsoft.Security/Security`](../../../specification/security/resource-manager/Microsoft.Security/Security/Report_20261230_no-resource-name-conflict-main/status.json) - `skipped-client-only`

## Machine-readable report

- [Manifest](manifest.json)

## Reproduction

```powershell
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --root . --source-ref 8d01d9039a4cdac41a988fadce162e867e461248 --source-repository Azure/azure-rest-api-specs --tool-source-commit 991895ea98ad3281594fbdb3ac298571ef55f151 --report-directory Report_20261230_no-resource-name-conflict-main --rule @azure-tools/typespec-azure-resource-manager/no-resource-name-conflict --timeout 300 --concurrency 4 --resume
```

## Limitations

Coverage is incomplete: 0 failed, 0 timed out, 9 client-only, 0 blocked, 0 discovered but not included, and 0 validation-inventory projects not discovered were not successfully assessed. They are not classified as clean.

Recommendations are derived from the resolved resources, associated operations, HTTP verbs, and linked TypeSpec declarations. A recommendation is explicitly marked indeterminate when that evidence does not establish one safe remediation.

The generation timestamp is the only intentionally time-varying field in a rerun at the same source, lockfile, tool source, and installed package versions.
