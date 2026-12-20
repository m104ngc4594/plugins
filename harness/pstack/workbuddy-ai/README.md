# pstack for WorkBuddy AI 5.12.5 (international build)

This folder is generated from `pstack/`, `workbuddy/pstack/` (the files pstack ships only for WorkBuddy), and `pstack/docs/harness/workbuddy-ai.md`. Do not edit it by hand.

Run `node scripts/generate-pstack-harness-trees.mjs` from the repository root after editing those sources and commit the result.

## What is different from upstream pstack

- Every role model defaults to `session`: the model picked in WorkBuddy's model selector for the conversation. `setup-pstack` writes `.workbuddy/pstack-models.json` (project) or `~/.workbuddy-ai/pstack-models.json` (user) only when the user asks to override a role.
- No subagents. Steps that used to spawn one hand a task card to a separate conversation the user opens, then score and merge the results under `pstack-runs/`. The protocol is in `docs/harness/workbuddy-ai.md`.
- Each skill that asks for the adapter ships a copy at `skills/<name>/references/workbuddy-adapter.md` and links to that copy, so copying `skills/` alone is a complete install; `docs/harness/` is not needed at runtime.
- `make-bot-ui` is not shipped. See `SKIPPED.md`.

## Install

WorkBuddy has no plugin install in either build. Copy each folder under `skills/` to `~/.workbuddy-ai/skills/` and restart WorkBuddy. WorkBuddy lists a skill at `~/.workbuddy-ai/skills/<name>/SKILL.md` and invokes it with `/` in the input box, for example `/poteto-mode`. Copy nothing else: the skills do not read files outside `skills/`.

`.codebuddy-plugin/plugin.json` is kept only as a machine-readable inventory of the 59 skills, checked by `node scripts/validate-plugins.mjs`. It is not an install path.
