---
name: setup-pstack
description: Configure which models pstack uses per role and at what reasoning budget. Defaults to the conversation's own model; writes an agents.overrides entry only when the user asks for one. Use for /setup-pstack, "configure pstack models", "pstack budget", or changing pstack's model choices.
---

# Setup pstack

pstack roles default to `inherit`: the model the user picked in Qoder's model selector for the conversation that runs the role. This skill explains that default, and merges `agents.overrides` into `~/.qoder-cn/settings.json` only when the user wants specific agents on specific models.

Read [the Qoder adapter](../../{{ADAPTER_PATH}}) for the model list and the settings shape.

## Steps

### 1. Load current state

Read `{{CONFIG_ROOT}}/settings.json` if it exists. Its `agents.overrides` holds the current choices for `poteto-agent` and `comment-sicko`. A key under `agents.overrides` that is not one of those two agents belongs to another tool or a retired role. Leave it alone and do not count it as a pstack role.

An older setup, or an override copied from Cursor, may name `auto` or a model slug this build does not offer. `auto` means `inherit`. A slug `/model` does not list is reset to `inherit`. Tell the user which entries changed.

### 2. Confirm the default is enough

If the user did not ask for overrides, say: every role runs on the conversation's model, because both pstack agents declare `model: inherit`, and `/model` picks it per conversation. Offer one question with `AskUserQuestion`: keep the default, or set overrides per agent. On "keep the default", stop here. Nothing is written.

### 3. Pick models for the agents the user wants to override

List the models `/model` offers. The adapter lists the built-in ones for this build; the selector in the app is authoritative, so if the user sees a model the adapter does not list, use what they see. Never write a name that is not in that list. `inherit` is always valid.

pstack ships two agents, and every role that spawns one shares its model:

- `poteto-agent` carries code, prose, judgment, arena runners, interrogate reviewers, and swarm workers.
- `comment-sicko` carries the review pass.

**(a) Ask for an effort hint.** Use `AskUserQuestion` with these three labels. With no override, say that `high` matches the skill defaults.

- `large — xhigh effort`
- `medium — high effort`
- `small — medium effort`

**(b) Apply it.** Effort is not stored in `agents.overrides` by this skill. Qoder sets effort with `/effort` for the conversation, or with the `effort` field in an agent definition. Tell the user which `/effort` level matches the choice and that a skill cannot enforce it per call. No role runs above the model's top effort.

**(c) Show the agents and confirm.** Show both agents with their current model, and list each entry step 1 changed. Ask whether to accept or change them with `AskUserQuestion`, offering `inherit` plus the models `/model` lists. Say that every role that spawns `poteto-agent` shares that model, and that arena and interrogate panels get their variety from independent attempts rather than different models.

### 4. Validate

Every value is `inherit` or a model name in `/model`'s list. If a chosen model is not available, stop and ask again.

### 5. Write the settings

Merge `agents.overrides` into `{{CONFIG_ROOT}}/settings.json`, preserving every other key in the file and every other entry under `agents` and `agents.overrides`. Write the two pstack entries, or just the one the user wants to override, and drop a pstack entry only when the user asks to return it to the default. Validate the JSON after writing. Shape:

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

Qoder reads this file when it starts an agent.

### 6. Confirm

Tell the user the file path, that Qoder reads `agents.overrides` when it starts an agent, and that re-running this skill updates only the two pstack entries. Say that `/model` still decides the model for any agent left at `inherit`.

### 7. Offer a verification skill (optional)

Check whether the project has a way to drive the real app for proof (a `verify-*` skill, or an existing harness). If not, offer once: "want a project-local verification skill, so subagents can drive the app the way a user does and prove changes work? I can generate one with the create-verification-skill skill." On yes, invoke the **create-verification-skill** skill. On no, move on without pushing.

### 8. Offer a formal verification skill (optional)

Check whether the project already has a formal verification skill (a project skill that runs a model checker, a proof, or another verifier against the code). If not, offer once: "want a formal verification skill, so subagents can prove a key property of your code holds in every case in scope, not only the cases tests reach? I can generate one with the create-formal-verification-skill skill." On yes, invoke the **create-formal-verification-skill** skill. On no, move on without pushing.
