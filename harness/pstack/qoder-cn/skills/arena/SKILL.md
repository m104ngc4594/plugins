---
name: arena
description: "Run N candidate subagents at the same task, pick a base, graft the strongest parts of the losers into it. Use for /arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape."
disable-model-invocation: true
---

# Arena

Read [the Qoder adapter](references/qoder-adapter.md) first: it maps the Cursor names in pstack skills to Qoder and covers subagents, models, and worktree isolation. Open a task list with one entry per phase (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before starting anything.

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Derive the rubric, 3-6 concrete gradeable criteria for what success looks like on *this* task. It is the picker's tool in Phase D. Candidates only see the task.
3. Pick the runners. Every runner is a `poteto-agent` subagent, which ships with `model: inherit` and runs on the conversation's model. If the user set `agents.overrides` in `~/.qoder-cn/settings.json`, every runner shares that model. Default to two runners. Run more for multiple design directions, and repeat the same model when the work is generation-bound, not judgment-sensitive. Candidate variety comes from independent attempts, not from model vendors.
4. Give each candidate its own output location. Pass `isolation: "worktree"` so each candidate gets its own checkout; when the brief needs a specific base, tell it to check out that branch first. Where isolation is unavailable, use a git worktree (`git worktree add ../arena-<slug>-<n> -b arena/<slug>-<n>`) or `/tmp/arena-<slug>/candidate-<n>/`, per the **separate-before-serializing-shared-state** principle skill.

## Phase B: Fan out

Spawn all N subagents in one message with `subagent_type: "poteto-agent"` and `run_in_background: true`, each with the task, the path to the shared grounding, its own output path, and instructions to produce the artifact plus a short rationale naming the alternatives it considered and what it rejected. Withhold the rubric.

If a candidate produces no output, proceed with N-1 and note the dropout.

## Phase C: Cross-judge

After all Phase B candidates complete, spawn one fresh judge subagent that did not produce any candidate. Use `subagent_type: "Explore"` so it stays read-only, or `subagent_type: "general-purpose"` with a brief that says "do not edit files" when the judge needs the conversation's model or MCP access. The judge reads each candidate by path, scores it on each rubric criterion, and recommends a base. If spawning the judge fails or the user skips it, judge in this conversation and label the verdict `self-judged`.

## Phase D: Pick a base

Read every candidate end to end before picking. Score each against the rubric criterion by criterion, not on holistic feel, and compare with the cross-judge when Phase C ran one. Agreement on the base confirms the pick. Disagreement means one of you is biased or the rubric was ambiguous. Read both rationales before deciding.

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per the Laziness Protocol.

## Phase E: Graft

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per the **redesign-from-first-principles** principle skill, so the result stays coherent under one mental model. Don't paste mechanically.

If the candidates converge on one shape, that is strong agreement. Note it and ship the consensus shape. No graft is needed. If they wildly diverge, Phase A was under-specified. Reframe and re-run rather than averaging the divergence.

## Phase F: Verify

Verify the synthesized artifact like any other output, per the **prove-it-works** principle skill. If verification finds a problem the arena missed, either Phase A was wrong (re-frame and re-run) or a candidate caught it and you missed the graft (go back to Phase E). Don't paper over it.

## Outputs

One synthesized artifact, with a short synthesis note alongside naming the base and why, the cross-judge's verdict or that Phase C skipped the judge, each graft with its source candidate, what was rejected and why, any convergence or dropouts, and the verification result. Write the note to `arena-note.md` next to the artifact, or at the worktree root when no single artifact path exists.
