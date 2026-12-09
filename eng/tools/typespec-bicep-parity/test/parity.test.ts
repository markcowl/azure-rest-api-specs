import assert from "node:assert/strict";
import { test } from "node:test";
import { parseTypesJson } from "../src/bicep.ts";
import { functionOwner, pathToType } from "../src/compare.ts";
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
