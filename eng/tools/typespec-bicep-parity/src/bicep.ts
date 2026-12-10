import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { parseLogSources } from "./scopes.ts";

export interface BicepProperty {
  name: string;
  flags: number;
}

export interface BicepResource {
  type: string;
  apiVersion: string;
  readableScopes: number;
  writableScopes: number;
  /** Literal values when `name` is constrained to constants (singletons). */
  nameLiterals: string[];
  nameIsOpenString: boolean;
  bodyProperties: BicepProperty[];
  propertiesBag: string[];
  /** `active` when generated/index.json points at this file for this type@version. */
  status: "active" | "shadowed";
}

export interface BicepFunction {
  name: string;
  resourceType: string;
  apiVersion: string;
}

export interface BicepVersion {
  provider: string;
  apiVersion: string;
  file: string;
  resources: BicepResource[];
  functions: BicepFunction[];
}

export interface BicepFolder {
  /** Folder path relative to `generated/`, e.g. `advisor` or `_tsp/dns`. */
  folder: string;
  partition: "standard" | "tsp" | "legacy";
  sources: string[];
  /**
   * For `<base>_<n>` folders: the readme the generator's naming rule points at (index n of the
   * path-sorted `resource-manager` readmes under `specification/<base>` at the pinned specs commit).
   */
  indexedSource?: string;
  /** `log`: log.out agrees with the index; `index`: no log.out, sources taken from the index; `stale`: the index no longer matches (readme moved/removed since generation). */
  sourceCheck?: "log" | "index" | "stale";
  versions: BicepVersion[];
}

type TypeEntry = { $type: string; [key: string]: unknown };
type Ref = { $ref: string };

function localIndex(ref: Ref | undefined): number | undefined {
  if (!ref?.$ref) return undefined;
  const match = /#\/(\d+)$/.exec(ref.$ref);
  return match && !ref.$ref.slice(0, ref.$ref.indexOf("#")) ? Number(match[1]) : undefined;
}

function resolveObject(types: TypeEntry[], ref: Ref | undefined): TypeEntry | undefined {
  const index = localIndex(ref);
  if (index === undefined) return undefined;
  const entry = types[index];
  if (entry?.$type === "DiscriminatedObjectType") return entry;
  return entry;
}

function nameShape(types: TypeEntry[], ref: Ref | undefined): { literals: string[]; open: boolean } {
  const literals: string[] = [];
  let open = false;
  const visit = (current: Ref | undefined, depth: number) => {
    const index = localIndex(current);
    if (index === undefined || depth > 4) {
      open = true;
      return;
    }
    const entry = types[index];
    if (entry.$type === "StringLiteralType") literals.push(String(entry.value));
    else if (entry.$type === "UnionType") {
      for (const element of (entry.elements as Ref[]) ?? []) visit(element, depth + 1);
    } else open = true;
  };
  visit(ref, 0);
  return { literals, open };
}

function objectProperties(entry: TypeEntry | undefined): Record<string, { type: Ref; flags: number }> {
  if (!entry) return {};
  if (entry.$type === "ObjectType") {
    return (entry.properties ?? {}) as Record<string, { type: Ref; flags: number }>;
  }
  if (entry.$type === "DiscriminatedObjectType") {
    // Bicep moves the discriminator out of baseProperties into the variant elements.
    const base = { ...((entry.baseProperties ?? {}) as Record<string, { type: Ref; flags: number }>) };
    if (typeof entry.discriminator === "string" && !base[entry.discriminator]) base[entry.discriminator] = { type: { $ref: "#/0" } as Ref, flags: 0 };
    return base;
  }
  return {};
}

export function parseTypesJson(
  content: string,
  file: string,
  activeRefs: Set<string>,
): Omit<BicepVersion, "provider" | "apiVersion" | "file"> {
  const types = JSON.parse(content) as TypeEntry[];
  const resources: BicepResource[] = [];
  const functions: BicepFunction[] = [];
  types.forEach((entry, index) => {
    if (entry.$type === "ResourceType") {
      const [type, apiVersion] = String(entry.name).split("@");
      const body = resolveObject(types, entry.body as Ref);
      // Discriminated bodies: union the variant properties; a `name` discriminator constrains the name to the variant keys.
      const variants =
        body?.$type === "DiscriminatedObjectType"
          ? Object.entries((body.elements ?? {}) as Record<string, Ref>).map(([key, ref]) => ({ key, props: objectProperties(resolveObject(types, ref)) }))
          : [];
      const properties = Object.assign({}, objectProperties(body), ...variants.map((variant) => variant.props));
      const nameDiscriminated = body?.$type === "DiscriminatedObjectType" && body.discriminator === "name";
      const shape = nameDiscriminated ? { literals: variants.map((variant) => variant.key), open: false } : nameShape(types, properties.name?.type);
      const bagRefs = [properties.properties?.type, ...variants.map((variant) => variant.props.properties?.type)];
      const bagKeys = new Set(
        bagRefs.flatMap((ref) => {
          const bag = resolveObject(types, ref);
          // A discriminated `properties` bag: union the variants, matching the TypeSpec extractor.
          const variantBags = bag?.$type === "DiscriminatedObjectType" ? Object.values((bag.elements ?? {}) as Record<string, Ref>).map((r) => resolveObject(types, r)) : [];
          return [bag, ...variantBags].flatMap((b) => Object.keys(objectProperties(b)));
        }),
      );
      resources.push({
        type,
        apiVersion,
        readableScopes: Number(entry.readableScopes ?? 0),
        writableScopes: Number(entry.writableScopes ?? 0),
        nameLiterals: shape.literals.sort(),
        nameIsOpenString: shape.open,
        bodyProperties: Object.entries(properties)
          .map(([name, value]) => ({ name, flags: (value as any).flags }))
          .sort((a, b) => a.name.localeCompare(b.name)),
        propertiesBag: [...bagKeys].sort(),
        status: activeRefs.has(`${file}#/${index}`) ? "active" : "shadowed",
      });
    } else if (entry.$type === "ResourceFunctionType") {
      functions.push({
        name: String(entry.name),
        resourceType: String(entry.resourceType),
        apiVersion: String(entry.apiVersion),
      });
    }
  });
  return { resources, functions };
}

async function isDirectory(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isDirectory();
  } catch {
    return false;
  }
}

async function loadActiveRefs(generated: string): Promise<Set<string>> {
  const index = JSON.parse(await readFile(join(generated, "index.json"), "utf8")) as {
    resources: Record<string, Ref>;
  };
  return new Set(Object.values(index.resources).map((ref) => ref.$ref));
}

async function readFolder(
  generated: string,
  folder: string,
  partition: BicepFolder["partition"],
  activeRefs: Set<string>,
): Promise<BicepFolder> {
  const root = join(generated, folder);
  let sources: string[] = [];
  try {
    sources = parseLogSources(await readFile(join(root, "log.out"), "utf8"));
  } catch {
    sources = [];
  }
  const versions: BicepVersion[] = [];
  for (const provider of (await readdir(root)).sort()) {
    if (!(await isDirectory(join(root, provider)))) continue;
    for (const apiVersion of (await readdir(join(root, provider))).sort()) {
      const file = `${folder}/${provider}/${apiVersion}/types.json`;
      let content: string;
      try {
        content = await readFile(join(generated, file), "utf8");
      } catch {
        continue;
      }
      versions.push({ provider, apiVersion, file, ...parseTypesJson(content, file, activeRefs) });
    }
  }
  return { folder, partition, sources, versions };
}

export async function readBicepInventory(bicepRoot: string, specsRoot?: string): Promise<BicepFolder[]> {
  const generated = join(bicepRoot, "generated");
  const activeRefs = await loadActiveRefs(generated);
  const folders: BicepFolder[] = [];
  for (const name of (await readdir(generated)).sort()) {
    if (!(await isDirectory(join(generated, name)))) continue;
    if (name === "_tsp" || name === "_legacy") {
      for (const child of (await readdir(join(generated, name))).sort()) {
        folders.push(
          await readFolder(
            generated,
            `${name}/${child}`,
            name === "_tsp" ? "tsp" : "legacy",
            activeRefs,
          ),
        );
      }
      continue;
    }
    folders.push(await readFolder(generated, name, "standard", activeRefs));
  }
  if (specsRoot) await checkIndexedSources(folders, specsRoot);
  return folders;
}

/**
 * bicep-types-az names a folder `<base>_<n>` when `specification/<base>` has several
 * `resource-manager` readmes; n is the readme's index in case-insensitive path order
 * (bicep-types-az src/generator/src/pathData.ts). Use that to cross-check or fill `sources`.
 */
async function checkIndexedSources(folders: BicepFolder[], specsRoot: string): Promise<void> {
  const specification = join(specsRoot, "specification");
  let specDirs: string[];
  try {
    specDirs = await readdir(specification);
  } catch {
    return;
  }
  const readmeCache = new Map<string, string[]>();
  for (const folder of folders) {
    if (folder.partition !== "standard") continue;
    const match = /^(.*)_(\d+)$/.exec(folder.folder);
    if (!match) continue;
    const dir = specDirs.find((d) => lower(d) === match[1]);
    let readmes: string[] = [];
    if (dir) {
      if (!readmeCache.has(dir)) {
        const found: string[] = [];
        await collectReadmes(join(specification, dir), `specification/${dir}`, found);
        readmeCache.set(dir, found.sort((a, b) => (lower(a) < lower(b) ? -1 : lower(a) > lower(b) ? 1 : 0)));
      }
      readmes = readmeCache.get(dir)!;
    }
    folder.indexedSource = readmes[Number(match[2])];
    if (folder.sources.length === 0 && folder.indexedSource) {
      folder.sources = [folder.indexedSource];
      folder.sourceCheck = "index";
    } else {
      folder.sourceCheck = folder.sources.some((s) => lower(s) === lower(folder.indexedSource ?? "")) ? "log" : "stale";
    }
  }
}

async function collectReadmes(dir: string, rel: string, out: string[]): Promise<void> {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name !== "node_modules") await collectReadmes(join(dir, entry.name), `${rel}/${entry.name}`, out);
    } else if (lower(entry.name) === "readme.md" && rel.split("/").includes("resource-manager")) {
      out.push(`${rel}/${entry.name}`);
    }
  }
}
const lower = (s: string) => s.toLowerCase();
