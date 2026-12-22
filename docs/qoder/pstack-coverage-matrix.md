# pstack → Qoder 迁移覆盖清单与兼容性矩阵

上游基线：`pstack` v0.15.51（本仓库 `main`）。
生成树：`harness/pstack/qoder-cn/`（59 个 skill、2 个子代理、适配器内嵌 22 份，共 662 个文件）。适配器源文件：`pstack/docs/harness/qoder-cn.md`；专用覆盖文件：`qoder/pstack/`。

本文件是**实测勘察 + 迁移决策**，不含实现细节（实现见 `scripts/generate-pstack-harness-trees.mjs` 的 Qoder 段与 `qoder/pstack/`）。

## 0. 目标环境（本机实测）

| 项 | 实测结论 |
| --- | --- |
| 应用 | `/Applications/Qoder CN.app` 0.6.11，bundle `com.qodercn.app`（国际版未安装、未验证） |
| 配置根 | `~/.qoder-cn`（国际版预期 `~/.qoder`，待确认） |
| CLI | 未安装；可执行名国内 `qodercn`（别名 `qoderclicn`/`qodercli`），国际 `qoder` |
| 子代理工具 | 原生 `Agent`（**不是** `Task`），参数 `description, prompt, subagent_type, mode, cwd, run_in_background, name, team_name, isolation`；**无 `model`/`effort` 字段** |
| 内置子代理 | `general-purpose`（全工具、保留会话 MCP）、`Explore`（只读、轻量模型）、`Plan`（只读、继承会话模型） |
| 自定义子代理 | `~/.qoder-cn/agents/*.md`、`.qoder/agents/*.md`；frontmatter 支持 `name, description, tools, disallowedTools, permissionMode, model(inherit\|auto\|lite\|efficient\|performance\|模型名), maxTurns, timeoutMins, isolation: worktree, effort, skills, background, hooks, mcpServers`；**插件来源的子代理会被剥离 `hooks/mcpServers/permissionMode`，保留 `isolation: worktree`** |
| 模型 | 桌面/CLI 默认 `Auto`；前沿模型 `Qwen3.8-Max, Qwen3.7-Max, Qwen3.7-Plus, Qwen3.6-Flash, DeepSeek-V4-Pro, DeepSeek-V4-Flash, GLM-5.2, Kimi-K2.7-Code, MiniMax-M2.7` + Custom/BYOK；以 `/model` 界面为准 |
| 思考强度 | `/effort`（low/medium/high/xhigh/max），**会话级**，无按调用参数 |
| 设置 | `~/.qoder-cn/settings.json`、`.qoder/settings.json`、`.qoder/settings.local.json`；支持 `agents.overrides.<name>`（`enabled, tools, runConfig, modelConfig{model, generateContentConfig}, mcpServers`） |
| 工具 | `Agent, AskUserQuestion, Bash, Edit, Glob, Grep, ImageGen, ImageSearch, NotebookEdit, Read, Skill, TaskCreate, TaskGet, TaskUpdate, TaskList, UpdateGoal, WebFetch, WebSearch, Write`；`TodoWrite` 映射到 `TaskCreate/TaskGet/TaskUpdate/TaskList` |
| 技能目录 | 用户级 `~/.qoder-cn/skills/<name>/SKILL.md`（支持嵌套）；项目级 `.qoder/skills/`；兼容 `~/.agents/skills` |
| 技能字段 | 运行时识别 `disable-model-invocation` 与 `user-invocable`；`icon`/`color` 为 Cursor 专属 |
| 插件 | `.qoder-plugin/plugin.json`（仅 `name` 必填）；目录约定 `commands/ agents/ skills/ hooks/hooks.json output-styles/ workflows/ bin/ .mcp.json`；**插件安装会给技能/子代理加 `pluginId:` 前缀**（如 `/pstack:poteto-mode`、`plugin:pstack:subagent:poteto-agent`） |
| 对话记录 | `~/.qoder-cn/projects/<slug>/<uuid>.jsonl`，slug 为工作区路径每个 `/` 换成 `-`（`/work/demo` → `-work-demo`）；**无 `agent-transcripts`** |
| 记忆/规则 | `~/.qoder-cn/AGENTS.md`、`<project>/AGENTS.md`、`AGENTS.local.md`、`.qoder/rules/**/*.md`、`~/.qoder-cn/rules/**/*.md` |
| 自动化 | 桌面「自动化」：本地/云端、独立或合并任务输出、执行授权；**无 webhook 触发、不能索取密钥**；CLI 有 `/loop`、`/crontab`，桌面无 `/loop` |
| 内置技能 | `create-skill`（可映射）；无 `cursor-team-kit`、Bugbot、Cursor Automations、Custom Modes、`/deslop` |

## 1. 平台能力映射矩阵

| # | pstack 依赖（Cursor） | Qoder CN 0.6.11 | 处置 |
| --- | --- | --- | --- |
| P1 | `Task` 派生子代理 | 原生 `Agent` | **保留子代理**，`Task` → `Agent`（D1） |
| P2 | `subagent_type: generalPurpose/readonly`、`model`、`environment:"cloud"`、`cloud_base_branch`、`run_in_background`、`resume`、`file_attachments` | `Agent` 无 `model`；有 `isolation: "worktree"`、`run_in_background`、`resume`；无 cloud/attachments 参数 | `generalPurpose`→`"general-purpose"`；`poteto-agent`/`comment-sicko` 同名；`readonly: true`→`Explore`（需会话模型/MCP 时改 `general-purpose` + 不编辑）；`cloud`→`isolation: "worktree"`；`resume`→新 agent 粘贴旧结果；`file_attachments`→prompt 列路径（D3/D4） |
| P3 | `AskQuestion` | 原生 `AskUserQuestion` | 术语替换 |
| P4 | `TodoWrite` / todolist | 原生 `TaskCreate/TaskGet/TaskUpdate/TaskList` | 术语替换 |
| P5 | `Grep`/`Glob`/`Read`/`Edit`/`Bash` | 原生 | 原生支持 |
| P6 | 模型 slug（`claude-*`、`gemini-*`、`grok-*`、`gpt-*`） | 模型池无这些 slug；子代理 `model: inherit` | **默认 `inherit`**；覆盖写 `agents.overrides`（D2） |
| P7 | `~/.cursor/rules/pstack-models.mdc`（`alwaysApply`） | 有 `AGENTS.md` / `.qoder/rules/`，但无按子代理模型配置的 rules 语义 | 改为 `~/.qoder-cn/settings.json` 的 `agents.overrides`，默认不写（D2） |
| P8 | `~/.cursor/projects/<slug>/agent-transcripts/<uuid>/<uuid>.jsonl` | `~/.qoder-cn/projects/<slug>/<uuid>.jsonl` | 路径映射；`worktree-audit.sh` 同步改写（D8） |
| P9 | `/loop` | 桌面无 `/loop`（CLI 有，未装） | 改写为续跑协议（`NEXT:` 行）或 Qoder 自动化（D5） |
| P10 | Bugbot | 无 | 改写为通用 PR review 线程 triage（`references/review-triage.md`）（D6） |
| P11 | Cursor Automations（`update_state`、webhook、`SendToUser`） | Qoder 自动化无 webhook、不能索取密钥 | benny 降级为自动化提示词模板 + `benny-config/` 状态文件（D7） |
| P12 | `make-bot-ui`（webhook routine + sender key + Tailscale） | 无 webhook、不能索取密钥 | **跳过**，记录到 `SKIPPED.md`（D7） |
| P13 | cloud agents | 无 cloud 子代理语义；有 `isolation: "worktree"` | 改写为本地 worktree 隔离（D4） |
| P14 | Worktree | 原生 `isolation: "worktree"` + `git worktree` | 保留原生 worktree 隔离 |
| P15 | `create-skill`（Cursor 内置） | 内置 `create-skill` | 同名映射 |
| P16 | `cursor-team-kit` 的 `/deslop`、`control-cli`、`control-ui` | 无该插件 | `/deslop`→`unslop`；`control-*` 去掉，改用项目验证 skill 或手动驱动（D9） |
| P17 | Custom Modes | 有 Qoder 智能体 | 每次调用 `poteto-mode`，或保存为 Qoder 智能体（D10） |
| P18 | skill 斜杠路由 `/name` | 用户技能 `/poteto-mode`；**插件安装会加 `pstack:` 前缀** | 主安装路线复制到 `~/.qoder-cn/skills/`，保持 `/poteto-mode`；`.qoder-plugin/plugin.json` 仅作清单（D11） |
| P19 | `poteto-mode` 的 `disable-model-invocation: true`、`icon`、`color` | 识别 `disable-model-invocation`；`icon`/`color` 为 Cursor 专属 | 保留前者，删后者（D13） |
| P20 | 连接器依赖 | pstack 不硬依赖连接器；benny 若用 Slack 需 Qoder 的 Slack 连接器 | 无影响；benny 模板用 Qoder 连接器动作 |

## 2. 60 个 skills 逐项

### 2.1 原生可用（37 个，`SKILL.md` 与上游逐字节一致）

`benchmark-checklist`、`blast-radius`、`bro`、`correct`、`in-your-own-words`、`ketchup`、`ketchup-video`、`reframe`、`sharpen`、`statechart`、`tdd`、`typescript-best-practices`、`unslop`、`why`，以及 `principle-attack-the-premise`、`principle-boundary-discipline`、`principle-build-the-lever`、`principle-encode-lessons-in-structure`、`principle-exhaust-the-design-space`、`principle-experience-first`、`principle-explain-the-number`、`principle-fix-root-causes`、`principle-foundational-thinking`、`principle-guard-the-context-window`、`principle-laziness-protocol`、`principle-make-operations-idempotent`、`principle-migrate-callers-then-delete-legacy-apis`、`principle-minimize-reader-load`、`principle-model-the-domain`、`principle-never-block-on-the-human`、`principle-outcome-oriented-execution`、`principle-prove-it-works`、`principle-redesign-from-first-principles`、`principle-separate-before-serializing-shared-state`、`principle-sequence-verifiable-units`、`principle-subtract-before-you-add`、`principle-test-behavior-not-implementation`。

### 2.2 需改写（22 个，首段带 `references/qoder-adapter.md`）

其中 11 个有 `qoder/pstack/` 覆盖文件（poteto-mode、setup-pstack、arena、interrogate、swarm、how、no-comments、recall、automate-me、show-me-your-work、poteto-help）；其余 11 个只经生成器通用改写 + 插入适配器提示。

| skill | 耦合点 | 处置 |
| --- | --- | --- |
| poteto-mode | 子代理章节、模型 slug、`pstack-models.mdc`、`/deslop`、`cursor-team-kit`、`control-*`、Custom Modes、`generalPurpose` | 覆盖 `qoder/pstack/skills/poteto-mode/SKILL.md`：Subagents 段改 `Agent` + `poteto-agent`/`comment-sicko`（`model: inherit`）、`agents.overrides`、`Explore`、`isolation: "worktree"`；`/effort` 说明；`unslop` 替代 `/deslop`；任务清单用 `TaskCreate` |
| setup-pstack | 写 `~/.cursor/rules/pstack-models.mdc`、`AskQuestion`、模型 slug 表、`inherit-parent` | 覆盖：默认 `inherit`；读写 `~/.qoder-cn/settings.json` 的 `agents.overrides`；`AskUserQuestion` 选 effort 档位；旧 `auto`/无效 slug 重置为 `inherit` |
| arena | N 个子代理并行、模型池、`todolist`、`inherit-parent`、`environment` | 覆盖：每 runner 为 `poteto-agent`（`model: inherit`），默认 2 个；`run_in_background` + `isolation: "worktree"`；judge 用 `Explore` 或 `general-purpose` + 不编辑；失败标 `self-judged` |
| interrogate | 4 个 adversary 子代理 | 覆盖：默认 2 个 `poteto-agent`；未提交改动拷进 worktree 或让子代理 `git apply`；findings 在最终消息返回 |
| swarm | N 个 worker、`environment:"cloud"`、`cloud_base_branch`、模型池 | 覆盖：workers 为 `poteto-agent`；同模型 race；`isolation: "worktree"`；Aggregate 重新 spawn fresh worker |
| figure-it-out | 子代理 fan out、`todolist` | 通用改写：`Agent`、`TaskCreate` |
| how | spawn `readonly` `generalPurpose` | 覆盖：`subagent_type: "general-purpose"` 且要求不编辑，之后 `git status` |
| no-comments | spawn `comment-sicko` 子代理 | 覆盖：`Agent` + `subagent_type: "comment-sicko"` |
| recall | `~/.cursor/projects`、`agent-transcripts`、子代理挖历史 | 覆盖：`~/.qoder-cn/projects/<slug>/<uuid>.jsonl`（slug 每 `/` 换 `-`）；`Explore` 并行切片；共享记录用 `general-purpose`（保留 MCP、不编辑） |
| automate-me | `~/.cursor/projects`、`agent-transcripts`、`AskQuestion`、`create-skill`、`.cursor/skills/` | 覆盖：`.qoder/skills/`、`~/.qoder-cn/skills/`、`AskUserQuestion`、Qoder 内置 `create-skill` |
| show-me-your-work | 跨模型 review 子代理、`agent-transcripts` | 覆盖：审计 `~/.qoder-cn/projects/<slug>/`；fresh review 用 `Explore`/`general-purpose`，换模型需 `agents.overrides` 或另开会话 |
| reflect | `.cursor/skills/`、`~/.cursor/skills/` | 通用改写：`.qoder/skills/`、`~/.qoder-cn/skills/` |
| create-verification-skill | 写 `.cursor/skills/verify-<app>/` | 通用改写：`.qoder/skills/verify-<app>/` |
| maintain-verification-skill | `.cursor/skills/verify-`、子代理 | 通用改写 + 覆盖 |
| no-prose | `.cursor/rules/`、`.cursor/skills/`、3-arm eval + judge 模型 | 通用改写：`.qoder/rules/`、`.qoder/skills/`、模型 `inherit` |
| poteto-help | `poteto-agent`、cloud agent、`/loop`、Bugbot、Automations、`cursor-team-kit`、`control-*`、`/deslop`、`create-skill`、Custom Modes、模型表 | 覆盖：Qoder 口径帮助文本；`Qoder 智能体` 替代 Custom Modes；resume protocol 替代 `/loop` |
| create-formal-verification-skill | 子代理/模型措辞 | 通用改写 + 适配器提示 |
| maintain-formal-verification-skill | 子代理/模型措辞 | 通用改写 + 适配器提示 |
| architect | 读适配器提示 | 通用改写 + 自动插入首段 + 内嵌副本 |
| teach | 读适配器提示 | 同上 |
| technical-writing | 读适配器提示 | 同上 |
| principle-type-system-discipline | 读适配器提示 | 同上 |

### 2.3 不可用（1 个）

| skill | 耦合点 | 处置 |
| --- | --- | --- |
| make-bot-ui | `update_state routine`、webhook、sender key、Grok Bot、Routine 面板；Qoder 自动化无 webhook 触发、不能索取密钥 | **跳过**，不生成，记录在 `harness/pstack/qoder-cn/SKIPPED.md` |

## 3. 22 个 playbooks 逐项

| playbook | 耦合点 | 处置 |
| --- | --- | --- |
| authoring-a-skill | `create-skill` | 覆盖：Qoder 内置 `create-skill` |
| autonomous-run | `/loop`、`AskQuestion`、watcher 子代理 | 覆盖：无内置 loop，末尾 `NEXT:` 行；Qoder 自动化；`AskUserQuestion` |
| autopilot-full | `cursor-team-kit`、`/deslop`、`/loop`、cloud agent、`control-*`、验证 swarm | 覆盖：`poteto-agent` 后台 + worktree；`.audit/<slug>.tsv`；`unslop`；Qoder 自动化 hourly；fresh `poteto-agent` 替换卡住者 |
| autopilot-stack | 验证 swarm、owners/verifiers | 通用改写：`Agent` + worktree |
| babysit | Bugbot 线程、`references/bugbot-triage.md` | 通用改写：`review-triage.md`；覆盖 `babysit.md` |
| bug-fix | 模型 slug、子代理、`/loop` | 覆盖：去 reasoning level；`poteto-agent`；resume protocol |
| eval | 模型 slug、`agent-transcripts`、3-arm 子代理 | 覆盖：去模型/供应商；`~/.qoder-cn/projects/<slug>/` |
| feature | 模型 slug、子代理 | 通用改写 |
| hillclimb | 模型 slug、子代理 | 通用改写 |
| investigation | 无 | 原生 |
| multi-phase-plan | 无 | 原生 |
| opening-a-pr | `cursor-team-kit`、`/deslop` | 覆盖：`unslop`；去 team-kit |
| pause-safely | 子代理状态、`resume` | 覆盖：stop any subagents |
| perf-issue | 模型 slug、子代理 | 通用改写 |
| prototype | 无 | 原生 |
| refactoring | 模型 slug、子代理 | 通用改写 |
| runtime-forensics | 子代理解析大产物 | 通用改写 |
| session-pickup | `~/.cursor/projects`、`agent-transcripts` | 覆盖：`~/.qoder-cn/projects/<slug>/` |
| shipping | `/loop`、cloud agent、`cursor-team-kit`、`control-*` | 覆盖：fresh `poteto-agent` verifier；watch-pr 用 `NEXT:` 行 |
| trace-forensics | 子代理解析大产物 | 通用改写 |
| visual-parity | `/loop` | 覆盖：每轮末尾 `NEXT:` 行 |
| worktree-cleanup | `.cursor/worktrees/`、Cursor 应用支持目录 | 覆盖：去掉 Cursor 路径，用 `git worktree` |

## 4. 其他资产

| 资产 | 处置 |
| --- | --- |
| `agents/poteto-agent.md` | 覆盖 `qoder/pstack/agents/poteto-agent.md`：`model: inherit`；读 `~/.qoder-cn/skills/poteto-mode/SKILL.md` 或 `<project>/.qoder/skills/...`；`Agent` call |
| `agents/comment-sicko.md` | 覆盖：`model: inherit`；`run the **why** skill` |
| `automations/benny/**` | 覆盖为 Qoder 自动化 pack：`README.md`、`FOR_AGENTS.md`、`skills/setup-benny/SKILL.md`、两个自动化提示词模板、`configuration.example.yaml`（状态放 `benny-config/`） |
| `docs/guide/**` | 11 页中 7 页覆盖（README、01、02、05、07、09、10），其余随树通用改写 |
| `skills/poteto-mode/scripts/worktree-audit.sh` | 覆盖：transcripts 目录改 `~/.qoder-cn/projects/<slug>`，slug 用 `sed 's#/#-#g'` |
| `skills/poteto-mode/references/review-triage.md` | 从 WorkBuddy 复制，术语对齐 review-bot |
| `plugin.json` | 生成 `.qoder-plugin/plugin.json`（`name/version/description/author/homepage/repository/license/keywords/skills:"./skills/"/agents:"./agents/"`），仅作清单 |
| 适配器副本 | 22 个引用适配器的 skill 各带 `references/qoder-adapter.md`，`SKILL.md` 链接指向副本 |

## 5. 决策清单

| 编号 | 决策点 | 结论 |
| --- | --- | --- |
| D1 | 子代理 | **保留 Qoder 原生子代理**：`Task`→`Agent`，`poteto-agent`/`comment-sicko` 同名自定义子代理，默认 `general-purpose`/`Explore` |
| D2 | 模型配置 | 子代理默认 `model: inherit`；需要覆盖时写 `~/.qoder-cn/settings.json` 的 `agents.overrides.<name>.modelConfig.model`；`Agent` 无 `model` 参数，思考强度用 `/effort` |
| D3 | 只读子代理 | `readonly: true`→`Explore`（轻量模型、只读）；需要会话模型或 MCP 时用 `general-purpose` 并明确不编辑 |
| D4 | cloud/worktree | `environment: "cloud"`→`isolation: "worktree"`；`cloud_base_branch` 去掉，用当前分支 |
| D5 | `/loop` | 改写为续跑协议（`NEXT:` 行）或 Qoder 自动化；桌面无 `/loop` |
| D6 | Bugbot | 改写为普通 PR review 线程 triage（`references/review-triage.md`） |
| D7 | benny / make-bot-ui | benny 保留为 Qoder 自动化模板（无 webhook、不索取密钥）；`make-bot-ui` 跳过 |
| D8 | 对话记录 | `~/.qoder-cn/projects/<slug>/<uuid>.jsonl`，slug 为路径 `/`→`-` |
| D9 | cursor-team-kit | `/deslop`→`unslop`；`control-ui`/`control-cli` 去掉 |
| D10 | Custom Modes | 每次新对话调用 `/poteto-mode`，或保存为 Qoder 智能体 |
| D11 | 安装 | 复制 `skills/` 到 `~/.qoder-cn/skills/`、`agents/` 到 `~/.qoder-cn/agents/`；不走插件安装（会加 `pstack:` 前缀）；`.qoder-plugin/plugin.json` 仅作校验清单 |
| D12 | 适配器分发 | 适配器源在 `pstack/docs/harness/qoder-cn.md`，生成器内嵌到 22 个 skill 的 `references/qoder-adapter.md` |
| D13 | poteto-mode 字段 | 保留 `disable-model-invocation: true`，删 `icon`/`color` |
| D14 | 生成器扫描 | `QD_TERMS` 覆盖 Cursor 专属术语/路径/子代理参数；生成物残留即 FAIL；`scripts/` 与 `assets/` 不扫 |

## 6. 未验证项

- Qoder 国际版（配置根预期 `~/.qoder`、CLI `qoder`）：本机未安装，未实测；生成器只产出 `qoder-cn` 一棵树。
- 桌面端运行时是否读取 `agents.overrides`：CLI 文档确认，桌面端为推断。
- 插件安装后的 `pstack:` 前缀与 `plugin:pstack:subagent:*` 资源 ID：来自应用内资源探测，未实际安装验证。
- `Explore` 的轻量模型对只读审查质量的影响：已在需要会话模型的场景改用 `general-purpose`。
- Qoder 自动化能否稳定驱动 resume protocol / benny 模板：需人工按试用清单验证。
