# ARM TypeSpec → Bicep types parity — 2026-12-08

Specs `7008c2cc8b` (the commit bicep-types-az was generated from) · bicep-types-az `c2045617c3`

**Read next:** [analysis & recommendations](analysis.md) · [provider-operation rule crosswalk](rule-crosswalk.csv) · [❌ no-TypeSpec folders](no-typespec.md) · [coverage by folder](coverage.md) · [issues by category](issues.md) · [patterns & lint proposals](patterns.md) · [metadata contract](metadata-contract.md) · [dashboard](dashboard/index.html)

## Headline numbers

| Metric | Value |
| --- | --- |
| Bicep `generated/` folders | 537 |
| Folders correlated to ≥1 ARM TypeSpec project | 399 (74.3%) |
| ❌ Folders with **no TypeSpec** | **138** (77 spec services) → [list](no-typespec.md) |
| ⛔ Folders whose TypeSpec fails to compile/resolve | 0 |
| 🟠 Folders with resource gaps | 37 |
| 🟡 Folders complete for TypeSpec versions, older versions swagger-only | 138 |
| ✅ Folders fully covered | 224 |
| ARM TypeSpec projects compiled | 495 (0 failed) |
| Bicep resource-versions in compared versions | 9583 |
| …matched by a resolveArmResources resource | 9230 (96.3%) |
| …exact (scopes, name, envelope, properties bag) | 9049 (94.4%) |
| Bicep-only resource-versions | 353 |
| TypeSpec-only resource-versions | 560 |
| Blocker findings / actionable findings | 302 / 865 |

## Issues by category

| Category | Blocker | Folders | Resource-versions |
| --- | --- | --- | --- |
| [No TypeSpec project](issues.md#coverageno-typespec) | yes | 138 | 138 |
| [Operations exist but no ARM resource is resolved](issues.md#resourcenot-recognized) | yes | 34 | 249 |
| [Operation dropped by resolveArmResources](issues.md#libraryoperation-dropped) | yes | 27 | 53 |
| [Resource absent from TypeSpec](issues.md#resourcemissing-in-typespec) | yes | 9 | 104 |
| [No writable scope (PUT not associated)](issues.md#scopewritable-missing) | yes | 8 | 19 |
| [Singleton name not encoded](issues.md#namesingleton-missing) | yes | 5 | 57 |
| [No readable scope (GET not associated)](issues.md#scopereadable-missing) | yes | 4 | 10 |
| [Scope not derivable from instance path](issues.md#scopeunderivable) | yes | 1 | 1 |
| [Bicep api-versions not present in TypeSpec](issues.md#coveragemissing-versions) |  | 170 | 170 |
| [Interface operation not associated with any resource](issues.md#operationunassociated) |  | 74 | 254 |
| [Synthetic resource (list/action-only paths)](issues.md#resourceextra-no-lifecycle) |  | 64 | 402 |
| [Resource function (list*) not attached](issues.md#functionmissing) |  | 25 | 226 |
| [`properties` bag differs](issues.md#modelproperties-bag) |  | 17 | 78 |
| [Top-level envelope properties differ](issues.md#modeltop-level-properties) |  | 16 | 73 |
| [TypeSpec-only GET-only resource](issues.md#resourceextra-read-only) |  | 13 | 135 |
| [TypeSpec name stricter than Bicep](issues.md#nameliteral-extra) |  | 4 | 14 |
| [TypeSpec-only resource with GET/PUT](issues.md#resourceextra-unexplained) |  | 4 | 20 |
| [Readable scopes differ](issues.md#scopereadable-mismatch) |  | 3 | 7 |
| [Parameterized type segment](issues.md#resourceextra-parameterized) |  | 2 | 3 |
| [Name literal values differ](issues.md#nameliteral-mismatch) |  | 2 | 2 |
| [Writable via PATCH only](issues.md#scopewritable-patch-only) |  | 1 | 4 |
| [Resource type casing differs](issues.md#nametype-casing) |  | 1 | 1 |
| [Writable scopes differ](issues.md#scopewritable-mismatch) |  | 1 | 4 |

## Folders with the most blockers (TypeSpec present)

| Folder | Spec | Coverage | TSP projects | Versions | Resources | Blockers | Actionable |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [compute_1](specs/compute_1.md) | compute | 🟠 Resource gaps | 4 | 13/58 | 149/149/186 | 27 | 82 |
| [security](specs/security.md) | security | 🟠 Resource gaps | 36 | 36/65 | 73/77/108 | 26 | 46 |
| [_tsp/dns](specs/_tsp__dns.md) | dns | 🟠 Resource gaps | 1 | 1/1 | 2/2/15 | 13 | 15 |
| [applicationinsights](specs/applicationinsights.md) | applicationinsights | 🟠 Resource gaps | 12 | 7/16 | 4/4/18 | 11 | 13 |
| [network](specs/network.md) | network | 🟠 Resource gaps | 1 | 6/76 | 775/787/851 | 11 | 26 |
| [privatedns](specs/privatedns.md) | privatedns | 🟠 Resource gaps | 1 | 2/5 | 4/4/20 | 8 | 9 |
| [trafficmanager](specs/trafficmanager.md) | trafficmanager | 🟠 Resource gaps | 1 | 2/13 | 0/0/14 | 7 | 8 |
| [dataprotection](specs/dataprotection.md) | dataprotection | 🟠 Resource gaps | 1 | 7/35 | 80/80/122 | 6 | 14 |
| [frontdoor](specs/frontdoor.md) | frontdoor | 🟠 Resource gaps | 1 | 3/17 | 0/0/18 | 6 | 13 |
| [monitor_1](specs/monitor_1.md) | monitor | 🟠 Resource gaps | 17 | 16/47 | 19/19/26 | 6 | 12 |
| [_tsp/cosmos-db](specs/_tsp__cosmos-db.md) | cosmos-db | 🟠 Resource gaps | 1 | 4/4 | 198/206/212 | 3 | 6 |
| [apimanagement_1](specs/apimanagement_1.md) | apimanagement | 🟠 Resource gaps | 1 | 1/25 | 99/106/109 | 3 | 66 |
| [authorization](specs/authorization.md) | authorization | 🟠 Resource gaps | 10 | 9/24 | 20/21/25 | 3 | 8 |
| [solutions_0](specs/solutions_0.md) | solutions | 🟠 Resource gaps | 1 | 1/11 | 0/0/3 | 3 | 8 |
| [sql_1](specs/sql_1.md) | sql | 🟠 Resource gaps | 1 | 4/28 | 424/480/492 | 3 | 27 |
| [web](specs/web.md) | web | 🟠 Resource gaps | 1 | 1/24 | 117/127/130 | 3 | 43 |
| [app_0](specs/app_0.md) | app | 🟠 Resource gaps | 1 | 4/21 | 141/149/151 | 2 | 7 |
| [appconfiguration](specs/appconfiguration.md) | appconfiguration | 🟠 Resource gaps | 1 | 3/18 | 18/18/22 | 2 | 3 |
| [billing](specs/billing.md) | billing | 🟠 Resource gaps | 1 | 1/11 | 44/45/47 | 2 | 3 |
| [migrate_14](specs/migrate_14.md) | migrate | 🟠 Resource gaps | 1 | 1/7 | 42/42/44 | 2 | 7 |
| [advisor](specs/advisor.md) | advisor | 🟠 Resource gaps | 1 | 5/16 | 33/33/38 | 1 | 3 |
| [apimanagement_0](specs/apimanagement_0.md) | apimanagement | 🟠 Resource gaps | 1 | 2/2 | 10/10/11 | 1 | 1 |
| [automation](specs/automation.md) | automation | 🟠 Resource gaps | 1 | 1/12 | 25/26/27 | 1 | 15 |
| [azure-kusto](specs/azure-kusto.md) | azure-kusto | 🟠 Resource gaps | 1 | 1/18 | 9/10/11 | 1 | 14 |
| [confluent_0](specs/confluent_0.md) | confluent | 🟠 Resource gaps | 1 | 6/13 | 38/38/44 | 1 | 12 |
