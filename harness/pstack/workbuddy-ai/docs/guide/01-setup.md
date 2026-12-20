# Set up pstack

In this page you install the plugin, pick which models pstack uses, and run your first task. Setup is one command plus a short conversation.

## Install the plugin

WorkBuddy installs pstack as a plugin. Open the plugin page, add this folder as a local plugin, and enable `pstack`. The manifest is `.codebuddy-plugin/plugin.json` and lists every skill. The fallback is to copy each folder under `skills/` into the user skills folder: `~/.workbuddy-ai/skills/` in the international build, `~/.workbuddy/skills/` in the China build.

WorkBuddy has no pstack slash commands. Where this guide writes a skill name, ask for that skill by name, for example "use the poteto-mode skill". The [WorkBuddy adapter](../harness/{{ADAPTER_FILE}}) covers the other differences.

## Pick your models

Run:

```text
setup-pstack
```

[`setup-pstack`](../../skills/setup-pstack/SKILL.md) detects the models you have access to, asks for a reasoning budget, shows you each role (code delegates, judgment, the review panels), and asks what you want. Answer the questions. It writes `{{CONFIG_ROOT}}/pstack-models.json`, a small rule every pstack skill reads.

The defaults are the same as the `large` budget. Code, prose, and judgment run on the session model at `xhigh` reasoning, and the review panels and swarm workers run at `high`. No role runs above `xhigh`. Outside a review panel, the session model runs only when you name it for a task or after two the session model runs of the same brief fail their check. `medium` lowers each role one level and `small` lowers it two, and both spend fewer tokens.

You only override what you care about. A role with no line in the rule keeps the skill's default. To restore a default, delete that role's line. A rerun of `setup-pstack` keeps any role whose model differs from the default. When a default changes, a rule written before the change still pins the old default until you run `setup-pstack` again. That run replaces the old defaults it recognizes, tells you which, and keeps your other choices. To drop a pin it does not recognize, delete that role's line or the file first.

Every role defaults to `session`, which means the model you picked in WorkBuddy's model selector for the conversation. `auto` in an older config means the same thing. For a panel role the value is a list, and each entry is one conversation you open, so the list length sets the panel size. Setup also configures `swarm workers`, the default model for every `swarm` worker unless a race names a model for each arm.

## Accept the verification offers, or don't

At the end of setup, `setup-pstack` looks for a way to prove app behavior in your project, either a `verify-*` skill or an existing harness. If it finds neither, it offers once to generate one with [`create-verification-skill`](../../skills/create-verification-skill/SKILL.md).

Say yes and it writes `.workbuddy/skills/verify-<app>/`, a project-local skill that teaches agents to drive your app the way a user does. It proves the skill works once before handing it over. Say no and setup moves on. You can run `create-verification-skill` yourself any time. [Verify and ship](./06-verify-and-ship.md#create-a-project-verification-skill) covers it in depth.

If you're new to pstack, say yes. An agent that can check its own work keeps going until the check passes. An agent that can't hands every result back to you to check by hand. Of everything in this guide, the verification skill pays off the most.

Then setup offers once to generate a formal verification skill with [`create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md), unless the project already has one. Tests check the cases someone thought to write. A formal verification skill checks one key property of your code, such as "a job never runs twice at once", in every case within a stated scope. Say yes when your code has concurrency, retries, a state machine, or a parser, where a bug is costly and tests rarely reach the case that breaks. Otherwise say no, and run it later if that changes. [Verify and ship](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill) covers it.

After setup, start a new chat. The model rule applies to new sessions.

## Keep the cost in check

pstack spends extra tokens on separate conversations and review panels. That's the price of the rigor. To spend fewer:

- Rerun `setup-pstack` and pick a smaller reasoning budget or cheaper models. A strong model in the main chat with cheaper, faster models in the code roles is a good split.
- Leave a role at `session` so it runs on the chat's own model.
- Shorten a panel list. Each entry runs one separate conversation.
- Save `poteto-mode` for work that needs rigor. A small, obvious edit doesn't.

## Run your first task

Pick something real but small, and describe it the way you'd describe it to a colleague:

```text
poteto-mode add a --json flag to this command. text output stays byte-identical. verify both.
```

Watch the task list. Its first items are the matched playbook's steps copied in, the Feature playbook for this prompt.

From here you can type normal follow-ups. WorkBuddy has no custom modes, so invoke `poteto-mode` at the start of each task that should follow the style. The skill fades as the chat moves on, and asking for a new task makes it match a fresh playbook.

Next: [Route work through `poteto-mode`](./02-poteto-mode.md).
