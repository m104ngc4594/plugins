---
name: arena
description: "Run N separate candidate conversations at the same task, pick a base, graft the strongest parts of the losers into it. Use for arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape."
disable-model-invocation: true
---

# Arena

Read [the WorkBuddy adapter](../../docs/harness/workbuddy-ai.md) first: it defines the task card and the multi-conversation protocol this skill runs on. Open a task list with one entry per phase (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before starting anything.

Run directory: `pstack-runs/<YYYY-MM-DD>-<slug>/`. Every candidate writes to `candidates/<id>.md` under it.

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Derive the rubric, 3-6 concrete gradeable criteria for what success looks like on *this* task. It is the picker's tool in Phase D. Candidates only see the task.
3. Pick the runners. Each runner is one separate conversation the user opens. The role `arena runners` in `.workbuddy/pstack-models.json` or `~/.workbuddy-ai/pstack-models.json` holds a list; with no file, use two conversations. Every entry that is `session` runs on whatever model the user picks for that conversation, which is the default. When the list names real slugs, tell the user which model to select for each conversation; a slug the selector does not list is skipped and you say so. Keep at least two runners. Run more for multiple design directions, and repeat one model when the work is generation-bound, not judgment-sensitive.
4. Give each candidate its own output location: a git worktree where possible (`git worktree add ../arena-<slug>-<n> -b arena/<slug>-<n>`), otherwise `/tmp/arena-<slug>/candidate-<n>/`, per the **separate-before-serializing-shared-state** principle skill.

## Phase B: Fan out

Write one task card per candidate: the task, the path to the shared grounding, its own output path, the rubric is withheld, and instructions to produce the artifact plus a short rationale naming the alternatives it considered and what it rejected. Give the user all cards at once, numbered, with the conversation and model each one needs. Each candidate conversation writes `pstack-runs/<date>-<slug>/candidates/<id>.md` and ends with the two-line summary the adapter defines.

If a candidate produces no output, proceed with N-1 and note the dropout.

## Phase C: Cross-judge

After the candidates are in, judge them on a model other than the one that produced the base. Either ask the user to open one more conversation on a different model and paste the judge card, or judge in this conversation and label the verdict `self-judged`. The role `arena cross-judge pool` in the config lists preferences in order; `session` means the user picks a model different from the working conversation's. The judge reads each candidate by path, scores it on each rubric criterion, and recommends a base. It writes `pstack-runs/<date>-<slug>/judge.md`. If the user skips the judge, say so in the decision note and rely on Phase D.

## Phase D: Pick a base

Read every candidate end to end before picking. Score each against the rubric criterion by criterion, not on holistic feel, and compare with the cross-judge when Phase C ran one. Agreement on the base confirms the pick. Disagreement means one of you is biased or the rubric was ambiguous. Read both rationales before deciding.

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per the Laziness Protocol.

## Phase E: Graft

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per the **redesign-from-first-principles** principle skill, so the result stays coherent under one mental model. Don't paste mechanically.

If the candidates converge on one shape, that is strong agreement. Note it and ship the consensus shape. No graft is needed. If they wildly diverge, Phase A was under-specified. Reframe and re-run rather than averaging the divergence.

## Phase F: Verify

Verify the synthesized artifact like any other output, per the **prove-it-works** principle skill. If verification finds a problem the arena missed, either Phase A was wrong (re-frame and re-run) or a candidate caught it and you missed the graft (go back to Phase E). Don't paper over it.

## Outputs

Write `pstack-runs/<date>-<slug>/decision.md`: the base and why, the cross-judge verdict or that Phase C skipped the judge, each graft with its source candidate, what was rejected and why, any convergence or dropouts, and the verification result. The synthesized artifact lives in the repo as usual.
