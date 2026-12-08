# Frequent patterns and proposed checks

[← summary](README.md)

| Pattern | Folders affected | Findings | Proposed check |
| --- | --- | --- | --- |
| Operations exist but no ARM resource is resolved | 34 | 78 | Lint: `arm-resource-path-not-resource` — flag GET+PUT operation pairs on an ARM instance path (`.../providers/NS/type/{name}`) that are not part of any resolved resource. |
| Operation dropped by resolveArmResources | 27 | 53 | Stop suppressing `arm-resource-interface-requires-decorator`; add a resolver self-check that every HTTP operation is accounted for. |
| Resource absent from TypeSpec | 9 | 86 | CI: compare TypeSpec-emitted swagger path set against the readme tag's input-file path set for the same version. |
| No writable scope (PUT not associated) | 8 | 9 | Lint: `arm-resource-put-associated` — a PUT on an instance path must resolve as the createOrUpdate of that path's resource. |
| Singleton name not encoded | 5 | 15 | Lint: flag ArmResource* operations whose `Parameters` override the resource key with a different (enum/union) type than the resource's key property. |
| Scope not derivable from instance path | 1 | 1 | Lint: `arm-resource-scope-derivable` — the instance path prefix must be one of the five ARM scopes. |
| Interface operation not associated with any resource | 74 | 254 | Resolver self-check (CI): every HTTP operation must appear in resolveArmResources output. |
| Resource function (list*) not attached | 25 | 108 | Lint: `arm-list-action-associated` — POST `.../{name}/list*` must be an action of the parent resource. |
| TypeSpec-only GET-only resource | 13 | 32 | Lint: flag resources whose only lifecycle op is read and whose last segment matches /operation(s\|Results\|Status)\|azureAsyncOperations/i. |
| Parameterized type segment | 2 | 3 | Lint: `arm-resource-type-segment-parameter` — warn when a resource type segment is a parameter without a closed enum. |
| Resource type casing differs | 1 | 1 | Lint: `arm-resource-type-casing` — resource type segments are camelCase and match across versions. |
