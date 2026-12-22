# benny (Qoder 自动化 pack)

benny gives you two scheduled Qoder 自动化 for issue reports. One triages each new report. The other reproduces confirmed bugs and may prepare a small draft fix.

The files in this directory are dormant setup and prompt sources. They are not registered as skills and do not appear in the skill list.

## What changed from the Cursor version

The upstream version starts on a Slack event. Qoder 自动化 runs a saved prompt on a schedule, so both benny prompts poll the source channel instead:

- Each run reads `benny-config/state.json`, asks the configured channel surface for top-level reports newer than the newest processed timestamp, takes the oldest unprocessed report, and writes the new timestamp back when the run ends.
- One report per run. A run that finds nothing writes nothing and says so.
- There is no webhook trigger and no secret prompt. Put the bot token in the environment variable the configuration names, or connect the channel's connector in Qoder when the build offers one.
- If the build has no Slack connector, point the source channel at a connector it does have, such as WeCom, Feishu, or DingTalk, and adapt the two operational files' channel calls.

## Set it up

1. Copy this whole directory into the target repository as `benny/`. Preserve files that exist only at the destination, and review conflicts instead of overwriting local edits.
2. Keep user-owned configuration outside `benny/`, for example in `benny-config/`. Adapt [`configuration.example.yaml`](./templates/configuration.example.yaml) and [`feature-map.example.md`](./skills/reproduce-and-fix-issues/references/feature-map.example.md). Never commit a token.
3. Commit `benny/` and the secret-free configuration. Qoder runs an 自动化 from the saved prompt, so the operational files must be readable in the repository the prompt names.
4. Create the two 自动化 in Qoder's 自动化 page, one at a time, using the prompts in [`templates/triage-automation-prompt.md`](./templates/triage-automation-prompt.md) and [`templates/reproduce-automation-prompt.md`](./templates/reproduce-automation-prompt.md). Give the triage 自动化 a 10 minute schedule and the repro 自动化 a 15 minute schedule, or whatever the project can afford.
5. Enable the triage 自动化 first. Send a harmless test report and check that the verdict lands in the report's thread, never as a new root message. Enable the repro 自动化 only after the triage 自动化 works.

Read [`FOR_AGENTS.md`](./FOR_AGENTS.md) when an agent does the setup. Read [`skills/setup-benny/SKILL.md`](./skills/setup-benny/SKILL.md) for the field checklist.
