# TypeSpec ↔ Bicep type parity

Compares what `resolveArmResources` (from `@azure-tools/typespec-azure-resource-manager`) returns for
resource-manager TypeSpec projects in this repository with the Bicep type data in the `generated/`
folder of [Azure/bicep-types-az](https://github.com/Azure/bicep-types-az). Each finding is
categorized so the report can serve as a burndown of the metadata fixes needed before Bicep types can
be generated directly from TypeSpec resource metadata.

It answers six questions:

| # | Question | Where the report answers it |
| --- | --- | --- |
| Q1 | Can each bicep-types-az `generated/<folder>` be correlated with a spec folder? | `coverage.md` (correlation column) |
| Q2 | Does each folder have TypeSpec, and what are the gaps? | `coverage.md`, `no-typespec.md` |
| Q3 | Does the metadata suffice for `types.json`/`types.md` (scopes, names, bodies, functions)? | `metadata-contract.md`, `scope.*`/`model.*` findings |
| Q4 | Where does TypeSpec find more resources than Bicep, and how can they be filtered? | `resource.extra-*` findings |
| Q5 | Where are there resource encoding gaps? | `resource.not-recognized`, `library.operation-dropped`, `operation.unassociated` |
| Q6 | Where do names differ, and is there an algorithmic mapping? | `name.*` findings |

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
3. **compare**: applies the TypeSpec→Bicep mapping (see `metadata-contract.md` in the report)
   and emits findings with categories from `src/categories.ts`. Each category has a question, owner,
   blocker flag, fix, and lint/check proposal.
4. **report**: writes the executive summary `README.md`, detail pages, per-folder pages
   `specs/<folder>.md`, `burndown.csv`, `metrics.json`, `findings.json`, `manifest.json`, an
   appendable `history.csv`, and a static `dashboard/index.html`.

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
  --history C:\tmp\bicep-parity-history.csv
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
| `--history <csv>` | append this snapshot's per-category totals to a burndown history file |

To verify a spec fix, check out the PR branch in `--specs`, then run
`extract --filter <project> --force` followed by `report`. The finding should disappear from that
folder's page.

## Tests

```console
cd eng/tools/typespec-bicep-parity
node --test
```
