# TypeSpec ↔ Bicep type parity

Compares what `resolveArmResources` (from `@azure-tools/typespec-azure-resource-manager`) returns for
resource-manager TypeSpec projects in this repository with the Bicep type data in the `generated/`
folder of [Azure/bicep-types-az](https://github.com/Azure/bicep-types-az). Each finding is
categorized so the report can serve as a burndown of the metadata fixes needed before Bicep types can
be generated directly from TypeSpec resource metadata.

It answers one question: **what must change in existing TypeSpec specs so that Bicep types generated
from `resolveArmResources` metadata are the same as today's `generated/` types?** Every difference is
classified into exactly one bucket:

| Bucket | Meaning |
| --- | --- |
| 🔧 Needs a TypeSpec change | An existing spec must change (for example, register a resource). Each issue has a fix type, an effort estimate, a specific fix, and source links. |
| ⏸ Out of scope | No TypeSpec exists for the folder, or the Bicep api-version is not in the owning TypeSpec project. |
| ⚙️ Bicep generator rule | The metadata is sufficient; the Bicep generator needs a mapping or filter rule. |
| ℹ️ No Bicep impact | Operations the resolver drops where Bicep has no resource or function. |

When a `provider-or-resource-operation` lint report (`categories.json`) is supplied with `--lint`, every
issue that has a related violation shows the violation link and a verdict. **Yes** means that fixing the
violation as described (segment, key, parent, singleton, or operation template) resolves the issue.
**Unknown** means a violation is related but the effect can't be determined (for example, the response
model is already registered as another type).

## How it works

1. **inventory**: reads `generated/index.json` and every `types.json` in bicep-types-az, which gives
   resource types, api-versions, readable/writable scopes, name literals, body properties, and
   resource functions. It also discovers tracked resource-manager TypeSpec projects with `git ls-files`
   and correlates Bicep folders with spec folders. Correlation uses the autorest `log.out` input paths,
   `tspconfig.yaml` `emitter-output-dir`/`output-dir`/`azure-resource-provider-folder`, and the
   directory layout.
2. **extract**: compiles each TypeSpec project in a child process (`src/extract-worker.ts`) with the
   specs repository's installed compiler and ARM library, with emitters disabled. It calls
   `resolveArmResources` once per service version and records resources, operations, models,
   provider operations, and the full HTTP operation list, which is used to detect dropped operations.
   The run is resumable: existing outputs are reused unless `--force` is passed.
3. **compare** (`src/compare.ts`): applies the TypeSpec→Bicep mapping (scopes from the operation
   kind plus the pre-`providers` instance path, names from `@key`/`@singleton`, the body from the PUT
   request and GET response, functions from POST `list*` actions) and emits raw findings.
4. **classify** (`src/worklist.ts`): turns findings into deduplicated issues with a fix type, effort,
   TypeSpec-specific fix text, registration details (required segment/key/parent compared with what
   the model declares), source links, and the lint verdict. Fix-type guidance is in `src/guide.ts`.
5. **report** (`src/report.ts`): writes `README.md` (executive summary), `fix-guide.md`,
   `specs/<spec>.md` (one page per spec with every issue), `lint-correlation.md`, `generator.md`,
   `coverage.md`, `prevention.md` (proposed lint rules and checks), `methodology.md`, `worklist.json`,
   `findings.json`, `burndown.csv`, `manifest.json`, an appendable `history.csv`, and a static
   `dashboard/index.html`.

## Usage

Run with Node 22.18 or later, which strips TypeScript natively. The specs checkout must have
`node_modules` installed (`npx pnpm install`).

```console
node eng/tools/typespec-bicep-parity/cmd/typespec-bicep-parity.js all \
  --bicep C:\src\bicep-types-az \
  --specs C:\src\azure-rest-api-specs \
  --work C:\tmp\bicep-parity-work \
  --out C:\tmp\Report_YYYYMMDD_arm-bicep-parity \
  --concurrency 8 --timeout 600 \
  --history C:\tmp\bicep-parity-history.csv \
  --lint <lint-report>\categories.json
```

| Option | Meaning |
| --- | --- |
| stage | `inventory`, `extract`, `compare`, `report`, or `all` |
| `--bicep` | bicep-types-az checkout |
| `--specs` | azure-rest-api-specs checkout, ideally at the commit Bicep types were generated from |
| `--work` | cache directory (`inventory.json`, `extract/*.json`) |
| `--out` | report directory |
| `--filter <text>` | only extract projects whose directory contains the text (used to verify a spec fix) |
| `--force` | re-extract even when a cached result exists |
| `--concurrency`, `--timeout` | worker pool size and per-project timeout in seconds |
| `--date` | snapshot date written to the report |
| `--history <csv>` | append this snapshot's per-fix-type totals to a burndown history file |
| `--lint <categories.json>` | `provider-or-resource-operation` lint report used for the lint verdicts |

To verify a spec fix, check out the PR branch in `--specs`, then run
`extract --filter <project> --force` followed by `report`. The issue should disappear from that
spec's page.

## Tests

```console
cd eng/tools/typespec-bicep-parity
node --test
```
