# Reusable ARM reporting tools

This branch collects the reusable ARM reporting collateral produced during the repository-wide
TypeSpec analysis work. It intentionally excludes generated reports, per-project CSV and status
files, service specification fixes, and linter ruleset or suppression changes.

## Repository-wide resource data generator

The
[`typespec-arm-resource-data` tool](https://github.com/markcowl/azure-rest-api-specs/tree/reusable-arm-tools/eng/tools/typespec-arm-resource-data)
discovers Git-tracked resource-manager TypeSpec projects without a static inventory, compiles their
entrypoints with emitters disabled, resolves ARM resources and operations, and writes per-project
and aggregate reports.

The generator is deterministic and resumable. It sorts canonical output, records immutable source
and tool commits, hashes project inputs and generated outputs, validates dependency and optional
package provenance, retries timeouts once, preserves failure records, supports filtered runs, and
merges only compatible prior results when `--resume` is used.

The CLI supports the `no-resource-name-conflict`, `provider-or-resource-operation`,
`use-operation-decorator`, and `arm-resource-action-attachment` rules, including structured
diagnostics and semantic correlation with resolved operations. The action-attachment mode reports
registered POST actions with extra child `type/{name}` path segments and recommends correcting the
route or attaching the action to the terminal child resource, creating intermediate resources when
needed. Operation reports include per-spec counts and links to detailed findings.
The selected rule must be present in the installed ARM library. The parameterized prompt below
describes the controlled adaptation required for other ARM lint rules, including rule-semantic
fixtures and resource, operation, hybrid, or uncorrelated report modes; `--rule` is not a generic
arbitrary-rule switch.

Install dependencies from the repository root, then run the package checks:

```console
pnpm install
pnpm --dir eng/tools/typespec-arm-resource-data run check
```

Show all generator options:

```console
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --help
```

Run a filtered, resumable report:

```console
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js \
  --service network \
  --report-directory Report_YYYYMMDD_no-resource-name-conflict \
  --source-ref upstream/main \
  --tool-source-commit reusable-arm-tools \
  --resume
```

For a compatible checkout hosted in another GitHub repository, pass its canonical source name so
the manifest and immutable links identify the correct repository:

```console
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js \
  --report-directory Report_YYYYMMDD_no-resource-name-conflict-rpsaas \
  --source-ref RPSaaSMaster \
  --source-repository Azure/azure-rest-api-specs-pr
```

Compare two completed `no-resource-name-conflict` reports after copying them into one publication
checkout:

```console
node .github/scripts/compare-no-resource-name-conflict-reports.mjs \
  --root . \
  --main-report Report_YYYYMMDD_no-resource-name-conflict-main \
  --comparison-report Report_YYYYMMDD_no-resource-name-conflict-rpsaas \
  --output-directory Report_YYYYMMDD_no-resource-name-conflict-main-vs-rpsaas
```

The comparison validates revision-pinned source links, preserves each repository's provenance,
classifies shared and branch-only findings, and emits project-level and per-finding remediation
guidance plus machine-readable JSON.

For a provider-operation report, select `--rule provider-or-resource-operation`. To regenerate its
compact summary without compiling projects, use `--operation-summary` with the same
`--report-directory`. To create a category key and grouped per-spec findings with recommended
fixes, use `--operation-categories` with that directory and the original report's installed
compiler and ARM package. Its semantic follow-up is resumable. Wrong-resource and wrong-decorator
items are supplementary potential findings, not additional rule diagnostics; categories can
overlap for the same operation. The original manifest, diagnostics, and detail reports remain
unchanged.

For an action-attachment report, select `--rule arm-resource-action-attachment` and provide an
explicit ARM source commit or package provenance. The rule has no verified behavior baseline until
it is published. Fixed literal/literal singleton pairs are outside its scope; its findings are
recommendations, not validated service fixes. Add `--bicep-parity <dir> --bicep-parity-url <url>`
to an existing action-attachment report to compare it with a Bicep parity report's ancestor-action
candidates. This adds executive-summary statistics, explains each unreported candidate, and adds a
Bicep parity entry to every finding.

See the [tool README](https://github.com/markcowl/azure-rest-api-specs/blob/reusable-arm-tools/eng/tools/typespec-arm-resource-data/README.md)
for provenance options, output details, and additional examples.

## TypeSpec ↔ Bicep type parity

The
[`typespec-bicep-parity` tool](https://github.com/markcowl/azure-rest-api-specs/tree/reusable-arm-tools/eng/tools/typespec-bicep-parity)
compares `resolveArmResources` output for every resource-manager TypeSpec project with Bicep type
data in `Azure/bicep-types-az` `generated/`. It covers folder correlation, TypeSpec coverage, the
scope/name/body mapping, extra and missing resources, and resolver gaps. Each difference is classified
as a TypeSpec fix (with a fix type, an effort estimate, and source links), out of scope, a Bicep
generator rule, or no Bicep impact. Issues are correlated with `provider-or-resource-operation` lint
violations (verdict Yes or Unknown). It writes an executive summary, a fix guide, per-spec issue pages,
`burndown.csv`, an appendable `history.csv`, and a static dashboard.
The [regeneration prompt](https://github.com/markcowl/azure-rest-api-specs/blob/reusable-arm-tools/.github/prompts/generate-arm-bicep-parity-report.prompt.md)
describes how to take a new snapshot.

## Package feeds

Never install from the public npm registry (`registry.npmjs.org`).

- Default registry for every install: the CFS proxy, `https://packagefeedproxy.microsoft.io/npm/`.
- Newly published `@typespec/*` and `@azure-tools/*` packages can stay quarantined in CFS for a while, so the install fails with `ERR_PNPM_FETCH_404`. Get those packages from the Azure SDK feed, `https://pkgs.dev.azure.com/azure-sdk/public/_packaging/azure-sdk-for-js/npm/registry/`. Scope it to our package scopes rather than setting it as the global registry:

  ```bash
  pnpm install \
    --config.registry=https://packagefeedproxy.microsoft.io/npm/ \
    --config.@typespec:registry=https://pkgs.dev.azure.com/azure-sdk/public/_packaging/azure-sdk-for-js/npm/registry/ \
    --config.@azure-tools:registry=https://pkgs.dev.azure.com/azure-sdk/public/_packaging/azure-sdk-for-js/npm/registry/
  ```

- After installing, run `git diff --stat pnpm-lock.yaml`. Revert any rewritten tarball URLs or integrity hashes for packages you did not mean to change.

## Reusable prompts

- [Generate an arbitrary ARM linter-rule report](https://github.com/markcowl/azure-rest-api-specs/blob/reusable-arm-tools/.github/prompts/generate-arm-linter-rule-report.prompt.md)
  defines the parameterized workflow for establishing rule semantics, choosing a correlation mode,
  adapting the generator, validating fixtures, publishing a reproducible report branch, and
  recording exact provenance.
- [Generate a `no-resource-name-conflict` report](https://github.com/markcowl/azure-rest-api-specs/blob/reusable-arm-tools/.github/prompts/generate-no-resource-name-conflict-report.prompt.md)
  is the concrete workflow used for the latest specialized ARM lint report.
- [Generate an `arm-resource-action-attachment` report](https://github.com/markcowl/azure-rest-api-specs/blob/reusable-arm-tools/.github/prompts/generate-arm-action-attachment-report.prompt.md)
  documents the release-branch rule package provenance and source-linked recommendation workflow.

Related reusable collateral for the ARM linter and report-side rule analysis is maintained in the
[`markcowl/typespec-azure` `reusable-arm-tools` branch](https://github.com/markcowl/typespec-azure/tree/reusable-arm-tools).

## Output examples

- [`Report_20261106`](https://github.com/markcowl/azure-rest-api-specs/blob/59e16c42bb15e830d4c7cffc126a2ef2beae0b81/documentation/typespec-arm-resource-data/Report_20261106/README.md)
- [Latest `no-resource-name-conflict` report](https://github.com/markcowl/azure-rest-api-specs/blob/002b4225da63c22f5ce264fccccba6166c8d41bd/documentation/typespec-arm-resource-data/Report_20261124_no-resource-name-conflict/README.md)

These are links to published examples only; their generated outputs are not copied into this
branch.

## Copilot skills

The [action-attachment report skill](https://github.com/markcowl/azure-rest-api-specs/blob/reusable-arm-tools/.github/skills/arm-action-attachment-report/SKILL.md)
records the concrete scan, coverage, provenance, and report requirements.
