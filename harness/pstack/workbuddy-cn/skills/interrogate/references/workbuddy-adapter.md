# WorkBuddy adapter (China build)

This adapter maps the Cursor names and mechanics in pstack skills to WorkBuddy for the China build. Read it once per session before you follow a pstack skill. Every skill that asks for it ships a copy at `references/workbuddy-adapter.md` inside the skill folder, so a skills-only install always has it; this copy under `docs/harness/` is the same text.

## Environment

| Item | Value |
| --- | --- |
| App | WorkBuddy 5.13.2, bundle `com.tencent.workbuddy.mac` |
| Config root | `~/.workbuddy` |
| Plugin install | Not supported. pstack installs by copying each folder under `skills/` into `~/.workbuddy/skills/`, then restarting WorkBuddy |
| User skills | `~/.workbuddy/skills/<name>/SKILL.md` (listed in `~/.workbuddy/.skill-list-cache.json` as `userSettings`) |
| Project skills | `<project>/.workbuddy/skills/<name>/SKILL.md` (not documented; if WorkBuddy does not list it, move the skill to the user folder) |
| Conversations | `~/.workbuddy/projects/<slug>/<uuid>.jsonl`, one file per conversation |
| Model selector | three tiers `fast-model`, `balanced-model`, `deep-model`, plus `hy4std`, `hy4flash`, `hy4flash-free`, `deepseek-v4.1-flash`, `deepseek-v4-pro`, `minimax-m4`, `minimax-m4-highspeed`, `minimax-m3.1-flash`, `glm-5.4`, `glm-5.3`, `glm-5.3-flash`, `glm-5.2`, `space-bunny`, `kimi-k3.1-pro`, `kimi-k3-1`, `kimi-k2.8-preview`, `step-5`, `mimo-v2.6-pro`, and any model the user added in `~/.workbuddy/models.json` |
| Missing from this build | no `claude-*` model, no `gpt-*`, no `gemini-*`, no `grok-*`, no `Task` tool, no `TodoWrite`, no `AskQuestion`, no `/loop`, no Bugbot, no Cursor Automations, no Custom Modes |
| Skills page | skills can be switched off in the 技能页 without uninstalling; a switched-off skill stays on disk and is not listed |

## Models: the session decides by default

Every role defaults to `session`. `session` means the model the user picked in the WorkBuddy model selector for the conversation that runs the role. Do not name a model slug when the role value is `session`, and never pass a slug the model selector does not list. The three tiers (`fast-model`, `balanced-model`, `deep-model`) are valid slugs here and the user may pick one for a conversation; the skill still writes `session` unless the user names the tier as an override.

Model names from upstream pstack such as Opus 5.5, Fable 5.2, and Gemini 4 Neon also mean `session` here: no such model exists in this build.

`setup-pstack` only writes a file when the user asks to override a role:

- Project file: `.workbuddy/pstack-models.json` in the repository root.
- User file: `~/.workbuddy/pstack-models.json`.

WorkBuddy never reads either file. pstack skills read the project file first, then the user file, then fall back to `session`. Shape:

```json
{
  "defaults": 3,
  "budget": "large",
  "roles": {
    "feature, refactoring": "session",
    "bug-fix": "session",
    "perf-issue": "session",
    "hillclimb": "session",
    "judgment and prose": "session",
    "arena runners": ["session", "session"],
    "arena cross-judge pool": ["session"],
    "swarm workers": "session",
    "interrogate reviewers": ["session", "session"]
  }
}
```

`budget` (`large`, `medium`, `small`) is a reasoning-effort hint, not a model choice. With `session` it tells the conversation how hard to think; with a real slug it picks the effort variant the model selector offers, if any. `inherit-parent` and `auto` from older pstack configs both mean `session`.

A panel role holds a list. Its length is how many candidates or reviewers the role runs. Under the multi-conversation protocol below, each list entry is one conversation the user opens; entries that are `session` run on whatever model that conversation uses. `arena cross-judge pool` is tried in order and the first entry the user can run on a different model from the working conversation wins.

## Subagents are replaced by the multi-conversation protocol

This build has no `Task` tool and pstack does not use the `Agent` tool. Wherever an upstream pstack step spawns a `subagent` or makes a `Task` call, do this instead:

1. **Write a task card.** One markdown block the user can paste into a new conversation: goal, scope and paths, constraints, the exact output path, the output shape, and what done means. The card names the role from the model table when the step needs a specific one.
2. **Hand it over.** Tell the user how many conversations to open and what to paste. One card per conversation. The user picks the model in WorkBuddy's model selector for each conversation; `session` means they keep the default.
3. **Collect.** Each conversation writes its result to `pstack-runs/<YYYY-MM-DD>-<slug>/candidates/<id>.md` (or the path the playbook names) and ends with a two-line summary: what it produced, what it rejected.
4. **Score and merge.** The main conversation reads the candidates, scores them against the rubric the playbook defines, writes `pstack-runs/<YYYY-MM-DD>-<slug>/decision.md` naming the base, the grafts, and the rejects, then continues. Never merge by feel; score criterion by criterion.
5. **Never block.** If the user does not open the conversations, continue with what exists and say what is missing. A step that only needs one extra opinion can be done by the main conversation itself when the user prefers, and the reply says so.

A `readonly: true` subagent becomes a task card whose constraints say: read only, change no file, return findings. `run_in_background: true` has no equivalent: the user opens the conversation, the main conversation moves on. `resume` means the user returns to that same conversation, or pastes its last summary into a new one. `file_attachments` becomes a path written in the task card. `environment: "cloud"` and `cloud_base_branch` become a local `git worktree` the task card names. A fork in the work gets its own worktree through `git worktree add`, never a shared checkout. WorkBuddy's own Worktree Task creates checkouts under `~/WorkBuddy/Worktrees` on a `workbuddy/` branch; either folder works as long as `git worktree list` sees it.

Role cards that used to be subagent types live next to the skill that used them: `skills/poteto-mode/references/worker-persona.md` for `poteto-agent`, `skills/no-comments/references/comment-reviewer.md` for `comment-sicko`. Paste the card into the task card when the step names it.

## Tool map

| Cursor name in pstack | WorkBuddy |
| --- | --- |
| `Task` (subagent) | multi-conversation protocol above |
| `AskQuestion` | `AskUserQuestion` |
| todolist / `TodoWrite` | `TaskCreate`, `TaskUpdate`, `TaskList` |
| `generalPurpose` | a task card with no role card |
| `poteto-agent` | task card plus `skills/poteto-mode/references/worker-persona.md` |
| `comment-sicko` | task card plus `skills/no-comments/references/comment-reviewer.md` |
| `readonly: true` | constraint line in the task card |
| `run_in_background: true` | no equivalent; the user opens the conversation |
| `environment: "cloud"`, `cloud_base_branch` | local `git worktree` named in the task card |
| `resume` | same conversation, or paste the last summary into a new one |
| `file_attachments` | absolute path in the task card |
| `Grep`, `Glob`, `Read`, `Edit`, `Bash` | same tools |

## Paths

| Cursor path in pstack | WorkBuddy path |
| --- | --- |
| `.cursor/skills/<name>/` | `<project>/.workbuddy/skills/<name>/`, else `~/.workbuddy/skills/<name>/` |
| `~/.cursor/skills/<name>/` | `~/.workbuddy/skills/<name>/` |
| `.cursor/rules/pstack-models.mdc` | `.workbuddy/pstack-models.json` |
| `~/.cursor/rules/pstack-models.mdc` | `~/.workbuddy/pstack-models.json` |
| `~/.cursor/plugins/` | not used; pstack skills live in `~/.workbuddy/skills/<name>/` |
| `.cursor/worktrees/` | `git worktree list` output; WorkBuddy's own checkouts live under `~/WorkBuddy/Worktrees` |
| `~/.cursor/projects/<slug>/agent-transcripts/<uuid>/<uuid>.jsonl` | `~/.workbuddy/projects/<slug>/<uuid>.jsonl` |
| `.cursor/automations/` | WorkBuddy 定时任务, configured in the app |

`agent-transcripts` does not exist here. Each conversation is one `.jsonl` file directly under `~/.workbuddy/projects/<slug>/`, where `<slug>` is the workspace path with the leading slash dropped and each `/` turned into `-`. Find the workspace folder by listing `~/.workbuddy/projects/` and matching the tail of the path. Read only the folder for the active workspace.

## Cursor-only features

| Feature | What to do in WorkBuddy |
| --- | --- |
| `/loop` | Resume protocol: end each round with a `NEXT:` line holding the exact prompt to continue. The user sends "continue" or schedules a WorkBuddy 定时任务 that runs the same prompt. Never assume the loop wakes itself. |
| Bugbot | No Bugbot here. Read PR review threads with `gh pr view --comments` or the GitHub connector, judge each comment on its merits, and treat bot comments like any other reviewer. |
| Cursor Automations (`update_state`, routine webhooks, `SendToUser`) | WorkBuddy 定时任务 runs a saved prompt on a schedule; it can run locally, in the project, or in the cloud, pushes results to 企业微信, and keeps a run history. It has no webhook trigger and cannot ask the user for a secret. Use `automations/benny/` as prompt templates and keep state in a file in the repo. |
| cloud agents, Cursor Projects | Not available. Use local conversations and `git worktree`; the work pauses when the machine sleeps. A 定时任务 can run in the cloud, but it starts a fresh conversation and cannot drive a pstack run that needs the local checkout. |
| Custom Modes | Not available. Invoke `/poteto-mode` (or the `poteto-mode` skill) at the start of every conversation that should follow it. |
| `/deslop` from `cursor-team-kit` | Run the `unslop` skill. |
| `control-cli`, `control-ui` from `cursor-team-kit` | Skipped. Verify UI and CLI changes with the project's own verification skill or by driving the app yourself. |
| `create-skill` | The built-in `skill-creator` skill. |
| `/name` slash invocation | WorkBuddy uses the same slash syntax for installed skills: type `/` in the input box and pick a skill, or type `/poteto-mode`, `/how`, `/arena`, and so on. Playbooks and principles have no slash entries, and `/loop`, `/deslop`, and `/create-skill` are not skills here, so use the rewrites above. |

## setup-pstack

`setup-pstack` does not write an always-applied rule; there is no rules directory in this build. Its defaults are all `session`. On a first run it tells the user that every role follows the conversation's model and stops there unless the user wants overrides. On an override run it lists the models the WorkBuddy model selector offers, asks per role with `AskUserQuestion`, and writes `.workbuddy/pstack-models.json` (project) or `~/.workbuddy/pstack-models.json` (user) with the shape above. Older configs that name a slug this build does not offer, or `inherit-parent`, are reset to `session` and the reply says which entries changed.

## Skipped

`make-bot-ui` is not shipped in this tree: it builds a webhook routine UI that this build cannot host. See `SKIPPED.md`.
