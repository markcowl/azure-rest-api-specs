# Regression protection for `resolveArmResources` and Bicep generation

Status: **draft for review** (2026-12-10). This is a plan; nothing here is built yet.

Related: [latest parity report](Report_20261208_arm-bicep-parity/README.md) · [burndown](Report_20261208_arm-bicep-parity/burndown.md) · [prevention checks](Report_20261208_arm-bicep-parity/prevention.md)

## Executive summary

- **Gap today:** typespec-azure has no check that tracks `resolveArmResources` output across real specs. Everything below adds one, from cheapest to most expensive.
- **Start now:**
  - [regression fixtures](#11-regression-fixtures-for-bugs-found-by-this-report) for every library bug this report found;
  - [invariant tests](#12-invariant-tests);
  - a [metadata snapshot diff](#2-metadata-snapshot-diff-over-real-specs), on library PRs and nightly.
- **When Bicep is generated from TypeSpec:**
  - a [nightly Bicep E2E run](#31-nightly-bicep-e2e) modeled on the SDK emitter nightly;
  - a [PR `types.json` diff](#32-pr-emitter-diff);
  - a [release gate](#33-release-gate).
- **Not worth doing:** [see below](#not-worth-doing).

### What exists today

| Mechanism | Covers `resolveArmResources`? |
| --- | --- |
| [`resource-resolution.test.ts`](https://github.com/Azure/typespec-azure/blob/main/packages/typespec-azure-resource-manager/test/resource-resolution.test.ts) (32 tests) | Unit level only; no tests for the bug classes below |
| [`nightly-e2e.yml`](https://github.com/Azure/typespec-azure/blob/main/.github/workflows/nightly-e2e.yml): daily Python, TypeScript and Java emitter E2E against latest core | No; emitters only |
| [`external-integration.yml`](https://github.com/Azure/typespec-azure/blob/main/.github/workflows/external-integration.yml): compiles azure-rest-api-specs | Compile only, and only on PRs labeled `int:azure-specs` |
| [`ci-emitter-diff-go.yml`](https://github.com/Azure/typespec-azure/blob/main/.github/workflows/ci-emitter-diff-go.yml): generated-output diff on PRs | Go emitter only; a useful pattern to copy |

## Plan

Sizes: **S**, **M**, **L**. Recommended order: tier 1 and tier 2 now, tier 3 with the Bicep emitter.

| # | Check | Trigger | Size | Benefit |
| --- | --- | --- | --- | --- |
| 1.1 | Regression fixtures | PR (unit) | S | High: keeps known bugs fixed |
| 1.2 | Invariant tests | PR (unit) and nightly | S–M | High: catches whole bug classes with no expected output to write |
| 2.1 | Curated-subset metadata diff | Library PRs | M | High: reviewers see the effect before merge |
| 2.2 | Full-corpus metadata diff and invariants | Nightly | M | High: backstop for the subset |
| 2.3 | Full-corpus diff | Release gate | S, once 2.2 exists | High: blocks a release that changes metadata unexpectedly |
| 2.4 | Parity report refresh | Weekly or per sprint | S, already built | Medium: tracks spec and Bicep drift and the burndown |
| 3.1 | Nightly Bicep E2E | Nightly | M | High |
| 3.2 | PR `types.json` diff | Bicep emitter and library PRs | M | High |
| 3.3 | Release gate | Before each release | S | High |
| 3.4 | Check when bicep-types-az regenerates | Each regeneration | S | Medium |
| 3.5 | Specs-side lint gates | azure-rest-api-specs PRs | S | High: stops the backlog growing |

## 1. Library tests in typespec-azure

### 1.1 Regression fixtures for bugs found by this report

Add small TypeSpec fixtures to [`resource-resolution.test.ts`](https://github.com/Azure/typespec-azure/blob/main/packages/typespec-azure-resource-manager/test/resource-resolution.test.ts). Each case asserts the resolved resources, operations and scopes.

| Case | Source |
| --- | --- |
| Resource model declared in a library namespace, resolved per version | [#6313](https://github.com/Azure/typespec-azure/issues/6313) |
| Registered resource with actions but no read operation | [#6315](https://github.com/Azure/typespec-azure/issues/6315) |
| Versioned extension action using `@renamePathParameter` | [#6316](https://github.com/Azure/typespec-azure/issues/6316) |
| Resource type segment given as a path parameter | [#6317](https://github.com/Azure/typespec-azure/issues/6317) |
| `@legacyResourceOperation`, `@legacyExtensionResourceOperation`, `@extensionResourceOperation` and `@builtInResourceOperation` | [PORO coverage gaps](Report_20261208_arm-bicep-parity/poro-gaps.md) |
| Singleton names and enum (fixed-set) keys | [Emitter changes](Report_20261208_arm-bicep-parity/emitter.md) |
| Scope derived from the route before `/providers/` (tenant, subscription, resource group, extension) | [Breakdown](Report_20261208_arm-bicep-parity/breakdown.md) |
| `list*` POST actions attached to the resource | [Fix guide](Report_20261208_arm-bicep-parity/fix-guide.md) |
| Provider actions at namespace scope; operations with only `@armOperationRoute` | [PORO correlation](Report_20261208_arm-bicep-parity/lint-correlation.md) |

### 1.2 Invariant tests

These properties must hold for any project. Use them in unit tests over the fixtures, and in the corpus runs (tier 2).

1. **Coverage.** Every ARM HTTP operation is either attached to a resource or listed as a provider operation. Otherwise a lint diagnostic explains why. This catches silent drops; most bugs in this report were silent drops.
2. **Versioning.** For each api-version, the resolved operations equal the operations available in that version. A versioned result never contains a resource the unversioned call lacks.
3. **Swagger agreement** (corpus only). Every path in the generated swagger for version V appears in `resolveArmResources` for V, and every resolved operation appears in that swagger.

## 2. Metadata snapshot diff over real specs

Reuse the parity tool's `extract` stage (`eng/tools/typespec-bicep-parity` on `reusable-arm-tools`). It produces a normalized snapshot per project and api-version: resources, scopes, names, operations, functions and property names. Move it into a typespec-azure `eng/` script that keeps the same snapshot format.

- **2.1 PR diff.** About 40 curated specs, at least one per pattern in 1.1. Run on PRs that touch `packages/typespec-azure-resource-manager`, and post an HTML diff like the Go emitter diff. It takes minutes.
- **2.2 Nightly.** Run all 495 projects plus the invariants, diffed against the last release's snapshot. It takes about 12 minutes at concurrency 6 on a developer machine. Open or update one tracking issue when it finds changes.
- **2.3 Release gate.** The same run before each typespec-azure release. Any change not in the allowlist blocks the release.
- **2.4 Parity refresh.** Run [`refresh.ps1`](https://github.com/markcowl/azure-rest-api-specs/blob/reusable-arm-tools/eng/tools/typespec-bicep-parity/scripts/refresh.ps1) weekly or per sprint to update this report, `history.csv` and the burndown. This tracks spec and Bicep drift, not library regressions.

**Keeping the noise down.** Without these, the nightly run becomes a job everyone ignores.
- Pin the specs commit, and advance it weekly in a separate commit so spec changes and library changes never appear in the same diff.
- Keep an expected-differences file. A PR that changes metadata on purpose updates it.
- Report only changes, never totals.

## 3. Once Bicep is generated from TypeSpec

### 3.1 Nightly Bicep E2E

Add a Bicep entry to the [`nightly-e2e.yml`](https://github.com/Azure/typespec-azure/blob/main/.github/workflows/nightly-e2e.yml) pattern. Latest core and the ARM library generate `types.json` and `types.md` for the whole corpus, and the output is compared with last-known-good output. Fail on changes not in the allowlist, and file an issue automatically. This mirrors the SDK emitter nightly, and catches core changes nobody expected to affect ARM.

### 3.2 PR emitter diff

On PRs to the Bicep emitter or the ARM library, post an HTML diff of the curated subset's `types.json`, modeled on [`ci-emitter-diff-go.yml`](https://github.com/Azure/typespec-azure/blob/main/.github/workflows/ci-emitter-diff-go.yml).

### 3.3 Release gate

Generate `types.json` for the full corpus before each typespec-azure release, and diff it against the previous release. This is the check that keeps a release from breaking Bicep.

### 3.4 Check when bicep-types-az regenerates

When [bicep-types-az](https://github.com/Azure/bicep-types-az) regenerates, compare the TypeSpec-generated types with the previous generation. Fail on removed resources, functions or properties, and flag additions for review. This catches problems that come from spec changes rather than the library.

### 3.5 Specs-side lint gates

In azure-rest-api-specs CI:
- turn on the provider-or-resource-operation rule ([PR #6221](https://github.com/Azure/typespec-azure/pull/6221)), with the [proposed route and verb checks](Report_20261208_arm-bicep-parity/poro-gaps.md);
- check that each new TypeSpec api-version resolves at least one resource, so no new zero-resource specs appear.

See [prevention checks](Report_20261208_arm-bicep-parity/prevention.md).

## Not worth doing

- **Full-corpus Bicep diff on every PR:** too slow and too noisy. The curated subset (3.2) plus nightly (3.1) gives nearly the same protection.
- **Deploying generated templates (`bicep build` plus what-if or deploy):** expensive and flaky, and the failures mostly come from services, not the library. At most, a small `bicep build` smoke test of a few sample templates in the nightly.

## Next steps

1. File tracking issues in [project 142](https://github.com/orgs/Azure/projects/142/views/121) for 1.1, 1.2, 2.1–2.3 and 3.1–3.3.
2. Open a typespec-azure PR with the 1.1 fixtures and the coverage and versioning invariants.
3. Move the `extract` stage into a typespec-azure `eng/` script for 2.1 and 2.2.
