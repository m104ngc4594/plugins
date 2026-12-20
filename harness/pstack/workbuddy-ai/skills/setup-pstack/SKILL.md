---
name: setup-pstack
description: Configure which models pstack uses per role and at what reasoning budget. Defaults to the conversation's own model; writes an override file only when the user asks for one. Use for setup-pstack, "configure pstack models", "pstack budget", or changing pstack's model choices.
---

# Setup pstack

pstack roles default to `session`: the model the user picked in the WorkBuddy model selector for the conversation that runs the role. This skill explains that default, and writes an override file only when the user wants specific roles on specific models.

Read [the WorkBuddy adapter](../../docs/harness/workbuddy-ai.md) for the model list and the file shape.

## Steps

### 1. Load current state

Read `.workbuddy/pstack-models.json` in the project root first, then `~/.workbuddy-ai/pstack-models.json`. If neither exists, every role is `session` and there is nothing to migrate. If one exists, treat its `budget` and its `roles` entries as the current choices. A role key that is not in the shape below is from a retired role. Drop it.

Older pstack setups wrote `auto` or a model slug this build does not offer. `auto` means `session`. A slug the model selector does not list is reset to `session`. Tell the user which entries changed.

### 2. Confirm the default is enough

If the user did not ask for overrides, say: every role runs on the conversation's model, and the model selector picks it per conversation. Offer one question with `AskUserQuestion`: keep the default, or set overrides per role. On "keep the default", stop here. Nothing is written.

### 3. Pick models for the roles the user wants to override

List the models the WorkBuddy model selector offers. The adapter lists the built-in ones for this build; the selector in the app is authoritative, so if the user sees a model the adapter does not list, use what they see. Never write a slug that is not in that list. `session` is always valid.

**(a) Ask for a budget.** Use `AskUserQuestion` with these three labels, and name the current budget when the file records one. With no file, say that `large` matches the skill defaults.

- `large — xhigh reasoning`
- `medium — high reasoning`
- `small — medium reasoning`

**(b) Apply it.** `budget` is a reasoning-effort hint, not a model choice. With `session` it tells the conversation how hard to think. With a real slug, pick the effort variant of that model when the selector offers one; otherwise keep the slug and let the budget stand as a hint. No role runs above the model's top effort.

**(c) Show the roles and confirm.** Show every role with its value, and list each entry step 1 changed. Ask whether to accept or change specific roles with `AskUserQuestion`, offering `session` plus the models the selector lists. A panel role (`arena runners`, `interrogate reviewers`, `arena cross-judge pool`) holds a list: each entry is one conversation the user opens, so the list length sets the count. `swarm workers` is the model for every worker conversation unless a race or comparison gives an arm its own model.

### 4. Validate

Every value is `session` or a slug in the model selector's list. If a chosen slug is not available, stop and ask again.

### 5. Write the file

Write `.workbuddy/pstack-models.json` in the project root by default, or `~/.workbuddy-ai/pstack-models.json` when the user wants it for every project. Overwrite the whole file so re-runs stay idempotent. Shape:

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

WorkBuddy itself never reads this file. pstack skills read the project file, then the user file, then fall back to `session`.

### 6. Confirm

Tell the user the file path, that pstack skills read it on every conversation, and that re-running this skill updates it. Say that the WorkBuddy model selector still decides the model for any role left at `session`.

### 7. Offer a verification skill (optional)

Check whether the project has a way to drive the real app for proof (a `verify-*` skill, or an existing harness). If not, offer once: "want a project-local verification skill, so conversations can drive the app the way a user does and prove changes work? I can generate one with the create-verification-skill skill." On yes, invoke the **create-verification-skill** skill. On no, move on without pushing.

### 8. Offer a formal verification skill (optional)

Check whether the project already has a formal verification skill (a project skill that runs a model checker, a proof, or another verifier against the code). If not, offer once: "want a formal verification skill, so conversations can prove a key property of your code holds in every case in scope, not only the cases tests reach? I can generate one with the create-formal-verification-skill skill." On yes, invoke the **create-formal-verification-skill** skill. On no, move on without pushing.
