/** Bicep `ScopeType` flags from `@azure/bicep-types`. */
export const Scope = {
  None: 0,
  Tenant: 1,
  ManagementGroup: 2,
  Subscription: 4,
  ResourceGroup: 8,
  Extension: 16,
} as const;

export const AllScopes = 31;

export type ScopeDerivation =
  | { scope: number; prefix: string }
  | { scope: undefined; prefix: string; reason: string };

function segments(path: string): string[] {
  return path.split("/").filter((segment) => segment.length > 0);
}

function isParameter(segment: string): boolean {
  return segment.startsWith("{") && segment.endsWith("}");
}

/**
 * Derive a Bicep scope from the portion of an ARM path that precedes the
 * `/providers/{namespace}` boundary of the resource's own provider.
 */
export function deriveScope(path: string, providerNamespace: string): ScopeDerivation {
  const parts = segments(path);
  let boundary = -1;
  for (let index = parts.length - 2; index >= 0; index--) {
    if (
      parts[index].toLowerCase() === "providers" &&
      parts[index + 1].toLowerCase() === providerNamespace.toLowerCase()
    ) {
      boundary = index;
      break;
    }
  }
  if (boundary < 0) {
    return {
      scope: undefined,
      prefix: path,
      reason: `no /providers/${providerNamespace} segment in path`,
    };
  }
  const prefixParts = parts.slice(0, boundary);
  const prefix = `/${prefixParts.join("/")}`;
  const lower = prefixParts.map((part) => part.toLowerCase());
  if (prefixParts.length === 0) return { scope: Scope.Tenant, prefix };
  if (lower.length === 2 && lower[0] === "subscriptions") {
    return { scope: Scope.Subscription, prefix };
  }
  if (lower.length === 4 && lower[0] === "subscriptions" && lower[2] === "resourcegroups") {
    return { scope: Scope.ResourceGroup, prefix };
  }
  if (
    lower.length === 4 &&
    lower[0] === "providers" &&
    lower[1] === "microsoft.management" &&
    lower[2] === "managementgroups"
  ) {
    return { scope: Scope.ManagementGroup, prefix };
  }
  if (lower.length === 1 && isParameter(prefixParts[0])) {
    return { scope: Scope.Extension, prefix };
  }
  if (lower.includes("providers")) {
    return { scope: Scope.Extension, prefix };
  }
  return { scope: undefined, prefix, reason: `unrecognized scope prefix ${prefix}` };
}

export function scopeNames(flags: number): string {
  if (flags === 0) return "None";
  if (flags === AllScopes) return "All";
  const names: string[] = [];
  for (const [name, value] of Object.entries(Scope)) {
    if (value !== 0 && (flags & value) === value) names.push(name);
  }
  return names.join("|");
}

/**
 * Bicep presents an arbitrary-scope extension resource as `All` (31), while a
 * TypeSpec `{scope}`/`{resourceUri}` path derives `Extension`. Treat them as equal.
 */
export function normalizeScopes(flags: number): number {
  return (flags & Scope.Extension) !== 0 ? AllScopes : flags;
}

/** Parse source spec paths from a bicep-types-az `log.out`. */
export function parseLogSources(log: string): string[] {
  const sources = new Set<string>();
  for (const match of log.matchAll(/^Generating types for '([^']+)'/gm)) {
    sources.add(match[1].replaceAll("\\", "/"));
  }
  return [...sources];
}

export function isParameterizedSegment(segment: string): boolean {
  return segment.includes("{");
}
