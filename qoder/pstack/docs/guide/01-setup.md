# Set up pstack

In this page you install the skills and agents, pick which models pstack uses, and run your first task. Setup is one copy plus a short conversation.

## Install the skills and agents

Qoder installs pstack by copying. Copy each folder under `skills/` into the user skills folder `~/.qoder-cn/skills/` and each file under `agents/` into `~/.qoder-cn/agents/`, then restart Qoder or reload skills and agents. Qoder lists a skill at `<skills folder>/<name>/SKILL.md` and an agent at `~/.qoder-cn/agents/<name>.md`.

Qoder invokes an installed skill with slash syntax: type `/` and pick the skill, or type `/poteto-mode`. The [Qoder adapter](../harness/{{ADAPTER_FILE}}) covers the other differences.

## Pick your models

Run:

```text
/setup-pstack
```

[`/setup-pstack`](../../skills/setup-pstack/SKILL.md) explains the default, lists the models `/model` offers, and asks whether you want to override either of pstack's two agents. With no override it writes nothing. If you do want overrides, it merges `agents.overrides` into `~/.qoder-cn/settings.json`.

Both agents ship with `model: inherit`, which means the model you picked in Qoder's model selector for the conversation that starts the agent. That is the default, and most people can stop there. `inherit` in an override means the same thing.

- `poteto-agent` carries code, prose, judgment, arena runners, interrogate reviewers, and swarm workers. Every role that spawns it shares its model.
- `comment-sicko` carries the review pass.

There are no per-effort model names here. Qoder sets reasoning effort with `/effort` for the conversation, or with the `effort` field in an agent definition, so the skill's `budget` is advice on which `/effort` level to use. There is no per-call effort field.

You only override what you care about. A rerun of `/setup-pstack` keeps the other entries in `~/.qoder-cn/settings.json` and changes only the two pstack agents. `/model` still decides the model for any agent left at `inherit`.

## Accept the verification offers, or don't

At the end of setup, `/setup-pstack` looks for a way to prove app behavior in your project, either a `verify-*` skill or an existing harness. If it finds neither, it offers once to generate one with [`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md).

Say yes and it writes `.qoder/skills/verify-<app>/`, a project-local skill that teaches subagents to drive your app the way a user does. It proves the skill works once before handing it over. Say no and setup moves on. You can run `/create-verification-skill` yourself any time. [Verify and ship](./06-verify-and-ship.md#create-a-project-verification-skill) covers it in depth.

If you're new to pstack, say yes. An agent that can check its own work keeps going until the check passes. An agent that can't hands every result back to you to check by hand. Of everything in this guide, the verification skill pays off the most.

Then setup offers once to generate a formal verification skill with [`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md), unless the project already has one. Tests check the cases someone thought to write. A formal verification skill checks one key property of your code, such as "a job never runs twice at once", in every case within a stated scope. Say yes when your code has concurrency, retries, a state machine, or a parser, where a bug is costly and tests rarely reach the case that breaks. Otherwise say no, and run it later if that changes. [Verify and ship](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill) covers it.

After setup, start a new chat so `/model` and any new `agents.overrides` apply to fresh conversations.

## Keep the cost in check

pstack spends extra tokens on subagents and review panels. That's the price of the rigor. To spend fewer:

- Rerun `/setup-pstack` and set `poteto-agent` to a cheaper model, or leave it at `inherit` so it runs on the chat's own model.
- Ask for fewer candidates in `/arena` and `/interrogate`, which default to two.
- Save `/poteto-mode` for work that needs rigor. A small, obvious edit doesn't.

## Run your first task

Pick something real but small, and describe it the way you'd describe it to a colleague:

```text
/poteto-mode add a --json flag to this command. text output stays byte-identical. verify both.
```

Watch the task list. Its first items are the matched playbook's steps copied in, the Feature playbook for this prompt.

From here you can type normal follow-ups. Qoder has no Custom Modes, so invoke `/poteto-mode` at the start of each task that should follow the style. The skill fades as the chat moves on, and asking for a new task makes it match a fresh playbook. Or save a Qoder 智能体 whose instructions say to read and follow the `poteto-mode` skill.

Next: [Route work through `/poteto-mode`](./02-poteto-mode.md).
