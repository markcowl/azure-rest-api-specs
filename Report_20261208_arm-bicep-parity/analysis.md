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

> ⚠️ The request referenced "resource encoding gaps as outlined here:" without a link. This report uses the gaps found empirically. Please share the reference so the categories can be mapped to it.

| Gap | Findings | Owner | Fills metadata? |
| --- | --- | --- | --- |
| Model extends a custom base, not an ARM resource template (e.g. ApplicationInsights `WebTest extends WebtestsResource`) → resource never registered | most of `resource.not-recognized` (78) and part of `operation.unassociated` (254) | spec | ✅ yes — switch to `TrackedResource<>`/`ProxyResource<>` |
| Interface-less (namespace-level) operations are dropped by `getResourceOperation` (requires `operation.interface`) | `library.operation-dropped` 53 (web 14, resourcegraph 4, …) | **library** (typespec-azure) | ✅ yes for provider actions; none are Bicep resources, so this is low risk |
| Operations on an interface whose `@armResourceOperations` target doesn't resolve (apimanagement HEAD `getEntityTag` ×48, Kusto polymorphic databases) | `operation.unassociated` | spec + library | partial — HEAD ops are irrelevant to Bicep; polymorphic resources need library support |
| Resource absent from TypeSpec | `resource.missing-in-typespec` 86 (compute_1 25, security 25, dns 13, privatedns 8) | spec | ✅ |
| Singleton/enum name only in op `Parameters` | `name.singleton-missing` 15 (sql_1 10) | spec | ✅ — `ResourceNameParameter<…, Type = Enum>` |
| `list*` actions not identified as functions | `function.missing` 108 | contract/library | needs rule or decorator |

**Would filling these resolve all missing-metadata issues?** For the 9,583 compared resource-versions: yes. After the spec fixes and the library fix for interface-less ops, the remaining differences are model-level (`model.*`, 69 findings), which are real shape differences between the swagger and the TypeSpec (e.g. `web` polymorphic config, envelope-only proxies). The 138 no-TypeSpec folders are a conversion backlog, not a metadata gap.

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
2. **Resources that never register (`resource.not-recognized`, 78, 34 folders).** A custom base model or an unresolvable interface target means the type is unknown, so there is no types.json entry. The fix is per spec and is mechanical in most cases.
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
