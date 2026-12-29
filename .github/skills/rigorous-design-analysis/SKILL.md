---
name: rigorous-design-analysis
description: Produce an evidence-backed design or evaluation document for ARM / TypeSpec tooling and AI-agent changes (skills, agents, linters, CI checks). Enforces requirements traceability, consumer and prior-art tracing, concrete mechanisms, worked examples, measured baselines and rubric review before publishing.
---

# Rigorous design analysis

Use this when asked to evaluate a proposal, compare alternatives, or design a
process or mechanism that touches agents, skills, linter rules, CI checks or
the spec corpus. A design that fails any step below is not ready to publish.

The output is a plan document. Do not change product code, specs or CI while
planning. The only other changes allowed are shared prompts, skills or tools
on the `reusable-arm-tools` branch.

## 0. Intake: settle these before research

Ask the requester (with `ask_user`) for any item the prompt leaves open:

1. The decision the document must support, and who makes it.
2. The consumers in scope, by file path (for example
   `.github/skills/azure-typespec-author/SKILL.md`,
   `.github/agents/arm-api-reviewer.agent.md`, the critic agent).
3. The sections required: alternatives, metrics with baselines, worked
   example, costs, pilot, open decisions.
4. Constraints: evaluation budget, CI host, acceptable gate strictness,
   breaking-change policy. Never propose breaking spec changes without
   explicit authorization.
5. Prior work and existing checks to build on.
6. Where to publish: a repository and branch, created from a dedicated
   isolated clone.

Before designing a mechanism for any gap you find, confirm with the policy
owner that the behavior is unintended. Behavior that looks like a gap may be
by design. For example, previously approved suppressions carry into new API
versions on purpose, because avoiding breaking changes against published
versions matters more than lint compliance. Record a confirmed narrower
concern as a known issue with options, not as a main gap.

Mention a tool or service only where it changes the design, and say why
once, where it is first used.

## 1. Requirements checklist

Number every request and every later critique (R1…, C1…) in a session file.
Each needs an acceptance test that someone could check, for example
"names the file and step that loads X". The final document ends with a
traceability table that maps each item to a section.

## 2. Pin evidence

- Use dedicated clones (sparse or blobless are fine), never worktrees shared
  with other sessions.
- Pin every repository to a commit SHA. Every link includes the SHA and line
  anchors, and every anchor is re-checked against the file at that commit.
- Every count states its method: the exact regex or tool, the corpus commit,
  and a control query showing the search can find a known positive.

## 3. Consumer trace

For each agent or skill in scope, record with line citations:

- what triggers it;
- the files and references it always loads, and those it loads only when
  pointed to;
- its tools, including whether it can call MCP or knowledge services;
- its trust rules (which sources it may cite) and its version-pinning rules.

Walk every proposed mechanism through every workflow path: fast path and
full review, with and without optional tools, and enablement PRs that change
the knowledge itself.

## 4. Prior-art trace

For every existing check, tool or process the design mentions, read its
source and record:

- what it compares;
- what makes it fail or block;
- how a failure is cleared (labels, approvers);
- what structured output it produces;
- what it cannot see.

Never call something "the right hook" until this is recorded.

When a mechanism must answer a semantic question that some existing code
already answers (for example "which declarations are in API version V"),
reuse that code's path, such as the emitter's own per-version snapshots,
instead of rebuilding the logic from API names. For every detector, specify:

- how it binds its inputs (which APIs, matched by what key);
- how it compares the base and head revisions;
- its result for each failure mode, and whether that result blocks;
- an independent signal that does not depend on the detector, which can
  catch a miss;
- fixtures for every assumption it makes.

## 5. Specificity test

Every mechanism names:

- the file it changes;
- the trigger that activates it;
- the test that proves it works;
- the metric that tracks it.

Every policy word ("required", "gated", "flagged", "approved") names who
enforces it, what the effect is, and when it starts. Undefined abstractions
such as "overlay" or "same schema" are not allowed: define each one,
contrast it with its alternatives, and show it.

## 6. Specific examples

Back each claim about lost or missing knowledge with specific cited facts.
For each fact, give the concrete agent mistake it would cause and say whether
it is already in the docs or the agents. Counts alone are not enough.

## 7. Worked example

Apply the design to one real case from start to finish, with complete
snippets that compile, real counts, and negative cases (for example a
fixture that defeats a file-name heuristic).

## 8. Evaluation design (when agents are involved)

- Grade outcomes, not phrasing. Authoring cases are graded by compiling,
  diffing the OpenAPI output, and asserting that the requested change exists.
  Reviewer cases are graded on structured findings (file, range, rule,
  pattern, classification). Grade reviewer findings both before and after the
  critic.
- Measure lift with variants that differ in one factor only, such as no
  knowledge, partial knowledge and full knowledge.
- Include held-out cases built from real specs that the knowledge never
  quotes.
- State statistical gates exactly: number of trials, number that must pass,
  and the Wilson lower bound, computed rather than guessed.

## 9. Metrics

Each metric has a definition, a data source, a baseline (measured, or
"pilot measures"), a target and a tracking location. Cover outcome
correctness, knowledge coverage, agent effectiveness and agent efficiency.
Report separate series when the population is ambiguous, for example
explicitly enabled rules versus the effective ruleset.

## 10. Review before publishing

1. Run an independent rubric review against the requirements checklist.
   Grade each item Met, Partial or Missing, re-derive at least 10 claims from
   source, and recompute every statistic.
2. Fix every Partial or Missing item, then re-review the changed sections.
   Repeat until a review round finds no blocking issues. Fixes can
   introduce new errors, and each round must re-verify its line anchors.
3. Publish only when every item is Met.
   Re-run the independent review after any later edit that is complex or
   substantial, such as one that changes several sections, removes a
   mechanism, or renumbers ids. Do this before reporting the edit as done.
4. Format with the repository's formatter, commit with provenance, push, and
   verify the remote diff.

## 11. Hand-off

- Summarize how each requirement and critique was addressed.
- List open decisions. Write out every option and its tradeoff in visible
  text before asking with `ask_user`.
- Record any process failures in the document's rigor section, and update
  this skill when a new kind of failure appears.
