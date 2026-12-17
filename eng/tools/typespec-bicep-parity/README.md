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
| 🔧 TypeSpec encoding changes | An existing spec must change, API-neutrally (for example, register a resource). One PR per spec. Each issue has a fix type, a size (simple / moderate / complex), a verdict, a specific fix, its relation to `provider-or-resource-operation` (PORO), and source links. |
| 📚 Library changes | The spec is correct; `resolveArmResources` must change (for example, versioned resolution drops a resource whose model lives outside the service namespace). |
| ⚙️ Bicep emitter changes | The metadata is sufficient; a Bicep emitter needs a mapping or filter rule. |
| ⏸ Missing APIs | No TypeSpec for the folder, Bicep api-versions TypeSpec doesn't describe, or resources only in hand-written swagger. |
| ℹ️ No Bicep impact | Operations the resolver drops where Bicep has no resource or function. |

Size indicates review difficulty. `burndown.md` turns sizes into a per-bucket plan: TypeSpec encoding fixes (easy specs
in parallel on day 1 with a 2-day review; moderate specs one per day, serially, starting the day after, each with a 2-day
review) and zero-resource specs (3-day serial implementations after the encoding fixes, each with a 2-day review), on a
working-day calendar, with burndown charts (`burndown-*.svg`) of the fixed baseline (`burndown-plan.json` next to the
history file) against actuals from `history.csv`. Library and emitter fixes are listed with their GitHub issues; other
categories are not charted. The report also reports
the folders and folder+api-version pairs that are **ready now** (no TypeSpec, library or missing-API
issue).

When a `provider-or-resource-operation` lint report (`categories.json`) is supplied with `--lint`, every
TypeSpec issue gets a PORO relation: **fixed by PORO** (resolving the linked violation as described —
segment, key, parent, singleton — resolves the issue), **related** (a violation exists but its effect
is unknown), **rule gap** (the unregistered-resource pattern, not flagged by the rule), or
**Bicep-specific**. Every violation is also accounted for in reverse by its effect on the Bicep types.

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
   With `--rules`, the same compile enables those linter rules (even when disabled by default) and records each
   diagnostic's rule, message, target, source line, and HTTP verb/path. The run is resumable: existing outputs are
   reused unless `--force` is passed.
3. **compare** (`src/compare.ts`): applies the TypeSpec→Bicep mapping (scopes from the operation
   kind plus the pre-`providers` instance path, names from `@key`/`@singleton`, the body from the PUT
   request and GET response, functions from POST `list*` actions) and emits raw findings.
4. **classify** (`src/worklist.ts`): turns findings into deduplicated issues with a fix type, bucket, size,
   TypeSpec-specific fix text, registration details (required segment/key/parent compared with what
   the model declares), source links, the lint verdict and PORO relation. Fix-type guidance is in `src/guide.ts`.
5. **diagnose** (`src/diagnose.ts`): gives each issue a verdict from the operation's ARM decorators, resource
   registration, `@armResourceOperations` interface, PORO findings and the generated versioned swagger: encoding
   (with a cause and the lint rule that catches it), breaking wire-API change, `resolveArmResources` bug, design,
   Bicep discussion, emitter, not in TypeSpec, or research. Items needing consultation (breaking-change approval,
   library fix, service team) are listed separately, with tracking issues from `defaultTracking`.
6. **report** (`src/report.ts`): writes `README.md` (executive summary), `fix-guide.md`,
   `specs/<spec>.md` (one page per spec with every issue), `lint-correlation.md` and `poro/<project>.md` (PORO correlation), `poro-gaps.md`/`poro-gaps.json`
   (PORO coverage gaps, from `src/poro-gaps.ts`: every operation behind an encoding issue whose cause is in the
   rule's scope but which the rule does not report, with the reason it is silent and a proposed rule change),
   `rules.md`/`rules/<rule>.md`/`rules.json` (with `--rules`, from `src/rule-correlation.ts`: which encoding issues and
   zero-resource specs each enabled rule flags, the encoding issues no rule flags, and findings with no parity issue), `emitter.md`,
   `coverage.md`, `prevention.md` (proposed lint rules and checks), `methodology.md`, `worklist.json`,
   `findings.json`, `burndown.md`/`burndown.csv`/`burndown-*.svg` (plan), `issues-by-spec.csv`, `manifest.json`, an appendable `history.csv`, and a static
   `dashboard/index.html`. `breakdown.md` puts every Bicep `types.json` in exactly one category; issue
   categories apply only to api-versions TypeSpec describes. Every issue links its TypeSpec project directory,
   its primary TypeSpec source line, and its Bicep folder, all pinned to the commits in `manifest.json`.

## Refreshing the report

`scripts/refresh.ps1` runs a whole snapshot: it optionally updates the checkouts (`-UpdateRepos`) and installs the
specs dependencies, runs every stage, redoes cached extracts when the specs commit changed (tracked in
`<work>/specs-commit.txt`), retries failed extracts once with a longer timeout, runs `check`, and with `-Publish`
commits and pushes the report branch. The skill
[`.github/skills/arm-bicep-parity-report`](../../../.github/skills/arm-bicep-parity-report/SKILL.md) describes the
whole workflow, including refreshing the PORO lint report and filing tracking issues.

```powershell
pwsh eng/tools/typespec-bicep-parity/scripts/refresh.ps1 `
  -Specs C:\src\bicep-parity\specs -Bicep C:\src\bicep-types-az -Work C:\src\bicep-parity\work `
  -ReportBranch C:\src\bicep-parity\report-branch -Lint <lint-report>\categories.json -UpdateRepos -Publish
```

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
| stage | `inventory`, `extract`, `compare`, `report`, `check`, `all` (all stages, then `check`), or `diff` (`--base`/`--head` report directories → markdown at `--out`; `--append` to add a section) |
| `--bicep` | bicep-types-az checkout |
| `--specs` | azure-rest-api-specs checkout, ideally at the commit Bicep types were generated from |
| `--work` | cache directory (`inventory.json`, `extract/*.json`) |
| `--out` | report directory |
| `--filter <text>` | only extract projects whose directory contains the text (used to verify a spec fix) |
| `--force` | re-extract even when a cached result exists |
| `--concurrency`, `--timeout` | worker pool size and per-project timeout in seconds |
| `--date` | snapshot date written to the report |
| `--history <csv>` | append this snapshot's totals (including specs remaining per burndown bucket) to a history file |
| `--plan-start <yyyy-MM-dd>` | first working day of the burndown plan (default: the Monday after `--date`) |
| `--holidays <MM-dd,...>` | non-working days for the plan (default `12-21,12-22,12-23,12-24,12-25,12-31,01-01`) |
| `--replan` | recompute the burndown baseline instead of reusing `burndown-plan.json` |
| `--lint <categories.json>` | `provider-or-resource-operation` lint report used for the lint verdicts |
| `--rules <rule,...>` | linter rules to enable during `extract` and correlate in `rules.md` (short names are ARM rules) |
| `--previous <report dir>` | previous snapshot, compared in `changes.md` (`refresh.ps1` defaults to the latest earlier `Report_*`) |
| `--library-baseline <report dir>` | report built from the same inputs with the released ARM library; `changes.md` isolates the library's effect and the report keeps its `library-baseline-worklist.json` |
| `--arm-library <label>`, `--arm-library-commit <sha>` | label of the installed ARM library for the report, and the typespec-azure commit for rule documentation links |

`check` validates a generated report and exits non-zero on errors: the `breakdown.md` total must equal the number of
`types.json` files in bicep-types-az, every relative link must resolve, and the history row must exist. It warns about
extract failures, a lint report for a different specs commit, *unexplained* PORO gaps, and library/design issues
without a tracking issue (`defaultTracking` and `trackingTitles` in `src/diagnose.ts`).

### Unreleased ARM library

To run against an unreleased ARM library (for example a release branch with new rules), use a dedicated specs
checkout, install its dependencies, then build and install the library from a typespec-azure checkout:

```powershell
pwsh eng/tools/typespec-bicep-parity/scripts/install-arm-build.ps1 -TypeSpecAzure <typespec-azure> -Specs <specs>
```

It compiles `typespec-azure-resource-manager` against the specs checkout's installed compiler packages and installs it
as `<version>-dev.<commit>`. Pass `-Rules`, `-ArmLibrary` and `-ArmLibraryCommit` to `refresh.ps1`; the extract cache
is redone when the installed ARM version or the rules change.

To isolate the library's effect, also extract the same specs with the released library (reinstall it, run `extract`
into a separate `--work` without `--rules`, then `report` into a scratch directory with the same `--lint`), reinstall
the build, and pass the scratch report directory as `-LibraryBaseline`.

To verify a spec fix, check out the PR branch in `--specs`, then run
`extract --filter <project> --force` followed by `report`. The issue should disappear from that
spec's page.

## Tests

```console
cd eng/tools/typespec-bicep-parity
node --test
```
