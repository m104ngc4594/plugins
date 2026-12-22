# Skipped and degraded in the Qoder tree

## Not shipped

- `make-bot-ui` (skill): builds a page whose buttons wake a Cursor Grok Bot over a webhook routine and asks the user for a sender key. Qoder 自动化 has no webhook trigger and cannot ask for a secret. The upstream skill stays at https://github.com/cursor/plugins/blob/main/pstack/skills/make-bot-ui/SKILL.md.

## Rewritten, not removed

- `/loop` is rewritten to a resume protocol: the reply ends with a `NEXT:` line and the user or a Qoder 自动化 continues it. The desktop app has no `/loop` slash command.
- Bugbot review threads are handled as ordinary PR review threads through `gh` or the GitHub connector.
- `cursor-team-kit`'s `/deslop` is rewritten to the `unslop` skill. `control-cli` and `control-ui` are dropped; verification uses the project's own verification skill or a manual run.
- Cursor Automations in `automations/benny/` are rewritten to Qoder 自动化 prompt templates with state kept in a repo file. There is no webhook trigger and no secret request.
- Custom Modes are replaced by invoking the `poteto-mode` skill at the start of a conversation, or by a saved Qoder 智能体.
- `agents/poteto-agent.md` and `agents/comment-sicko.md` keep their names and ship as Qoder subagents with `model: inherit`.
