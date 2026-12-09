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
      const bagKeys = new Set(bagRefs.flatMap((ref) => Object.keys(objectProperties(resolveObject(types, ref)))));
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

export async function readBicepInventory(bicepRoot: string): Promise<BicepFolder[]> {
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
  return folders;
}
