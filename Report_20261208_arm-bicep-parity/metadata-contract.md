# Metadata contract: resolveArmResources → Bicep types.json / types.md

[← summary](README.md)

`types.md` is rendered from `types.json`, so sufficiency for `types.json` implies `types.md`.

| Bicep field | Derivation from resolveArmResources | Status | Evidence (this snapshot) |
| --- | --- | --- | --- |
| `ResourceType.name` (`Type@ver`) | `resourceType.provider` + `/` + `resourceType.types.join('/')` + `@` + projected version | ✅ derivable | Case differs in 1 resource-versions (case-insensitive key is algorithmic). Parameterized segments need expansion (3). |
| `readableScopes` | ∪ deriveScope(prefix before last `/providers/{ns}` of each `lifecycle.read` path); `{scope}`/nested provider ⇒ All | ✅ derivable | Missing GET association: 10; differing scope sets: 7; underivable prefixes: 1. |
| `writableScopes` | ∪ deriveScope over `lifecycle.createOrUpdate` **and** `lifecycle.update` paths | ✅ derivable (rule needed) | PATCH-only writable: 4; PUT not associated: 19; mismatched: 4. |
| `body` object (GET shape) | `ResolvedResource.type` model walked with `walkPropertiesInherited` + `resolveEncodedName` | ✅ derivable | Envelope drift: 73; properties-bag drift: 78. |
| `body` (PUT shape, writeOnly flags) | Union of `createOrUpdate` request body and `read` response model properties (Bicep `getObjectTypeProperties`); WriteOnly = in PUT body but not GET model; ReadOnly = `@visibility(Lifecycle.Read)` | ✅ names / ⚠️ flags need visibility analysis | Property names compared (top level + `properties` bag); flags not compared in this snapshot. |
| `name` property | `@singleton` keyValue or literal/union type of the model's `name` property / key path param | ⚠️ partial | Bicep has literal names but TypeSpec doesn't: 57 resource-versions. |
| `ResourceFunctionType` (list*) | POST `actions`/`lists` on the resource, function name = last path segment | ⚠️ partial | Missing attachments: 226; ops dropped entirely by the resolver: 53 findings. |
| Provider-level functions | `providerOperations` POSTs | ❌ incomplete | Namespace-level ops are dropped by `getResourceOperation` (requires `operation.interface`). |
| Resource set (which types exist) | `Provider.resources` filtered to those with lifecycle `read` or `createOrUpdate` | ⚠️ filter rule needed | Synthetic/list-only resources: 402; resources Bicep has that the resolver doesn't: 353. |
| api-version | `resolveArmResources(program, { serviceVersions })` per `Versions` enum member | ✅ derivable | Multi-service projects need one selection per namespace. |
| Discriminated bodies / `kind` | `@discriminator` on resource model | ⚠️ partial | Discriminator property is restored to base properties for comparison; variant elements not yet compared. |
