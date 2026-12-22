---
name: swarm
description: "Fan out N parallel worker subagents, collect them, and return one report. Use for /swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration."
disable-model-invocation: true
---

# Swarm

Read [the Qoder adapter](references/qoder-adapter.md) first: it maps the Cursor names in pstack skills to Qoder and covers subagents, models, and worktree isolation.

## Start

Open a task list (`TaskCreate`) with one entry per phase before starting anything.

1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase A: Frame

1. State the done predicate and the artifact or report the swarm must return.
2. Choose the shape. Partition into slices, race N workers on identical briefs, or mix both. For a race or mixed shape, declare `first pass`, `rank all`, or `best-of` before spawning.
3. Pick the worker. Workers are `poteto-agent` subagents, which ship with `model: inherit` and run on the conversation's model. If the user set `agents.overrides` in `~/.qoder-cn/settings.json`, every worker shares that model. A model race is not available in this build; race attempts on the same model instead and say so.
4. Give each worker its own writable output when it writes, and `isolation: "worktree"` when it edits, so no two workers share a checkout. When workers verify or measure commits, each brief names the exact SHAs. A measurement brief also names the method (sample count, what one sample is, order). The worker records both in its result.

## Phase B: Fan out

Spawn all N workers in one message with `subagent_type: "poteto-agent"`, `run_in_background: true`, and `isolation: "worktree"` when the worker edits. Omit `isolation` for a worker that only reads the current checkout. When a worker must start from a non-default branch, tell it to check out that branch first.

Every brief stands alone. Include the goal, scope, exact slice or race arm, how to verify, and what to report. Reports use `PASS`, `ISSUES`, or `BLOCKED` with evidence. A worker that can prove a defect reports `ISSUES` and lists every issue it can prove, not only the first.

If a worker drops out, proceed with N-1 and note it.

## Phase C: Aggregate

Read the terminal results. Drop a result that does not record the SHAs and method its brief names, and spawn a fresh worker with the same brief once. After a second miss, record a gap. A gap does not count as a pass. For coverage, every required slice needs a result. For a race, apply the selection rule declared up front. Use first pass, rank all, or best-of. Do not paste raw worker dumps.

## Phase D: Report

Return one consolidated in-chat report with a result table, issue one-liners, gaps or dropouts, and the race rule when used.
