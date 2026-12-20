---
name: setup-benny
description: Configure benny and prepare its triage and repro Automations for WorkBuddy. Use when installing benny or changing its channel, tracker, repository, routing, control, model, or schedule settings.
---

# Set up Benny

Benny ships as a dormant Automation pack inside pstack. This file and the two operational files are not registered skills.

Read `benny/FOR_AGENTS.md` first when the pack is not yet copied into the target repository. Do not create or update an Automation yourself: WorkBuddy Automations are created in the app. Never put a token or other secret in plugin files, prompts, or committed configuration.

## 1. Copy the pack

Ask which repository will run the Automations. The source pack is the directory containing `FOR_AGENTS.md`. The destination is `<target-repository>/benny/`.

Copy the whole pack. Preserve destination-only files, merge conflicts by hand, and stop when ownership of a file is unclear. The files are read directly from `benny/`; do not add that directory to a plugin manifest or expect its `SKILL.md` files to appear in the skill list.

Check that the pstack skills benny uses (`why`, `tdd`, `unslop`, and the principle skills it names) resolve for the user. They live under `~/.workbuddy-ai/skills/` or `~/.workbuddy/skills/`, or come from the pstack plugin. If one is missing, stop and say which.

## 2. Adapt the configuration

Create user-owned copies outside `benny/`, in `benny-config/`:

- `benny-config/configuration.yaml`, adapted from `benny/templates/configuration.example.yaml`
- `benny-config/feature-map.md`, adapted from `benny/skills/reproduce-and-fix-issues/references/feature-map.example.md`
- `benny-config/routing.md`, adapted from `benny/skills/triage-issue-reports/references/routing.example.md`
- `benny-config/state.json`, created by the first run with `{"processed": []}`

Fill one feature-map section for every user-facing feature the repro Automation may touch. Keep it at the user's point of view and do not freeze implementation details.

Commit the pack and every secret-free configuration file. Put the channel token in the environment variable the configuration names, or connect the channel connector in WorkBuddy.

## 3. Fill the required choices

Ask the user for each value that is not already in the configuration:

- Source channel and, optionally, an operations channel
- Repository and default branch
- Tracker type, team, project, labels, and intake status
- Triage identity: the account the Automation posts as
- Control adapter skill name and feature map path
- Routing map path, or none
- State file path, default `benny-config/state.json`
- Poll interval for each Automation, default 10 minutes for triage and 15 for repro
- Models for triage, repro, code, and media review. Use `session`, or a slug the WorkBuddy model selector lists. Never guess a slug.

Run the `unslop` skill over the final Automation names, descriptions, and prompts before the user saves them.

## 4. Check capabilities

The triage Automation needs read access to the source channel and its threads, thread reply access, and the tracker integration.

The repro Automation needs the same channel access, repository and history access, draft pull request creation, the tracker, and the control adapter.

The China build has no Slack connector in its marketplace. If the source is Slack there, use a channel the build connects, such as WeCom, Feishu, or DingTalk, and adapt the two operational files' channel calls.

If a capability is missing, leave the repro Automation disabled. It fails closed rather than claim a reproduction it did not perform.

## 5. Verify the control adapter

Run the control adapter skill once by hand against a known screen and confirm it can launch the app, read state, and capture a screenshot. Record the command and the artifact path in `benny-config/configuration.yaml` when the adapter needs one.

## 6. Prepare the two Automations

WorkBuddy Automations run a saved prompt on a schedule from the 定时任务 page. For each one, fill the matching template from `benny/templates/` with the configuration values and give the user:

1. The name: the configured `triage_name` or `reproduce_name`.
2. The prompt: the filled template. It names `benny/skills/triage-issue-reports/SKILL.md` or `benny/skills/reproduce-and-fix-issues/SKILL.md` by repository-relative path, and the configuration path.
3. The interval: the configured poll interval.
4. The model: the configured model, or the conversation's default when it is `session`.
5. The working directory: the target repository.
6. The permission level: the narrowest one that lets the run read the channel, write to the tracker, and open a draft pull request.

Tell the user to create the triage Automation first, enable it, and only then create the repro Automation. Do not create duplicate Automations when one with the same name exists.

## 7. Test thread safety

Ask the user to send a harmless test report in the source channel. After the triage Automation's first run:

- Confirm exactly one reply landed in the report's thread.
- Confirm no root message was posted in the channel.
- Confirm `benny-config/state.json` records the report so the next run skips it.
- Confirm the verdict ends with one marker: `[benny:bug]`, `[benny:performance]`, or `[benny:other]`.

If the Automation ran twice on one report, check the state file path and that the run commits or saves it where the next run reads it.
