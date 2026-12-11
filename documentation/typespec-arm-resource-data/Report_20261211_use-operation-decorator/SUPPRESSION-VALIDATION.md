# Suppression candidate validation

**All 77 affected consumers pass: 70 primary projects and 7 client-only aggregators.** Their 393 overlapping diagnostic instances are reduced to zero by 321 operation-scoped directives in 115 files. All 1,147 projected service/version documents are unchanged, and the actual `tsp compile` CLI emits the matching document hashes. Document and diagnostic counts include aggregator overlap; they are not counts of unique APIs.

| Evidence                                                                     | Result                                                                                    |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [Complete consumer results and document hashes](suppression-validation.json) | 77 passed; zero remaining target diagnostics or compiler/emitter errors                   |
| [Normal repository suppression checker](suppression-diff.json)               | 321 new directives; zero removed or changed; human approval required                      |
| [Parsed source-equivalence checks](suppression-source-equivalence.json)      | 115 files / 321 directives; removing only these directives restores the comparison source |

Every new directive is reconciled with the exact operation inventory. The normal checker includes all 70 owning TypeSpec project roots, including nested projects that are deliberately excluded from a parent's scan. The public diff evidence retains all 321 additions and their immutable source links; unchanged suppression records are omitted, not reclassified.

## Immutable revisions

- Original report source: [Azure/azure-rest-api-specs 4cc015901d05fa33f72a4c24f0fcd6b1ba441e64](https://github.com/Azure/azure-rest-api-specs/commit/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64).
- Integrated upstream comparison: [Azure/azure-rest-api-specs 4e4739d0b3964b6c0e34f62375fa849f5564944f](https://github.com/Azure/azure-rest-api-specs/commit/4e4739d0b3964b6c0e34f62375fa849f5564944f).
- Suppression candidate: [markcowl/azure-rest-api-specs 0b7c560386200bcd6f8d3224ca4f5ffaf785afc7](https://github.com/markcowl/azure-rest-api-specs/commit/0b7c560386200bcd6f8d3224ca4f5ffaf785afc7).
- Analyzed rule implementation: [Azure/typespec-azure a679959957692c8dcd7244e9ee177b2fcd9c8603](https://github.com/Azure/typespec-azure/commit/a679959957692c8dcd7244e9ee177b2fcd9c8603). The rule source file is unchanged by the later release-target integration in [Azure/typespec-azure#5895](https://github.com/Azure/typespec-azure/pull/5895); this report is not relabeled as evaluating that later complete package.
- Final validation recipe and evidence finalizer: [shared tools 2a048ae38a84fe7deca78bc574ad9f3fbcc25952](https://github.com/markcowl/azure-rest-api-specs/tree/2a048ae38a84fe7deca78bc574ad9f3fbcc25952/.github/skills/use-operation-decorator-report).

The [original package provenance](toolchain-provenance.json), primary manifest, input/output hashes, and supplemental scan are unchanged. The source and analysis package graphs differ as documented in the [review guide](REVIEW-GUIDE.md). These are explicit-rule migration checks, not a claim that every unrelated repository lint warning has been eliminated.

## Initial failures and successful revalidation

The original complete run finished all 77 consumers: 74 passed all stages and 3 failed the CLI artifact check. All three had already passed baseline/candidate compilation and projected-document equality. They were rerun individually after correcting the validator, without changing service source or project configuration.

1. [Compute](https://github.com/markcowl/azure-rest-api-specs/blob/0b7c560386200bcd6f8d3224ca4f5ffaf785afc7/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/main.tsp): a leading `../` in its custom output filename escaped the disposable output folder, so the first CLI check could not find the emitted files. The validator now fences that template inside the disposable folder on both sides. Revalidation passed for all five projected versions, with the original diagnostic reduced from 1 to 0.
2. [neuroShield](https://github.com/markcowl/azure-rest-api-specs/blob/0b7c560386200bcd6f8d3224ca4f5ffaf785afc7/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/main.tsp): `{emitter-output-dir}` had been interpolated before the programmatic output override, producing a different relative `$ref` base from the real CLI. Both now resolve configuration with the same disposable output overrides. Revalidation passed with identical documents and the diagnostic reduced from 1 to 0.
3. [Monitor client aggregator](https://github.com/markcowl/azure-rest-api-specs/blob/0b7c560386200bcd6f8d3224ca4f5ffaf785afc7/specification/monitor/resource-manager/Microsoft.Insights/Insights/client.tsp): two services shared a version and a custom output filename without `{service-name}`, so the CLI overwrote one artifact. The validator now prefixes that filename with the service name on both comparison sides. Revalidation preserved all 19 documents, with 19 matching CLI hashes and both target diagnostics reduced to 0.

The machine-readable evidence preserves each original failed attempt under `revalidated`; it does not pretend the original full run was green. The three successful worker results replace only their matching project/entrypoint identities in the final 77-consumer set. Worker source hashes are retained when recorded; earlier results without that field are not assigned an invented source hash.

Raw CLI logs, including existing warnings, remain in local session artifacts. Published evidence records their SHA-256 and byte counts instead of exposing local paths or ANSI logs. Input evidence hashes preserve the connection to the original full run, individual retries, normal checker, operation inventory, and source-equivalence results.

## Reproduction and limitations

Use the [pinned shared skill](https://github.com/markcowl/azure-rest-api-specs/blob/2a048ae38a84fe7deca78bc574ad9f3fbcc25952/.github/skills/use-operation-decorator-report/SKILL.md) with the documented package graph. Run the normal checker with all owning roots, and both source/document validators with `--comparison-ref 4e4739d0b3964b6c0e34f62375fa849f5564944f`. The document validator restores and byte-checks the snapshot's tracked example inputs before emission.

The finalizer requires complete affected-consumer coverage, exact original diagnostic counts, no compiler/emitter errors, source equivalence, inventory reconciliation, zero remaining target diagnostics, and matching real CLI hashes before writing supplemental evidence. Its seven focused script regressions pass, including retaining failed attempts and rejecting incomplete finalization without overwriting prior evidence.

This final pass recompiles only consumers with findings in the original complete scan. It does not rescan all other projects at the later upstream comparison. Suppression approval, resource-registration correctness, SDK semantics, and adoption of the conditional remediation proposals still require human review. No source-level API migration or SDK equivalence is asserted.
