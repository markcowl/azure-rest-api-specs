import { sha256 } from "./report.ts";
import type {
  ChangeSafety,
  ImplementationGroup,
  ImplementationWorkItem,
  ImplementationWorklist,
  PlannedPullRequest,
  ProjectResult,
  RemediationConstruct,
} from "./types.ts";

function stableId(prefix: string, value: string): string {
  return `${prefix}-${sha256(value).slice(0, 12).toUpperCase()}`;
}

function createWorkItem(
  finding: ProjectResult["targetDiagnostics"][number],
  constructs: RemediationConstruct[],
): ImplementationWorkItem {
  const constructById = new Map(constructs.map((construct) => [construct.id, construct]));
  const constructVerification = finding.implementation.requiredConstructIds.map((id) => {
    const construct = constructById.get(id);
    if (!construct) {
      throw new Error(`Missing remediation construct evidence for ${id}.`);
    }
    return construct;
  });
  return {
    findingId: finding.findingId,
    projectRoot: finding.projectRoot,
    service: finding.service,
    resourceName: finding.resourceName,
    conflictingResources: finding.correlatedResources,
    recommendation: finding.recommendation,
    implementation: finding.implementation,
    constructsVerified: constructVerification.every((construct) => construct.available),
    constructVerification,
  };
}

function groupItems(items: ImplementationWorkItem[]): ImplementationGroup[] {
  const grouped = Map.groupBy(items, (item) => item.implementation.implementationGroupId);
  return [...grouped.entries()]
    .map(([implementationGroupId, findings]) => {
      const projectRoots = [...new Set(findings.map((finding) => finding.projectRoot))].sort();
      const services = [...new Set(findings.map((finding) => finding.service))].sort();
      const changeSafety: ChangeSafety = findings.every(
        (finding) => finding.implementation.changeSafety === "mechanical",
      )
        ? "mechanical"
        : "design-judgment";
      return {
        implementationGroupId,
        service: services.join(", "),
        projectRoots,
        groupingReason: findings[0].implementation.groupingReason,
        changeSafety,
        findings: findings.sort((left, right) => left.findingId.localeCompare(right.findingId)),
      };
    })
    .sort((left, right) => left.implementationGroupId.localeCompare(right.implementationGroupId));
}

function planPullRequests(groups: ImplementationGroup[]): PlannedPullRequest[] {
  const projectRoots = [...new Set(groups.flatMap((group) => group.projectRoots))].sort();
  const parent = new Map(projectRoots.map((projectRoot) => [projectRoot, projectRoot]));
  const find = (value: string): string => {
    const current = parent.get(value);
    if (!current || current === value) return value;
    const root = find(current);
    parent.set(value, root);
    return root;
  };
  const union = (left: string, right: string) => {
    const leftRoot = find(left);
    const rightRoot = find(right);
    if (leftRoot !== rightRoot) parent.set(rightRoot, leftRoot);
  };
  for (const group of groups) {
    const [first, ...rest] = group.projectRoots;
    for (const projectRoot of rest) union(first, projectRoot);
  }
  const components = Map.groupBy(projectRoots, (projectRoot) => find(projectRoot));
  return [...components.values()]
    .map((roots) => {
      const sortedRoots = [...roots].sort();
      const included = groups.filter((group) =>
        group.projectRoots.some((projectRoot) => sortedRoots.includes(projectRoot)),
      );
      const findingIds = [
        ...new Set(included.flatMap((group) => group.findings.map((finding) => finding.findingId))),
      ].sort();
      const services = [
        ...new Set(included.flatMap((group) => group.findings.map((finding) => finding.service))),
      ].sort();
      return {
        planId: stableId("PR", sortedRoots.join("\0")),
        service: services.join(", "),
        projectRoots: sortedRoots,
        implementationGroupIds: included.map((group) => group.implementationGroupId).sort(),
        findingIds,
        rationale:
          sortedRoots.length === 1
            ? "One independently reviewable PR for this TypeSpec project."
            : "These projects share a declaration used by the same implementation group and should be changed together.",
      };
    })
    .sort((left, right) => left.planId.localeCompare(right.planId));
}

export function createImplementationWorklist(
  projects: ProjectResult[],
  sourceSha: string,
  reportId: string,
  constructs: RemediationConstruct[],
): ImplementationWorklist {
  const items = projects.flatMap((project) =>
    project.targetDiagnostics.map((finding) => createWorkItem(finding, constructs)),
  );
  const implementationGroups = groupItems(items);
  return {
    schemaVersion: 1,
    repository: "Azure/azure-rest-api-specs",
    sourceSha,
    reportId,
    constructCatalog: constructs,
    implementationGroups,
    plannedPullRequests: planPullRequests(implementationGroups),
  };
}

export function implementationWorklistJson(worklist: ImplementationWorklist): string {
  return `${JSON.stringify(worklist, null, 2)}\n`;
}
