# Skipped and degraded in the WorkBuddy tree

## Not shipped

- `make-bot-ui` (skill): builds a page whose buttons wake a Cursor Grok Bot over a webhook routine and asks the user for a sender key. WorkBuddy has no routine webhook and no secret request, in either build. The upstream skill stays at https://github.com/cursor/plugins/blob/main/pstack/skills/make-bot-ui/SKILL.md.

## Rewritten, not removed

- `agents/poteto-agent.md` and `agents/comment-sicko.md` are not shipped as agents. Their content lives as role cards: `skills/poteto-mode/references/worker-persona.md` and `skills/no-comments/references/comment-reviewer.md`.
- Subagent steps in skills and playbooks are rewritten to the multi-conversation protocol in the adapter. No step spawns a subagent.
- `/loop` is rewritten to a resume protocol: the reply ends with a `NEXT:` line and the user or a WorkBuddy Automation continues it.
- Bugbot review threads are handled as ordinary PR review threads through `gh` or the GitHub connector.
- `cursor-team-kit`'s `/deslop` is rewritten to the `unslop` skill. `control-cli` and `control-ui` are dropped; verification uses the project's own verification skill or a manual run.
- Cursor Automations in `automations/benny/` are rewritten to WorkBuddy Automation prompt templates with state kept in a repo file. There is no webhook trigger and no secret request.
- Custom Modes are replaced by invoking the `poteto-mode` skill at the start of a conversation.
