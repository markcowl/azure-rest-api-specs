# Prevention: proposed lint rules and checks

[← summary](README.md)

Ranked by the number of TypeSpec/library issues each would have prevented in this snapshot.

- **Register an unregistered resource** (64 issues, 31 specs): Promote `provider-or-resource-operation` to error for new specs, and extend it to flag ARM action templates used with a non-POST verb or on a child-resource instance path.
- **Action attached to an ancestor resource (path has an unmodeled resource)** (38 issues, 17 specs): New check (proposed `action-path-matches-resource`): a resource action's path must be `<resource instance path>/<action>`.
- **list* function not a resource action** (35 issues, 17 specs): Covered by `provider-or-resource-operation` for unattached POSTs; missing POSTs need a swagger-parity check.
- **Resource body properties differ** (28 issues, 11 specs): Swagger diff of TypeSpec output against the last hand-written swagger per version during conversion (existing breaking-change tooling).
- **Resource name constraint differs** (21 issues, 7 specs): New rule: when the instance path's name segment is a literal, the resource must be `@singleton` with that literal.
- **Deployment scopes differ** (15 issues, 8 specs): New rule: a resource with a PUT at a scope must also have a GET at that scope; resource GET/PUT should be attached to the resource (subset of `provider-or-resource-operation`).
- **Resource not in TypeSpec (still only in hand-written swagger)** (5 issues, 2 specs): Readme/CI check: an api-version tag for a TypeSpec project must not also pull in hand-written swagger files that define ARM resources.
- **Resource type segment is an enum-valued path parameter (needs library/emitter design)** (4 issues, 4 specs): Extend provider-or-resource-operation (or a new rule) to flag GET/PUT whose resource type segment is a path parameter.
- **Resource model declared in a library namespace (dropped by versioned resolveArmResources)** (1 issue, 1 spec): New lint rule: resource models (and their operations) must be declared in the RP namespace. Library test: a resource model in a versioned library namespace appears in every versioned result.
- **Operations registered under a different resource type** (0 issues, 0 specs): New check: a resource operation's route type segments must equal the resource's type segments (resource key segment ↔ path segment consistency).
- **Operation attached to the wrong resource model** (0 issues, 0 specs): New check: a resource GET/PUT response/request model must be the resource's own model (operation route type == model resource type).
- **Resource missing from some TypeSpec versions** (0 issues, 0 specs): Conversion check: for every api-version emitted by TypeSpec, the set of resource instance paths must be a superset of the previously published swagger for that version.
- **Resource action missing from some TypeSpec versions** (0 issues, 0 specs): A swagger-vs-TypeSpec per-version operation parity check (the comparison already done by `tsp compile` + swagger diff) catches this.
- **Operation-less resource entry emitted by resolveArmResources** (0 issues, 0 specs): Add a library test: every resolved resource has at least one operation.

## By encoding cause

Several causes are already caught by existing rules that the affected specs suppress; the cheapest prevention is to stop allowing those suppressions.

- **Resource registration (see the fix type)** (64 issues, 31 specs): PORO `unregistered-resource` (#5842)
- **Action path has resource segments between the decorated resource and the action** (31 issues, 16 specs): proposed: action-path-matches-resource
- **Operation's resource model is not a registered ARM resource** (19 issues, 7 specs): PORO `unregistered-resource` (#5842)
- **Fixed resource names are in the wire API but not modeled as singleton/literal names** (18 issues, 5 specs): proposed: enum-name-parameter-is-singleton
- **Operation attached to a resource whose instance path does not prefix the operation path** (10 issues, 2 specs): PORO `wrong-resource` (#5842, #6198)
- **Operation has no ARM operation decorator** (8 issues, 6 specs): PORO `no-operation-decorator` (#5842)
- **ARM operation decorator does not match the HTTP verb** (6 issues, 6 specs): operation-verb-agreement (#5843)
- **ARM operation declared at namespace scope, outside any interface** (2 issues, 2 specs): `use-interface` (exists; suppressed in these specs)

Proposed for library bugs and design gaps: a check that a registered resource with actions also has a read operation (until [#6315](https://github.com/Azure/typespec-azure/issues/6315) is fixed).
