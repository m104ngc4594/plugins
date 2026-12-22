# pstack for Qoder CN 0.6.11 (desktop)

This folder is generated from `pstack/`, `qoder/pstack/` (the files pstack ships only for Qoder), and `pstack/docs/harness/qoder-cn.md`. Do not edit it by hand.

Run `node scripts/generate-pstack-harness-trees.mjs` from the repository root after editing those sources and commit the result.

## What is different from upstream pstack

- Qoder has native subagents, so pstack keeps its fan-out. `agents/poteto-agent.md` and `agents/comment-sicko.md` install under `~/.qoder-cn/agents/`, both with `model: inherit`. `Agent` has no model field, so every role runs on the conversation's model unless the user sets `agents.overrides` in `~/.qoder-cn/settings.json`. `setup-pstack` writes that override only when the user asks.
- Each skill that asks for the adapter ships a copy at `skills/<name>/references/qoder-adapter.md` and links to that copy, so copying `skills/` alone is a complete install; `docs/harness/` is not needed at runtime.
- `make-bot-ui` is not shipped. See `SKIPPED.md`.

## Install

Copy each folder under `skills/` to `~/.qoder-cn/skills/` and each file under `agents/` to `~/.qoder-cn/agents/`, then restart Qoder or reload skills and agents. Qoder lists a skill at `~/.qoder-cn/skills/<name>/SKILL.md` and invokes it with `/` in the input box, for example `/poteto-mode`. Copy nothing else: the skills do not read files outside `skills/`.

`.qoder-plugin/plugin.json` is kept only as a machine-readable inventory of the 59 skills and 2 agents, checked by `node scripts/validate-plugins.mjs`. It is not an install path: a plugin install registers pstack skills under the `pstack:` prefix.
