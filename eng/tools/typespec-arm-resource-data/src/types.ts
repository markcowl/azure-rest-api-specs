import type { BicepParity } from "./bicep-parity.ts";

export const defaultSourceRepository = "Azure/azure-rest-api-specs";
export const targetRuleCode =
  "@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict";
export const targetRuleShortName = "no-resource-name-conflict";
export const targetRuleDocumentationUrl =
  "https://azure.github.io/typespec-azure/docs/libraries/azure-resource-manager/rules/no-resource-name-conflict/";
export const providerOrResourceRuleCode =
  "@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation";
export const useOperationDecoratorRuleCode =
  "@azure-tools/typespec-azure-resource-manager/use-operation-decorator";
export const modelAsResourceRuleCode =
  "@azure-tools/typespec-azure-resource-manager/model-as-resource";
export const modelAsResourceRuleBehaviorCommit = "8f13ba0f2f041734e0ed527b6f29f57b604a9272";
export const actionAttachmentRuleCode =
  "@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment";
export const useOperationDecoratorRuleBehaviorCommit = "a679959957692c8dcd7244e9ee177b2fcd9c8603";
export const referenceToolCommit = "3ba9641a2e33328c2a7154b62d73080405c0ea3c";
export const verifiedRuleBehaviorCommit = "6a4865808cd7429cdb1ae1758ecc6b24212f89c9";
export const providerOrResourceRuleBehaviorCommit = "7258d2c4b20b3213437edb14b42803dd32398a11";

export type RuleCode =
  | typeof targetRuleCode
  | typeof providerOrResourceRuleCode
  | typeof useOperationDecoratorRuleCode
  | typeof modelAsResourceRuleCode
  | typeof actionAttachmentRuleCode;
export type OperationCorrelationMode = "logical-name-and-path" | "semantic-operation-identity";

export interface RuleDefinition {
  code: RuleCode;
  shortName: string;
  documentationUrl: string;
  verifiedBehaviorCommit: string;
  operationCorrelationMode: OperationCorrelationMode;
}

const ruleDefinitions: RuleDefinition[] = [
  {
    code: modelAsResourceRuleCode,
    shortName: "model-as-resource",
    documentationUrl:
      "https://azure.github.io/typespec-azure/docs/libraries/azure-resource-manager/rules/model-as-resource/",
    verifiedBehaviorCommit: modelAsResourceRuleBehaviorCommit,
    operationCorrelationMode: "semantic-operation-identity",
  },
  {
    code: targetRuleCode,
    shortName: targetRuleShortName,
    documentationUrl: targetRuleDocumentationUrl,
    verifiedBehaviorCommit: verifiedRuleBehaviorCommit,
    operationCorrelationMode: "logical-name-and-path",
  },
  {
    code: useOperationDecoratorRuleCode,
    shortName: "use-operation-decorator",
    documentationUrl:
      "https://azure.github.io/typespec-azure/docs/libraries/azure-resource-manager/rules/use-operation-decorator/",
    verifiedBehaviorCommit: useOperationDecoratorRuleBehaviorCommit,
    operationCorrelationMode: "semantic-operation-identity",
  },
  {
    code: providerOrResourceRuleCode,
    shortName: "provider-or-resource-operation",
    documentationUrl:
      "https://azure.github.io/typespec-azure/docs/libraries/azure-resource-manager/rules/provider-or-resource-operation/",
    verifiedBehaviorCommit: providerOrResourceRuleBehaviorCommit,
    operationCorrelationMode: "semantic-operation-identity",
  },
  {
    code: actionAttachmentRuleCode,
    shortName: "arm-resource-action-attachment",
    documentationUrl:
      "https://azure.github.io/typespec-azure/docs/libraries/azure-resource-manager/rules/arm-resource-action-attachment/",
    verifiedBehaviorCommit: "",
    operationCorrelationMode: "semantic-operation-identity",
  },
];

export function getRuleDefinition(code = targetRuleCode): RuleDefinition {
  const rule = ruleDefinitions.find((item) => item.code === code || item.shortName === code);
  if (!rule) {
    throw new Error(
      `Unknown rule ${JSON.stringify(code)}. Supported rules: ${ruleDefinitions
        .map((item) => item.code)
        .join(", ")}.`,
    );
  }
  return rule;
}

export interface AnalysisConfiguration {
  ruleCode: RuleCode;
  ruleSourceCommit: string;
  sourceCommitEvidence:
    | "local-package-declared"
    | "pr-package-declared"
    | "user-declared"
    | "rule-baseline";
  operationCorrelationMode: OperationCorrelationMode;
  linterConfiguration: "selected-rule-only";
  configuredRulesetValidation: "without-running-rules";
}

export type ProjectClassification = "main-bearing" | "client-only";
export type ProjectStatus =
  | "succeeded-findings"
  | "succeeded-clean"
  | "zero-resource"
  | "failed-compilation"
  | "failed-analysis"
  | "timed-out"
  | "skipped-client-only"
  | "blocked-rule-unavailable";
export type CorrelationState = "matched" | "partial" | "unmatched";

export interface ProjectInventory {
  service: string;
  root: string;
  tspconfig: string;
  classification: ProjectClassification;
  main: string | null;
  client: string | null;
}

export interface ResourceRow {
  resourceKey: string;
  resourceType: string;
  resourceInstancePath: string;
  resourceName: string;
  resourceDefinition: string;
  bicepResource: boolean;
  readOperation: string;
  createOrUpdateOperation: string;
  nameClash: boolean;
  nameClashAnalysis: string;
  duplicateResourceError: boolean;
  duplicateResourceErrorAnalysis: string;
}

export interface OperationRow {
  operationKey: string;
  operationName: string;
  operationVerb: string;
  operationPath: string;
  operationKind: string;
  operationDefinition: string;
  operationQualifiedName?: string;
  operationColumn?: number;
  resourceKey: string;
  resourceType: string;
  resourceInstancePath: string;
  resourceName: string;
}

export interface DiagnosticSummary {
  errors: number;
  warnings: number;
  total: number;
}

export interface DuplicateResourceErrorResource {
  resourceName: string;
  resourceType: string;
  sourceUrl: string;
}

export interface DuplicateResourceErrorGroup {
  normalizedInstancePath: string;
  resources: DuplicateResourceErrorResource[];
}

export type NameClashClassification = "case-only" | "genuine";

export interface NameClashResource {
  resourceType: string;
  resourceInstancePath: string;
  sourceUrl: string;
}

export interface NameClashGroup {
  resourceName: string;
  classification: NameClashClassification;
  resources: NameClashResource[];
}

export interface CorrelatedResource {
  resourceKey: string;
  resourceType: string;
  resourceInstancePath: string;
  resourceName: string;
  resourceDefinition: string;
  authoredSource: string;
  operations: OperationRow[];
}

export type RecommendationKind =
  | "add-template-resource-name"
  | "override-operation-resource-name"
  | "refactor-resource-interface"
  | "group-operations"
  | "review-operation-classification"
  | "associate-resource-operation"
  | "register-resource-model"
  | "resolve-mixed-registration"
  | "correct-resource-operation-decorator"
  | "review-provider-operation-decorator"
  | "review-provider-operation-verb"
  | "correct-generic-operation-type"
  | "reattach-resource-action"
  | "indeterminate";

export interface FindingRecommendation {
  kind: RecommendationKind;
  text: string;
  evidence: string[];
}

export interface TriggerOperation {
  name: string;
  verb: string;
  kind: string;
  definition: string;
  templateName?: string;
  interfaceName?: string;
  interfaceDefinition?: string;
}

export interface DiagnosticOperation {
  name: string;
  qualifiedName: string;
  interfaceName?: string;
  verb?: string;
  path?: string;
  httpResolutionError?: string;
  httpDiagnostics?: { code: string; severity: string; message: string }[];
}

export type OperationDiagnosticVariant =
  | "unclassified"
  | "missing-resource"
  | "unregistered-resource"
  | "mixed-registration"
  | "missing-resource-decorator"
  | "missing-provider-decorator"
  | "invalid-provider-verb"
  | "invalid-operation-type"
  | "model-as-resource"
  | "ancestor-resource-action"
  | "unexpected-message";

export interface OperationDiagnosticDetails {
  inferredOperationKind?: string;
  referencedModelName?: string;
  diagnosticVerb?: string;
  requiredDecorators?: string[];
  allowedOperationTypes?: string[];
  operationDecorator?: string;
  recommendedDecorator?: string;
  inferredOperationScope?: "resource" | "provider";
  actionResourceSegment?: string;
}

export interface ParsedOperationDiagnostic extends OperationDiagnosticDetails {
  variant: OperationDiagnosticVariant;
}

export interface TargetRuleDiagnostic extends OperationDiagnosticDetails {
  findingId: string;
  code: string;
  severity: string;
  message: string;
  sourceFile: string;
  line: number;
  column: number;
  sourceUrl: string;
  projectRoot: string;
  entrypoint: string;
  service: string;
  resourceName: string;
  conflictingInstancePaths: string[];
  correlationState: CorrelationState;
  correlatedResources: CorrelatedResource[];
  correlationReason?: string;
  triggerOperation?: TriggerOperation;
  operation?: DiagnosticOperation;
  diagnosticVariant?: OperationDiagnosticVariant;
  recommendation: FindingRecommendation;
  suggestedFix: string;
}

export interface OutputHashes {
  resourcesCsv?: string;
  operationsCsv?: string;
  diagnosticsJson?: string;
  readmeMd?: string;
  statusJson: string;
  errorsMd?: string;
}

export interface PublishedArmLibraryProvenance {
  packageUrl: string;
  packageVersion: string;
  packageIntegrity: string;
  packageSha256: string;
  pullRequest: number;
  prHeadSha: string;
}

export interface LocalArmLibraryProvenance {
  kind: "local-package";
  packageVersion: string;
  packageSha256: string;
  sourceCommit: string;
}

export type ArmLibraryProvenance = PublishedArmLibraryProvenance | LocalArmLibraryProvenance;

export interface ProjectResult {
  service: string;
  projectRoot: string;
  entrypoint: string | null;
  classification: ProjectClassification;
  status: ProjectStatus;
  resourceCount: number;
  operationCount: number;
  diagnosticCount: number;
  findingCount: number;
  affectedLogicalNames: string[];
  correlatedResourceCount: number;
  matchedDiagnosticCount: number;
  partialDiagnosticCount: number;
  unmatchedDiagnosticCount: number;
  targetDiagnostics: TargetRuleDiagnostic[];
  reportDirectory: string;
  sourceSha: string;
  sourceLockHash: string;
  reportLockHash: string;
  projectInputHash: string;
  toolVersion: string;
  toolSourceCommit: string;
  toolSourceHash: string;
  compilerVersion: string;
  armLibraryVersion: string;
  rulesetVersion: string;
  armLibraryProvenance?: ArmLibraryProvenance;
  analysis: AnalysisConfiguration;
  diagnostics: DiagnosticSummary;
  outputHashes: OutputHashes;
  error?: string;
}

export interface TargetRuleMetadata {
  code: string;
  shortName: string;
  documentationUrl: string;
  severity: string;
  enabledByDefault: boolean;
  installedPackage: string;
  verifiedBehaviorCommit: string;
}

export interface InventoryReconciliation {
  configuredTypeSpecProjects: number;
  configuredArmProjects: number;
  discoveredArmProjects: number;
  missingFromReportInventory: string[];
  reportOnlyProjects: string[];
  explanation: string;
}

export interface Manifest {
  schemaVersion: 9;
  repository: string;
  sourceSha: string;
  sourceTimestamp: string;
  generationTimestamp: string;
  reportId: string;
  sourceLockHash: string;
  reportLockHash: string;
  customTool: {
    packageName: string;
    packageVersion: string;
    referenceCommit: string;
    sourceCommit: string;
    sourceHash: string;
  };
  nodeVersion: string;
  pnpmVersion: string;
  compilerVersion: string;
  armLibraryVersion: string;
  rulesetVersion: string;
  armLibraryProvenance?: ArmLibraryProvenance;
  analysis: AnalysisConfiguration;
  targetRule: TargetRuleMetadata;
  reportDirectory: string;
  inventory: InventoryReconciliation;
  summary: ManifestSummary;
  aggregateOutputHashes: {
    readmeMd: string;
  };
  bicepParity?: BicepParity;
  projects: ProjectResult[];
}

export interface ManifestSummary {
  discovered: number;
  attempted: number;
  succeeded: number;
  succeededWithFindings: number;
  clean: number;
  affected: number;
  zeroResource: number;
  failed: number;
  timedOut: number;
  skipped: number;
  blocked: number;
  resources: number;
  operations: number;
  diagnostics: number;
  findings: number;
  affectedLogicalNames: number;
  correlatedResourceRecords: number;
  matchedDiagnostics: number;
  partialDiagnostics: number;
  unmatchedDiagnostics: number;
}
