import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { gunzipSync } from "node:zlib";

const root = resolve(process.argv[2]);
const artifacts = resolve(process.argv[3]);
const output = resolve(process.argv[4]);
const coreCommit = "b2a2faf41ffed43c2cb790c14691709c2b090c2a";
const packages = [
  [
    "@azure-tools/typespec-azure-resource-manager",
    "azure-tools-typespec-azure-resource-manager-0.75.0.tgz",
    "a679959957692c8dcd7244e9ee177b2fcd9c8603",
  ],
  [
    "@azure-tools/typespec-azure-core",
    "azure-tools-typespec-azure-core-0.75.0.tgz",
    "a679959957692c8dcd7244e9ee177b2fcd9c8603",
  ],
  ["@typespec/compiler", "typespec-compiler-1.19.0.tgz", coreCommit],
  ["@typespec/http", "typespec-http-1.19.0.tgz", coreCommit],
  ["@typespec/rest", "typespec-rest-0.89.0.tgz", coreCommit],
  ["@typespec/versioning", "typespec-versioning-0.89.0.tgz", coreCommit],
  ["@typespec/openapi", "typespec-openapi-1.19.0.tgz", coreCommit],
  ["@typespec/streams", "typespec-streams-0.89.0.tgz", coreCommit],
];
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const results = [];
for (const [name, filename, sourceCommit] of packages) {
  const tgz = await readFile(join(artifacts, filename));
  const tar = gunzipSync(tgz);
  const contents = [];
  for (let offset = 0; offset + 512 <= tar.length;) {
    const header = tar.subarray(offset, offset + 512);
    if (header.every((value) => value === 0)) break;
    const text = (start, end) =>
      header.subarray(start, end).toString().replace(/\0.*$/s, "");
    const prefix = text(345, 500);
    const entry = [prefix, text(0, 100)].filter(Boolean).join("/");
    const size = Number.parseInt(text(124, 136).trim() || "0", 8);
    const type = text(156, 157);
    if (type === "0" || type === "") {
      if (!entry.startsWith("package/") || entry.split("/").includes("..")) {
        throw new Error(`Unexpected tarball path: ${entry}`);
      }
      const path = entry.slice("package/".length);
      const expected = tar.subarray(offset + 512, offset + 512 + size);
      const actual = await readFile(join(root, "node_modules", name, path));
      if (!actual.equals(expected))
        throw new Error(`Installed bytes differ: ${name}/${path}`);
      contents.push([path, sha256(actual)]);
    }
    offset += 512 + Math.ceil(size / 512) * 512;
  }
  const metadata = JSON.parse(
    await readFile(join(root, "node_modules", name, "package.json")),
  );
  results.push({
    name,
    version: metadata.version,
    sourceCommit,
    tarball: filename,
    tarballSha256: sha256(tgz),
    tarballSha512Integrity: `sha512-${createHash("sha512").update(tgz).digest("base64")}`,
    installedPackageFilesVerified: contents.length,
    installedContentSha256: sha256(
      JSON.stringify(contents.sort(([a], [b]) => a.localeCompare(b))),
    ),
  });
}
await writeFile(
  output,
  `${JSON.stringify({ schemaVersion: 1, packages: results }, null, 2)}\n`,
);
console.log(
  `Verified installed bytes against all ${results.length} exact local packages.`,
);
