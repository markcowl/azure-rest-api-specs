import assert from "node:assert/strict";
import { test } from "node:test";
import { compareBaseline, parseBaseline } from "./compare-bicep-gaps.ts";

const sha = "a".repeat(40);
const projectRoot = "specification/example/resource-manager/Microsoft.Example/Example";
const sourceUrl = `https://github.com/Azure/azure-rest-api-specs/blob/${sha}/${projectRoot}/main.tsp#L10`;
const baseline = `## Rule gap: unregistered resources PORO does not flag (1)
- [\`Microsoft.Example/widgets\`](details.md) - [Example](https://github.com/Azure/azure-rest-api-specs/tree/${sha}/${projectRoot})
  - GET \`/providers/Microsoft.Example/widgets/{name}\` - \`read\` ([source](${sourceUrl})), resolved as \`ancestor\`
## Next section
`;

await test("parses original operation evidence and rejects incomplete baseline sections", () => {
  const [resource] = parseBaseline(baseline);
  assert.equal(resource.projectRoot, projectRoot);
  assert.deepEqual(resource.operations, [
    { verb: "GET", path: "/providers/Microsoft.Example/widgets/{name}", name: "read", sourceUrl },
  ]);
  assert.throws(() => parseBaseline(baseline.replace("flag (1)", "flag (2)")), /count/);
  assert.throws(() => parseBaseline("unrelated report"), /not found/);
});

await test("compares historical routes without creating findings or merging projects or verbs", () => {
  const finding = {
    findingId: "MAR-ONE",
    sourceUrl,
    operation: {
      name: "read",
      qualifiedName: "Example.read",
      verb: "get",
      path: "/providers/microsoft.example/widgets/{widgetName}",
    },
  };
  const resource = parseBaseline(baseline);
  assert.equal(
    compareBaseline(resource, [
      { projectRoot, targetDiagnostics: [finding, { ...finding, findingId: "MAR-TWO" }] },
    ])[0].operations[0].findings.length,
    2,
  );
  assert.equal(
    compareBaseline(resource, [{ projectRoot: "other", targetDiagnostics: [finding] }])[0]
      .operations[0].findings.length,
    0,
  );
  assert.equal(
    compareBaseline(resource, [
      {
        projectRoot,
        targetDiagnostics: [{ ...finding, operation: { ...finding.operation, verb: "put" } }],
      },
    ])[0].operations[0].findings.length,
    0,
  );
});
