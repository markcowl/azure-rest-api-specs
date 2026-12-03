import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { promisify } from "node:util";
import { afterEach, describe, expect, it } from "vitest";
import { createProjectReadme } from "../src/aggregate.ts";
import {
  canResume,
  runChild,
  runReports,
  validateArmLibraryProvenance,
  validateReportDirectoryName,
} from "../src/runner.ts";
import { sha256 } from "../src/report.ts";
import type { ProjectResult } from "../src/types.ts";
import { runWorker, type WorkerRequest } from "../src/worker.ts";

const execFileAsync = promisify(execFile);
const folders: string[] = [];

afterEach(async () => {
  await Promise.all(
    folders.splice(0).map((folder) => rm(folder, { recursive: true, force: true })),
  );
});

async function createRoot(prefix: string): Promise<string> {
  const root = await mkdtemp(join(import.meta.dirname, prefix));
  folders.push(root);
  await mkdir(join(root, "node_modules", "@typespec", "compiler"), { recursive: true });
  await mkdir(join(root, "node_modules", "@azure-tools", "typespec-azure-resource-manager"), {
    recursive: true,
  });
  await mkdir(join(root, "node_modules", "@azure-tools", "typespec-azure-rulesets-original"), {
    recursive: true,
  });
  await mkdir(join(root, "node_modules", "@azure-tools", "typespec-arm-resource-data-report"), {
    recursive: true,
  });
  await writeFile(
    join(root, "node_modules", "@typespec", "compiler", "package.json"),
    JSON.stringify({ version: "1.0.0" }),
  );
  await writeFile(
    join(root, "node_modules", "@azure-tools", "typespec-azure-resource-manager", "package.json"),
    JSON.stringify({ version: "1.0.0" }),
  );
  await writeFile(
    join(root, "node_modules", "@azure-tools", "typespec-azure-rulesets-original", "package.json"),
    JSON.stringify({ version: "1.0.0" }),
  );
  await writeFile(
    join(root, "node_modules", "@azure-tools", "typespec-arm-resource-data-report", "package.json"),
    JSON.stringify({ version: "1.0.0" }),
  );
  await writeFile(join(root, "pnpm-lock.yaml"), "lockfileVersion: '9.0'\n");
  return root;
}

async function commitAll(root: string): Promise<void> {
  await execFileAsync("git", ["init"], { cwd: root });
  await execFileAsync("git", ["add", "."], { cwd: root });
  await execFileAsync(
    "git",
    ["-c", "user.name=Test", "-c", "user.email=test@example.com", "commit", "-m", "fixture"],
    { cwd: root },
  );
}

function request(root: string, projectRoot: string): WorkerRequest {
  return {
    repositoryRoot: root,
    project: {
      service: "example",
      root: projectRoot,
      tspconfig: `${projectRoot}/tspconfig.yaml`,
      classification: "main-bearing",
      main: `${projectRoot}/main.tsp`,
      client: null,
    },
    sourceSha: "source",
    sourceLockHash: "source-lock",
    reportLockHash: "report-lock",
    projectInputHash: "input",
    toolVersion: "1.0.0",
    toolSourceCommit: "tool",
    compilerVersion: "1.0.0",
    armLibraryVersion: "1.0.0",
    rulesetVersion: "1.0.0",
    reportDirectory: "resource-data",
  };
}

describe("report runner", () => {
  it("validates report directory names and rejects path traversal", () => {
    expect(validateReportDirectoryName("Report_20261105")).toBe("Report_20261105");
    for (const invalid of [
      "",
      ".",
      "..",
      "../report",
      "nested/report",
      "nested\\report",
      "C:\\report",
    ]) {
      expect(() => validateReportDirectoryName(invalid)).toThrow(
        "--report-directory must be a single portable directory name",
      );
    }
  });

  it("validates overridden ARM library provenance", () => {
    expect(
      validateArmLibraryProvenance({
        packageUrl: "https://pkg.pr.new/example.tgz",
        packageVersion: "0.74.0-pr.5976.4439",
        packageIntegrity: `sha512-${"A".repeat(86)}==`,
        packageSha256: "B".repeat(64),
        pullRequest: 5976,
        prHeadSha: "C".repeat(40),
      }),
    ).toEqual({
      packageUrl: "https://pkg.pr.new/example.tgz",
      packageVersion: "0.74.0-pr.5976.4439",
      packageIntegrity: `sha512-${"A".repeat(86)}==`,
      packageSha256: "b".repeat(64),
      pullRequest: 5976,
      prHeadSha: "c".repeat(40),
    });
    expect(() =>
      validateArmLibraryProvenance({
        packageUrl: "http://pkg.pr.new/example.tgz",
        packageVersion: "0.74.0-pr.5976.4439",
        packageIntegrity: `sha512-${"A".repeat(86)}==`,
        packageSha256: "b".repeat(64),
        pullRequest: 5976,
        prHeadSha: "c".repeat(40),
      }),
    ).toThrow("--arm-library-package-url must use HTTPS");
  });

  it("generates a filtered, sorted manifest and index with client-only skips", async () => {
    const root = await createRoot("runner-index-");
    const alpha = join(root, "specification", "alpha", "resource-manager", "A", "Client");
    const beta = join(root, "specification", "beta", "resource-manager", "B", "groups", "Nested");
    for (const project of [alpha, beta]) {
      await mkdir(project, { recursive: true });
      await writeFile(join(project, "tspconfig.yaml"), "");
      await writeFile(join(project, "client.tsp"), "");
    }
    await commitAll(root);

    const manifest = await runReports({
      repositoryRoot: root,
      services: ["BETA"],
      projects: ["groups/Nested"],
      concurrency: 1,
      timeoutMs: 5_000,
      resume: false,
    });

    expect(manifest.projects.map((project) => project.projectRoot)).toEqual([
      "specification/beta/resource-manager/B/groups/Nested",
    ]);
    expect(manifest.projects[0]).toMatchObject({
      status: "skipped-client-only",
      classification: "client-only",
      entrypoint: "specification/beta/resource-manager/B/groups/Nested/client.tsp",
    });
    const persisted = JSON.parse(
      await readFile(
        join(root, "documentation", "typespec-arm-resource-data", "manifest.json"),
        "utf8",
      ),
    ) as { projects: ProjectResult[] };
    expect(persisted.projects).toEqual(manifest.projects);
    expect(
      await readFile(
        join(root, "documentation", "typespec-arm-resource-data", "README.md"),
        "utf8",
      ),
    ).toContain("- Skipped client-only: 1");
    await expect(readFile(join(beta, "resource-data", "resources.csv"), "utf8")).rejects.toThrow();
  });

  it("does not retain a removed project from a compatible filtered-run manifest", async () => {
    const root = await createRoot("runner-removed-");
    const alphaRoot = "specification/alpha/resource-manager/A/Client";
    const betaRoot = "specification/beta/resource-manager/B/Client";
    for (const projectRoot of [alphaRoot, betaRoot]) {
      const project = join(root, ...projectRoot.split("/"));
      await mkdir(project, { recursive: true });
      await writeFile(join(project, "tspconfig.yaml"), "");
      await writeFile(join(project, "client.tsp"), "");
    }
    await commitAll(root);
    expect(
      (
        await runReports({
          repositoryRoot: root,
          services: [],
          projects: [],
          concurrency: 1,
          timeoutMs: 5_000,
          resume: false,
        })
      ).projects.map((project) => project.projectRoot),
    ).toEqual([alphaRoot, betaRoot]);

    await execFileAsync("git", ["rm", "-r", "-f", alphaRoot], { cwd: root });
    const manifest = await runReports({
      repositoryRoot: root,
      services: ["beta"],
      projects: [],
      concurrency: 1,
      timeoutMs: 5_000,
      resume: false,
    });

    expect(manifest.projects.map((project) => project.projectRoot)).toEqual([betaRoot]);
  });

  it("writes separate dated snapshots without replacing the default snapshot", async () => {
    const root = await createRoot("runner-snapshots-");
    const projectRoot = "specification/example/resource-manager/Microsoft.Example/Client";
    const project = join(root, ...projectRoot.split("/"));
    await mkdir(project, { recursive: true });
    await writeFile(join(project, "tspconfig.yaml"), "");
    await writeFile(join(project, "client.tsp"), "");
    await commitAll(root);

    await runReports({
      repositoryRoot: root,
      services: [],
      projects: [],
      concurrency: 1,
      timeoutMs: 5_000,
      resume: false,
    });
    await runReports({
      repositoryRoot: root,
      services: [],
      projects: [],
      concurrency: 1,
      timeoutMs: 5_000,
      resume: false,
      reportDirectory: "Report_20261105",
    });

    await expect(
      readFile(join(project, "resource-data", "status.json"), "utf8"),
    ).resolves.toContain('"reportDirectory": "resource-data"');
    await expect(
      readFile(join(project, "Report_20261105", "status.json"), "utf8"),
    ).resolves.toContain('"reportDirectory": "Report_20261105"');
    await expect(
      readFile(join(root, "documentation", "typespec-arm-resource-data", "manifest.json"), "utf8"),
    ).resolves.toContain('"reportDirectory": "resource-data"');
    await expect(
      readFile(
        join(
          root,
          "documentation",
          "typespec-arm-resource-data",
          "Report_20261105",
          "manifest.json",
        ),
        "utf8",
      ),
    ).resolves.toContain('"reportDirectory": "Report_20261105"');
  });

  it("does not merge an unselected project whose stored output is invalid", async () => {
    const root = await createRoot("runner-invalid-merge-");
    const alphaRoot = "specification/alpha/resource-manager/A/Client";
    const betaRoot = "specification/beta/resource-manager/B/Client";
    for (const projectRoot of [alphaRoot, betaRoot]) {
      const project = join(root, ...projectRoot.split("/"));
      await mkdir(project, { recursive: true });
      await writeFile(join(project, "tspconfig.yaml"), "");
      await writeFile(join(project, "client.tsp"), "");
    }
    await commitAll(root);
    await runReports({
      repositoryRoot: root,
      services: [],
      projects: [],
      concurrency: 1,
      timeoutMs: 5_000,
      resume: false,
    });
    await writeFile(join(root, ...alphaRoot.split("/"), "resource-data", "status.json"), "{}\n");

    const manifest = await runReports({
      repositoryRoot: root,
      services: ["beta"],
      projects: [],
      concurrency: 1,
      timeoutMs: 5_000,
      resume: false,
    });

    expect(manifest.projects.map((project) => project.projectRoot)).toEqual([betaRoot]);
  });

  it("captures compiler failures without leaving success outputs", async () => {
    const root = await mkdtemp(join(import.meta.dirname, "runner-compile-failure-"));
    folders.push(root);
    const projectRoot = "specification/example/resource-manager/Microsoft.Example/Broken";
    const project = join(root, ...projectRoot.split("/"));
    await mkdir(project, { recursive: true });
    await writeFile(join(project, "tspconfig.yaml"), "");
    await writeFile(join(project, "main.tsp"), "model Broken {");

    const result = await runWorker(request(root, projectRoot));

    expect(result.status).toBe("failed-compilation");
    expect(result.diagnostics.errors).toBeGreaterThan(0);
    expect(await readFile(join(project, "resource-data", "errors.md"), "utf8")).toContain(
      "TypeSpec compilation reported errors",
    );
    await expect(
      readFile(join(project, "resource-data", "resources.csv"), "utf8"),
    ).rejects.toThrow();
  });

  it("terminates a worker that exceeds its project timeout", async () => {
    const root = await createRoot("runner-timeout-");
    const command = join(root, "hang-worker.js");
    await writeFile(command, 'process.on("SIGTERM", () => {}); setTimeout(() => {}, 60_000);\n');

    await expect(
      runChild(request(root, "specification/example/resource-manager/A"), 50, command),
    ).rejects.toThrow("Project timed out after 50ms");
  });

  it("invalidates resume when an output hash no longer matches", async () => {
    const root = await createRoot("runner-resume-");
    const projectRoot = "specification/example/resource-manager/Microsoft.Example/Example";
    const output = join(root, ...projectRoot.split("/"), "resource-data");
    await mkdir(output, { recursive: true });
    const workerRequest = request(root, projectRoot);
    const resources = "resourceKey\n";
    const operations = "operationKey\n";
    const diagnosticsJson = "[]\n";
    const result = {
      service: "example",
      projectRoot,
      entrypoint: `${projectRoot}/main.tsp`,
      classification: "main-bearing",
      status: "succeeded-clean",
      resourceCount: 0,
      operationCount: 0,
      diagnosticCount: 0,
      findingCount: 0,
      affectedLogicalNames: [],
      correlatedResourceCount: 0,
      matchedDiagnosticCount: 0,
      partialDiagnosticCount: 0,
      unmatchedDiagnosticCount: 0,
      targetDiagnostics: [],
      reportDirectory: workerRequest.reportDirectory,
      sourceSha: workerRequest.sourceSha,
      sourceLockHash: workerRequest.sourceLockHash,
      reportLockHash: workerRequest.reportLockHash,
      projectInputHash: workerRequest.projectInputHash,
      toolVersion: workerRequest.toolVersion,
      toolSourceCommit: workerRequest.toolSourceCommit,
      compilerVersion: workerRequest.compilerVersion,
      armLibraryVersion: workerRequest.armLibraryVersion,
      rulesetVersion: workerRequest.rulesetVersion,
      diagnostics: { errors: 0, warnings: 0, total: 0 },
      outputHashes: {
        resourcesCsv: sha256(resources),
        operationsCsv: sha256(operations),
        diagnosticsJson: sha256(diagnosticsJson),
        readmeMd: "",
        statusJson: "",
      },
    } satisfies ProjectResult;
    const readme = createProjectReadme(result);
    result.outputHashes.readmeMd = sha256(readme);
    result.outputHashes.statusJson = sha256(`${JSON.stringify(result, null, 2)}\n`);
    await writeFile(join(output, "resources.csv"), resources);
    await writeFile(join(output, "operations.csv"), operations);
    await writeFile(join(output, "diagnostics.json"), diagnosticsJson);
    await writeFile(join(output, "README.md"), readme);
    await writeFile(join(output, "status.json"), `${JSON.stringify(result, null, 2)}\n`);

    await expect(canResume(root, workerRequest)).resolves.toEqual(result);
    await expect(
      canResume(root, { ...workerRequest, sourceSha: "different-source" }),
    ).resolves.toBeUndefined();
    await expect(
      canResume(root, { ...workerRequest, toolVersion: "different-tool" }),
    ).resolves.toBeUndefined();
    await expect(
      canResume(root, {
        ...workerRequest,
        armLibraryProvenance: {
          packageUrl: "https://pkg.pr.new/example.tgz",
          packageVersion: "0.74.0-pr.5976.4439",
          packageIntegrity: `sha512-${"a".repeat(86)}==`,
          packageSha256: "b".repeat(64),
          pullRequest: 5976,
          prHeadSha: "c".repeat(40),
        },
      }),
    ).resolves.toBeUndefined();
    await writeFile(join(output, "resources.csv"), "tampered\n");
    await expect(canResume(root, workerRequest)).resolves.toBeUndefined();
  });

  it("isolates resume data by report directory", async () => {
    const root = await createRoot("runner-resume-directory-");
    const projectRoot = "specification/example/resource-manager/Microsoft.Example/Example";
    const firstRequest = { ...request(root, projectRoot), reportDirectory: "Report_A" };
    const firstOutput = join(root, ...projectRoot.split("/"), "Report_A");
    const secondOutput = join(root, ...projectRoot.split("/"), "Report_B");
    await mkdir(firstOutput, { recursive: true });
    await mkdir(secondOutput, { recursive: true });
    const resources = "resourceKey\n";
    const operations = "operationKey\n";
    const diagnosticsJson = "[]\n";
    const result = {
      service: "example",
      projectRoot,
      entrypoint: `${projectRoot}/main.tsp`,
      classification: "main-bearing",
      status: "succeeded-clean",
      resourceCount: 0,
      operationCount: 0,
      diagnosticCount: 0,
      findingCount: 0,
      affectedLogicalNames: [],
      correlatedResourceCount: 0,
      matchedDiagnosticCount: 0,
      partialDiagnosticCount: 0,
      unmatchedDiagnosticCount: 0,
      targetDiagnostics: [],
      reportDirectory: "Report_A",
      sourceSha: firstRequest.sourceSha,
      sourceLockHash: firstRequest.sourceLockHash,
      reportLockHash: firstRequest.reportLockHash,
      projectInputHash: firstRequest.projectInputHash,
      toolVersion: firstRequest.toolVersion,
      toolSourceCommit: firstRequest.toolSourceCommit,
      compilerVersion: firstRequest.compilerVersion,
      armLibraryVersion: firstRequest.armLibraryVersion,
      rulesetVersion: firstRequest.rulesetVersion,
      diagnostics: { errors: 0, warnings: 0, total: 0 },
      outputHashes: {
        resourcesCsv: sha256(resources),
        operationsCsv: sha256(operations),
        diagnosticsJson: sha256(diagnosticsJson),
        readmeMd: "",
        statusJson: "",
      },
    } satisfies ProjectResult;
    const readme = createProjectReadme(result);
    result.outputHashes.readmeMd = sha256(readme);
    result.outputHashes.statusJson = sha256(`${JSON.stringify(result, null, 2)}\n`);
    for (const output of [firstOutput, secondOutput]) {
      await writeFile(join(output, "resources.csv"), resources);
      await writeFile(join(output, "operations.csv"), operations);
      await writeFile(join(output, "diagnostics.json"), diagnosticsJson);
      await writeFile(join(output, "README.md"), readme);
      await writeFile(join(output, "status.json"), `${JSON.stringify(result, null, 2)}\n`);
    }

    await expect(canResume(root, firstRequest)).resolves.toEqual(result);
    await expect(
      canResume(root, { ...firstRequest, reportDirectory: "Report_B" }),
    ).resolves.toBeUndefined();
  });

  it("does not treat generated report files as project inputs", async () => {
    const root = await createRoot("runner-generated-input-");
    const projectRoot = "specification/example/resource-manager/Microsoft.Example/Example";
    const project = join(root, ...projectRoot.split("/"));
    await mkdir(join(project, "resource-data"), { recursive: true });
    await mkdir(join(project, "Report_20261001"), { recursive: true });
    await writeFile(join(project, "tspconfig.yaml"), "");
    await writeFile(join(project, "main.tsp"), "");
    await writeFile(join(project, "resource-data", "status.json"), "{}\n");
    await writeFile(join(project, "Report_20261001", "status.json"), '{"dated":true}\n');
    await commitAll(root);

    const first = await runReports({
      repositoryRoot: root,
      services: [],
      projects: [],
      concurrency: 1,
      timeoutMs: 5_000,
      resume: false,
    });
    const firstHash = first.projects[0].projectInputHash;
    await writeFile(join(project, "resource-data", "status.json"), '{"changed":true}\n');
    const second = await runReports({
      repositoryRoot: root,
      services: [],
      projects: [],
      concurrency: 1,
      timeoutMs: 5_000,
      resume: false,
    });

    expect(second.projects[0].projectInputHash).toBe(firstHash);
  });

  it("captures and correlates a controlled target-rule conflict deterministically", async () => {
    const repositoryRoot = resolve(import.meta.dirname, "../../../..");
    const fixture = await mkdtemp(join(import.meta.dirname, "runner-rule-conflict-"));
    folders.push(fixture);
    await writeFile(join(fixture, "tspconfig.yaml"), "");
    await writeFile(
      join(fixture, "main.tsp"),
      `
import "@azure-tools/typespec-azure-resource-manager";
using Azure.ResourceManager;

@armProviderNamespace("Microsoft.Contoso")
namespace First {
  model Widget is ProxyResource<{}> {
    ...ResourceNameParameter<Widget>;
  }
  @armResourceOperations
  interface Widgets {
    get is ArmResourceRead<Widget>;
  }
}

@armProviderNamespace("Microsoft.Contoso")
namespace Second {
  model Widget is ProxyResource<{}> {
    ...ResourceNameParameter<Widget>;
  }
  @armResourceOperations
  interface Widgets {
    get is ArmResourceRead<Widget>;
  }
}

@armProviderNamespace("Microsoft.Contoso")
namespace Third {
  model Widget is ProxyResource<{}> {
    ...ResourceNameParameter<Widget>;
  }
  @armResourceOperations
  interface Widgets {
    get is ArmResourceRead<Widget>;
  }
}
`,
    );
    const projectRoot = relative(repositoryRoot, fixture).replaceAll("\\", "/");
    const workerRequest = {
      ...request(repositoryRoot, projectRoot),
      sourceSha: "a".repeat(40),
      reportDirectory: "rule-conflict-report",
    };

    const first = await runWorker(workerRequest);

    expect(first.status).toBe("succeeded-findings");
    expect(first.diagnosticCount).toBe(2);
    expect(first.findingCount).toBe(2);
    expect(first.targetDiagnostics[0]).toMatchObject({
      resourceName: "Widget",
      correlationState: "matched",
      recommendation: {
        kind: "override-operation-resource-name",
      },
      implementation: {
        changeSafety: "mechanical",
        requiredConstructIds: ["arm-operation-resource-name-argument"],
      },
    });
    expect(first.targetDiagnostics[0].correlatedResources).toHaveLength(3);
    expect(first.targetDiagnostics[0].line).toBeLessThan(first.targetDiagnostics[1].line);
    expect(first.targetDiagnostics[0].sourceUrl).toContain(
      `https://github.com/Azure/azure-rest-api-specs/blob/${"a".repeat(40)}/`,
    );
    expect(
      JSON.parse(await readFile(join(fixture, "rule-conflict-report", "diagnostics.json"), "utf8")),
    ).toEqual(first.targetDiagnostics);
    const details = await readFile(join(fixture, "rule-conflict-report", "README.md"), "utf8");
    expect(details).toContain("**Conflicting resources and operations:**");
    expect(details).toContain("— `GET` (read)");
    expect(details).not.toContain("/widgets/{name}");
  });

  it("produces no target-rule finding for a controlled clean fixture", async () => {
    const repositoryRoot = resolve(import.meta.dirname, "../../../..");
    const fixture = await mkdtemp(join(import.meta.dirname, "runner-rule-clean-"));
    folders.push(fixture);
    await writeFile(join(fixture, "tspconfig.yaml"), "");
    await writeFile(
      join(fixture, "main.tsp"),
      `
import "@azure-tools/typespec-azure-resource-manager";
using Azure.ResourceManager;

@armProviderNamespace("Microsoft.Contoso")
namespace First {
  model Widget is ProxyResource<{}> {
    ...ResourceNameParameter<Widget>;
  }
  @armResourceOperations
  interface Widgets {
    get is ArmResourceRead<Widget>;
  }
}

@armProviderNamespace("Microsoft.Contoso")
namespace Second {
  model Gadget is ProxyResource<{}> {
    ...ResourceNameParameter<Gadget>;
  }
  @armResourceOperations
  interface Gadgets {
    get is ArmResourceRead<Gadget>;
  }
}
`,
    );
    const projectRoot = relative(repositoryRoot, fixture).replaceAll("\\", "/");
    const result = await runWorker({
      ...request(repositoryRoot, projectRoot),
      sourceSha: "b".repeat(40),
      reportDirectory: "rule-clean-report",
    });

    expect(result.status).toBe("succeeded-clean");
    expect(result.diagnosticCount).toBe(0);
    expect(result.targetDiagnostics).toEqual([]);
    await expect(
      readFile(join(fixture, "rule-clean-report", "README.md"), "utf8"),
    ).rejects.toThrow();
  });
});
