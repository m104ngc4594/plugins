#!/usr/bin/env node

import { chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, posix, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PSTACK = join(ROOT, "pstack");
const SKILLS = join(PSTACK, "skills");
// Outside pstack/ so Cursor, which copies the whole plugin folder, does not install this tree too.
const OUT = join(ROOT, "harness", "pstack");
const TREE = "claude-code";
const ADAPTER = "docs/harness/claude-code.md";
const GUIDE = "docs/guide";
const MANIFESTS = ["plugin.json", ".claude-plugin/plugin.json"];
const COMMAND = "node scripts/generate-pstack-harness-trees.mjs";
const GITHUB = "https://github.com/cursor/plugins";
const LINK = /\]\(([^)\s]+)\)/g;
const README = `# pstack harness tree

This folder is generated from \`pstack/skills\`, \`pstack/agents\`, \`pstack/${GUIDE}\`, \`pstack/${ADAPTER}\`, \`pstack/README.md\`, \`pstack/LICENSE\`, and \`pstack/plugin.json\`. Do not edit it by hand.

Cursor uses \`pstack/\` directly, and Claude Code installs \`${TREE}/\`. WorkBuddy installs \`workbuddy-ai/\` or \`workbuddy-cn/\` (overrides in \`workbuddy/pstack/\`, adapters \`pstack/docs/harness/workbuddy-*.md\`), and Qoder CN installs \`qoder-cn/\` (overrides in \`qoder/pstack/\`, adapter \`pstack/docs/harness/qoder-cn.md\`). The tree leaves out the rest of \`pstack/\`, such as \`pstack/automations\` and \`pstack/assets\`. A relative link to a pstack file that the tree leaves out points at that file on GitHub \`main\` instead.

After editing those sources, run \`${COMMAND}\` from the repository root and commit the result.
`;

const TERMS = [
  { key: "`Task`", re: /`Task`|\bTask (tool|subagent|call)/ },
  { key: "`AskQuestion`", re: /AskQuestion/ },
  { key: "todolist", re: /\btodo ?list\b/i },
  { key: "generalPurpose", re: /generalPurpose/ },
  { key: "poteto-agent", re: /poteto-agent/ },
  { key: "comment-sicko", re: /comment-sicko/ },
  { key: "`readonly: true`", re: /readonly: (true|false)|readonly\/Ask/ },
  { key: "`environment: \"cloud\"`", re: /environment: "(cloud|local)"/ },
  { key: "cloud_base_branch", re: /cloud_base_branch/ },
  { key: "`run_in_background: true`", re: /run_in_background/ },
  { key: "`resume`", re: /`resume`/ },
  { key: "`file_attachments`", re: /file_attachments/ },
  { key: "claude-", re: /\bclaude-[a-z]+-\d/ },
  { key: "grok-", re: /\bgrok-\d/ },
  { key: "gpt-", re: /\bgpt-\d/ },
  { key: "inherit-parent", re: /inherit-parent/ },
  { key: "pstack-models.mdc", re: /pstack-models\.mdc/ },
  { key: ".cursor/skills/", re: /\.cursor\/skills/ },
  { key: "~/.cursor/plugins/", re: /\.cursor\/plugins|\.cursor-plugin/ },
  { key: ".cursor/rules/", re: /\.cursor\/rules|always-applied rule/ },
  { key: "agent-transcripts", re: /agent-transcripts|\.cursor\/projects/ },
  { key: ".cursor/", re: /\.cursor\// },
  { key: "Cursor-only features", re: /Bugbot|Cursor [Aa]utomation|cursor\.(sh|com)\/automations|[Cc]loud [Aa]gent|built-in PR tool/ },
];
const ROUTE_KEY = "Run another pstack skill";
const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name === ".DS_Store" || name === "node_modules") return [];
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function file(path) {
  return { bytes: readFileSync(path), executable: (statSync(path).mode & 0o111) !== 0 };
}

const skills = readdirSync(SKILLS).filter((name) => existsSync(join(SKILLS, name, "SKILL.md")));

function classify(skill) {
  const dir = join(SKILLS, skill);
  const others = skills.filter((name) => name !== skill).join("|");
  const route = new RegExp(`the \\*\\*(?<bold>${others})\\*\\* skill|\`/(?<command>${others})\``, "g");
  const linksToSkill = (line, name) => line.includes(`(../${name}/`);
  const namesBareSkill = (line) =>
    [...line.matchAll(route)].some(({ groups }) => !linksToSkill(line, groups.bold ?? groups.command));
  const usesCursorNames = new Set();
  for (const path of walk(dir).filter((path) => path.endsWith(".md"))) {
    const text = readFileSync(path, "utf8");
    for (const term of TERMS) if (term.re.test(text)) usesCursorNames.add(term.key);
    if (text.split("\n").some(namesBareSkill)) usesCursorNames.add(ROUTE_KEY);
  }
  const text = readFileSync(join(dir, "SKILL.md"), "utf8");
  const wrap = usesCursorNames.size > 0 && /^# /m.test(text);
  return { usesCursorNames, wrap };
}

const classes = new Map(skills.map((skill) => [skill, classify(skill)]));
const problems = [];
const users = new Map();
for (const [skill, { usesCursorNames, wrap }] of classes) {
  if (usesCursorNames.size > 0 && !wrap) problems.push(`skills/${skill}/SKILL.md uses Cursor names but has no H1`);
  for (const key of usesCursorNames) users.set(key, [...(users.get(key) ?? []), skill]);
  // Cursor runs a skill by its folder name and Claude Code lists it by its frontmatter `name`, so the two must match. The Agent Skills spec limits both to SKILL_NAME.
  const frontmatter = readFileSync(join(SKILLS, skill, "SKILL.md"), "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const name = frontmatter.match(/^name:(.*)$/m)?.[1].trim().replace(/^(["'])(.*)\1$/, "$2");
  if (name !== skill) problems.push(`skills/${skill}/SKILL.md has name ${JSON.stringify(name ?? "")}, not its folder name ${skill}`);
  if (!SKILL_NAME.test(skill) || skill.length > 64) problems.push(`skills/${skill} is not lowercase words joined by hyphens, at most 64 characters`);
}
const adapter = readFileSync(join(PSTACK, ADAPTER), "utf8");
for (const [key, using] of users) {
  if (!adapter.includes(key)) problems.push(`Claude Code adapter has no row for ${key}, used by ${using.join(", ")}`);
}
for (const problem of problems) console.log(`FAIL ${problem}`);
if (problems.length > 0) process.exit(1);

// The pstack-relative path that a relative link in `from` points at, if that path exists.
function resolve(from, href) {
  const target = href.replace(/[#?].*/, "");
  if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) return undefined;
  const path = posix.join(posix.dirname(from), target).replace(/\/$/, "");
  return existsSync(join(PSTACK, path)) ? path : undefined;
}

function has(files, path) {
  return files.has(path) || [...files.keys()].some((key) => key.startsWith(`${path}/`));
}

function render() {
  // Skills read the adapter, the guide, and the README at runtime, so Claude Code never fetches them.
  const copies = [
    ...walk(SKILLS),
    ...walk(join(PSTACK, "agents")),
    ...walk(join(PSTACK, GUIDE)),
    join(PSTACK, ADAPTER),
    join(PSTACK, "README.md"),
  ];
  const files = new Map(copies.map((path) => [relative(PSTACK, path), file(path)]));
  const line =
    `In Claude Code, read [the Claude Code adapter](../../${ADAPTER}) once per session before you follow this skill. ` +
    "It maps the Cursor names in pstack skills to Claude Code.";
  for (const [skill, { wrap }] of classes) {
    const path = `skills/${skill}/SKILL.md`;
    const text = files.get(path).bytes.toString("utf8");
    if (wrap) files.get(path).bytes = Buffer.from(text.replace(/^(# .*)\n+/m, `$1\n\n${line}\n\n`));
  }
  files.set("LICENSE", file(join(PSTACK, "LICENSE")));
  for (const manifest of MANIFESTS) files.set(manifest, file(join(PSTACK, "plugin.json")));
  for (const [path, entry] of files) {
    if (!path.endsWith(".md")) continue;
    const text = entry.bytes.toString("utf8").replace(LINK, (link, href) => {
      const target = resolve(path, href);
      if (!target || target.split("/")[0] === ".." || has(files, target)) return link;
      const kind = statSync(join(PSTACK, target)).isDirectory() ? "tree" : "blob";
      return `](${GITHUB}/${kind}/main/pstack/${target}${href.slice(href.search(/[#?]|$/))})`;
    });
    entry.bytes = Buffer.from(text);
  }
  return files;
}

// Claude Code installs only the tree, so a relative link that works from pstack/ has to work inside the tree too.
// Links to pstack files that the tree leaves out already point at GitHub, so a failure here is a link that leaves pstack/.
const files = render();
const rendered = new Map([["README.md", { bytes: Buffer.from(README), executable: false }]]);
const dangling = [];
for (const [path, entry] of files) {
  rendered.set(`${TREE}/${path}`, entry);
  if (!path.endsWith(".md")) continue;
  for (const [, href] of entry.bytes.toString("utf8").matchAll(LINK)) {
    const target = resolve(path, href);
    if (target && !has(files, target)) dangling.push(`harness/pstack/${TREE}/${path} links to ${href}, which is not in the tree`);
  }
}
for (const link of dangling) console.log(`FAIL ${link}`);
if (dangling.length > 0) process.exit(1);

// ---------------------------------------------------------------------------
// WorkBuddy trees
// ---------------------------------------------------------------------------

const WB_DIR = join(ROOT, "workbuddy", "pstack");
const WB_SKIP = new Set(["make-bot-ui"]);
const WB_DROP = new Set(["skills/poteto-mode/references/bugbot-triage.md"]);
const WB_CONFIGS = [
  { id: "workbuddy-ai", adapter: "docs/harness/workbuddy-ai.md", configRoot: "~/.workbuddy-ai", app: "WorkBuddy AI 5.12.5 (international build)" },
  { id: "workbuddy-cn", adapter: "docs/harness/workbuddy-cn.md", configRoot: "~/.workbuddy", app: "WorkBuddy 5.13.2 (China build)" },
];

// Every Cursor-only name that must not survive into a WorkBuddy tree. Each key must also appear in both adapters.
const WB_TERMS = [
  { key: "`Task`", re: /`Task`|\bTask (tool|subagent|call)\b/ },
  { key: "subagent", re: /\bsubagents?\b|subagent_type/ },
  { key: "generalPurpose", re: /generalPurpose/ },
  { key: "poteto-agent", re: /poteto-agent/ },
  { key: "comment-sicko", re: /comment-sicko/ },
  { key: "`AskQuestion`", re: /AskQuestion/ },
  { key: "todolist", re: /\btodo ?list\b|\bTodoWrite\b/i },
  { key: "`run_in_background: true`", re: /run_in_background/ },
  { key: "`cloud_base_branch`", re: /cloud_base_branch/ },
  { key: "`environment: \"cloud\"`", re: /environment: "(cloud|local)"/ },
  { key: "`readonly: true`", re: /readonly: (true|false)/ },
  { key: "`file_attachments`", re: /file_attachments/ },
  { key: "`resume`", re: /`resume`/ },
  { key: "claude-", re: /\bclaude-(?:opus|fable|sonnet|haiku)-\d/ },
  { key: "gemini-", re: /\bgemini-\d/ },
  { key: "grok-", re: /\bgrok-\d/ },
  { key: "gpt-", re: /\bgpt-\d/ },
  { key: "inherit-parent", re: /inherit-parent/ },
  { key: "pstack-models.mdc", re: /pstack-models\.mdc/ },
  { key: ".cursor/skills/", re: /\.cursor\/skills/ },
  { key: "~/.cursor/plugins/", re: /\.cursor\/plugins|\.cursor-plugin/ },
  { key: ".cursor/rules/", re: /\.cursor\/rules|always-applied rule/ },
  { key: "agent-transcripts", re: /agent-transcripts|\.cursor\/projects/ },
  { key: ".cursor/", re: /\.cursor\// },
  { key: "Cursor-only features", re: /Bugbot|Cursor [Aa]utomation|cursor\.(sh|com)\/automations|[Cc]loud [Aa]gent|built-in PR tool/ },
  { key: "`/loop`", re: /`?\/loop\b/ },
  { key: "`/deslop`", re: /\/deslop\b/ },
  { key: "cursor-team-kit", re: /cursor-team-kit/ },
  { key: "control-ui", re: /control-ui/ },
  { key: "control-cli", re: /control-cli/ },
  { key: "create-skill", re: /\bcreate-skill\b/ },
  { key: "Custom Modes", re: /Custom Modes?/ },
  { key: "Opus 5.5", re: /\bOpus 5\.5\b/ },
  { key: "Fable 5.2", re: /\bFable 5\.2\b/ },
  { key: "Gemini 4 Neon", re: /Gemini 4 Neon/ },
  { key: "slash invocation", re: /no pstack slash commands?|has no (?:pstack )?slash commands?|slash (?:commands?|invocation) (?:is|are) not supported|does not support slash|ask for (?:the |that )?skill by name/i },
];

// Rewrites applied to every markdown file in a WorkBuddy tree, in order, after exact rewrites.
const WB_GENERIC = [
  // Model slugs and prose model names become the session model.
  [/\b(?:claude-(?:opus|fable|sonnet|haiku)-\d[a-z0-9.-]*|gemini-\d[a-z0-9.-]*|grok-\d[a-z0-9.-]*|gpt-\d[a-z0-9.-]*)\b/g, "session"],
  [/\b(?:Opus 5\.5|Fable 5\.2|Gemini 4 Neon)\b/g, "the session model"],
  // Tool names.
  [/`?AskQuestion`?/g, "`AskUserQuestion`"],
  [/\bOpen a todolist\b/g, "Open a task list (`TaskCreate`)"],
  [/\bthe todolist tool\b/g, "the task list tools (`TaskCreate`, `TaskUpdate`, `TaskList`)"],
  [/\btodolist tool\b/g, "task list tools"],
  [/\btodolist\b/gi, "task list"],
  [/\btodos\b/g, "tasks"],
  // Paths.
  [/\.cursor\/automations\/benny\//g, "benny/"],
  [/\.cursor\/benny\//g, "benny-config/"],
  [/~\/\.cursor\/rules\/pstack-models\.mdc/g, "{{CONFIG_ROOT}}/pstack-models.json"],
  [/~\/\.cursor\/skills\//g, "{{CONFIG_ROOT}}/skills/"],
  [/~\/\.cursor\/projects\//g, "{{CONFIG_ROOT}}/projects/"],
  [/~\/\.cursor\/plugins\//g, "{{CONFIG_ROOT}}/plugins/"],
  [/\.cursor\/rules\/pstack-models\.mdc/g, ".workbuddy/pstack-models.json"],
  [/\.cursor\/rules\/\*\*/g, ".workbuddy/pstack-models.json"],
  [/\.cursor\/rules\//g, ".workbuddy/"],
  [/\.cursor\/skills\//g, ".workbuddy/skills/"],
  [/\.cursor\/worktrees\//g, "~/WorkBuddy/Worktrees/"],
  [/\.cursor\/automations\//g, "WorkBuddy Automation"],
  [/~\/\.cursor\/projects/g, "{{CONFIG_ROOT}}/projects"],
  [/agent-transcripts\/?<uuid>\/<uuid>\.jsonl/g, "<uuid>.jsonl"],
  [/agent-transcripts\//g, ""],
  // Skills and commands that live elsewhere in WorkBuddy.
  [/\bcreate-skill\b/g, "skill-creator"],
  [/`\/deslop`|\/deslop\b/g, "`unslop`"],
  [/`\/loop`/g, "the resume protocol"],
  [/Cursor's the resume protocol(?: command)?/g, "the resume protocol"],
  [/Cursor's the resume protocol(?: command)?/g, "the resume protocol"],
  [/\bcursor-team-kit\b/g, "the Cursor team kit"],
  [/\btodo list\b/gi, "task list"],
  [/references\/bugbot-triage\.md/g, "references/review-triage.md"],

  // Subagent mechanics become the multi-conversation protocol.
  [/\bSpawn (?:a|one) (`Task` )?subagent with `subagent_type: "[^"]+"`(?: and `readonly: true`)?\b/g, "Open a separate conversation"],
  [/\bSpawn (?:a|one) (`Task` )?subagent with `subagent_type: [^`]+`(?: and `readonly: true`)?\b/g, "Open a separate conversation"],
  [/\bSpawn (?:a|one) (`Task` )?subagent\b/g, "Open a separate conversation"],
  [/\bSpawn (N|one|two|three|four|\d+) (?:parallel )?(?:adversaries|workers|reviewers|investigators)\b/g, "Open $1 separate conversations"],
  [/\bSpawn (?:all )?N (?:parallel )?(?:workers|subagents|candidates)\b/g, "Open N separate conversations"],
  [/\bspawn (?:a|one) subagent\b/g, "open a separate conversation"],
  [/\bspawn (N|one|two|three|four|\d+) (?:parallel )?(?:adversaries|workers|reviewers|investigators)\b/g, "open $1 separate conversations"],
  [/\bspawn (?:all )?N (?:parallel )?(?:workers|subagents|candidates)\b/g, "open N separate conversations"],
  [/\bspawns (?:a|one) subagent\b/g, "opens a separate conversation"],
  [/\bsubagents\b/g, "separate conversations"],
  [/\bsubagent's\b/g, "separate conversation's"],
  [/\bsubagent\b/g, "separate conversation"],
  [/\bTask tool\b/g, "conversation handoff"],
  [/\bTask call\b/g, "conversation handoff"],
  [/`Task`/g, "a separate conversation"],
  [/`subagent_type: [^`]*`/g, ""],
  [/`readonly: true`/g, "read only"],
  [/\bPick each (?:subagent's|separate conversation's) reasoning level for the job, per the Subagents section(?: of the \*\*poteto-mode\*\* skill)?\.?\s*/g, ""],
  [/\bthe Subagents section\b/g, "the Working across conversations section"],
];

// Exact rewrites for sentences the generic rules would mangle. Each one must match or the build fails.
const WB_EXACT = [];

function rewriteWorkbuddy(text, cfg) {
  let out = text.replaceAll("{{CONFIG_ROOT}}", cfg.configRoot).replaceAll("{{ADAPTER_PATH}}", cfg.adapter);
  for (const [re, replacement] of WB_GENERIC) out = out.replace(re, replacement);
  // Rules introduce {{CONFIG_ROOT}} tokens, so substitute once more after rewriting.
  return out.replaceAll("{{CONFIG_ROOT}}", cfg.configRoot).replaceAll("{{ADAPTER_PATH}}", cfg.adapter).replaceAll("{{ADAPTER_FILE}}", cfg.adapter.split("/").pop());
}

const WB_README = (cfg) => `# pstack for ${cfg.app}

This folder is generated from \`pstack/\`, \`workbuddy/pstack/\` (the files pstack ships only for WorkBuddy), and \`pstack/${cfg.adapter}\`. Do not edit it by hand.

Run \`${COMMAND}\` from the repository root after editing those sources and commit the result.

## What is different from upstream pstack

- Every role model defaults to \`session\`: the model picked in WorkBuddy's model selector for the conversation. \`setup-pstack\` writes \`.workbuddy/pstack-models.json\` (project) or \`${cfg.configRoot}/pstack-models.json\` (user) only when the user asks to override a role.
- No subagents. Steps that used to spawn one hand a task card to a separate conversation the user opens, then score and merge the results under \`pstack-runs/\`. The protocol is in \`${cfg.adapter}\`.
- Each skill that asks for the adapter ships a copy at \`skills/<name>/references/workbuddy-adapter.md\` and links to that copy, so copying \`skills/\` alone is a complete install; \`docs/harness/\` is not needed at runtime.
- \`make-bot-ui\` is not shipped. See \`SKIPPED.md\`.

## Install

WorkBuddy has no plugin install in either build. Copy each folder under \`skills/\` to \`${cfg.configRoot}/skills/\` and restart WorkBuddy. WorkBuddy lists a skill at \`${cfg.configRoot}/skills/<name>/SKILL.md\` and invokes it with \`/\` in the input box, for example \`/poteto-mode\`. Copy nothing else: the skills do not read files outside \`skills/\`.

\`.codebuddy-plugin/plugin.json\` is kept only as a machine-readable inventory of the ${skills.length - WB_SKIP.size} skills, checked by \`node scripts/validate-plugins.mjs\`. It is not an install path.
`;

const WB_SKIPPED = `# Skipped and degraded in the WorkBuddy tree

## Not shipped

- \`make-bot-ui\` (skill): builds a page whose buttons wake a Cursor Grok Bot over a webhook routine and asks the user for a sender key. WorkBuddy has no routine webhook and no secret request, in either build. The upstream skill stays at https://github.com/cursor/plugins/blob/main/pstack/skills/make-bot-ui/SKILL.md.

## Rewritten, not removed

- \`agents/poteto-agent.md\` and \`agents/comment-sicko.md\` are not shipped as agents. Their content lives as role cards: \`skills/poteto-mode/references/worker-persona.md\` and \`skills/no-comments/references/comment-reviewer.md\`.
- Subagent steps in skills and playbooks are rewritten to the multi-conversation protocol in the adapter. No step spawns a subagent.
- \`/loop\` is rewritten to a resume protocol: the reply ends with a \`NEXT:\` line and the user or a WorkBuddy Automation continues it.
- Bugbot review threads are handled as ordinary PR review threads through \`gh\` or the GitHub connector.
- \`cursor-team-kit\`'s \`/deslop\` is rewritten to the \`unslop\` skill. \`control-cli\` and \`control-ui\` are dropped; verification uses the project's own verification skill or a manual run.
- Cursor Automations in \`automations/benny/\` are rewritten to WorkBuddy Automation prompt templates with state kept in a repo file. There is no webhook trigger and no secret request.
- Custom Modes are replaced by invoking the \`poteto-mode\` skill at the start of a conversation.
`;

function buildWorkbuddy(cfg) {
  const wbProblems = [];
  const tree = cfg.id;
  const adapterText = readFileSync(join(PSTACK, cfg.adapter), "utf8");
  for (const term of WB_TERMS) {
    if (!adapterText.includes(term.key)) wbProblems.push(`${tree} adapter has no row for ${term.key}`);
  }
  const wbSkills = skills.filter((skill) => !WB_SKIP.has(skill));
  const files = new Map();
  const add = (abs) => files.set(relative(PSTACK, abs), file(abs));
  for (const skill of wbSkills) for (const path of walk(join(SKILLS, skill))) add(path);
  for (const path of walk(join(PSTACK, GUIDE))) add(path);
  for (const path of walk(join(PSTACK, "automations", "benny"))) add(path);
  for (const path of WB_DROP) files.delete(path);
  add(join(PSTACK, "README.md"));
  add(join(PSTACK, "LICENSE"));
  add(join(PSTACK, cfg.adapter));
  for (const path of walk(WB_DIR)) files.set(relative(WB_DIR, path), file(path));

  const exact = WB_EXACT.filter((rule) => rule.tree === undefined || rule.tree === tree);
  for (const [path, entry] of files) {
    if (!path.endsWith(".md")) continue;
    let text = entry.bytes.toString("utf8").replaceAll("{{CONFIG_ROOT}}", cfg.configRoot).replaceAll("{{ADAPTER_PATH}}", cfg.adapter);
    for (const rule of exact) {
      if (rule.file !== "*" && rule.file !== path) continue;
      if (!text.includes(rule.find)) {
        wbProblems.push(`${tree} exact rewrite for ${rule.file} no longer matches: ${rule.find.slice(0, 60)}`);
        continue;
      }
      text = text.split(rule.find).join(rule.replace);
    }
    if (path !== cfg.adapter) text = rewriteWorkbuddy(text, cfg);
    entry.bytes = Buffer.from(text);
  }

  const line =
    `In WorkBuddy, read [the WorkBuddy adapter](../../${cfg.adapter}) once per session before you follow this skill. ` +
    "It maps the Cursor names in pstack skills to WorkBuddy and defines the multi-conversation protocol that replaces subagents.";
  for (const skill of wbSkills) {
    const path = `skills/${skill}/SKILL.md`;
    const text = files.get(path).bytes.toString("utf8");
    if (text.includes(cfg.adapter) || classes.get(skill).usesCursorNames.size === 0) continue;
    if (!/^# /m.test(text)) {
      wbProblems.push(`${tree} ${path} uses Cursor names but has no H1 for the adapter line`);
      continue;
    }
    files.set(path, { bytes: Buffer.from(text.replace(/^(# .*)\n+/m, `$1\n\n${line}\n\n`)), executable: files.get(path).executable });
  }

  // The adapter ships inside every skill that asks for it, so copying skills/ alone is a complete install.
  const adapterCopies = new Set();
  const embeddedAdapter = files.get(cfg.adapter).bytes;
  for (const skill of wbSkills) {
    const path = `skills/${skill}/SKILL.md`;
    const text = files.get(path).bytes.toString("utf8");
    const needle = `../../${cfg.adapter}`;
    if (!text.includes(needle)) continue;
    const copy = `skills/${skill}/references/workbuddy-adapter.md`;
    if (!files.has(copy)) files.set(copy, { bytes: embeddedAdapter, executable: false });
    adapterCopies.add(copy);
    files.set(path, { bytes: Buffer.from(text.replaceAll(needle, "references/workbuddy-adapter.md")), executable: files.get(path).executable });
  }

  const treeTarget = (from, href) => {
    const raw = href.replace(/[#?].*/, "");
    if (!raw || /^[a-z][a-z0-9+.-]*:/i.test(raw)) return undefined;
    return posix.normalize(posix.join(posix.dirname(from), raw)).replace(/\/$/, "");
  };
  for (const [path, entry] of files) {
    if (!path.endsWith(".md")) continue;
    const text = entry.bytes.toString("utf8").replace(LINK, (link, href) => {
      const target = treeTarget(path, href);
      if (!target || target.split("/")[0] === ".." || has(files, target)) return link;
      if (!existsSync(join(PSTACK, target))) return link;
      const kind = statSync(join(PSTACK, target)).isDirectory() ? "tree" : "blob";
      return `](${GITHUB}/${kind}/main/pstack/${target}${href.slice(href.search(/[#?]|$/))})`;
    });
    entry.bytes = Buffer.from(text);
  }

  const upstream = JSON.parse(readFileSync(join(PSTACK, "plugin.json"), "utf8"));
  const manifest = {
    name: upstream.name,
    displayName: upstream.name,
    version: upstream.version,
    description: upstream.description,
    author: upstream.author,
    homepage: upstream.homepage,
    repository: upstream.repository,
    license: upstream.license,
    keywords: upstream.keywords.filter((keyword) => keyword !== "subagents"),
    skills: wbSkills.sort().map((skill) => `./skills/${skill}`),
  };
  files.set(".codebuddy-plugin/plugin.json", { bytes: Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`), executable: false });
  files.set("README.md", { bytes: Buffer.from(WB_README(cfg)), executable: false });
  files.set("SKIPPED.md", { bytes: Buffer.from(WB_SKIPPED), executable: false });

  // Residual scan: any Cursor name or subagent call left in a WorkBuddy file fails the build.
  const exempt = new Set([cfg.adapter, "README.md", "SKIPPED.md", ...adapterCopies]);
  for (const [path, entry] of files) {
    if (!path.endsWith(".md") || exempt.has(path)) continue;
    const lines = entry.bytes.toString("utf8").split("\n");
    for (const [index, text] of lines.entries()) {
      if (text.includes(cfg.adapter) || text.includes("references/workbuddy-adapter.md")) continue;
      for (const term of WB_TERMS) {
        if (term.re.test(text)) wbProblems.push(`harness/pstack/${tree}/${path}:${index + 1} still uses ${term.key}: ${text.trim().slice(0, 200)}`);
      }
    }
    for (const [, href] of entry.bytes.toString("utf8").matchAll(LINK)) {
      const target = treeTarget(path, href);
      if (!target || target.split("/")[0] === "..") continue;
      if (!has(files, target)) wbProblems.push(`harness/pstack/${tree}/${path} links to ${href}, which is not in the tree`);
    }
  }
  return { files, problems: wbProblems };
}

const wbBuilt = WB_CONFIGS.map((cfg) => ({ cfg, ...buildWorkbuddy(cfg) }));
const wbProblems = wbBuilt.flatMap(({ problems: list }) => list);
for (const problem of wbProblems) console.log(`FAIL ${problem}`);
if (wbProblems.length > 0) process.exit(1);

for (const { cfg, files: treeFiles } of wbBuilt) {
  rendered.set(`${cfg.id}/README.md`, { bytes: Buffer.from(WB_README(cfg)), executable: false });
  for (const [path, entry] of treeFiles) rendered.set(`${cfg.id}/${path}`, entry);
}

// ---------------------------------------------------------------------------
// Qoder CN tree
// ---------------------------------------------------------------------------

const QD_DIR = join(ROOT, "qoder", "pstack");
const QD_SKIP = new Set(["make-bot-ui"]);
const QD_DROP = new Set(["skills/poteto-mode/references/bugbot-triage.md"]);
const QD_CONFIGS = [
  { id: "qoder-cn", adapter: "docs/harness/qoder-cn.md", configRoot: "~/.qoder-cn", app: "Qoder CN 0.6.11 (desktop)" },
];

// Every Cursor-only name that must not survive into the Qoder tree. Each key must also appear in the adapter.
const QD_TERMS = [
  { key: "`Task`", re: /`Task`|\bTask (tool|subagent|call)\b/ },
  { key: "generalPurpose", re: /generalPurpose/ },
  { key: "`AskQuestion`", re: /AskQuestion/ },
  { key: "todolist", re: /\btodo ?list\b|\bTodoWrite\b/i },
  { key: "`cloud_base_branch`", re: /cloud_base_branch/ },
  { key: "`environment: \"cloud\"`", re: /environment: "(cloud|local)"/ },
  { key: "`readonly: true`", re: /readonly: (true|false)/ },
  { key: "`file_attachments`", re: /file_attachments/ },
  { key: "`resume`", re: /`resume`/ },
  { key: "claude-", re: /\bclaude-(?:opus|fable|sonnet|haiku)-\d/ },
  { key: "gemini-", re: /\bgemini-\d/ },
  { key: "grok-", re: /\bgrok-\d/ },
  { key: "gpt-", re: /\bgpt-\d/ },
  { key: "inherit-parent", re: /inherit-parent/ },
  { key: "pstack-models.mdc", re: /pstack-models\.mdc/ },
  { key: ".cursor/skills/", re: /\.cursor\/skills/ },
  { key: "~/.cursor/plugins/", re: /\.cursor\/plugins|\.cursor-plugin/ },
  { key: ".cursor/rules/", re: /\.cursor\/rules|always-applied rule/ },
  { key: "agent-transcripts", re: /agent-transcripts|\.cursor\/projects/ },
  { key: ".cursor/", re: /\.cursor\// },
  { key: "Cursor-only features", re: /Bugbot|Cursor [Aa]utomation|cursor\.(sh|com)\/automations|[Cc]loud [Aa]gent|built-in PR tool/ },
  { key: "`/loop`", re: /`?\/loop\b/ },
  { key: "`/deslop`", re: /\/deslop\b/ },
  { key: "cursor-team-kit", re: /cursor-team-kit/ },
  { key: "control-ui", re: /control-ui/ },
  { key: "control-cli", re: /control-cli/ },
  { key: "Custom Modes", re: /Custom Modes?/ },
  { key: "Opus 5.5", re: /\bOpus 5\.5\b/ },
  { key: "Fable 5.2", re: /\bFable 5\.2\b/ },
  { key: "Gemini 4 Neon", re: /Gemini 4 Neon/ },
  { key: "Cursor Slack actions", re: /Cursor Slack actions/ },
];

// Rewrites applied to every markdown file in the Qoder tree, in order, after exact rewrites.
const QD_GENERIC = [
  // Model slugs and prose model names collapse to inherit.
  [/\b(?:claude-(?:opus|fable|sonnet|haiku)-\d[a-z0-9.-]*|gemini-\d[a-z0-9.-]*|grok-\d[a-z0-9.-]*|gpt-\d[a-z0-9.-]*)\b/g, "inherit"],
  [/\b(?:Opus 5\.5|Fable 5\.2|Gemini 4 Neon)\b/g, "the conversation model"],
  [/\b([A-Za-z][A-Za-z -]*?) to a subagent using your configured [a-z-]+ model \(default `?inherit`?\)/g, "$1 to a `poteto-agent` subagent"],
  [/\b([A-Za-z][A-Za-z -]*?) to a subagent using your configured [a-z-]+ model\b/g, "$1 to a `poteto-agent` subagent"],
  [/[ \t]*Pick each subagent's reasoning level for the job, per the Subagents section(?: of the \*\*poteto-mode\*\* skill)?\.?/g, ""],
  // Tool names.
  [/`?AskQuestion`?/g, "`AskUserQuestion`"],
  [/\bOpen a todolist\b/g, "Open a task list (`TaskCreate`)"],
  [/\bthe todolist tool\b/g, "the task list tools (`TaskCreate`, `TaskUpdate`, `TaskList`)"],
  [/\btodolist tool\b/g, "task list tools"],
  [/\btodolist\b/gi, "task list"],
  [/\btodo ?list\b/gi, "task list"],
  [/\btodos\b/g, "tasks"],
  [/\bTodoWrite\b/g, "`TaskCreate`"],
  // Paths.
  [/~\/\.cursor\/rules\/pstack-models\.mdc/g, "{{CONFIG_ROOT}}/settings.json"],
  [/~\/\.cursor\/skills\//g, "{{CONFIG_ROOT}}/skills/"],
  [/~\/\.cursor\/agents\//g, "{{CONFIG_ROOT}}/agents/"],
  [/~\/\.cursor\/projects\//g, "{{CONFIG_ROOT}}/projects/"],
  [/~\/\.cursor\/plugins\//g, "{{CONFIG_ROOT}}/plugins/"],
  [/~\/\.cursor\//g, "{{CONFIG_ROOT}}/"],
  [/\.cursor\/rules\/pstack-models\.mdc/g, "~/.qoder-cn/settings.json"],
  [/\.cursor\/rules\/\*\*/g, ".qoder/rules/**"],
  [/\.cursor\/rules\//g, ".qoder/rules/"],
  [/\.cursor\/skills\//g, ".qoder/skills/"],
  [/\.cursor\/agents\//g, ".qoder/agents/"],
  [/\.cursor\/worktrees\//g, "a git worktree, not "],
  [/\.cursor\/automations\/benny\//g, "benny/"],
  [/\.cursor\/automations\//g, "Qoder 自动化"],
  [/\.cursor\/benny\//g, "benny-config/"],
  [/\.cursor\/settings\.json/g, ".qoder/settings.json"],
  [/\.cursor\/projects\//g, "{{CONFIG_ROOT}}/projects/"],
  [/\.cursor\/projects/g, "{{CONFIG_ROOT}}/projects"],
  [/\.cursor\//g, ".qoder/"],
  [/agent-transcripts\/?<uuid>\/<uuid>\.jsonl/g, "<uuid>.jsonl"],
  [/agent-transcripts\//g, ""],
  // Skills and commands that live elsewhere in Qoder.
  [/Cursor's built-in `create-skill`/g, "Qoder's built-in `create-skill`"],
  [/Cursor's built-in/g, "Qoder's built-in"],
  [/`\/deslop`(?: from (?:the )?`?cursor-team-kit`?(?: plugin)?(?: \(`\/deslop`\))?)?/g, "the `unslop` skill"],
  [/\b\/deslop\b/g, "the `unslop` skill"],
  [/\(such as `control-ui` or `control-cli` from `cursor-team-kit`\)/g, "(the project's verification skill or a named driver)"],
  [/\b(?:the )?matching control skill\b/g, "the project's verification skill or a named driver"],
  [/\bthe relevant control skill\b/g, "the project's verification skill or a named driver"],
  [/\bthe control skill\b/g, "the project's verification skill or a named driver"],
  [/\bcontrol-ui\b|\bcontrol-cli\b/g, "the project's verification skill"],
  [/\bcursor-team-kit\b/g, "the Cursor team kit"],
  [/`\/loop`|`?\/loop\b/g, "the resume protocol"],
  [/Cursor's the resume protocol(?: command)?/g, "the resume protocol"],
  [/references\/bugbot-triage\.md/g, "references/review-triage.md"],
  [/\bTriage Bugbot\b/g, "Triage review-bot comments"],
  [/\bBugbot\b/g, "review bots"],
  [/\bCursor [Cc]loud [Aa]gent\b/g, "`poteto-agent` subagent"],
  [/\bCursor [Aa]utomations?\b/g, "Qoder 自动化"],
  [/Custom Modes?/g, "saved Qoder 智能体"],
  [/\bCursor Slack actions\b/g, "Slack connector actions"],
  // Subagent mechanics.
  [/\bsubagent_type: generalPurpose\b/g, 'subagent_type: "general-purpose"'],
  [/`?environment: "cloud"`?/g, '`isolation: "worktree"`'],
  [/`?environment: "local"`?/g, ""],
  [/`?cloud_base_branch`?:? ?<b>/g, "the base branch"],
  [/`?readonly: true`?/g, '`subagent_type: "Explore"`'],
  [/`?readonly: false`?/g, '`subagent_type: "general-purpose"`'],
  [/`?readonly: (?:true|false)`?/g, ""],
  [/`?file_attachments`?/g, "file paths in the prompt"],
  [/\bSpawn (?:a|one) `?Task`? subagent\b/g, "Spawn a subagent"],
  [/\bspawn (?:a|one) `?Task`? subagent\b/g, "spawn a subagent"],
  [/\bTask subagent\b/g, "subagent"],
  [/\bTask tool\b/g, "`Agent` tool"],
  [/\bTask call\b/g, "`Agent` call"],
  [/`Task`/g, "`Agent`"],
];

// Exact rewrites for sentences the generic rules would mangle. Each one must match or the build fails.
const QD_EXACT = [];

function rewriteQoder(text, cfg) {
  let out = text.replaceAll("{{CONFIG_ROOT}}", cfg.configRoot).replaceAll("{{ADAPTER_PATH}}", cfg.adapter);
  for (const [re, replacement] of QD_GENERIC) out = out.replace(re, replacement);
  // Rules introduce {{CONFIG_ROOT}} tokens, so substitute once more after rewriting.
  return out.replaceAll("{{CONFIG_ROOT}}", cfg.configRoot).replaceAll("{{ADAPTER_PATH}}", cfg.adapter).replaceAll("{{ADAPTER_FILE}}", cfg.adapter.split("/").pop());
}

const QD_README = (cfg) => `# pstack for ${cfg.app}

This folder is generated from \`pstack/\`, \`qoder/pstack/\` (the files pstack ships only for Qoder), and \`pstack/${cfg.adapter}\`. Do not edit it by hand.

Run \`${COMMAND}\` from the repository root after editing those sources and commit the result.

## What is different from upstream pstack

- Qoder has native subagents, so pstack keeps its fan-out. \`agents/poteto-agent.md\` and \`agents/comment-sicko.md\` install under \`${cfg.configRoot}/agents/\`, both with \`model: inherit\`. \`Agent\` has no model field, so every role runs on the conversation's model unless the user sets \`agents.overrides\` in \`${cfg.configRoot}/settings.json\`. \`setup-pstack\` writes that override only when the user asks.
- Each skill that asks for the adapter ships a copy at \`skills/<name>/references/qoder-adapter.md\` and links to that copy, so copying \`skills/\` alone is a complete install; \`docs/harness/\` is not needed at runtime.
- \`make-bot-ui\` is not shipped. See \`SKIPPED.md\`.

## Install

Copy each folder under \`skills/\` to \`${cfg.configRoot}/skills/\` and each file under \`agents/\` to \`${cfg.configRoot}/agents/\`, then restart Qoder or reload skills and agents. Qoder lists a skill at \`${cfg.configRoot}/skills/<name>/SKILL.md\` and invokes it with \`/\` in the input box, for example \`/poteto-mode\`. Copy nothing else: the skills do not read files outside \`skills/\`.

\`.qoder-plugin/plugin.json\` is kept only as a machine-readable inventory of the ${skills.length - QD_SKIP.size} skills and ${readdirSync(join(PSTACK, "agents")).filter((name) => name.endsWith(".md")).length} agents, checked by \`node scripts/validate-plugins.mjs\`. It is not an install path: a plugin install registers pstack skills under the \`pstack:\` prefix.
`;

const QD_SKIPPED = `# Skipped and degraded in the Qoder tree

## Not shipped

- \`make-bot-ui\` (skill): builds a page whose buttons wake a Cursor Grok Bot over a webhook routine and asks the user for a sender key. Qoder 自动化 has no webhook trigger and cannot ask for a secret. The upstream skill stays at https://github.com/cursor/plugins/blob/main/pstack/skills/make-bot-ui/SKILL.md.

## Rewritten, not removed

- \`/loop\` is rewritten to a resume protocol: the reply ends with a \`NEXT:\` line and the user or a Qoder 自动化 continues it. The desktop app has no \`/loop\` slash command.
- Bugbot review threads are handled as ordinary PR review threads through \`gh\` or the GitHub connector.
- \`cursor-team-kit\`'s \`/deslop\` is rewritten to the \`unslop\` skill. \`control-cli\` and \`control-ui\` are dropped; verification uses the project's own verification skill or a manual run.
- Cursor Automations in \`automations/benny/\` are rewritten to Qoder 自动化 prompt templates with state kept in a repo file. There is no webhook trigger and no secret request.
- Custom Modes are replaced by invoking the \`poteto-mode\` skill at the start of a conversation, or by a saved Qoder 智能体.
- \`agents/poteto-agent.md\` and \`agents/comment-sicko.md\` keep their names and ship as Qoder subagents with \`model: inherit\`.
`;

function buildQoder(cfg) {
  const qdProblems = [];
  const tree = cfg.id;
  const adapterText = readFileSync(join(PSTACK, cfg.adapter), "utf8");
  for (const term of QD_TERMS) {
    if (!adapterText.includes(term.key)) qdProblems.push(`${tree} adapter has no row for ${term.key}`);
  }
  const qdSkills = skills.filter((skill) => !QD_SKIP.has(skill));
  const files = new Map();
  const add = (abs) => files.set(relative(PSTACK, abs), file(abs));
  for (const skill of qdSkills) for (const path of walk(join(SKILLS, skill))) add(path);
  for (const path of walk(join(PSTACK, "agents"))) add(path);
  for (const path of walk(join(PSTACK, GUIDE))) add(path);
  for (const path of walk(join(PSTACK, "automations", "benny"))) add(path);
  for (const path of QD_DROP) files.delete(path);
  add(join(PSTACK, "README.md"));
  add(join(PSTACK, "LICENSE"));
  add(join(PSTACK, cfg.adapter));
  for (const path of walk(QD_DIR)) files.set(relative(QD_DIR, path), file(path));

  const exact = QD_EXACT.filter((rule) => rule.tree === undefined || rule.tree === tree);
  for (const [path, entry] of files) {
    if (!path.endsWith(".md")) continue;
    let text = entry.bytes.toString("utf8").replaceAll("{{CONFIG_ROOT}}", cfg.configRoot).replaceAll("{{ADAPTER_PATH}}", cfg.adapter);
    for (const rule of exact) {
      if (rule.file !== "*" && rule.file !== path) continue;
      if (!text.includes(rule.find)) {
        qdProblems.push(`${tree} exact rewrite for ${rule.file} no longer matches: ${rule.find.slice(0, 60)}`);
        continue;
      }
      text = text.split(rule.find).join(rule.replace);
    }
    if (path !== cfg.adapter) text = rewriteQoder(text, cfg);
    entry.bytes = Buffer.from(text);
  }

  const line =
    `In Qoder, read [the Qoder adapter](../../${cfg.adapter}) once per session before you follow this skill. ` +
    "It maps the Cursor names in pstack skills to Qoder.";
  for (const skill of qdSkills) {
    const path = `skills/${skill}/SKILL.md`;
    const text = files.get(path).bytes.toString("utf8");
    if (text.includes(cfg.adapter) || classes.get(skill).usesCursorNames.size === 0) continue;
    if (!/^# /m.test(text)) {
      qdProblems.push(`${tree} ${path} uses Cursor names but has no H1 for the adapter line`);
      continue;
    }
    files.set(path, { bytes: Buffer.from(text.replace(/^(# .*)\n+/m, `$1\n\n${line}\n\n`)), executable: files.get(path).executable });
  }

  // The adapter ships inside every skill that asks for it, so copying skills/ alone is a complete install.
  const adapterCopies = new Set();
  const embeddedAdapter = files.get(cfg.adapter).bytes;
  for (const skill of qdSkills) {
    const path = `skills/${skill}/SKILL.md`;
    const text = files.get(path).bytes.toString("utf8");
    const needle = `../../${cfg.adapter}`;
    if (!text.includes(needle)) continue;
    const copy = `skills/${skill}/references/qoder-adapter.md`;
    if (!files.has(copy)) files.set(copy, { bytes: embeddedAdapter, executable: false });
    adapterCopies.add(copy);
    files.set(path, { bytes: Buffer.from(text.replaceAll(needle, "references/qoder-adapter.md")), executable: files.get(path).executable });
  }

  const treeTarget = (from, href) => {
    const raw = href.replace(/[#?].*/, "");
    if (!raw || /^[a-z][a-z0-9+.-]*:/i.test(raw)) return undefined;
    return posix.normalize(posix.join(posix.dirname(from), raw)).replace(/\/$/, "");
  };
  for (const [path, entry] of files) {
    if (!path.endsWith(".md")) continue;
    const text = entry.bytes.toString("utf8").replace(LINK, (link, href) => {
      const target = treeTarget(path, href);
      if (!target || target.split("/")[0] === ".." || has(files, target)) return link;
      if (!existsSync(join(PSTACK, target))) return link;
      const kind = statSync(join(PSTACK, target)).isDirectory() ? "tree" : "blob";
      return `](${GITHUB}/${kind}/main/pstack/${target}${href.slice(href.search(/[#?]|$/))})`;
    });
    entry.bytes = Buffer.from(text);
  }

  const upstream = JSON.parse(readFileSync(join(PSTACK, "plugin.json"), "utf8"));
  const manifest = {
    name: upstream.name,
    version: upstream.version,
    description: upstream.description,
    author: upstream.author,
    homepage: upstream.homepage,
    repository: upstream.repository,
    license: upstream.license,
    keywords: upstream.keywords,
    skills: "./skills/",
    agents: "./agents/",
  };
  files.set(".qoder-plugin/plugin.json", { bytes: Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`), executable: false });
  files.set("README.md", { bytes: Buffer.from(QD_README(cfg)), executable: false });
  files.set("SKIPPED.md", { bytes: Buffer.from(QD_SKIPPED), executable: false });

  // Residual scan: any Cursor name left in a Qoder file fails the build.
  const exempt = new Set([cfg.adapter, "README.md", "SKIPPED.md", ...adapterCopies]);
  for (const [path, entry] of files) {
    if ((!path.endsWith(".md") && !path.endsWith(".sh")) || exempt.has(path)) continue;
    const lines = entry.bytes.toString("utf8").split("\n");
    for (const [index, text] of lines.entries()) {
      if (text.includes(cfg.adapter) || text.includes("references/qoder-adapter.md")) continue;
      for (const term of QD_TERMS) {
        if (term.re.test(text)) qdProblems.push(`harness/pstack/${tree}/${path}:${index + 1} still uses ${term.key}: ${text.trim().slice(0, 200)}`);
      }
    }
    if (!path.endsWith(".md")) continue;
    for (const [, href] of entry.bytes.toString("utf8").matchAll(LINK)) {
      const target = treeTarget(path, href);
      if (!target || target.split("/")[0] === "..") continue;
      if (!has(files, target)) qdProblems.push(`harness/pstack/${tree}/${path} links to ${href}, which is not in the tree`);
    }
  }
  return { files, problems: qdProblems };
}

const qdBuilt = QD_CONFIGS.map((cfg) => ({ cfg, ...buildQoder(cfg) }));
const qdProblems = qdBuilt.flatMap(({ problems: list }) => list);
for (const problem of qdProblems) console.log(`FAIL ${problem}`);
if (qdProblems.length > 0) process.exit(1);

for (const { cfg, files: treeFiles } of qdBuilt) {
  rendered.set(`${cfg.id}/README.md`, { bytes: Buffer.from(QD_README(cfg)), executable: false });
  for (const [path, entry] of treeFiles) rendered.set(`${cfg.id}/${path}`, entry);
}

if (process.argv.includes("--check")) {
  const onDisk = new Map(existsSync(OUT) ? walk(OUT).map((path) => [relative(OUT, path), file(path)]) : []);
  const drifted = [...new Set([...rendered.keys(), ...onDisk.keys()])].sort().filter((path) => {
    const [want, have] = [rendered.get(path), onDisk.get(path)];
    return !want || !have || !want.bytes.equals(have.bytes) || want.executable !== have.executable;
  });
  for (const path of drifted.slice(0, 20)) console.log(`harness/pstack/${path}`);
  if (drifted.length > 0) {
    console.log(`harness/pstack is out of date. Run \`${COMMAND}\` and commit the result.`);
    process.exit(1);
  }
  console.log("harness/pstack is up to date.");
} else {
  rmSync(OUT, { recursive: true, force: true });
  for (const [path, { bytes, executable }] of rendered) {
    mkdirSync(dirname(join(OUT, path)), { recursive: true });
    writeFileSync(join(OUT, path), bytes);
    chmodSync(join(OUT, path), executable ? 0o755 : 0o644);
  }
  const wrapped = [...classes.values()].filter(({ wrap }) => wrap).length;
  console.log(`${skills.length} skills, ${wrapped} SKILL.md files with the adapter line`);
  for (const { cfg, files: treeFiles } of wbBuilt) console.log(`${cfg.id}: ${treeFiles.size} files`);
  for (const { cfg, files: treeFiles } of qdBuilt) console.log(`${cfg.id}: ${treeFiles.size} files`);
}
