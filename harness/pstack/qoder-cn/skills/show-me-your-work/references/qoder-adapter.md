# Qoder adapter (Qoder CN desktop)

This adapter maps the Cursor names and mechanics in pstack skills to Qoder CN for the desktop app. Read it once per session before you follow a pstack skill. Every skill that asks for the adapter ships a copy at `references/qoder-adapter.md` inside the skill folder, so a skills-only copy install always has it; this copy under `docs/harness/` is the same text. `<pstack>` means the folder that holds `skills/` and `docs/`. If a Cursor field has no row below, drop it and say so. Never pass a field or value the tool schema rejects.

## Environment

| Item | Value |
| --- | --- |
| App | Qoder CN 0.6.11, bundle `com.qodercn.app` (`/Applications/Qoder CN.app`) |
| Config root | `~/.qoder-cn` |
| Plugin install | Not used for install. The tree carries `.qoder-plugin/plugin.json` as a machine-readable inventory. A ZIP import would register pstack skills under the `pstack:` prefix, so use the copy install below |
| Install | Copy each folder under `skills/` to `~/.qoder-cn/skills/` and each file under `agents/` to `~/.qoder-cn/agents/`, then restart Qoder or reload skills and agents |
| User skills | `~/.qoder-cn/skills/<name>/SKILL.md` (nested subfolders supported), compatibility `~/.agents/skills` |
| Project skills | `<project>/.qoder/skills/<name>/SKILL.md` |
| Subagents | User `~/.qoder-cn/agents/<name>.md`; project `.qoder/agents/<name>.md`; plugin `agents/<name>.md`. Built in: `general-purpose`, `Explore`, `Plan` |
| Conversations | `~/.qoder-cn/projects/<slug>/<uuid>.jsonl`, one file per conversation |
| Model selector | `Auto` by default. Named models: `Qwen3.8-Max`, `Qwen3.7-Max`, `Qwen3.7-Plus`, `Qwen3.6-Flash`, `DeepSeek-V4-Pro`, `DeepSeek-V4-Flash`, `GLM-5.2`, `Kimi-K2.7-Code`, `MiniMax-M2.7`, plus models the user added under Custom (BYOK). The `/model` list in the app is authoritative |
| Tools | `Agent`, `AskUserQuestion`, `Bash`, `Edit`, `Glob`, `Grep`, `ImageGen`, `ImageSearch`, `NotebookEdit`, `Read`, `Skill`, `TaskCreate`, `TaskGet`, `TaskUpdate`, `TaskList`, `UpdateGoal`, `WebFetch`, `WebSearch`, `Write` |
| Missing from this build | no `Task` tool (dispatch is `Agent`), no `TodoWrite` (use the `Task*` tools), no `AskQuestion`, no Bugbot, no Cursor Automations, no Custom Modes, no `cursor-team-kit`, no desktop `/loop` slash command |

Qoder's CLI (`qodercn`) shares the same config root, skills, subagents, hooks, and settings shape. The desktop app is the target of this adapter; a step that names a CLI-only command says so.

## Models: inherit by default

Qoder picks the model per conversation in its model selector. A subagent runs on the `model` in its definition. The default is `inherit`, which means the conversation's model. The `Agent` tool has no `model` or `effort` field, so a skill cannot pass a model per call.

Model names from upstream pstack such as `claude-opus-5-5-xhigh-fast`, `claude-fable-5-2-high`, and `gemini-4-neon-xhigh` do not exist here. Neither do `grok-*` or `gpt-*` slugs, nor the prose names `Opus 5.5`, `Fable 5.2`, and `Gemini 4 Neon`. All of them, and `auto` or `inherit-parent`, mean `inherit`.

pstack's per-role model lines collapse to the two pstack agents:

- `poteto-agent` carries code, prose, judgment, arena runners, interrogate reviewers, and swarm workers.
- `comment-sicko` carries the review pass.

`/setup-pstack` writes an override only when the user asks for one. It merges `agents.overrides` into `~/.qoder-cn/settings.json` (documented for Qoder CN CLI and read by the desktop runtime), keeping every other key:

```json
{
  "agents": {
    "overrides": {
      "poteto-agent": { "modelConfig": { "model": "Qwen3.8-Max" } },
      "comment-sicko": { "modelConfig": { "model": "inherit" } }
    }
  }
}
```

Use only a model name that `/model` lists, or `inherit`. Never write a slug the selector does not offer. A role with no override runs on the session model.

`budget` (`large`, `medium`, `small`) is a reasoning-effort hint, not a model choice. Qoder sets effort with `/effort` for the conversation or the `effort` field on an agent definition. There is no per-call effort field, so a budget is advice on which `/effort` level to use, not something a skill can enforce.

## Subagents

Qoder has native subagents, so pstack's fan-out stays. Where an upstream pstack step spawns a `Task` subagent, call the `Agent` tool instead:

| Cursor | Qoder |
| --- | --- |
| `Task` | `Agent` |
| `subagent_type: generalPurpose` | `subagent_type: "general-purpose"` |
| `poteto-agent`, `comment-sicko` | `subagent_type: "poteto-agent"`, `subagent_type: "comment-sicko"` (installed under `~/.qoder-cn/agents/`) |
| `readonly: true` | `subagent_type: "Explore"`. It has no write or state-changing tools, and the brief also says "do not edit files". Check `git status` after. `Explore` runs on a lightweight model. When a read-only task needs the conversation's model or MCP servers, use `general-purpose` and say "do not edit files" in the brief, then check `git status` after. |
| `readonly: false` | `general-purpose`. It keeps the session's MCP servers. |
| `environment: "cloud"` | `isolation: "worktree"`. Name the branch or commit the worker checks out in its brief. |
| `environment: "local"` | Omit. |
| `cloud_base_branch`: `<b>` | Tell the worker to check out `<b>` first. |
| `run_in_background: true` | Keep it. `Agent` accepts it and notifies you when a background agent finishes. |
| `resume` | Spawn a fresh agent and paste the earlier result into its brief. |
| `file_attachments` | List the absolute paths in the prompt. |
| `model: <slug>` | Omit. `Agent` has no model field; the agent definition or `agents.overrides` sets it. |
| `mode` | Leave unset unless the user asks for Plan mode. |

Plugin agents are stripped of `hooks`, `mcpServers`, and `permissionMode` by Qoder's security policy; `isolation: worktree` is kept. pstack's agents declare only `name`, `description`, `tools`, `disallowedTools`, and `model`, so nothing pstack needs is stripped.

You own every subagent's work. Review the diff and write your own summary. Qoder runs one model per agent definition, so a second opinion is a fresh agent with a different brief, not a different vendor.

## Tool map

| Cursor name in pstack | Qoder |
| --- | --- |
| `Task` (subagent) | `Agent` |
| `AskQuestion` | `AskUserQuestion` |
| todolist / `TodoWrite` | `TaskCreate`, `TaskUpdate`, `TaskList` |
| `Grep`, `Glob`, `Read`, `Edit`, `Bash` | same tools |
| Run another pstack skill (`/name` or "the **name** skill") | The `Skill` tool, or `Read` `<pstack>/skills/<name>/SKILL.md` and follow it. In the input box type `/` and pick the skill, or type `/name`. Playbooks and principles have no slash entries. |
| `pstack-models.mdc` role lines | `agents.overrides` in `~/.qoder-cn/settings.json`. See Models. |

## Paths

| Cursor path in pstack | Qoder path |
| --- | --- |
| `.cursor/skills/<name>/` | `<project>/.qoder/skills/<name>/`, else `~/.qoder-cn/skills/<name>/` |
| `~/.cursor/skills/<name>/` | `~/.qoder-cn/skills/<name>/` |
| `.cursor/rules/pstack-models.mdc` | `~/.qoder-cn/settings.json` → `agents.overrides`. See Models. |
| `~/.cursor/plugins/` | `~/.qoder-cn/plugins/` for installed plugins, or `~/.qoder-cn/skills/` for copied skills |
| `<pstack>/docs/harness/qoder-cn.md` | `references/qoder-adapter.md` inside each skill folder that links it |
| `.cursor/worktrees/` | `git worktree list` output. Qoder creates worktrees with git; there is no fixed folder |
| `~/.cursor/projects/<slug>/agent-transcripts/<uuid>/<uuid>.jsonl` | `~/.qoder-cn/projects/<slug>/<uuid>.jsonl` |
| `.cursor/automations/` | Qoder 自动化, configured in the app |

`agent-transcripts` does not exist here. Each conversation is one `.jsonl` file directly under `~/.qoder-cn/projects/<slug>/`, where `<slug>` is the workspace path with every `/` turned into `-`, so `/work/demo` is `-work-demo`. Find the workspace folder by listing `~/.qoder-cn/projects/` and matching the tail of the path. Read only the folder for the active workspace.

## Cursor-only features

| Feature | What to do in Qoder |
| --- | --- |
| `/loop` | Not a desktop slash command. Resume protocol: end each round with a `NEXT:` line holding the exact prompt to continue. The user sends "continue" or creates a Qoder 自动化 that runs the same prompt. Never assume the loop wakes itself. The Qoder CN CLI has a built-in `loop` skill; the desktop app uses 自动化 instead. |
| Bugbot | No Bugbot here. Read PR review threads with `gh pr view --comments`, judge each comment on its merits, and treat bot comments like any other reviewer. |
| Cursor Automations (`update_state`, routine webhooks, `SendToUser`) | Qoder 自动化 runs a saved prompt on a schedule, locally or in the cloud, and keeps a run history. It can produce a separate task per run or merge runs into one task, and local runs can be granted unattended tool approval. It has no webhook trigger and cannot ask the user for a secret. Use `automations/benny/` as prompt templates and keep state in a file in the repo. |
| cloud agents, Cursor Projects | `environment: "cloud"` maps to `isolation: "worktree"`. Qoder has cloud agents and remote devices, but pstack does not drive them. Work runs locally and pauses when the machine sleeps. |
| Custom Modes | Not available. Invoke `/poteto-mode` at the start of every task that should follow it, or save a Qoder 智能体 (Settings → 智能体) whose instructions say to read and follow the `poteto-mode` skill. |
| `/deslop` from `cursor-team-kit` | Run the `unslop` skill. |
| `control-cli`, `control-ui` from `cursor-team-kit` | Skipped. Verify UI and CLI changes with the project's own verification skill, or drive the app yourself with Qoder's 电脑操控 or 内置浏览器. |
| Cursor Slack actions (benny) | Qoder connectors or the environment variable the benny configuration names. There is no Cursor action surface here. |
| `create-skill` | Qoder's built-in `create-skill` skill (also `/create-skill`). |
| `/name` slash invocation | Type `/` in the input box and pick the skill, or type `/name`. Playbooks and principles have no slash entries. |

## setup-pstack

Qoder's documented desktop surface has no always-applied user rule file for pstack, so `setup-pstack` writes Qoder's own `agents.overrides` instead of a rule. Its defaults are all `inherit`.

On a first run it tells the user that every role runs on the conversation's model and stops there unless the user wants overrides. On an override run it lists the models `/model` offers, asks which model `poteto-agent` (and optionally `comment-sicko`) should use with `AskUserQuestion`, and merges `agents.overrides` into `~/.qoder-cn/settings.json` with the shape above. It preserves every other key and validates the JSON after writing. It tells the user that all roles that spawn `poteto-agent` share that model. Older values that name a slug this build does not offer, or `auto` or `inherit-parent`, are reset to `inherit` and the reply says which entries changed.

## Skipped

`make-bot-ui` is not shipped in this tree: it builds a webhook routine UI that this build cannot host. See `SKIPPED.md`.
