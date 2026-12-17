import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { brokenLinks, countTypesFiles } from "../src/check.ts";
import { parseTypesJson } from "../src/bicep.ts";
import { functionOwner, pathToType } from "../src/compare.ts";
import { ruleCodes } from "../src/cli.ts";
import { diagnoseOp } from "../src/diagnose.ts";
import { findingMatches } from "../src/rule-correlation.ts";
import { diffSnapshots } from "../src/diff.ts";
import { Calendar, scheduleEncoding, scheduleSerial } from "../src/schedule.ts";
import { typePattern } from "../src/worklist.ts";
import { AllScopes, deriveScope, normalizeScopes, parseLogSources, Scope } from "../src/scopes.ts";
import { correlate, parseAutorestOutputRoot } from "../src/specs.ts";

test("deriveScope maps the pre-provider prefix to Bicep scopes", () => {
  const ns = "Microsoft.Foo";
  assert.equal(deriveScope("/providers/Microsoft.Foo/bars/{name}", ns).scope, Scope.Tenant);
  assert.equal(deriveScope("/subscriptions/{s}/providers/Microsoft.Foo/bars/{n}", ns).scope, Scope.Subscription);
  assert.equal(
    deriveScope("/subscriptions/{s}/resourceGroups/{rg}/providers/Microsoft.Foo/bars/{n}", ns).scope,
    Scope.ResourceGroup,
  );
  assert.equal(
    deriveScope("/providers/Microsoft.Management/managementGroups/{m}/providers/Microsoft.Foo/bars/{n}", ns).scope,
    Scope.ManagementGroup,
  );
  assert.equal(deriveScope("/{resourceUri}/providers/Microsoft.Foo/bars/{n}", ns).scope, Scope.Extension);
  assert.equal(
    deriveScope("/subscriptions/{s}/resourceGroups/{rg}/providers/Microsoft.Compute/vms/{v}/providers/Microsoft.Foo/bars/{n}", ns)
      .scope,
    Scope.Extension,
  );
  assert.equal(deriveScope("/tenants/{t}/providers/Microsoft.Foo/bars/{n}", ns).scope, undefined);
  assert.equal(normalizeScopes(Scope.Extension), AllScopes);
});

test("parseLogSources reads Generating types lines", () => {
  const log = "Generating types for 'specification/a/readme.md'\nnoise\nGenerating types for 'specification/a/readme.md'\n";
  assert.deepEqual(parseLogSources(log), ["specification/a/readme.md"]);
});

test("pathToType returns the trailing provider type", () => {
  assert.equal(pathToType("/subscriptions/{s}/providers/Microsoft.Advisor/configurations"), "Microsoft.Advisor/configurations");
  assert.equal(pathToType("/{scope}/providers/Microsoft.A/b/{n}/c/{m}/listKeys"), "Microsoft.A/b/c/listKeys");
  assert.equal(pathToType("/subscriptions/{s}/providers/Microsoft.A"), undefined);
});

test("autorest output root handles new and legacy tspconfig layouts", () => {
  const modern = `options:\n  "@azure-tools/typespec-autorest":\n    emitter-output-dir: "{project-root}"\n    output-file: "{version-status}/{version}/openapi.json"\n`;
  assert.equal(parseAutorestOutputRoot(modern, "specification/x/resource-manager/Microsoft.X/X"), "specification/x/resource-manager/Microsoft.X/X");
  const legacy = `output-dir: "{project-root}/../"\noptions:\n  "@azure-tools/typespec-autorest":\n    emitter-output-dir: "{output-dir}"\n    azure-resource-provider-folder: ./resource-manager\n    output-file: "{azure-resource-provider-folder}/{service-name}/{version-status}/{version}/x.json"\n`;
  assert.equal(parseAutorestOutputRoot(legacy, "specification/x/X.Management"), "specification/x/resource-manager");
});

test("correlate links a readme dir to same-dir, descendant and output-dir projects", () => {
  const inventory = {
    projects: [
      { dir: "specification/a/resource-manager/Microsoft.A/A", outputRoots: [] },
      { dir: "specification/b/resource-manager/Microsoft.B/B/Sub", outputRoots: [] },
      { dir: "specification/c/C.Management", outputRoots: ["specification/c/resource-manager"] },
    ],
    typespecGeneratedSwagger: new Set<string>(),
    swaggerFiles: [],
  };
  assert.equal(correlate(["specification/a/resource-manager/Microsoft.A/A/readme.md"], inventory).projects[0].how, "same-dir");
  assert.equal(correlate(["specification/b/resource-manager/Microsoft.B/B/readme.md"], inventory).projects[0].how, "descendant");
  assert.equal(correlate(["specification/c/resource-manager/readme.md"], inventory).projects[0].how, "output-dir");
  assert.equal(correlate(["specification/d/resource-manager/readme.md"], inventory).projects.length, 0);
});

test("parseTypesJson extracts scopes, singleton names and active status", () => {
  const types = [
    { $type: "StringLiteralType", value: "default" },
    { $type: "StringLiteralType", value: "Microsoft.A/b" },
    { $type: "ObjectType", name: "B", properties: { name: { type: { $ref: "#/0" }, flags: 9 }, properties: { type: { $ref: "#/3" }, flags: 0 } } },
    { $type: "ObjectType", name: "BProps", properties: { enabled: { type: { $ref: "#/0" }, flags: 0 } } },
    { $type: "ResourceType", name: "Microsoft.A/b@2024-01-01", body: { $ref: "#/2" }, readableScopes: 8, writableScopes: 8 },
  ];
  const parsed = parseTypesJson(JSON.stringify(types), "a/microsoft.a/2024-01-01/types.json", new Set(["a/microsoft.a/2024-01-01/types.json#/4"]));
  assert.equal(parsed.resources[0].type, "Microsoft.A/b");
  assert.deepEqual(parsed.resources[0].nameLiterals, ["default"]);
  assert.equal(parsed.resources[0].nameIsOpenString, false);
  assert.deepEqual(parsed.resources[0].propertiesBag, ["enabled"]);
  assert.equal(parsed.resources[0].status, "active");
});

test("typePattern matches parameterized type segments case-insensitively", () => {
  const pattern = typePattern("Microsoft.Network/dnsZones/{recordType}");
  assert.ok(pattern.test("Microsoft.Network/dnszones/A"));
  assert.ok(!pattern.test("Microsoft.Network/dnsZones/A/extra"));
  assert.ok(!pattern.test("Microsoft.Network/dnsZonesX"));
});

test("functionOwner returns the parent resource type or the provider namespace", () => {
  const rg = "/subscriptions/{s}/resourceGroups/{rg}/providers";
  assert.equal(functionOwner(`${rg}/Microsoft.Web/sites/{name}/config/{cfg}/list`), "Microsoft.Web/sites/config");
  assert.equal(functionOwner(`/subscriptions/{s}/providers/Microsoft.Advisor/predict`), "Microsoft.Advisor");
});

test("diagnoseOp matches singleton literals and picks the right instance path when a model is shared", () => {
  const rg = "/subscriptions/{s}/resourceGroups/{rg}/providers/Microsoft.Web";
  const op = (verb: string, path: string, armResource: string, armDecorators: string[]) => ({ verb, path, name: "op", armDecorators, armResource, armInterface: true, interface: "I" });
  const resource = (model: string, instancePath: string, resourceType: string, ops: [string, string][]) => ({
    provider: "Microsoft.Web", types: [], resourceType, resourceName: "", kind: "Tracked", instancePath, model: { name: model }, nameLiterals: [],
    operations: ops.map(([verb, path]) => ({ verb, path, name: "op", kind: "read" })),
  });
  const project: any = {
    registeredModels: ["Site", "SiteConfigResource"],
    httpOperations: [
      op("put", `${rg}/sites/{name}/config/web`, "SiteConfigResource", ["armResourceCreateOrUpdate"]),
      op("post", `${rg}/sites/{name}/slots/{slot}/config/backup/list`, "Site", ["armResourceAction"]),
      op("get", `${rg}/sites/{name}/apis`, "Site", ["legacyResourceOperation", "armResourceAction"]),
    ],
    versions: [{ version: "v1", services: [], providerOperations: [], resources: [
      resource("Site", `${rg}/sites/{name}`, "Microsoft.Web/sites", []),
      resource("Site", `${rg}/sites/{name}/slots/{slot}`, "Microsoft.Web/sites/slots", []),
      resource("SiteConfigResource", `${rg}/sites/{name}/config/{configName}`, "Microsoft.Web/sites/config", [["put", `${rg}/sites/{name}/config/web`]]),
    ] }],
  };
  assert.equal(diagnoseOp(project, "put", `${rg}/sites/{name}/config/web`, "Microsoft.Web/sites/config", []).kind, "correct");
  const action = diagnoseOp(project, "post", `${rg}/sites/{name}/slots/{slot}/config/backup/list`, "Microsoft.Web/sites/slots/config", []);
  assert.ok(action.kind === "encoding" && action.cause === "intermediate-not-resource" && action.detail.includes("`/config/backup`"));
  const get = diagnoseOp(project, "get", `${rg}/sites/{name}/apis`, "Microsoft.Web/sites/apis", []);
  assert.ok(get.kind === "encoding" && get.cause === "verb-decorator-mismatch");
});
test("burndown schedule: easy in parallel, moderate serially after them, zero-resource after encoding, skipping weekends and holidays", () => {
  const cal = new Calendar({ start: "2026-12-14", holidays: ["12-24", "12-25", "01-01"] });
  const item = (spec: string, issues: number, difficulty: "easy" | "moderate") => ({ spec, namespace: "N", issues, difficulty });
  const plan = scheduleEncoding([item("e1", 3, "easy"), item("e2", 1, "easy"), item("m2", 5, "moderate"), item("m1", 2, "moderate")], cal);
  assert.deepEqual(plan.map((r) => [r.spec, r.fixStart, r.complete]), [
    ["e2", "2026-12-14", "2026-12-16"],
    ["e1", "2026-12-14", "2026-12-16"],
    ["m1", "2026-12-15", "2026-12-17"],
    ["m2", "2026-12-16", "2026-12-18"],
  ]);
  const zero = scheduleSerial([item("z1", 1, "moderate"), item("z2", 2, "moderate")], cal, "2026-12-18");
  // 12/21-12/23 fix, review 12/28-12/29 (skips 12/24-12/27); next fix 12/28-12/30, review 12/31, 1/4.
  assert.deepEqual(zero.map((r) => [r.fixStart, r.fixEnd, r.complete]), [
    ["2026-12-21", "2026-12-23", "2026-12-29"],
    ["2026-12-28", "2026-12-30", "2027-01-04"],
  ]);
});
test("check counts nested types.json folders and finds broken relative links", () => {
  const root = mkdtempSync(join(tmpdir(), "parity-check-"));
  for (const dir of ["generated/a/Microsoft.A/2024-01-01", "generated/_tsp/b/Microsoft.B/2024-01-01", "generated/extensions/az"]) mkdirSync(join(root, dir), { recursive: true });
  for (const file of ["generated/a/Microsoft.A/2024-01-01/types.json", "generated/_tsp/b/Microsoft.B/2024-01-01/types.json", "generated/extensions/az/types.json"]) writeFileSync(join(root, file), "[]");
  assert.equal(countTypesFiles(root), 2);
  const out = join(root, "report");
  mkdirSync(join(out, "specs"), { recursive: true });
  writeFileSync(join(out, "README.md"), "[ok](specs/x.md) [bad](specs/y.md#a) [web](https://x/y.md) [anchor](#z)");
  writeFileSync(join(out, "specs", "x.md"), "[up](../README.md)");
  assert.deepEqual(brokenLinks(out), ["README.md → specs/y.md"]);
  rmSync(root, { recursive: true, force: true });
});
test("ruleCodes qualifies short ARM rule names and keeps qualified codes", () => {
  assert.deepEqual(ruleCodes(" model-as-resource, @azure-tools/typespec-azure-core/foo ,"), [
    "@azure-tools/typespec-azure-resource-manager/model-as-resource",
    "@azure-tools/typespec-azure-core/foo",
  ]);
  assert.deepEqual(ruleCodes(undefined), []);
});

test("findingMatches joins rule findings to issues by project and operation, source or model", () => {
  const project = "specification/foo/resource-manager/Microsoft.Foo/Foo";
  const issue = {
    spec: project,
    ops: [{ verb: "post", path: "/subscriptions/{subscriptionId}/providers/Microsoft.Foo/bars/{barName}/listKeys", source: `${project}/main.tsp#L10` }],
    registration: { modelSource: `${project}/models.tsp#L3` },
  } as any;
  const finding = (extra: object) => ({ rule: "r", message: "m", project, ...extra });
  assert.ok(findingMatches(finding({ verb: "post", path: "/subscriptions/{sub}/providers/Microsoft.Foo/bars/{name}/listKeys" }), issue));
  assert.ok(findingMatches(finding({ source: `${project}/main.tsp#L10` }), issue));
  assert.ok(findingMatches(finding({ targetKind: "Model", source: `${project}/models.tsp#L3` }), issue));
  assert.ok(!findingMatches(finding({ source: `${project}/main.tsp#L11` }), issue));
  assert.ok(!findingMatches({ ...finding({ source: `${project}/main.tsp#L10` }), project: "specification/other" }, issue));
});
test("diffSnapshots counts resolved and introduced issues by key", () => {
  const dir = mkdtempSync(join(tmpdir(), "parity-diff-"));
  try {
    const issue = (key: string, verdict: string) => ({ key, spec: "specification/a", fixType: "list-function", problem: key, diagnosis: { verdict } });
    writeFileSync(join(dir, "base.json"), JSON.stringify({ issues: [issue("a", "encoding"), issue("b", "library-bug")] }));
    writeFileSync(join(dir, "head.json"), JSON.stringify({ issues: [issue("a", "encoding"), issue("c", "emitter")] }));
    const md = diffSnapshots({ label: "base", worklist: join(dir, "base.json") }, { label: "head", worklist: join(dir, "head.json") }, { title: "T", intro: "" });
    assert.match(md, /### Resolved \(1\)/);
    assert.match(md, /### Introduced \(1\)/);
    assert.match(md, /^- resolveArmResources bug .* · `list-function` · `—` — a — b$/m);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});