---
type: Guide
title: Feature requests and architecture decisions
description: Record a feature request, carry it through delivery, and document significant architecture decisions.
sources:
  - id: adr-skill
    resource: https://github.com/addyosmani/agent-skills/blob/main/skills/documentation-and-adrs/SKILL.md
    title: Documentation and ADRs
  - id: planning-skill
    resource: https://github.com/addyosmani/agent-skills/blob/main/skills/planning-and-task-breakdown/SKILL.md
    title: Planning and Task Breakdown
generated:
  by: "codex/gpt-6"
  at: "2026-12-23T09:07:34Z"
---

# Feature requests and architecture decisions

Start a feature by recording the problem and the outcome someone should be able to verify. Use an Architecture Decision Record (ADR) when delivering that feature calls for a significant technical choice. The feature record follows delivery, while the ADR preserves the reasoning for future changes.[^adr-skill]

## Record and deliver a feature

1. **Capture the request.** Start in `docs/plans/plan-<short-feature-name>.md`, or update the plan that already covers the request. Link the original request or discussion when available. Record who needs the change, how the workflow behaves today, and the outcome they want.
2. **Investigate before editing code.** Check the [product goals](../vision-produit.md), [capability map](../capacites-produit.md), relevant [specifications](../specifications/index.md), implementation, and tests. Identify existing patterns, affected contracts, constraints, and unknowns. Agree on what is in scope and write observable acceptance criteria. Link an existing specification when it defines the detailed behavior.[^planning-skill]
3. **Order the work by dependency.** For a small feature, a brief checklist can be enough. For larger work, break the plan into independently verifiable tasks that each deliver a working path through the affected components. Give each task a deliverable, prerequisites, and a focused check. Tackle risky assumptions early, and schedule checkpoints where several changes first need to work together.[^planning-skill]
4. **Resolve decisions as they become prerequisites.** Link any relevant ADR in the plan and mark the tasks that depend on the decision. Settle the choice before implementing those tasks. If implementation exposes a new constraint, update the plan and revisit the affected decision.[^planning-skill][^adr-skill]
5. **Verify and close.** Run each task's checks, then verify the complete workflow against the feature's acceptance criteria. Record results, remaining checks, and any follow-up with the PR or commit link when available. Update the affected specifications, guides, and examples to match the delivered behavior.[^planning-skill][^adr-skill]

For a feature that ships to users, state the delivery channel in the plan. If it ships as an installable artifact, the delivery checkpoint is complete when the release build produces the versioned artifact, the release workflow includes it, and someone can install it in a clean environment and exercise the core workflow by following the linked installation instructions. Record which artifact and environment were tested.

Use this outline for the body of a feature plan.

```markdown
# <Feature name>

## Status
Proposed, in progress, delivered, or closed with a reason.

## Request
Who needs the change, what happens today, and what outcome they want.
Link the original request or discussion when available.

## Scope and acceptance criteria
Describe the affected behavior, boundaries, and observable checks.
Link the specification if it defines the detailed criteria.
For a distributed feature, state the delivery channel and what to verify from it.

## Decisions, risks, and open questions
Link ADRs, note which tasks they affect, and state how to resolve key unknowns.

## Tasks and checkpoints
- [ ] <Deliverable> — prerequisites, acceptance criterion, and verification method.
- [ ] <Checkpoint> — combined workflow or compatibility check.

## Verification results
Record results against the feature criteria, follow-up, and delivery links.
```

For a proposed Markdown viewer, one acceptance criterion could be that a missing model produces an inline diagnostic and the next valid diagram still renders. The task to handle missing models depends on a working model-loading path. Verify it by opening a note with a missing model followed by a valid one and checking both blocks.

## Record an architecture decision

Write an ADR when a choice affects a public model contract, a renderer or extension boundary, a major dependency, or another part of the system that would be costly to change. Describe the options while they are still open. One ADR should cover one decision.[^adr-skill]

Store ADRs in `docs/decisions/NNNN-short-title.md`, starting at `0001`. Link the feature plan and ADR in both directions when the decision comes from a feature request.[^adr-skill]

```markdown
# ADR NNNN — <Decision title>

## Status
Proposed

## Context
Describe the problem and constraints. Link the feature plan or other evidence.

## Options considered
Compare the viable options against the same constraints. Explain why alternatives were set aside.

## Decision
State the chosen option, why it fits the constraints, and the decision date once agreed.

## Consequences
Record benefits, costs, risks, compatibility or migration effects, and follow-up work.
```

Change **Proposed** to **Accepted** when the choice is agreed. Record the reason when a proposal is **Rejected**. When a decision changes, write a new ADR, link both records, and mark the earlier one **Superseded**. Mark a retired decision with no replacement **Deprecated** and preserve its rationale.[^adr-skill]

[^adr-skill]: [Documentation and ADRs](https://github.com/addyosmani/agent-skills/blob/main/skills/documentation-and-adrs/SKILL.md).
[^planning-skill]: [Planning and Task Breakdown](https://github.com/addyosmani/agent-skills/blob/main/skills/planning-and-task-breakdown/SKILL.md).
