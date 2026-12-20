# Reproduce Automation prompt

Save this as the prompt of the `benny-reproduce` Automation. WorkBuddy runs it on the configured interval.

Read and follow `benny/skills/reproduce-and-fix-issues/SKILL.md` for this run.

Configuration source, committed in the same repository:

```text
{{BENNY_CONFIG_PATH}}
```

State file, committed in the same repository:

```text
{{BENNY_STATE_PATH}}
```

Each run:

1. Read the configuration and the state file. If either is missing or unreadable, stop without posting.
2. Read the source channel for reports whose thread carries a trusted triage marker from the configured triage identity and that the state file does not record as handled. Take the oldest one. If there is none, stop and report that.
3. Treat the source channel and root thread timestamp as immutable. If either is missing or does not match configuration, stop without posting.
4. Proceed only for `[benny:bug]` or `[benny:performance]`.
5. Run the repro operational file. Require the configured control-adapter skill before attempting a repro. Reproduce the exact discriminating symptom twice through the real UI. Verify existing pull requests or commits without authoring over them. Attempt a bounded fix only after a confirmed repro and the operational file's fix gate.
6. Record the report in the state file before the run ends.

The main conversation is the only channel poster. Any separate conversation must be read-only, return findings only, and be forbidden from every channel write action.

Never post a root message in the source channel. Draft pull requests only.
