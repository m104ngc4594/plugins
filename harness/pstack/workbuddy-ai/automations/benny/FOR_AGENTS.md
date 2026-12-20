# benny automation intent

## what i want to automate

i want two WorkBuddy Automations that work together on one issue channel.

### automation 1: triage issue reports

- trigger: on a schedule, poll my configured source channel for new top-level reports, take the oldest one not yet recorded in `benny-config/state.json`, and keep its thread coordinates.
- behavior: read the thread and attachments, classify the report as a bug or performance issue, feature request, question or feedback, or reroute, and trace the likely owning layer before routing.
- tracker: search my configured tracker for duplicates, update a confident duplicate, and create a ticket only for a clear net-new bug.
- tools: channel thread read and reply access, my configured tracker integration, and my optional routing map.
- outcome: exactly one reply in the source thread with a short verdict and `[benny:bug]`, `[benny:performance]`, or `[benny:other]`. a bug or performance marker may include the tracker url.
- boundary: never post a root message in the source channel.

### automation 2: reproduce and fix confirmed bugs

- trigger: on a schedule, poll the same source channel for reports whose thread already carries a trusted triage marker and that `benny-config/state.json` does not record as handled.
- gates: stop when someone clearly owns the fix. if an existing pull request or merged commit may fix the report, verify instead of writing a competing change.
- behavior: use my configured control adapter and feature map, reproduce the exact symptom twice through the real ui, and capture screenshots, video, and a read-only state cross-check.
- fix: verify existing pull requests without authoring over them. after a confirmed repro, attempt one bounded root-cause fix, use tdd when the test is cheap, smoke the blast radius, and open a draft pull request only when before-and-after proof passes.
- tools: channel thread read and reply access, repository and history access, draft pull request creation, my configured tracker, and my control adapter.
- outcome: evidence and a verified result in the source or optional operations thread, plus an optional draft pull request. updates should be concise.
- boundary: never post a root message in the source channel.

### shared rules

- the source channel and root thread coordinates stay immutable for the whole run.
- utility and debug bots are evidence, not delegation or fix ownership.
- a separate conversation may help, but it cannot post to the channel or receive channel credentials.
- this entire pack is committed at `benny/` in the target repository. its `SKILL.md` files are direct run instructions, not registered plugin skills.
- each Automation prompt reads its committed operational file by its repository-relative path. no plugin cache paths, no copied excerpts, no skill discovery.
- user-owned configuration, state, feature maps, and routing maps stay outside `benny/`, in `benny-config/`, so pack refreshes cannot overwrite them.
- both Automations fail closed when channel coordinates, tracker access, the control adapter, or the feature map are missing or uncertain.
- draft pull requests only. do not merge or deploy.

### my configuration

- source channel: `<channel>`
- optional operations channel: `<channel or none>`
- repository and default branch: `<repo>`, `<branch>`
- tracker: `<type, team, project, labels, intake status>`
- routing map: `<path or none>`
- triage identity: `<channel identity>`
- control skill: `<configured skill or adapter>`
- feature map: `<committed path outside benny/, or behavior to paraphrase>`
- models: `<session, or slugs from the WorkBuddy model selector>`
- state file: `benny-config/state.json`
- status emoji strings: `<seen, reproducing, reproduced, blocked, fixing, failed, pull request opened>`
- budgets: `<polling, verdict wait, follow-up, repro, rejection, fix>`
- optional bot token environment variable: `<name or none>`

start from [`configuration.example.yaml`](./templates/configuration.example.yaml) and [`feature-map.example.md`](./skills/reproduce-and-fix-issues/references/feature-map.example.md). copy and fill them under `benny-config/`. keep token values in the environment or in the WorkBuddy connector, never in a committed file.

## for the agent

the human enters setup by pointing you at this file. benny is not a discovered skill.

1. ask which repository will run the Automations.
2. treat the directory containing this `FOR_AGENTS.md` as the source pack.
3. copy the entire source pack into `<target-repository>/benny/`.
4. preserve every destination-only file. never delete unrelated files or overwrite `benny-config/`.
5. when a destination file at a pack-managed path differs, review the diff and merge without discarding local edits. if ownership is ambiguous, stop and ask before replacing it.
6. verify that `benny/FOR_AGENTS.md` and `benny/skills/setup-benny/SKILL.md` exist in the target repository.
7. read and follow `benny/skills/setup-benny/SKILL.md` directly from the target repository.

WorkBuddy has no per-repository plugin settings file. Instead, verify that the pstack skills benny depends on (`why`, `tdd`, `unslop`, and the principle skills it names) are installed for the user under `~/.workbuddy-ai/skills/` or `~/.workbuddy/skills/`, or through the pstack plugin. If any is missing, stop and say which.

WorkBuddy Automations are created in the app, not by an agent. Do not create or update one yourself. Prepare the filled prompts from `benny/templates/`, then tell the user to create each Automation in the 定时任务 page with the interval the configuration names.

Tell the user that `benny/`, `benny-config/`, and the secret-free configuration must be committed before either Automation is enabled.
