---
name: swarm
description: "Fan out N parallel worker conversations, collect them, and return one report. Use for swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration."
disable-model-invocation: true
---

# Swarm

Read [the WorkBuddy adapter](../../docs/harness/workbuddy-ai.md) first: it defines the task card and the multi-conversation protocol this skill runs on.

## Start

Open a task list (`TaskCreate`) with one entry per phase before starting anything.

1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase A: Frame

1. State the done predicate and the artifact or report the swarm must return.
2. Choose the shape. Partition into slices, race N workers on identical briefs, or mix both. For a race or mixed shape, declare `first pass`, `rank all`, or `best-of` before handing out cards.
3. Pick the worker model from the `swarm workers` role in `.workbuddy/pstack-models.json` or `~/.workbuddy-ai/pstack-models.json`. With no file, or with `session` or `auto`, the workers run on whatever model the user picks for each conversation, which is the default. A real slug there means the user selects it for every worker conversation; if the selector does not list it, say so and fall back to `session`. For a model race, name each arm's model up front and tell the user which conversation to run on which model.
4. Give each worker its own writable output when it writes, and its own git worktree when it edits (`git worktree add`), so no two conversations share a checkout. When workers verify or measure commits, each card names the exact SHAs. A measurement brief also names the method (sample count, what one sample is, order). The worker records both in its result.

## Phase B: Fan out

Write N task cards and give them to the user in one message. Each card names the conversation to open, the model to pick there, the output path `pstack-runs/<date>-<slug>/workers/worker-<n>.md`, and the branch or worktree it starts from when that is not the default branch.

Every brief stands alone. Include the goal, scope, exact slice or race arm, how to verify, and what to report. Reports use `PASS`, `ISSUES`, or `BLOCKED` with evidence. A worker that can prove a defect reports `ISSUES` and lists every issue it can prove, not only the first.

If a worker does not produce a result, proceed with N-1 and note it.

## Phase C: Aggregate

Read the results. Drop a result that does not record the SHAs and method its brief names, and hand that worker's card to a fresh conversation once. After a second miss, record a gap. A gap does not count as a pass. For coverage, every required slice needs a result. For a race, apply the selection rule declared up front. Use first pass, rank all, or best-of. Do not paste raw worker dumps.

## Phase D: Report

Return one consolidated in-chat report with a result table, issue one-liners, gaps or dropouts, and the race rule when used.
