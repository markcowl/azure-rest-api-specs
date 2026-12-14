import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

function option(name) {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0 || !process.argv[index + 1])
    throw new Error(`Missing --${name}.`);
  return process.argv[index + 1];
}

const root = resolve(option("root"));
const analysisRoot = resolve(option("analysis-root"));
const record = JSON.parse(await readFile(option("inventory"), "utf8"));
const comparisonSourceSha = execFileSync(
  "git",
  [
    "-C",
    root,
    "rev-parse",
    "--verify",
    `${process.argv.includes("--comparison-ref") ? option("comparison-ref") : record.sourceSha}^{commit}`,
  ],
  { encoding: "utf8" },
).trim();
const require = createRequire(join(analysisRoot, "package.json"));
const compiler = await import(
  pathToFileURL(require.resolve("@typespec/compiler")).href
);
const ast = await import(
  pathToFileURL(
    join(dirname(require.resolve("@typespec/compiler")), "ast/index.js"),
  ).href
);
const ruleCode =
  record.ruleCode ??
  "@azure-tools/typespec-azure-resource-manager/use-operation-decorator";
const hash = (value) => createHash("sha256").update(value).digest("hex");
const byFile = new Map();
for (const item of record.records) {
  const list = byFile.get(item.sourceFile) ?? [];
  list.push(item);
  byFile.set(item.sourceFile, list);
}
const checks = [];
for (const [file, expected] of byFile) {
  const baseline = execFileSync(
    "git",
    ["-C", root, "show", `${comparisonSourceSha}:${file}`],
    {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    },
  );
  const current = await readFile(join(root, file), "utf8");
  const script = ast.parse(compiler.createSourceFile(current, file));
  if (script.parseDiagnostics.length)
    throw new Error(`Invalid syntax after suppression: ${file}`);
  const generated = ast
    .collectSuppressions(script)
    .filter(
      (suppression) =>
        suppression.directive.code === ruleCode &&
        expected.some((item) => item.reason === suppression.directive.message),
    );
  if (generated.length !== expected.length) {
    throw new Error(
      `${file}: expected ${expected.length} narrow suppressions, found ${generated.length}.`,
    );
  }
  for (const suppression of generated) {
    const innermost = suppression.scope.at(-1);
    if (innermost?.node.kind !== ast.SyntaxKind.OperationStatement) {
      throw new Error(`Suppression is not operation-scoped: ${file}`);
    }
    const qualifiedName = suppression.scope
      .map((item) => item.name)
      .filter(Boolean)
      .join(".");
    if (
      !expected.some(
        (item) =>
          item.qualifiedName === qualifiedName &&
          item.reason === suppression.directive.message,
      )
    ) {
      throw new Error(`Unexpected operation suppression target: ${file}`);
    }
  }
  let stripped = current;
  for (const suppression of generated.sort(
    (left, right) => right.location.pos - left.location.pos,
  )) {
    stripped =
      stripped.slice(0, suppression.location.pos) +
      stripped.slice(suppression.location.end);
  }
  const baselineFormatted = await compiler.formatTypeSpec(baseline);
  const strippedFormatted = await compiler.formatTypeSpec(stripped);
  if (baselineFormatted !== strippedFormatted) {
    throw new Error(
      `Changes beyond generated suppressions/formatting detected: ${file}`,
    );
  }
  checks.push({
    sourceFile: file,
    suppressions: generated.length,
    operationScoped: true,
    syntaxValid: true,
    formattedSourceWithoutNewDirectivesMatchesBaseline: true,
    formattedContractSourceSha256: hash(baselineFormatted),
  });
}
await writeFile(
  option("output"),
  `${JSON.stringify(
    {
      sourceSha: record.sourceSha,
      comparisonSourceSha,
      ruleCode,
      files: checks.length,
      suppressions: checks.reduce((sum, item) => sum + item.suppressions, 0),
      explanation:
        "Parsed every changed source file, required operation-scoped exact-code directives and specific reasons, removed exactly the generated directives, and compared canonical TypeSpec formatting with the pinned baseline. No API declaration, decorator, verb, version, or existing suppression changed. This is source-equivalence evidence, not a generated Swagger comparison.",
      checks,
    },
    null,
    2,
  )}\n`,
);
console.log(
  `Verified ${checks.length} files and ${record.uniqueOperations} operation suppressions.`,
);
