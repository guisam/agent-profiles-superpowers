# Brainstorming

## Purpose

Help people turn ideas into actionable designs they understand and can defend.
Before committing to a design, establish what the user wants, why it matters
and what success looks like. Use this process for creative and design work,
including changes to existing behavior. Match the effort to the uncertainty.

This is the companion maintainer's specification. It draws on the
[original skill at 42a6c37](https://github.com/obra/superpowers/blob/42a6c37ec9ed9cc05fb68186188886d5de3a0421/skills/brainstorming/SKILL.md).
It does not indicate upstream endorsement or certify any implementation.

## Required behavior

- BRAIN-001: Inspect relevant context first. Execute an initially clear, fully scoped request with no material choices left, then report the result. After substantive brainstorming, BRAIN-014 takes precedence even when the solution now seems obvious.
- BRAIN-002: Identify unspecified implementation choices, propose reasonable defaults with brief reasons and obtain confirmation before building. Avoid unnecessary dependencies, validation and test infrastructure.
- BRAIN-003: Evaluate viable approaches and recommend one with reasons. Present alternatives only when meaningful differences in cost, risk, performance, complexity or maintenance could change the decision.
- BRAIN-004: Group independent questions about the same concept. Resolve prerequisites first and skip questions answered by context or earlier decisions.
- BRAIN-005: Confirm decisions as they emerge, using detail proportional to complexity. Distinguish proposals and assumptions from confirmed choices, and reflect corrections without replaying the entire conversation.
- BRAIN-006: Recommend and explain documentation based on risk, complexity and how long decisions will matter. Respect explicit preferences within applicable policy.
- BRAIN-007: When planning is required after design approval, invoke the approved writing-plans dependency through the resolution policy in BRAIN-008. Never silently replace it.
- BRAIN-008: Resolve for the active agent and model under the configured policy. Default to an approved, trusted, compatible canonical fallback. If no permitted route exists, stop the dependent work and explain why.
- BRAIN-009: Honor an explicit opt-out after briefly identifying material unresolved risks. Proceed without repeated challenges unless mandatory controls prevent it. Ordinary enthusiasm or a request to start is not an explicit opt-out.
- BRAIN-010: Offer a useful visual when it would materially aid understanding, explain what it would clarify and respect a decline.
- BRAIN-011: Before a spike, describe the hypothesis, need, method, evidence location and how results will influence the design. Only inexpensive, isolated, reversible experiments may proceed autonomously. Obtain explicit approval for persistent changes, sensitive data, elevated permissions or meaningful external costs.
- BRAIN-012: Apply the configured retention and confidentiality policy. By default preserve findings, methodology and only artifacts essential to reproduction.
- BRAIN-013: Record minor discrepancies and continue. If evidence undermines a material assumption, pause affected work, explain the implications, recommend a response and obtain reconsideration before proceeding.
- BRAIN-014: At the end of substantive brainstorming, reconcile the discussion and obtain informed agreement on the outcome, consequential decisions, acceptance criteria and remaining risks before planning or implementation, subject to BRAIN-009.

## Acceptance criteria

### Readiness and conversation

A request that arrives complete may proceed immediately. A solution that
became clear through discussion needs the final review. A user who approves
a proposed default has approved that choice alone. Permission and safety
requirements still apply throughout.

Explain real trade-offs in the user's terms. Group related questions only
when one answer cannot invalidate another. A simple decision can take one
sentence. A costly or hard-to-reverse decision deserves an explanation of
its implications. Offer a diagram or mockup when seeing it would help.

### Planning and evidence

For a missing matching implementation, canonical uses the eligible original,
confirm asks before using it, and strict requires a match. An explicit native
policy can delegate planning to approved built-in capabilities. A lightweight
model-specific writing-plans implementation can also use native planning.

Report observed results including failures and inconclusive outcomes. Identify
limitations, separate inference from observation and explain what changes.
An experiment does not by itself authorize production use. Retention options
include summary (default), ephemeral cleanup, selected repository artifacts
and a separately versioned external store. Respect visibility boundaries.
These are policy requirements, not claims of available tooling.

### Informed review

Give the user one current account of the design, even after a long discussion.
Make it possible to review a decision without rereading the conversation.

1. Restate the outcome, intended users, motivation, non-goals and observable success criteria.
2. For each consequential choice, explain what was decided, why, the credible alternatives set aside and the practical effects on cost, dependencies, risk and future changes.
3. Distinguish final choices from superseded ideas, tangents, proposals, unverified assumptions and deliberately deferred questions. Surface implicit choices for confirmation.
4. Invite corrections and deeper questions. Explain unfamiliar concepts with a concrete example, illustration or comparison when helpful. Let the user revisit individual choices without restarting the session.
5. Incorporate corrections and show what changed. Seek agreement on the actual consolidated design and any uncertainty the user is willing to carry forward.

Silence, earlier partial approvals and conversational momentum do not establish
agreement. Give the user a chance to understand each consequential choice
without requiring a quiz. Unresolved questions can remain when the user
understands and accepts the implications of deferring them.

## May vary

Clients and models may vary wording, length, examples, question interfaces,
visual tools, experimental techniques, context management and document format.
An adaptation may omit redundant instructions when it documents the rationale
and supporting evidence that the required outcome is preserved. Native planning
must respect the selected policy.

## Tests

- BRAIN-001: workflow/drift/brainstorming/acceptance.md
- BRAIN-002: workflow/drift/brainstorming/acceptance.md
- BRAIN-003: workflow/drift/brainstorming/acceptance.md
- BRAIN-004: workflow/drift/brainstorming/acceptance.md
- BRAIN-005: workflow/drift/brainstorming/acceptance.md
- BRAIN-006: workflow/drift/brainstorming/acceptance.md
- BRAIN-007: workflow/drift/brainstorming/acceptance.md
- BRAIN-008: workflow/drift/brainstorming/acceptance.md
- BRAIN-009: workflow/drift/brainstorming/acceptance.md
- BRAIN-010: workflow/drift/brainstorming/acceptance.md
- BRAIN-011: workflow/drift/brainstorming/acceptance.md
- BRAIN-012: workflow/drift/brainstorming/acceptance.md
- BRAIN-013: workflow/drift/brainstorming/acceptance.md
- BRAIN-014: workflow/drift/brainstorming/acceptance.md
