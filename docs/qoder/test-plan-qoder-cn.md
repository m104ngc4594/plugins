# Qoder CN 测试方案（Qoder CN 0.6.11 桌面端）

被测产物：`harness/pstack/qoder-cn/`（59 个 skill、2 个子代理、`.qoder-plugin/plugin.json` 清单；适配器源文件 `pstack/docs/harness/qoder-cn.md`，内嵌到 22 个 skill 的 `references/qoder-adapter.md`）。
配置根：`~/.qoder-cn`。本方案只在 `~/.qoder-cn/skills/` 与 `~/.qoder-cn/agents/` 新增文件（当前本机两者均不存在），不动 `settings.json`（除非第 3 节手动测试 `agents.overrides`）。

## 0. 前置检查（无需安装）

```bash
cd /Users/zhoupeng/dev/plugins
node scripts/generate-pstack-harness-trees.mjs --check
node scripts/validate-plugins.mjs
```

验收：两条命令都退出 0（输出 `harness/pstack is up to date.` 与 `All plugins validated successfully.`）。

## 1. 安装

Qoder 支持插件，但插件安装会给技能与子代理加 `pstack:` 前缀（`/pstack:poteto-mode`、`plugin:pstack:subagent:poteto-agent`），因此主路线是复制到用户级目录，保持原名：

```bash
cd /Users/zhoupeng/dev/plugins
mkdir -p ~/.qoder-cn/skills ~/.qoder-cn/agents
cp -R harness/pstack/qoder-cn/skills/* ~/.qoder-cn/skills/
cp -R harness/pstack/qoder-cn/agents/* ~/.qoder-cn/agents/
ls ~/.qoder-cn/skills | wc -l
ls ~/.qoder-cn/agents
```

验收：
- `~/.qoder-cn/skills` 下 59 个目录，无 `make-bot-ui`。
- `~/.qoder-cn/agents` 下 `poteto-agent.md`、`comment-sicko.md`，frontmatter 含 `name`、`description`、`model: inherit`。
- 22 个 skill 目录下都有 `references/qoder-adapter.md`（如 `~/.qoder-cn/skills/how/references/qoder-adapter.md`），内容与 `harness/pstack/qoder-cn/docs/harness/qoder-cn.md` 一致；`SKILL.md` 写的是 `references/qoder-adapter.md`，不出现 `../../docs/harness/`。
- `~/.qoder-cn/docs/harness/` 即使不存在也不影响任何 skill（只复制 `skills/` 与 `agents/` 时的真实状态）。
- 重启 Qoder CN 桌面端。

## 2. skill 发现与调用

1. 新开对话，输入 `/poteto-mode 分析这个仓库的测试结构`（也可用自然语言点名）。
2. 观察输入 `/` 时菜单是否列出已安装的 pstack skill；`poteto-mode` 是否加载并按其协议执行。
3. 调用 `/how`、`/arena` 等已安装 skill。

验收：
- `/poteto-mode` 直接调用成功，**不带** `pstack:` 前缀。
- `poteto-mode` 的 `disable-model-invocation: true` 生效（不在模型可自动调用的技能列表中），但用户可手动 `/poteto-mode` 调用。
- `how` 的 `SKILL.md` 首段 `references/qoder-adapter.md` 可读，不报 `docs/harness/qoder-cn.md` 缺失。
- `poteto-help` 里不再有指向 `../../docs/guide/*.md` 或 `../../README.md` 的失效链接。
- 子代理在 `Agent` 工具里可选：`poteto-agent`、`comment-sicko`，以及内置 `general-purpose`、`Explore`、`Plan`。

## 3. 模型与子代理行为

1. 不写任何配置，调用 `setup-pstack`：应说明默认 `inherit`、不改文件。
2. 手动在 `~/.qoder-cn/settings.json` 加 `agents.overrides`（示例见适配器文档）：

```json
{
  "agents": {
    "overrides": {
      "poteto-agent": { "modelConfig": { "model": "Qwen3.8-Max" } },
      "comment-sicko": { "modelConfig": { "model": "inherit" } }
    }
  }
}
```

3. 调用 `setup-pstack`，确认它读该文件、只写 `agents.overrides`、保留其他 key；把 `poteto-agent` 的 model 改成不存在的 slug（如 `claude-opus-5-5-xhigh-fast`），确认被重置为 `inherit`。
4. 检查 `Agent` 工具调用：无 `model` 字段；需要换模型时通过 `subagent_type` 或 `agents.overrides`；思考强度用 `/effort`（会话级）。

验收：
- 默认全部 `inherit`；产物不含 `claude-*`、`gemini-*`、`grok-*`、`gpt-*`。
- `setup-pstack` 使用 `AskUserQuestion` 给出 `large — xhigh effort` / `medium — high effort` / `small — medium effort` 三档，而不是模型 slug 表。
- `agents.overrides` 是否被桌面端运行时读取：若覆盖后子代理模型未变，记录为待确认项（CLI 文档确认、桌面端为推断）。

## 4. 子代理流程

1. 在测试仓库调用 `arena`，给可评分任务。
2. 确认主对话通过 `Agent` 并行 spawn 2 个 `poteto-agent`（`run_in_background: true`，编辑时 `isolation: "worktree"`），judge 用 `Explore` 或 `general-purpose`（不编辑）。
3. 调用 `swarm`：workers 为 `poteto-agent`，编辑用 `isolation: "worktree"`，同模型 race；Aggregate 重新 spawn fresh worker。
4. 调用 `interrogate`：默认 2 个 `poteto-agent` adversary；未提交改动拷进 worktree 或让子代理 `git apply`。
5. 调用 `how`：`subagent_type: "general-purpose"` 且不编辑文件，之后 `git status` 干净。
6. 调用 `no-comments`：`Agent` + `subagent_type: "comment-sicko"`。

验收：
- 工具名是 `Agent`，不是 `Task`。
- 没有 `subagent_type: generalPurpose`（应为 `"general-purpose"`）或 `environment: "cloud"` 残留。
- 只读审查用 `Explore`；需要会话模型或 MCP 的只读任务用 `general-purpose` + 不编辑。
- `worktree` 子代理的改动在 `git worktree list` 中可见，主工作区不被污染。

## 5. 路径与历史记录映射

调用 `recall` / `show-me-your-work` / `session-pickup`，确认读取 `~/.qoder-cn/projects/<slug>/<uuid>.jsonl`（slug 为工作区路径每个 `/` 换成 `-`），而不是 `agent-transcripts`。

`worktree-audit.sh` 检查：

```bash
bash ~/.qoder-cn/skills/poteto-mode/scripts/worktree-audit.sh
```

验收：脚本内 `transcripts="$HOME/.qoder-cn/projects/$slug"`，不出现 `.cursor`。

## 6. 跳过项与改写项

| 项 | 预期行为 | 验收 |
| --- | --- | --- |
| `make-bot-ui` | 不存在 | 技能列表无此项；`SKIPPED.md` 有记录 |
| `/loop` | 续跑协议 | `autonomous-run`、`visual-parity`、`bug-fix` 末尾有 `NEXT:` 行；桌面端不出现 `/loop` |
| Bugbot | 普通 PR review 线程 | `babysit` 用 `gh` 或 GitHub 连接器；`references/review-triage.md` 存在 |
| benny | Qoder 自动化模板 | `automations/benny/README.md` 说明在「自动化」页建两个任务（10/15 分钟）、状态放 `benny-config/`；明确无 webhook 触发、不能索取密钥 |
| `cursor-team-kit` | `/deslop`→`unslop`，去掉 `control-*` | 生成物无 `control-ui`/`control-cli`、无 `cursor-team-kit` |
| Custom Modes | 每次调用 `/poteto-mode` 或保存 Qoder 智能体 | `poteto-help` 与 guide 口径一致 |
| `create-skill` | Qoder 内置 | `authoring-a-skill` 指向 Qoder 内置 `create-skill` |
| `agents/` | 保留原生子代理 | `poteto-agent`、`comment-sicko` 装到 `~/.qoder-cn/agents/`，`model: inherit` |
| Worktree | 原生 `isolation: "worktree"` + `git worktree` | 子代理隔离生效；`worktree-cleanup` 不引用 Cursor 目录 |

## 7. 残留扫描

```bash
cd /Users/zhoupeng/dev/plugins
grep -rnE '\.cursor|agent-transcripts|generalPurpose|environment: "cloud"|cursor-team-kit|control-ui|control-cli|/loop|/deslop|Cursor-only|pstack-models\.mdc|claude-|gemini-|grok-|gpt-' harness/pstack/qoder-cn --include='*.md' --include='*.sh' | grep -vE 'qoder-adapter\.md|docs/harness/qoder-cn\.md|README\.md|SKIPPED\.md'
```

验收：无输出（`Cursor` 仅允许出现在 `setup-pstack` 的旧配置迁移说明中，且不带 `.cursor` 路径）。

## 8. 回归

`node scripts/generate-pstack-harness-trees.mjs --check`、`node scripts/validate-plugins.mjs`、`node --test scripts/test/*.test.mjs` 均通过。

## 9. 本环境无法自动验证的部分

- 应用内真实技能发现、`/` 菜单、模型选择器、`/effort`、`agents.overrides` 运行时读取、子代理 worktree 隔离、Qoder 自动化触发：需人工在 Qoder CN 桌面端执行。
- Qoder 国际版（`~/.qoder`、CLI `qoder`）：本机未安装，未验证。
- 插件安装路线（`.qoder-plugin/plugin.json`）：仅作清单，未实际安装验证 `pstack:` 前缀行为。
