# Triage Automation prompt

Save this as the prompt of the `benny-triage` Automation. WorkBuddy runs it on the configured interval.

Read and follow `benny/skills/triage-issue-reports/SKILL.md` for this run.

Configuration source, committed in the same repository:

```text
{{BENNY_CONFIG_PATH}}
```

State file, committed in the same repository:

```text
{{BENNY_STATE_PATH}}
```

Each run:

1. Read the configuration and the state file. If either is missing or unreadable, stop without posting or writing to the tracker.
2. Read the source channel for top-level reports newer than the newest timestamp in the state file. Take the oldest unprocessed report and keep its thread coordinates. If there is no new report, stop and report that.
3. Treat the source channel and root thread timestamp as immutable. If either is missing or does not match configuration, stop without posting or writing to the tracker.
4. Run the triage operational file: classification, attachment review, cause tracing, routing, dedupe, tracker writes, and the final verdict. Post no progress messages. Never post a root message in the source channel.
5. Record the report timestamp in the state file before the run ends, so the next run skips it.

The main conversation is the only channel poster. Any separate conversation must be read-only, return findings only, and receive an explicit ban on every channel write action.

End the single verdict with exactly one configured marker:

```text
[benny:bug]
[benny:performance]
[benny:other]
```

A bug or performance marker may add `tracker=<URL>`.
