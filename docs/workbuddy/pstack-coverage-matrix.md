# pstack → WorkBuddy 迁移覆盖清单与兼容性矩阵

上游基线：`pstack` v0.15.51（本仓库 `main` HEAD `37a77f7`，`pstack/` 目录 commit `0a7e681`）。
本文件是**只读勘察结论**，不含实现。生成树命名为 `harness/pstack/workbuddy-ai`、`harness/pstack/workbuddy-cn`，适配器文档为 `pstack/docs/harness/workbuddy-ai.md`、`pstack/docs/harness/workbuddy-cn.md`。

## 0. 两个目标环境（实测）

| 项 | 国际版 | 国内版 |
| --- | --- | --- |
| 应用 | `/Applications/WorkBuddy AI.app` 5.12.5，`com.workbuddy.workbuddy-ai` | `/Applications/WorkBuddy.app` 5.13.2，`com.tencent.workbuddy.mac` |
| 配置根 | `~/.workbuddy-ai` | `~/.workbuddy` |
| endpoint | `https://www.workbuddy.ai` | `https://www.workbuddy.cn` |
| 插件清单 | `.codebuddy-plugin/plugin.json`（`skills` 为路径数组） | 同左 |
| 插件缓存 | `~/.workbuddy-ai/plugins/cache/<market>/<plugin>/<ver>` | `~/.workbuddy/plugins/cache/<market>/<plugin>/<ver>` |
| 用户 skill | `~/.workbuddy-ai/skills/<name>/SKILL.md`（目录存在，当前仅 2 个迁移标记 json） | `~/.workbuddy/skills/<name>/SKILL.md`（`.skill-list-cache.json` 实证，`source: userSettings`） |
| 会话记录 | `~/.workbuddy-ai/projects/<slug>/<uuid>.jsonl` | `~/.workbuddy/projects/<slug>/<uuid>.jsonl` |
| 模型池 | 32 个（`auto` 默认，`max-model`，hy4*，deepseek-v4.1-flash(-sg)，qwen4-max，gpt-5.6/6.*，grok-4.7，gemini-3.8/4.*，glm-5.3/5.4，kimi-k3*，minimax-m3.1/m4，step-5） | 21 个（`fast-model`/`balanced-model`/`deep-model` + hy4*，deepseek-v4.1-flash/v4-pro，glm-5.2/5.3/5.4，space-bunny，minimax-m3.1/m4，kimi-k2.8/k3/k3.1，step-5，mimo-v2.6-pro）+ 3 个本地自定义模型 |
| 共同模型 | hy4std、hy4flash(-free)、deepseek-v4.1-flash、minimax-m4、minimax-m3.1-flash、glm-5.4/5.3/5.3-flash、kimi-k3.1-pro、step-5（11 个） | 同左 |
| 两端都没有 | 任何 `claude-*`；国际版无 gpt/gemini/grok 之外的国产独有项（国内版无 gpt/gemini/grok） | 同左 |
| 工具 | 60 个（含 `Agent`、`Skill`、`AskUserQuestion`、`TaskCreate/Get/Update/List`、`EnterWorktree/LeaveWorktree`、`CronCreate/Delete/List`、`LSP`、`NotebookEdit`、`REPL`、`Workflow`、`Monitor`） | 40 个（含 `Agent`、`Skill`、`AskUserQuestion`、`TaskCreate/Get/Update/List`；无 `EnterWorktree`、`Cron*`、`LSP`、`NotebookEdit`、`Workflow`、`Monitor`、`REPL`） |
| 两端都没有 | `Task`（子代理工具）、`TodoWrite`、`AskQuestion`、Bugbot、Cursor Automations（`update_state`/routine webhook/`SendToUser`）、`/loop`、Cursor cloud agents、Custom Modes、cursor-team-kit | 同左 |
| 官方文档 | 有 Overview / Skills / Model-Configuration / Automation / Expert-Center / Connector / System-Settings；**无** Plugins 页、无 Worktree 页 | 有 Overview / Plugins / Skills-Market / Model（快速-均衡-极致）/ Automation / Worktree-Task / CloudAgent / Permission-Modes；无英文 Auto 模式 |
| 定时任务 | 本地 Automation（Run once / Recurring / Interval，Test Run，需开机不休眠） | 定时任务（本地/项目/云端，企微推送，立即运行，运行记录） |
| 连接器市场 | 40 个（slack-mcp、github、notion、linear-mcp、google-drive、wecom、feishu、dingtalk、tmeet、kdocs…） | 852 个（tencent-docs、tmeet、wecom、feishu、dingtalk、github、notion、tapd、cnb-api、ima-mcp…；未见 slack-mcp） |

两端 app 二进制都出现 `.agents/skills/`、`.codebuddy/skills/`、`.codebuddy/rules/`、`.workbuddy-ai/skills/`、`.workbuddy/skills/`、`.workbuddy/automations/`，但两端文档都没有说明**项目级 skill 目录**与**用户级 rules 目录**的加载规则。→ 本次迁移不依赖项目级 skill 目录，也不写任何 rules 文件。

## 1. 平台能力映射矩阵

| # | pstack 依赖（Cursor） | 国际版 | 国内版 | 处置 |
| --- | --- | --- | --- | --- |
| P1 | `Task` 派生子代理 | 无 `Task`（有 `Agent`） | 无 `Task`（有 `Agent`） | **按约束 2 禁用子代理**，统一改为「单 Agent、多对话筛选」 |
| P2 | `subagent_type: generalPurpose/readonly`、`model`、`environment:"cloud"`、`cloud_base_branch`、`run_in_background`、`resume`、`file_attachments` | 无子代理参数 | 无子代理参数 | 同上，改为任务卡 + 多对话 + 本地 `git worktree`（用 Bash，两端一致，规避国际版有 `EnterWorktree` 国内版没有） |
| P3 | `AskQuestion` | 原生 `AskUserQuestion` | 原生 `AskUserQuestion` | 自动映射（术语替换），无需决策 |
| P4 | `TodoWrite` / todolist | 原生 `TaskCreate`/`TaskUpdate`/`TaskList` | 同左 | 自动映射为任务清单工具，无需决策 |
| P5 | `Grep`/`Glob`/`Read`/`Edit`/`Bash` | 原生 | 原生 | 原生支持 |
| P6 | 模型 slug（`claude-opus-5-5-*`、`gemini-4-neon-*`、`claude-fable-*`） | 池中不存在任何 claude/gemini | 同左 | **默认值改为 `session`（由当前会话模型自行决定）**；`setup-pstack` 仅做显式覆盖 |
| P7 | `~/.cursor/rules/pstack-models.mdc`（`alwaysApply: true`） | 无用户级 rules 加载机制 | 无用户级 rules 加载机制 | 改为两端一致的配置文件（见 D2），默认不写文件 |
| P8 | `~/.cursor/projects/<slug>/agent-transcripts/<uuid>/<uuid>.jsonl` | `<config>/projects/<slug>/<uuid>.jsonl` | 同左（根不同） | 可映射，但 jsonl 结构不同，解析逻辑需改写（见 D10） |
| P9 | `/loop`（会话内循环唤醒） | 无（有 `CronCreate/List` 但属会话内调度，且国内版 cli 无） | 无 | **不可用**，需改写为手动续跑协议或跳过（见 D6） |
| P10 | Bugbot（PR 自动 review 机器人） | 无 | 无 | **不可用**，改写为通用 PR review 线程 triage 或跳过（见 D7） |
| P11 | Cursor Automations（`update_state`、`api2.cursor.sh/automations/webhook`、`SendToUser`、`Routine` 面板） | 无 routine/webhook/secret 交互 | 无 | **不可用**，benny 降级为定时任务提示词模板或仅文档（见 D8） |
| P12 | `make-bot-ui`（webhook routine + sender key + Tailscale） | 无 | 无 | **不可用**（见 D8/D11） |
| P13 | cloud agents / `environment:"cloud"` | 无（有 CloudAgent 文档页但不在 cli 工具面） | 有 CloudAgent 文档页，但无对应工具面 | **不可用**，改写为本地多对话 + `git worktree` |
| P14 | Worktree | 工具 `EnterWorktree`/`LeaveWorktree` 在 cli 列表，无文档页 | 文档有 Worktree Task（`~/WorkBuddy/Worktrees`），cli 无工具 | 统一用 `git worktree` 命令，两端行为一致 |
| P15 | `create-skill`（Cursor 内置） | 内置 `workbuddy-builtin/skill-skill-creator` | 内置 `workbuddy-builtin/skill-skill-creator` | 可映射到 `skill-creator` |
| P16 | `cursor-team-kit` 的 `/deslop`、`control-cli`、`control-ui` | 无该插件 | 无该插件 | `/deslop` → pstack 自带 `unslop`；`control-cli`/`control-ui` → 跳过（见 D11） |
| P17 | Custom Modes（Option+Enter） | 无 | 无 | 跳过，改为每次新对话显式调用 `poteto-mode` |
| P18 | skill 斜杠路由 `/name` | 支持：输入框输入 `/` 选已安装 skill，或直接输入 `/poteto-mode`（用户确认） | 同左 | 保留 `/name` 写法；仅 `/loop`、`/deslop`、`/create-skill` 等非 skill 命令按适配器改写 |
| P19 | `poteto-mode` 的 `disable-model-invocation: true`、`icon`、`color` | 有 `model_invocation_to_override_migration.json` 暗示支持禁用模型调用 | 有 `skillOverrides` 与同名迁移文件 | 保留 `disable-model-invocation`，移除 `icon`/`color`（见 D13） |
| P20 | 连接器依赖 | pstack 未硬依赖具体连接器 | 同左 | 无影响；benny 若保留需 GitHub 连接器（两端市场都有 `github`） |

## 2. 60 个 skills 逐项

### 2.1 原生可用（39 个，两端无需改写，仅做术语/链接校验）

| skill | 国际版 | 国内版 | 处置 |
| --- | --- | --- | --- |
| architect | 原生 | 原生 | 直接生成 |
| benchmark-checklist | 原生 | 原生 | 直接生成 |
| blast-radius | 原生 | 原生 | 直接生成 |
| bro | 原生 | 原生 | 直接生成 |
| correct | 原生 | 原生 | 直接生成 |
| create-formal-verification-skill | 原生 | 原生 | 直接生成 |
| ketchup-video | 原生 | 原生 | 直接生成 |
| maintain-formal-verification-skill | 原生 | 原生 | 直接生成 |
| in-your-own-words | 原生 | 原生 | 直接生成 |
| reframe | 原生 | 原生 | 直接生成 |
| sharpen | 原生 | 原生 | 直接生成 |
| statechart | 原生 | 原生 | 直接生成（脚本里的 `readonly`/`environment` 是代码关键字，生成器需排除 `scripts/` 误报） |
| tdd | 原生 | 原生 | 直接生成 |
| teach | 原生 | 原生 | 直接生成 |
| technical-writing | 原生 | 原生 | 直接生成 |
| typescript-best-practices | 原生 | 原生 | 直接生成（`readonly __brand` 为 TS 关键字，排除误报） |
| unslop | 原生 | 原生 | 直接生成 |
| why | 原生 | 原生 | 直接生成 |
| principle-attack-the-premise | 原生 | 原生 | 直接生成 |
| principle-boundary-discipline | 原生 | 原生 | 直接生成 |
| principle-encode-lessons-in-structure | 原生 | 原生 | 直接生成 |
| principle-exhaust-the-design-space | 原生 | 原生 | 直接生成 |
| principle-experience-first | 原生 | 原生 | 直接生成 |
| principle-explain-the-number | 原生 | 原生 | 直接生成 |
| principle-fix-root-causes | 原生 | 原生 | 直接生成 |
| principle-foundational-thinking | 原生 | 原生 | 直接生成 |
| principle-laziness-protocol | 原生 | 原生 | 直接生成 |
| principle-make-operations-idempotent | 原生 | 原生 | 直接生成 |
| principle-migrate-callers-then-delete-legacy-apis | 原生 | 原生 | 直接生成 |
| principle-minimize-reader-load | 原生 | 原生 | 直接生成 |
| principle-model-the-domain | 原生 | 原生 | 直接生成 |
| principle-never-block-on-the-human | 原生 | 原生 | 直接生成 |
| principle-outcome-oriented-execution | 原生 | 原生 | 直接生成 |
| principle-prove-it-works | 原生 | 原生 | 直接生成 |
| principle-redesign-from-first-principles | 原生 | 原生 | 直接生成 |
| principle-separate-before-serializing-shared-state | 原生 | 原生 | 直接生成 |
| principle-sequence-verifiable-units | 原生 | 原生 | 直接生成 |
| principle-subtract-before-you-add | 原生 | 原生 | 直接生成 |
| principle-test-behavior-not-implementation | 原生 | 原生 | 直接生成 |
| principle-type-system-discipline | 原生 | 原生 | 直接生成 |

### 2.2 需改写（21 个）

| skill | 耦合点 | 国际版 | 国内版 | 处置 |
| --- | --- | --- | --- | --- |
| poteto-mode | 子代理章节、`worker.md`、`poteto-agent`、模型 slug、`pstack-models.mdc`、`/deslop`、`cursor-team-kit`、`control-ui`、Custom Modes、`generalPurpose` | 可映射 | 可映射 | 重写 Subagents → 「多对话筛选协议」；模型表改 `session`；删除 cursor-team-kit/control 引用；`/deslop`→`unslop` |
| setup-pstack | 写 `~/.cursor/rules/pstack-models.mdc`、`AskQuestion`、模型 slug 表、`inherit-parent`、旧版 slug 迁移、`generalPurpose` | 可映射 | 可映射 | 默认 `session`；写两端一致配置文件（D2）；`AskQuestion`→`AskUserQuestion`；删除具体 slug 表，改为读取会话模型列表让用户选 |
| arena | N 个子代理并行、`generalPurpose`、`run_in_background`、模型池（`arena runners`/`cross-judge pool`）、`todolist`、`inherit-parent` | 可映射 | 可映射 | 改为：主对话出 N 张候选任务卡 + rubric → 用户开 N 个对话（可各选不同模型）→ 主对话按 rubric 评分合并 |
| interrogate | 4 个 adversary 子代理（`generalPurpose`） | 可映射 | 可映射 | 改为 4 张「攻击者角色卡」，用户开 4 个对话或 1 个对话内串行扮演 4 角色后由主对话汇总 |
| swarm | N 个 worker 子代理、`environment:"cloud"`、`cloud_base_branch`、`subagent_type`、`run_in_background`、模型池、`todolist` | 可映射 | 可映射 | 改为：任务卡 + `git worktree` 隔离 + 多对话产出 + 主对话按 rubric 合并；去掉 cloud 语义 |
| figure-it-out | 子代理 fan out、`todolist` | 可映射 | 可映射 | 改为多对话探索 + 主对话收敛 |
| how | spawn `readonly` `generalPurpose`、`subagent_type` | 可映射 | 可映射 | 改为「开一个只读对话」的指令 + 主对话汇总 |
| no-comments | spawn `comment-sicko` 子代理 | 可映射 | 可映射 | `comment-sicko` 改为 `references/comment-reviewer.md` 角色卡，单对话内执行或开独立对话复核 |
| recall | `~/.cursor/projects`、`agent-transcripts`、子代理挖历史 | 可映射 | 可映射 | 路径改为 `<config>/projects/<slug>/*.jsonl`（两端探测）；多对话改为「分片任务卡」；解析逻辑改写为 grep/jsonl 读取 |
| automate-me | `~/.cursor/projects`、`agent-transcripts`、多子代理切片、`AskQuestion`、`create-skill`、`.cursor/skills/`、`~/.cursor/skills/` | 可映射 | 可映射 | 路径映射 + 分片任务卡 + `AskUserQuestion` + `skill-creator` |
| show-me-your-work | 跨模型 review 子代理、`agent-transcripts` | 可映射 | 可映射 | 改为「开第二个对话（可选不同会话模型）做 review」+ 主对话合并 |
| reflect | `.cursor/skills/`、`~/.cursor/skills/` | 可映射 | 可映射 | 路径改为 `<config>/skills/`（国际 `~/.workbuddy-ai/skills`，国内 `~/.workbuddy/skills`） |
| create-verification-skill | 写入 `.cursor/skills/verify-<app>/` | 可映射 | 可映射 | 改为 `<config>/skills/verify-<app>/` |
| maintain-verification-skill | `.cursor/skills/verify-`、子代理 | 可映射 | 可映射 | 路径映射 + 多对话改写 |
| no-prose | `.cursor/rules/`、`.cursor/skills/`、3-arm eval + judge 模型 | 可映射 | 可映射 | 路径映射；judge 模型改 `session` 或用户显式指定 |
| poteto-help | `poteto-agent`、cloud agent、`/loop`、Bugbot、Automations、`cursor-team-kit`、`control-cli`、`control-ui`、`/deslop`、`create-skill`、Custom Modes、模型表、子代理 | 可映射 | 可映射 | 重写帮助文本：去掉 Cursor 专属项，加「WorkBuddy 里怎么做」对照表 |
| principle-build-the-lever | description 提到「a skill your subagents follow」 | 可映射 | 可映射 | 措辞改为「a skill later conversations follow」 |
| principle-guard-the-context-window | description 提到「Route bulk to subagents」 | 可映射 | 可映射 | 改为「Route bulk to a separate conversation」 |
| ketchup | 提到「subagent results」 | 可映射 | 可映射 | 改为「results from other conversations」 |
| typescript-best-practices | 误报（`readonly __brand`） | 原生 | 原生 | 直接生成，生成器排除误报 |
| statechart | 误报（脚本内 `readonly`/`environment`） | 原生 | 原生 | 直接生成，生成器只扫描 `SKILL.md`/`references/`/`playbooks/` 与 `.md` 文件 |

（上表 21 行 = 19 个真实改写 + 2 个误报；`make-bot-ui` 单独列在 2.3。）

### 2.3 不可用 / 待决策（1 个）

| skill | 耦合点 | 国际版 | 国内版 | 处置 |
| --- | --- | --- | --- | --- |
| make-bot-ui | 依赖 `update_state routine`、`api2.cursor.sh/automations/webhook`、sender key、Grok Bot、Routine 面板 | 不可用 | 不可用 | 推荐跳过（两端树不生成，记录到 `SKIPPED.md`）；备选：改写成「本地 HTTP 服务 + 定时任务轮询」但语义已偏离（见 D8） |

## 3. 22 个 playbooks 逐项

| playbook | 耦合点 | 国际版 | 国内版 | 处置 |
| --- | --- | --- | --- | --- |
| authoring-a-skill | `create-skill` | 可映射 | 可映射 | 改 `skill-creator` |
| autonomous-run | `/loop`、`AskQuestion`、watcher 子代理 | 可映射（无 /loop） | 可映射（无 /loop） | 改为手动续跑协议 + `AskUserQuestion` + 主对话自检 |
| autopilot-full | `cursor-team-kit`、`/deslop`、`/loop`、cloud agent、`control-cli`/`control-ui`、验证 swarm 子代理 | 可映射 | 可映射 | 去 cursor-team-kit/cloud；`/deslop`→`unslop`；swarm→多对话；`/loop`→续跑协议 |
| autopilot-stack | 验证 swarm、owners/verifiers 子代理 | 可映射 | 可映射 | 多对话筛选 |
| babysit | Bugbot 线程、`references/bugbot-triage.md` | 不可原生 | 不可原生 | 改写为通用 PR review 线程 triage（D7）或跳过 |
| bug-fix | 模型 slug、子代理、`/loop` | 可映射 | 可映射 | 模型→`session`；子代理→多对话；`/loop`→续跑协议 |
| eval | 模型 slug、`agent-transcripts`、3-arm 子代理 | 可映射 | 可映射 | 路径映射 + 多对话 + judge 模型 `session` |
| feature | 模型 slug、子代理 | 可映射 | 可映射 | 同上 |
| hillclimb | 模型 slug、子代理 | 可映射 | 可映射 | 同上 |
| investigation | 无 | 原生 | 原生 | 直接生成 |
| multi-phase-plan | 无 | 原生 | 原生 | 直接生成 |
| opening-a-pr | `cursor-team-kit`、`/deslop` | 可映射 | 可映射 | `/deslop`→`unslop`；去 team-kit |
| pause-safely | 子代理状态、`resume`、`agent-transcripts` | 可映射 | 可映射 | 路径映射；续跑改为「新对话 + 交接文件」 |
| perf-issue | 模型 slug、子代理 | 可映射 | 可映射 | 模型→`session`；多对话 |
| prototype | 无 | 原生 | 原生 | 直接生成 |
| refactoring | 模型 slug、子代理 | 可映射 | 可映射 | 同上 |
| runtime-forensics | 子代理解析大产物 | 可映射 | 可映射 | 改为「开独立对话解析，回传摘要」 |
| session-pickup | `~/.cursor/projects`、`agent-transcripts`、子代理 | 可映射 | 可映射 | 路径映射 + 多对话 |
| shipping | `/loop`、cloud agent、`cursor-team-kit`、`control-*`、验证 swarm | 可映射 | 可映射 | 同 autopilot-full |
| trace-forensics | 子代理解析大产物 | 可映射 | 可映射 | 同 runtime-forensics |
| visual-parity | `/loop` | 可映射 | 可映射 | 续跑协议 |
| worktree-cleanup | `.cursor/worktrees/`、子代理 fan-out、后台任务 | 可映射 | 可映射 | 路径改为 `git worktree list` 实际路径；多对话读 transcript；去掉后台子代理 |

## 4. 其他资产

| 资产 | 数量/内容 | 国际版 | 国内版 | 处置 |
| --- | --- | --- | --- | --- |
| `agents/poteto-agent.md` | Cursor 子代理定义（`model: claude-opus-5-5-xhigh-fast`、`is_background: true`、`~/.cursor/plugins/`） | 不可用（按约束 2 不用子代理） | 不可用 | 改写为 `poteto-mode/references/worker-persona.md`，不写入 plugin.json 的 `agents`（D18） |
| `agents/comment-sicko.md` | Cursor 子代理定义 | 不可用 | 不可用 | 改写为 `no-comments/references/comment-reviewer.md` |
| `automations/benny/**` | 12 文件：README、FOR_AGENTS、2 个 skill（setup-benny、triage-issue-reports、reproduce-and-fix-issues + references）、templates（configuration.example.yaml、两个 automation prompt） | 不可原生（无 routine/webhook/`update_state`/`SendToUser`） | 同左 | 降级为 WorkBuddy 定时任务模板（D8）；独立放 `harness/pstack/workbuddy-*/automations/benny/`，不进 skills |
| `plugin.json` / `.cursor-plugin/plugin.json` | `skills: "./skills/"`、`agents: "./agents/"` | 可映射 | 可映射 | 生成 `.codebuddy-plugin/plugin.json`，`skills` 展开为 59 个目录数组（去掉 make-bot-ui 后） |
| `docs/guide/**` | 10 页 + images | 可映射（需替换平台段） | 可映射 | 随树生成，Cursor 专属段落加适配器提示（D16） |
| `docs/harness/claude-code.md` | 适配器模板 | 参考 | 参考 | 新增 `workbuddy-ai.md`、`workbuddy-cn.md` |
| `skills/poteto-mode/scripts/watch-pr/**` | 含 Bugbot/Automations 字面量 | 脚本可跑，语义失效 | 同左 | 保留脚本（非提示词），生成器不扫 `scripts/`；文档标注 Bugbot 相关路径不可用 |
| `skills/statechart/scripts/**` | `readonly`/`environment` 为代码关键字 | 原生 | 原生 | 生成器排除 |
| `skills/poteto-mode/scripts/worktree-audit.sh` | 扫描 `.cursor/worktrees/` | 可映射 | 可映射 | 改为 `git worktree list` 输出为准（已是），文档说明 |
| `assets/logo.png` | 图标 | 原生 | 原生 | 复制 |

## 5. 待决策清单（汇总）

| 编号 | 决策点 | 推荐 | 不选的后果 |
| --- | --- | --- | --- |
| D1 | 单 Agent 多对话的载体 | 主对话输出任务卡 + 统一 rubric；用户开新对话产出 `candidates/<slug>.md`；结果落 `pstack-runs/<date>-<slug>/` | 不落盘则无法复用筛选标准、无法审计 |
| D2 | 模型配置载体 | 默认不写文件、值为 `session`；显式覆盖写项目级 `.workbuddy/pstack-models.json`（两端一致），可选写用户级 `<config>/pstack-models.json` | 全局 rules 语义无法还原，跨项目覆盖需重新配置 |
| D3 | setup-pstack 模型表 | 删除具体 slug，改为运行时列出当前会话可用模型让用户选；旧 slug 迁移改为提示重置 | 需要维护两端模型池差异 |
| D4 | todolist | `TaskCreate`/`TaskUpdate`/`TaskList` | 若改回复内列表，任务状态不可追踪 |
| D5 | `/loop` | 改写为续跑协议：每轮末尾输出 `NEXT:` 指令，用户发「继续」或建定时任务 | 跳过则 autonomous-run / visual-parity / bug-fix 少一个收尾动作 |
| D6 | Bugbot / babysit | 改写为通用 PR review 线程 triage（`gh`/GitHub 连接器） | 跳过则 babysit playbook 整体不可用 |
| D7 | benny + make-bot-ui | benny 降级为定时任务提示词模板（无 webhook/secret）；make-bot-ui 跳过并在 `SKIPPED.md` 记录 | 全部跳过则 benny 12 文件仅作文档 |
| D8 | cloud/worktree/resume | 统一用 `git worktree`（Bash）+ 多对话 + 交接文件 | 依赖国际版 `EnterWorktree` 会导致国内版不可用 |
| D9 | agent-transcripts | 映射到 `<config>/projects/<slug>/*.jsonl`，skill 内两端探测 | recall/eval/session-pickup 需人工读日志 |
| D10 | cursor-team-kit | `/deslop`→`unslop`；`control-cli`/`control-ui` 跳过 | 保留引用会指向不存在的命令 |
| D11 | Custom Modes | 跳过，文档写「每次新对话显式调用 poteto-mode」 | — |
| D12 | skill 触发写法 | 保留 `/name` 斜杠调用（WorkBuddy 支持 `/` 调用已安装 skill，用户确认）；适配器与指南同时给出 `/` 菜单和自然语言点名两种写法 | — |
| D13 | poteto-mode 前端字段 | 保留 `disable-model-invocation`，移除 `icon`/`color` | 保留未知字段可能被校验器拒绝 |
| D14 | 交付形态 | 两端各生成一个目录（59 skills + docs + benny），**安装方式只有复制 `skills/` 到 `<config>/skills/`**；`.codebuddy-plugin/plugin.json` 仅作清单供校验脚本核对 | 无插件市场入口；用户需手动复制目录 |
| D15 | 项目级 skill 目录 | 不依赖，全部走用户级/插件级；文档列为待实测 | 若依赖未验证目录，行为不可预测 |
| D16 | docs/guide | 随树生成，Cursor 段落插入适配器提示，不整页重写 | 整页重写会与上游漂移 |
| D17 | agents/ 目录 | 不生成 `agents/`，改为 `references/` 角色卡 | 保留 `agents` 字段等于仍依赖子代理 |
| D18 | 生成器术语扫描范围 | 扫 `*.md`（skills/agents/playbooks/docs/guide/README）+ 跳过 `scripts/`、`assets/`；新增 WorkBuddy 术语集与「未映射即失败」 | 扫描过宽会产生代码关键字误报 |
| D19 | 校验器 ajv 依赖 | 在仓库根加临时 `package.json` 或把 ajv 装到 `scripts/node_modules`；不改 pstack | 无法跑 `validate-plugins.mjs`，manifest 版本一致性只能人工核对 |

## 6. 决策结果（2026-12-20 确认）

| 编号 | 结论 |
| --- | --- |
| D1 | 多对话产物落盘到项目目录 `pstack-runs/<YYYY-MM-DD>-<slug>/`（`candidates/`、`decision.md`） |
| D2 | 模型默认按会话手动选择（`session`）；`.workbuddy/pstack-models.json` 只是 pstack skill 读取的约定文件，WorkBuddy 本身不读它；仅在用户要求覆盖时由 `setup-pstack` 写入 |
| D3 | 删除具体 slug 表；`setup-pstack` 列出当前会话模型选择器里的模型让用户选 |
| D4 | todolist → `TaskCreate`/`TaskUpdate`/`TaskList` |
| D5 | `/loop` 保留并改写为续跑协议（`NEXT:` 行） |
| D6 | Bugbot 保留并改写为通用 PR review 线程 triage（`references/review-triage.md`） |
| D7 | benny 保留并降级为定时任务提示词模板 + `benny-config/state.json`；`make-bot-ui` 跳过并在 `SKIPPED.md` 记录 |
| D8 | cloud/worktree/resume 统一改写为本地 `git worktree` + 多对话 + 交接文件 |
| D9 | `agent-transcripts` 映射为 `<config>/projects/<slug>/*.jsonl` |
| D10 | `/deslop`→`unslop`；`control-ui`/`control-cli` 去掉 |
| D11 | Custom Modes 跳过，改为显式调用 `poteto-mode` |
| D12 | 保留 `/name` 斜杠调用（WorkBuddy 支持 `/` 调用已安装 skill，用户确认），生成器不再剥离 skill 名前的 `/` |
| D13 | 保留 `disable-model-invocation`，移除 `icon`/`color` |
| D14 | 两端都不支持插件（用户确认）：唯一安装方式是复制 `skills/` 到 `<config>/skills/`；`.codebuddy-plugin/plugin.json` 只作机器可读清单供校验 |
| D15 | 不依赖项目级 skill 目录，文档列为待实测 |
| D16 | guide 随树生成并做定点改写，不整页重写 |
| D17 | 不生成 `agents/`，改为两份 references 角色卡 |
| D18 | 生成器扫描 `*.md`，跳过 `scripts/`、`assets/`；残留术语或子代理调用直接 FAIL |
| D19 | 在 `scripts/` 下安装 ajv/ajv-formats（`scripts/package.json`），并扩展校验覆盖两端 `.codebuddy-plugin/plugin.json` |
