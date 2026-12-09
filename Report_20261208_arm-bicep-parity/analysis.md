# Analysis & recommendations — ARM TypeSpec ↔ Bicep types parity (2026-12-08)

[← report summary](README.md) · specs `7008c2cc8b` · bicep-types-az `c2045617c3` · tool `eng/tools/typespec-bicep-parity`

## Executive summary

* **Correlation works (Q1).** 399/537 Bicep `generated/` folders map deterministically to ≥1 ARM TypeSpec project; every one of the 495 ARM TypeSpec projects maps to a folder. The remaining 138 folders are **swagger-only** (77 spec services) — see [❌ no-TypeSpec folders](no-typespec.md).
* **`resolveArmResources` is *almost* sufficient to generate types.json (Q3).** Of 9,583 Bicep resource-versions in API versions that TypeSpec describes, **96.3 % match** a resolved resource and **94.4 % match exactly** (scopes, name shape, envelope, properties bag) using only a small, deterministic mapping ([metadata contract](metadata-contract.md)).
* **There are 302 blocker findings.** None of them is a hard design blocker; they fall into four buckets:
  1. no TypeSpec at all (138 folders);
  2. ops the library never associates with a resource (`resource.not-recognized` 78, `library.operation-dropped` 53);
  3. resources simply absent from TypeSpec (86, concentrated in compute_1/security/dns);
  4. singleton names encoded only on operation parameters (15).
* **TypeSpec reports more resources than Bicep (Q4: 560 resource-versions).** Almost all of them can be filtered mechanically: no GET+PUT lifecycle → drop; GET-only without a resource-shaped response → drop; parameterized/by-id types → drop. Only 7 findings (20 resource-versions) are unexplained.
* **Names (Q6).** Type names match case-insensitively in all but 1 case. Instance-path parameter names differ systematically (model key name vs. HTTP parameter name), so the mapping must normalize `{…}` segments. Name *enums* supplied only in operation `Parameters` overrides are invisible to the metadata; this is the one encoding pattern that loses data.

## Q1 — Folder correlation

| Result | Count |
| --- | --- |
| Bicep folders | 537 |
| Correlated to ≥1 TypeSpec project | 399 |
| Swagger-only (no TypeSpec) | 138 |
| Folders whose sources can't be located | 4 |
| TypeSpec projects with no folder | 0 |

**Algorithm.**
1. Bicep `generated/<folder>` is produced from `specification/<service>/resource-manager/**/readme.md`, so the folder maps to the spec service (`_tsp/<svc>` → `<svc>`; `<svc>_<n>` → `<svc>`).
2. Within a service, projects are matched by `(provider namespace, api-version)` overlap between `tspconfig.yaml` output paths and the folder's `types.json` files. This handles legacy `*.Management` layouts and multi-readme services such as compute_0..3 and sql_0/1.

**Risk.** Output-dir correlation could over-match when two legacy readmes share a namespace and version. This was not observed in this run, but the check is recorded in `findings.json` per folder.

## Q2 — TypeSpec coverage

| Coverage | Folders | Meaning |
| --- | --- | --- |
| ❌ none | 138 | no TypeSpec project — **prominently listed in [no-typespec.md](no-typespec.md)** |
| 🟠 partial-resource | 37 | TypeSpec covers the versions but lacks some Bicep resources |
| 🟡 partial-version | 138 | resources complete for TypeSpec versions; older Bicep api-versions are swagger-only (normal for converted specs) |
| ✅ complete | 224 | |
| ⛔ extract-failed | 0 | all 495 projects compile and resolve |

The per-folder correlation (projects ↔ versions ↔ resource counts) is in [coverage.md](coverage.md) and each `specs/<folder>.md`.

## Q3 — Is `resolveArmResources` metadata sufficient for types.json / types.md?

**Yes, with the mapping below and four caveats.** Full contract: [metadata-contract.md](metadata-contract.md).

| Bicep field | Derived from | Status |
| --- | --- | --- |
| resource type | `resourceType.provider` + `types` | ✅ (case-insensitive key) |
| api-version | versioned program projection | ✅ |
| `writableScopes` | scope prefix (text before last `/providers/{ns}`) of `createOrUpdate` ∪ `update` ops | ✅ — PATCH-only resources (1) need an explicit rule |
| `readableScopes` | scope prefix of `read` ops | ✅ |
| scope mapping | `/` → Tenant, `/subscriptions/{}` → Subscription, `…/resourceGroups/{}` → ResourceGroup, `/providers/Microsoft.Management/managementGroups/{}` → ManagementGroup, any other `/providers/…` or `{scope}` → Extension | ✅ matches `autorest.bicep/src/resources.ts:48-53`. ServiceGroup-scoped TypeSpec resources become Extension, a real TypeSpec superset. |
| multi-scope resources | merge all resolved resources with the same type (scope union) | ✅ required: the library returns one entry per scope |
| `name` shape | resource key param type: string → open; enum/literal → literal union | ⚠️ enums declared only in op `Parameters` are lost (`name.singleton-missing`) |
| body | union of PUT request properties ∪ GET response properties (Bicep `getObjectTypeProperties`) | ✅ — discriminator is moved into variants in Bicep and must be re-added |
| `properties` bag | same union, one level down | ✅ |
| resource functions (`list*`) | POST actions named `list*` on the resource | ⚠️ 108 findings: actions are present but are not classified as functions — this needs a naming rule or a decorator |
| ReadOnly/WriteOnly/Required flags | visibility | not compared in this run (next increment) |

**Where data is missing or the mapping is unclear:**
1. **Operations not attached to any resource** (`library.operation-dropped`, `operation.unassociated`, `resource.not-recognized`). This is the biggest gap; see Q5.
2. **Singleton/enum names** live on operation parameters, not on the resource key.
3. **`list*` functions.** There is no metadata flag. Bicep uses a name heuristic (`list` prefix + POST), which we can reproduce, but it is not explicit.
4. **GET-only resources.** Bicep includes them only if the GET response schema has `x-ms-azure-resource` (`resources.ts:375`). The TypeSpec equivalent is "the response model is an ARM resource model", which is available, but the rule needs to be part of the contract.

## Q4 — More resources in TypeSpec than in Bicep

560 TypeSpec-only resource-versions (155 findings):

| Category | Findings | Res-versions | Filter rule | Clear? |
| --- | --- | --- | --- | --- |
| `resource.extra-no-lifecycle` | 113 | 402 | no `read` + `createOrUpdate` → not a Bicep resource (list/action-only synthetic resources) | ✅ |
| `resource.extra-read-only` | 32 | 135 | GET-only → include only if the GET response is an ARM resource model | ✅ |
| `resource.extra-parameterized` | 3 | 3 | type with `{param}` segment or empty provider (`/{roleAssignmentId}`) → skip or expand | ✅ |
| `resource.extra-unexplained` | 7 | 20 | sql_1 (3), hdinsight (2), maintenance, search — has GET+PUT but Bicep omits it | ❓ investigate per spec (likely readme `directive`/exclusions in bicep-types-az config) |

## Q5 — Encoding gaps

The linked reference is the [provider-or-resource-operation report from 2026-12-04](https://github.com/markcowl/azure-rest-api-specs/blob/605dee8e86cb25caa7849f0e9d6868f2bb5453f5/documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md). Its lint snapshot used specs commit `8e8e976d`; the run below reuses the same PR #6221 rule build (`7258d2c4`) against the Bicep-pinned specs commit `7008c2cc`.

| Gap | Findings | Owner | Fills metadata? |
| --- | --- | --- | --- |
| Model extends a custom base, not an ARM resource template (e.g. ApplicationInsights `WebTest extends WebtestsResource`) → resource never registered | a subset of `resource.not-recognized` (78); see the [rule crosswalk](rule-crosswalk.csv) because action/provider cases are broader parity mismatches | spec | ✅ yes — switch to `TrackedResource<>`/`ProxyResource<>` where the route is a true resource |
| Interface-less (namespace-level) operations are dropped by `getResourceOperation` (requires `operation.interface`) | `library.operation-dropped` 53 (web 14, resourcegraph 4, …) | **library** (typespec-azure) | ✅ yes for provider actions; none are Bicep resources, so this is low risk |
| Operations on an interface whose `@armResourceOperations` target doesn't resolve (apimanagement HEAD `getEntityTag` ×48, Kusto polymorphic databases) | `operation.unassociated` | spec + library | partial — HEAD ops are irrelevant to Bicep; polymorphic resources need library support |
| Resource absent from TypeSpec | `resource.missing-in-typespec` 86 (compute_1 25, security 25, dns 13, privatedns 8) | spec | ✅ |
| Singleton/enum name only in op `Parameters` | `name.singleton-missing` 15 (sql_1 10) | spec | ✅ — `ResourceNameParameter<…, Type = Enum>` |
| `list*` actions not identified as functions | `function.missing` 108 | contract/library | needs rule or decorator |

**Would filling these resolve all missing-metadata issues?** No, not by themselves. Correct registration and operation association address important resource-coverage gaps, but parity also has model shape differences (`model.*`, 69 findings), 108 missing function mappings, 23 scope findings, name-key differences, 170 missing API versions, and 138 folders with no TypeSpec. These need separate fixes or checks; the Bicep-only and TypeSpec-only resource filters also need to remain explicit.

## Cross-check: provider-or-resource-operation rule (PR #6221)

The shared linter tool was run against specs commit `7008c2cc8b5b77327e48462429d2091e4ce22425` using the exact ARM package tarball from the PR #6221 report (SHA-256 `5bcadc24a38c73fbc5e018aac937039c4fd37472ffcbb0c9f9c956168158ce7a`, source commit `7258d2c4b20b3213437edb14b42803dd32398a11`). It found **666 diagnostics in 124 projects**, including **305 `unregistered-resource`** diagnostics; 0 projects failed or timed out.

The parity report has 78 `resource.not-recognized` findings. A first-pass join by spec project and normalized provider/type path gives:

| Join result | Findings | Meaning |
| --- | ---: | --- |
| `unregistered-resource` diagnostic on a matching route | 42 | Direct rule-category hit |
| Different diagnostic category on a matching route | 11 | Mostly `needs-review`; this is not a confirmed registration fix |
| No route-matched diagnostic | 25 | Candidate coverage gaps, not yet proven rule defects |

Breakdown of the 25 unmatched findings: 16 are action operations attached to a parent resource, 7 are operations `resolveArmResources` drops, and 2 are provider operations. The 11 alternate-category matches are 10 provider-operation cases and 1 action case. This matters because the parity category is broader than a true unregistered resource: Bicep can emit a child type for an action route, while the TypeSpec model intentionally treats it as an action on its parent.

**Conclusion:** the rule catches many unregistered-resource cases, but this comparison does **not** establish that it catches every true unregistered resource. Do not count the 36 non-direct matches as 36 confirmed rule bugs either. The join is by project and normalized type path, not exact semantic operation identity; review the [78-row crosswalk](rule-crosswalk.csv), especially the `needs-review` and no-match rows. To prove completeness, extend the parity extraction to retain operation identity/verb/path for each missing Bicep type, then require every resource-shaped GET/PUT/PATCH with an unregistered ARM model to have the rule diagnostic. Keep valid provider operations and parent-resource actions as explicit negative fixtures.

## Q6 — Name differences

| Difference | Count | Algorithmic mapping |
| --- | --- | --- |
| Type segment casing | 1 | case-insensitive compare; emit Bicep casing from the first-declared version |
| Instance-path param names (`{name}` vs `{labName}`) | systemic | normalize `{…}` → `{}` before matching; use HTTP op paths for display |
| TypeSpec name stricter than Bicep (literal union where Bicep is open) | 14 (web 9, apim 3) | not mechanical: Bicep widened via `x-ms-enum modelAsString`. Prefer TypeSpec (more accurate) or emit open string + allowed values |
| Singleton literal missing | 15 | spec fix (Q5) |
| Literal values differ | 2 | spec review |

## Ranked metadata issues to solve

**Blockers or hard problems:**
1. **No TypeSpec for 138 folders / 77 services.** This is the largest gap, and the conversion backlog drives it.
2. **Potentially unregistered resources (`resource.not-recognized`, 78, 34 folders).** This is a broad parity category, not 78 proven registration defects: the rule cross-check finds 42 direct `unregistered-resource` hits, 11 other route diagnostics, and 25 without a route-matched diagnostic. Review the crosswalk to separate true resource-registration fixes from parent actions/provider operations and resolver gaps.
3. **Library drops interface-less operations (53 / 27 folders).** One fix in `typespec-azure-resource-manager` (`getResourceOperation`) resolves all of them. File it upstream.
4. **Resources absent from TypeSpec (86, 9 folders).** Conversion completeness: compute_1 and security account for 50 of them.
5. **Polymorphic resources** (Kusto databases, `web` config variants). The library model of discriminated resources is unclear; this needs a design decision.
6. **Singleton names in op parameters (15).** These are easy spec fixes, but they silently lose data, so a lint rule is needed.

**Medium:**
- `list*` function classification (108).
- PATCH-only writable (1).
- The 7 unexplained extras.
- `properties` bag/envelope differences (69).

## Lint / check proposals (patterns → prevention)

Detailed per-pattern evidence is in [patterns.md](patterns.md).

| Proposed rule | Prevents | Est. hits |
| --- | --- | --- |
| `arm-resource-operation-unassociated`: every ARM-path operation must resolve to a resource via `resolveArmResources` (or be a provider action) | not-recognized, unassociated | 332 |
| `arm-resource-name-enum-on-key`: if an op `Parameters` override narrows the resource name, the key must declare the same type | singleton-missing | 15 |
| Stop suppressing `arm-custom-resource-usage-discourage` when the model has GET+PUT | custom-base resources | most not-recognized |
| CI parity gate: run `typespec-bicep-parity extract --filter <project>` on PRs touching ARM TypeSpec and fail on new blockers vs. baseline | all regressions | — |
| `arm-resource-version-coverage` (informational): list Bicep api-versions absent from TypeSpec | missing-versions | 170 |

## Beyond this rule: other fixes and Bicep-specific opportunities

`provider-or-resource-operation` is an operation-classification rule, not a complete Bicep type-parity validator. It cannot alone detect API-version coverage, Bicep generator inclusion/filter behavior, scope/name derivation, or property-level shape drift. The 666-rule-diagnostic snapshot also leaves 237 operations in `needs-review`, which merits a separate ambiguity-reduction effort.

| Gap outside the rule | Evidence in this snapshot | Recommended check or change |
| --- | --- | --- |
| No TypeSpec / incomplete version coverage | 138 folders have no TypeSpec; 170 Bicep api-versions are absent from TypeSpec | Add a parity CI job against the generated Bicep corpus; report conversions and old swagger-only versions separately rather than treating them as resolver failures. |
| TypeSpec resource missing or invisible to `resolveArmResources` | 86 resources missing from TypeSpec; 254 interface operations unassociated; 53 operations dropped by the library | Add a resolver-accounting check that maps every HTTP operation to a resource, provider operation, action, or explicit exclusion. Keep this separate from the provider/resource rule so library omissions are visible. |
| Body and property metadata mismatch | 37 `properties`-bag and 32 top-level-property findings; ReadOnly/WriteOnly/Required flags are not yet compared | Add a property-level parity check for PUT-request ∪ GET-response bodies, `properties` bags, discriminator variants, and visibility flags. |
| Name metadata mismatch | 15 singleton-name gaps, 14 stricter TypeSpec literals, 2 literal mismatches, 1 casing difference | Lint that resource-key name metadata agrees with operation `Parameters` overrides; make the Bicep generator report when it widens an enum or loses a singleton constraint. |
| Scope metadata mismatch | 9 writable missing, 5 readable missing, 5 readable mismatch, 2 writable mismatch, 1 PATCH-only, 1 underivable | Add scope-derivation fixtures and explicitly include PATCH in writable-scope derivation. |
| Resource-function metadata | 108 `list*` functions are not attached | Add an explicit function/action marker or a lint rule validating the Bicep `list*` mapping; avoid relying only on a name prefix. |
| TypeSpec-only resource filtering | 402 no-lifecycle, 135 GET-only, 3 parameterized, 20 unexplained resource-versions | Preserve the clear filters (no lifecycle, GET-only without an ARM-resource response, parameterized/by-id types). Investigate the 20 unexplained cases before broadening filters. |

**Bicep generator improvements worth considering:** emit source-operation provenance and a reason for each included/excluded type; surface a warning when a Bicep resource-shaped path has no registered TypeSpec resource; and support explicit TypeSpec metadata for singleton names, functions, and resource visibility. Preserve the observed body union and discriminator behavior. These are incremental reporting/metadata improvements; the current evidence does not justify changing Bicep's resource inclusion rules globally.

## Plans

### 1. Regenerating this report
Tool: `eng/tools/typespec-bicep-parity` on the `reusable-arm-tools` branch. Prompt/skill: `.github/prompts/generate-arm-bicep-parity-report.prompt.md`.
1. Pin the specs commit to the one in bicep-types-az `generated/` metadata, and pull bicep-types-az.
2. `node src/cli.ts all --bicep … --specs … --work … --out Report_<date>_arm-bicep-parity --date <date> --history <root>/history.csv`. Takes about 30 minutes at concurrency 10. Use `--force` to re-extract.
3. Hand-update `analysis.md` deltas: new or resolved blockers and changed categories.

### 2. Spec-fix PRs and verification
1. **Pilots:**
   - applicationinsights (custom-base resources);
   - botservice (singleton enum on key);
   - sql_1 (10 singletons);
   - one `operation.unassociated` service (apimanagement HEAD ops, likely library side).
2. **Per PR:**
   1. Fix the spec.
   2. Run `extract --filter <project> --force` and then `report`.
   3. Confirm the targeted findings disappear and no new ones appear.
   4. Run `tsp compile` and confirm the swagger diff is empty or intended (the `@azure-tools/typespec-autorest` output must not change unless the swagger was wrong).
   5. Link the PR in the per-spec page.
3. **Library:** open a typespec-azure issue/PR for interface-less op association and polymorphic resources. Verify by re-running the full report and checking that `library.operation-dropped` → 0.
4. **Batching:** group mechanical fixes (singleton keys, custom bases) per service owner, and track them with the label `bicep-parity`.

### 3. Reporting & periodic updates
- **Cadence:** a weekly scheduled automation runs the prompt, writes `Report_<date>`, and appends to `history.csv`. `burndown.csv` holds per-spec actionable/blocker counts for burndown charts.
- **Dashboard:** `dashboard/index.html` is static and self-contained. Publish it via GitHub Pages from a `bicep-parity-report` branch, or as a workflow artifact. Each snapshot links to the previous one.
- **Tracking:** one tracking issue per spec with blockers, auto-updated from `findings.json`. Close an issue when its spec reaches 0 blockers.
- **Next tool increments:**
  - compare ReadOnly/WriteOnly/Required flags and discriminator variants;
  - implement the `list*` function rule;
  - add a CI mode with a baseline diff.
