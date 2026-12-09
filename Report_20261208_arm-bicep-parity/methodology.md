# Methodology

[← summary](README.md)

1. **Inventory** — read every `generated/<folder>/<provider>/<api-version>/types.json` in bicep-types-az and its `log.out` swagger readme sources; correlate each readme to ARM TypeSpec projects (`tspconfig.yaml` whose autorest output lands next to that readme).
2. **Extract** — compile each TypeSpec project and call `resolveArmResources(program, { serviceVersions })` once per api-version. Record resources (type, name literals, scopes from lifecycle operation paths, body properties) and every HTTP operation with its source location and response model.
3. **Compare** — for each Bicep resource-version in an api-version that TypeSpec emits, find the resolved resource of the same type and compare scopes, name, top-level and `properties` bag properties, and `list*` functions. Bicep types that the resolver doesn't return are matched to TypeSpec operations on the same instance path to explain why.
4. **Classify** — each finding is bucketed (TypeSpec change / out of scope / generator rule / no impact) and given a fix type. Missing resources are sub-classified by scanning `resource-manager` swagger for the type's instance path (hand-written vs TypeSpec-generated). Registration details compute the TypeSpec default type segment (`pluralize(camelCase(Model))`) and key name (`camelCase(Model)Name`) exactly as `typespec-azure-resource-manager` does.
5. **Lint join** — `provider-or-resource-operation` findings are joined by (project, verb, path ignoring parameter names). Verdict **Yes** only when the issue is an unregistered resource and the violation is on its own GET/PUT; otherwise **Unknown**.
6. **Effort** — a heuristic per fix type (see fix guide), for burndown sizing only.

Regenerate with `node eng/tools/typespec-bicep-parity/src/cli.ts all --specs <specs> --bicep <bicep-types-az> --work <work> --lint <categories.json> --out <report>` (see `.github/prompts/generate-arm-bicep-parity-report.prompt.md`).
