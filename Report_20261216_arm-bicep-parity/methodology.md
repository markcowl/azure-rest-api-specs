# Methodology

[← summary](README.md)

1. **Inventory** — read every `generated/<folder>/<provider>/<api-version>/types.json` in bicep-types-az and its `log.out` swagger readme sources; correlate each readme to ARM TypeSpec projects (`tspconfig.yaml` whose autorest output lands next to that readme).
2. **Extract** — compile each TypeSpec project and call `resolveArmResources(program, { serviceVersions })` once per api-version (and once unversioned, to detect resources the versioned call drops). Record resources (type, name literals, scopes from lifecycle operation paths, body properties) and every HTTP operation with its source location and response model.
3. **Compare** — for each Bicep resource-version in an api-version that TypeSpec emits, find the resolved resource of the same type and compare scopes, name, top-level and `properties` bag properties, and `list*` functions. Bicep types that the resolver doesn't return are matched to TypeSpec operations on the same instance path to explain why.
4. **Classify** — each finding gets a fix type and bucket (TypeSpec encoding / library / emitter / missing API / no impact) and a size (simple: mechanical; moderate: needs judgment within one spec; complex: touches many resources).
5. **Diagnose** — each issue gets a verdict from the operation's ARM decorators, resource registration, `@armResourceOperations` interface, PORO findings and the generated versioned swagger (encoding, wire-API/breaking, resolveArmResources bug, design, Bicep discussion, emitter, not in TypeSpec, research), and items needing consultation (breaking-change approval, library fix, service team) are flagged. Registration details compute the TypeSpec default type segment (`pluralize(camelCase(Model))`) and key name (`camelCase(Model)Name`) as `typespec-azure-resource-manager` does.
6. **PORO join** — `provider-or-resource-operation` findings are joined by (project, verb, path ignoring parameter names). Each TypeSpec issue gets a relation: fixed by PORO (the violation is on its own GET/PUT and the issue is an unregistered resource), related (effect unknown), rule gap (unregistered resource with no violation), or Bicep-specific. Every violation is also accounted for in reverse by its effect on Bicep.
7. **Ready now** — folders and folder+api-version pairs with no TypeSpec, library or missing-API issue.

API-neutral encoding fixes for a spec go in one PR; size indicates review difficulty. Completion dates in the [burndown plan](burndown.md) follow its stated assumptions (easy specs in parallel, moderate and zero-resource specs serially); they are planning estimates, not commitments.

Regenerate with `node eng/tools/typespec-bicep-parity/cmd/typespec-bicep-parity.js all --specs <specs> --bicep <bicep-types-az> --work <work> --lint <categories.json> --out <report>` (see `.github/prompts/generate-arm-bicep-parity-report.prompt.md`).
