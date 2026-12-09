# Prevention: proposed lint rules and checks

[← summary](README.md)

Ranked by the number of issues each would have prevented in this snapshot.

- **list* function not a resource action** (81 issues, 35 specs): Covered by `provider-or-resource-operation` for unattached POSTs; missing POSTs need a swagger-parity check.
- **Register an unregistered resource** (80 issues, 37 specs): Promote `provider-or-resource-operation` to error for new specs; it is the direct guard for this pattern.
- **Resource body properties differ** (70 issues, 28 specs): Swagger diff of TypeSpec output against the last hand-written swagger per version during conversion (existing breaking-change tooling).
- **Resource name constraint differs** (21 issues, 7 specs): New rule: when the instance path's name segment is a literal, the resource must be `@singleton` with that literal.
- **Deployment scopes differ** (18 issues, 10 specs): New rule: a resource with a PUT at a scope must also have a GET at that scope; resource GET/PUT should be attached to the resource (subset of `provider-or-resource-operation`).
- **Resource type segment is a path parameter (not resolvable)** (6 issues, 6 specs): Extend provider-or-resource-operation (or a new rule) to flag GET/PUT whose resource type segment is a path parameter.
- **Resource not in TypeSpec (still only in hand-written swagger)** (5 issues, 2 specs): Readme/CI check: an api-version tag for a TypeSpec project must not also pull in hand-written swagger files that define ARM resources.
- **Resource action missing from some TypeSpec versions** (1 issue, 1 spec): A swagger-vs-TypeSpec per-version operation parity check (the comparison already done by `tsp compile` + swagger diff) catches this.
- **Operations registered under a different resource type** (0 issues, 0 specs): New check: a resource operation's route type segments must equal the resource's type segments (resource key segment ↔ path segment consistency).
- **Resource missing from some TypeSpec versions** (0 issues, 0 specs): Conversion check: for every api-version emitted by TypeSpec, the set of resource instance paths must be a superset of the previously published swagger for that version.
