import { mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { atomicWriteFile, replaceDirectory } from "../src/io.ts";

vi.mock("node:fs/promises", async (importOriginal) => {
  const original = await importOriginal<typeof import("node:fs/promises")>();
  return { ...original, rename: vi.fn(original.rename) };
});

const folders: string[] = [];

afterEach(async () => {
  vi.mocked(rename).mockReset();
  await Promise.all(
    folders.splice(0).map((folder) => rm(folder, { recursive: true, force: true })),
  );
});

describe("atomic project output", () => {
  it("replaces an existing file", async () => {
    const root = await mkdtemp(join(import.meta.dirname, "atomic-file-"));
    folders.push(root);
    const output = join(root, "manifest.json");
    await writeFile(output, "old\n");

    await atomicWriteFile(output, "new\n");

    expect(await readFile(output, "utf8")).toBe("new\n");
    expect((await readdir(root)).filter((name) => /\.(tmp|bak)$/.test(name))).toEqual([]);
  });

  it("replaces the complete prior report directory", async () => {
    const root = await mkdtemp(join(import.meta.dirname, "atomic-"));
    folders.push(root);
    const output = join(root, "resource-data");
    await mkdir(output);
    await writeFile(join(output, "errors.md"), "stale failure");

    await replaceDirectory(output, {
      "resources.csv": "resourceKey\n",
      "status.json": "{}\n",
    });

    expect(await readFile(join(output, "resources.csv"), "utf8")).toBe("resourceKey\n");
    await expect(readFile(join(output, "errors.md"), "utf8")).rejects.toThrow();
  });

  it("preserves existing output and removes staging files when staging fails", async () => {
    const root = await mkdtemp(join(import.meta.dirname, "atomic-failure-"));
    folders.push(root);
    const output = join(root, "resource-data");
    await mkdir(output);
    await writeFile(join(output, "status.json"), "old\n");

    await expect(
      replaceDirectory(output, {
        "missing/status.json": "new\n",
      }),
    ).rejects.toThrow();

    expect(await readFile(join(output, "status.json"), "utf8")).toBe("old\n");
    expect((await readdir(root)).filter((name) => name.includes(".tmp"))).toEqual([]);
  });

  it.runIf(process.platform === "win32")(
    "retries a transient Windows rename error without losing the previous output",
    async () => {
      const root = await mkdtemp(join(import.meta.dirname, "atomic-retry-"));
      folders.push(root);
      const output = join(root, "resource-data");
      await mkdir(output);
      await writeFile(join(output, "status.json"), "old\n");
      vi.mocked(rename).mockRejectedValueOnce(
        Object.assign(new Error("locked"), { code: "EPERM" }),
      );

      await replaceDirectory(output, { "status.json": "new\n" });

      expect(await readFile(join(output, "status.json"), "utf8")).toBe("new\n");
    },
  );

  it("propagates non-transient rename errors and preserves the previous output", async () => {
    const root = await mkdtemp(join(import.meta.dirname, "atomic-rename-failure-"));
    folders.push(root);
    const output = join(root, "resource-data");
    await mkdir(output);
    await writeFile(join(output, "status.json"), "old\n");
    const original = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(rename)
      .mockImplementationOnce(original.rename)
      .mockRejectedValueOnce(Object.assign(new Error("disk failure"), { code: "EIO" }));

    await expect(replaceDirectory(output, { "status.json": "new\n" })).rejects.toThrow(
      "disk failure",
    );

    expect(await readFile(join(output, "status.json"), "utf8")).toBe("old\n");
    expect((await readdir(root)).filter((name) => name.includes(".tmp"))).toEqual([]);
  });

  it.runIf(process.platform === "win32")(
    "surfaces persistent access failures without losing the previous output",
    async () => {
      const root = await mkdtemp(join(import.meta.dirname, "atomic-locked-"));
      folders.push(root);
      const output = join(root, "resource-data");
      await mkdir(output);
      await writeFile(join(output, "status.json"), "old\n");
      vi.mocked(rename).mockRejectedValue(Object.assign(new Error("locked"), { code: "EPERM" }));

      await expect(replaceDirectory(output, { "status.json": "new\n" })).rejects.toThrow("locked");

      expect(vi.mocked(rename).mock.calls.length).toBeGreaterThan(1);
      expect(vi.mocked(rename).mock.calls.length).toBeLessThanOrEqual(6);
      expect(await readFile(join(output, "status.json"), "utf8")).toBe("old\n");
    },
  );
});
