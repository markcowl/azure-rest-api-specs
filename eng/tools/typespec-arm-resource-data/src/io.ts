import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

async function renameWithRetry(source: string, target: string): Promise<void> {
  for (let attempt = 0; ; attempt++) {
    try {
      await rename(source, target);
      return;
    } catch (error) {
      if (
        process.platform !== "win32" ||
        !(error instanceof Error && "code" in error) ||
        !["EPERM", "EACCES", "EBUSY"].includes(String(error.code)) ||
        attempt >= 5
      ) {
        throw error;
      }
      await delay(50 * 2 ** attempt);
    }
  }
}

export async function atomicWriteFile(path: string, content: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  const suffix = `${process.pid}.${randomUUID()}`;
  const temporary = `${path}.${suffix}.tmp`;
  const backup = `${path}.${suffix}.bak`;
  await writeFile(temporary, content);
  let hadTarget = false;
  try {
    hadTarget = (await stat(path)).isFile();
  } catch {
    // Target does not exist.
  }
  if (hadTarget) await renameWithRetry(path, backup);
  try {
    await renameWithRetry(temporary, path);
  } catch (error) {
    if (hadTarget) await renameWithRetry(backup, path);
    throw error;
  } finally {
    await rm(temporary, { force: true });
  }
  await rm(backup, { force: true });
}

export async function replaceDirectory(
  target: string,
  files: Record<string, string>,
): Promise<void> {
  const staging = `${target}.${process.pid}.${Date.now()}.tmp`;
  const backup = `${target}.${process.pid}.${Date.now()}.bak`;
  await rm(staging, { recursive: true, force: true });
  try {
    await mkdir(staging, { recursive: true });
    for (const [name, content] of Object.entries(files)) {
      await writeFile(join(staging, name), content);
    }
    let hadTarget = false;
    try {
      hadTarget = (await stat(target)).isDirectory();
    } catch {
      // Target does not exist.
    }
    if (hadTarget) await renameWithRetry(target, backup);
    try {
      await renameWithRetry(staging, target);
    } catch (error) {
      if (hadTarget) await renameWithRetry(backup, target);
      throw error;
    }
    await rm(backup, { recursive: true, force: true });
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

export async function hashFiles(paths: string[], root: string): Promise<string> {
  const hash = createHash("sha256");
  for (const path of [...paths].sort()) {
    hash.update(relative(root, path).split(sep).join("/"));
    hash.update(await readFile(path));
  }
  return hash.digest("hex");
}
