---
mode: agent
---

Produce an evidence-backed design or evaluation document for the proposal I
describe. Follow `.github/skills/rigorous-design-analysis/SKILL.md` step by
step.

- Start with intake. Ask me for the decision, the consumers in scope by file
  path, the required sections, the constraints, the prior work, and where to
  publish, unless I have already given them.
- Write a numbered requirements checklist before researching, and add each
  later critique to it.
- Trace every consumer agent and every existing check or tool the design
  relies on, from source with pinned line citations, before proposing
  mechanisms.
- Include a worked example, specific cited instances of each problem,
  metrics with baselines and tracking, and exact evaluation gates.
- Run an independent rubric review and fix every gap before publishing.
- This is planning only. Do not modify product code, specs or CI. Save any
  reusable prompts, skills or tools to the `reusable-arm-tools` branch.

Reference example: the linter rule AI knowledge design,
https://github.com/markcowl/typespec-azure/blob/linter-rule-ai-knowledge-design/design/linter-rule-ai-knowledge.md
