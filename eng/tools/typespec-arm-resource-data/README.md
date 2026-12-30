# TypeSpec ARM resource data

Generates deterministic ARM resource and operation reports for Git-tracked resource-manager
TypeSpec projects. The tool compiles `main.tsp` directly with the repository's installed TypeSpec
compiler, disables configured emitters, and calls `resolveArmResources` from the installed ARM
library. Analysis explicitly enables only the selected rule. It validates the configured ruleset
without running its other rules and retains compiler and ruleset errors. The default rule is
`@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`; select
`@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation` with `--rule` to
report operation classification violations instead, or select
`@azure-tools/typespec-azure-resource-manager/use-operation-decorator` to report incorrect or
missing ARM operation decorators, or
`@azure-tools/typespec-azure-resource-manager/model-as-resource` to report resource-shaped
operations missing ARM resource-operation decorators, or
`@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment` to report POST
resource actions whose route extends beyond their registered resource instance path with child
`type/{name}` segments. All five rules also accept their short names.

Project discovery is dynamic on every run. It queries Git for tracked
`specification/**/tspconfig.yaml` files, accepts resource-manager roots at any nesting depth, and
classifies each root from its current `main.tsp` and `client.tsp` entrypoints. There is no static
project inventory to update when projects are added, removed, or moved.

```console
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --service network --resume
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project Microsoft.Compute/Compute/Compute --concurrency 2
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --rule provider-or-resource-operation --report-directory Report_provider_operation
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --rule use-operation-decorator --project Microsoft.Example --report-directory Report_operation_decorator
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --rule model-as-resource --report-directory Report_model_as_resource
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --rule arm-resource-action-attachment --project Microsoft.Example --report-directory Report_action_attachment --arm-library-package-version 0.75.0 --arm-library-package-sha256 <sha256> --arm-library-source-commit <commit>
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --report-directory Report_action_attachment --bicep-parity <local-bicep-report-dir> --bicep-parity-url https://github.com/<owner>/<repo>/blob/<commit>/<Bicep-report-dir>
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --operation-summary --report-directory Report_provider_operation
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --operation-categories --report-directory Report_provider_operation --tool-source-commit reusable-arm-tools --resume
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --report-directory Report_20261105 --source-ref upstream/main --tool-source-commit HEAD
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --report-directory Report_RPSaaS --source-ref RPSaaSMaster --source-repository Azure/azure-rest-api-specs-pr
node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --report-directory Report_20261106 --source-ref upstream/main --arm-library-package-url https://pkg.pr.new/example.tgz --arm-library-package-version 0.74.0-pr.123.456 --arm-library-package-integrity sha512-AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA== --arm-library-package-sha256 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef --arm-library-pr 123 --arm-library-pr-head-sha 0123456789abcdef0123456789abcdef01234567
```

Each selected project receives a `resource-data/` directory. Successful projects contain
`resources.csv`, `operations.csv`, `diagnostics.json`, and `status.json`; projects with findings
also have a detailed `README.md`. Failed projects contain `status.json` and `errors.md` and retain
any captured rule findings in `diagnostics.json` and a detailed README. Repository-wide
`manifest.json` and `README.md` files are written under `documentation/typespec-arm-resource-data/`.
Provider-or-resource-operation reports also include a compact `SUMMARY.md` with per-spec diagnostic counts and
links to detailed findings. `--operation-summary` regenerates it from an existing report after
checking the manifest and recorded output hashes, without compiling projects. The summary is a
presentation artifact and is not included in the manifest's aggregate output hashes.

`--operation-categories` replaces the operation summary with a category key, totals, and links to
per-project `CATEGORIES.md` files, and writes machine-readable `categories.json`. It preserves the
original manifest, diagnostics, and detailed reports. It verifies those original outputs and
recompiles candidate projects to assess registered resource ancestry and successful HTTP response
bodies. `--resume` reuses successful semantic results only when source, dependencies, original
outputs, and the actual tool source hash match; incomplete checks remain visible in the report.
Use the same installed compiler and ARM package as the original run.
`--operation-summary` and `--operation-categories` remain specific to
`provider-or-resource-operation`; they do not categorize `use-operation-decorator` findings.
They do not categorize `model-as-resource` findings.
Action-attachment findings recommend correcting an accidental route extension or attaching the
action to the resource represented by its terminal child `type/{name}` segment, registering
intermediate resources when needed. Fixed literal/literal singleton pairs are out of scope. The
rule requires explicit ARM package provenance or a source commit because no verified behavior
baseline is published yet.

Original rule diagnostics have exactly one category. The wrong-resource and wrong-operation-decorator
categories are a separate, conservative audit of operations already associated with resources:
they are potential issues, not additional rule diagnostics, and can overlap. Provider-operation
candidates require a tenant or subscription provider route, GET or POST, no matching registered
resource, and assessed successful responses that are neither resources nor resource lists.
Uncertain cases remain in **Needs review**. These inferences are not exhaustive or validated fixes.

The selected rule must be available in the installed ARM library. It is explicitly enabled even
when the installed ARM `all` ruleset disables it. In particular, versions released
before `provider-or-resource-operation` was added cannot analyze that rule; main-bearing projects
are recorded as blocked instead of being reported clean. Install a compatible version before
running that mode. The report tool itself does not install dependencies.

Filters may be repeated. `--timeout` is in seconds; a timeout is retried once at twice the selected
limit. `--resume` validates the selected rule and analysis configuration, source commit, source
and report lock hashes, tool source hash, tool version and source ref, installed versions, tracked
project input hash, package provenance, and output hashes before reusing a successful result.
Failed or timed-out projects are retried.
All selected projects are attempted before the command returns a nonzero status for failures.
On Windows, publishing output retries transient file-access errors before reporting a failure.
Targeted reruns merge compatible, unselected records from the existing manifest.
Use `--source-ref` when the report branch is ahead of the source revision so links and metadata are
pinned to that source Git ref instead of `HEAD`.
Use `--source-repository` when the source checkout is not `Azure/azure-rest-api-specs`; the value
must be a GitHub `owner/repo` name and is recorded in the manifest and every source link.
Use `--tool-source-commit` to record a tool source Git ref. The tool also hashes its actual source
files, including uncommitted changes, so the recorded ref is not presented as proof that those
changes are committed.

For a locally built ARM package, provide `--arm-library-package-version`,
`--arm-library-package-sha256`, and `--arm-library-source-commit` together. The manifest, project
statuses, and aggregate README record these as operator-declared local provenance, without inventing
a published URL. The tool checks the installed package version and validates hash and commit
formats; it does not independently verify the tarball, installed bytes, or source commit. The
operation rule's verified behavior baseline is commit `7258d2c4b20b3213437edb14b42803dd32398a11`.
Without declared provenance, the baseline commit does not establish which commit the installed
package actually contains.

Published package provenance remains available: supply all `--arm-library-package-url`,
`--arm-library-package-version`, `--arm-library-package-integrity`,
`--arm-library-package-sha256`, `--arm-library-pr`, and `--arm-library-pr-head-sha` options.
`--resume` invalidates results whenever the declared provenance changes.

Use `--report-directory` to create an isolated snapshot. The value must be a single portable
directory name. For example, `Report_20261105` writes project reports beneath each project's
`Report_20261105/` directory and aggregate files beneath
`documentation/typespec-arm-resource-data/Report_20261105/`. Omitting the option preserves the
existing `resource-data/` project directories and top-level aggregate paths.

`diagnostics.json` contains the exact rule code, severity, message, source location, pinned source
link, correlation state, and recommendations. For operation diagnostics, it also records the
authored semantic operation name and HTTP verb/path when available. Resource association uses
exact semantic operation identity, not matching names, source lines, or routes; unmatched and
unexpected diagnostics remain findings. Distinct operations on the same line are not merged.
The name-conflict mode retains its logical-name and instance-path correlations.

The `use-operation-decorator` message contract is pinned to Azure/typespec-azure PR 5895 head
`a679959957692c8dcd7244e9ee177b2fcd9c8603` (targeting `release/december-2026`). It distinguishes
missing resource decorators, missing provider decorators, invalid provider verbs, and invalid
generic decorator `operationType` values. Structured fields retain the diagnostic verb,
required decorators, allowed operation types, offending generic decorator, and inferred scope
where supplied by the message. Unexpected messages remain raw, unmatched findings with
indeterminate recommendations; they are not interpreted using older rule wording. Multiple
diagnostics on one operation retain distinct IDs, including repeated identical diagnostics.
GET resource operations may be read, list, or action. Every generic decorator's operation type
is checked, even when a valid public decorator is also present. The rule skips template instances
and templated interface operations and needs an explicit HTTP verb.
At this pinned baseline, standalone operation statements without an interface can also be skipped:
the rule requires its templated-interface helper to return exactly `false`, while that helper
can return `undefined` for these declarations. A clean rule result does not establish that every
operation was checked.

The `model-as-resource` message contract is pinned to the exact Azure/typespec-azure
`release/december-2026` source commit recorded in the report manifest. It identifies a GET, PUT,
PATCH, or DELETE operation whose route and successful response shape resemble a resource
operation, and recommends the matching `@armResourceRead`, `@armResourceList`,
`@armResourceCreateOrUpdate`, `@armResourceUpdate`, or `@armResourceDelete` decorator. GET read
and list operations are distinguished by the suggested decorator. The parser accepts only the
known verb/decorator pairs; changed or unknown wording remains a raw, unmatched finding.
Recommendations are conditional: confirm intended resource semantics and the exact registered
model or standard template before editing. A route or response-shape match does not prove that an
action is incorrectly modeled, and changing the HTTP verb is not an automatic fix.

Rule scope classification uses decorators and parameter metadata, not necessarily the intended
API role. In particular, the resource branch is also the fallback when provider scope is not
recognized. Recommendations flag that uncertainty, preserve the wire contract, and require
review of inherited registrations and exact resource model arguments. They are conditional,
unvalidated suggestions, not edits or instructions to automatically change HTTP verbs.

Operation-shape inference is heuristic: GET list inference requires a registered terminal resource
type; instance paths can be inferred without a registered model; singleton inference depends on
registration; and explicit provider classification exempts path inference.
`@Legacy.customAzureResource` alone does not register a model. Recommendations are conditional,
require review, and are not validated fixes. Rule diagnostics are never inferred from CSV rows.

The manifest and executive summary identify incomplete coverage. Skipped, blocked, failed, and
timed-out projects, projects outside a filtered run, and validation-inventory projects not discovered
by the tool are not clean results. Missing files in sparse checkouts, including legacy Swagger JSON,
can cause explicit compilation failures. Immutable links assume the compiled source files match
the selected `--source-ref`.
