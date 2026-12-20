# pstack for WorkBuddy AI 5.12.5 (international build)

This folder is generated from `pstack/`, `workbuddy/pstack/` (the files pstack ships only for WorkBuddy), and `pstack/docs/harness/workbuddy-ai.md`. Do not edit it by hand.

Run `node scripts/generate-pstack-harness-trees.mjs` from the repository root after editing those sources and commit the result.

## What is different from upstream pstack

- Every role model defaults to `session`: the model picked in WorkBuddy's model selector for the conversation. `setup-pstack` writes `.workbuddy/pstack-models.json` (project) or `~/.workbuddy-ai/pstack-models.json` (user) only when the user asks to override a role.
- No subagents. Steps that used to spawn one hand a task card to a separate conversation the user opens, then score and merge the results under `pstack-runs/`. The protocol is in `docs/harness/workbuddy-ai.md`.
- `make-bot-ui` is not shipped. See `SKIPPED.md`.

## Install

Plugin route: in WorkBuddy, open the plugin page, add this folder as a local plugin, and enable `pstack`. The manifest is `.codebuddy-plugin/plugin.json` and lists all 59 skills.

Fallback route: copy each folder under `skills/` to `~/.workbuddy-ai/skills/`. WorkBuddy lists a skill at `~/.workbuddy-ai/skills/<name>/SKILL.md`.
