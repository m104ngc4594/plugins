# 国际版测试方案（WorkBuddy AI 5.12.5）

被测产物：`harness/pstack/workbuddy-ai/`（插件清单 `.codebuddy-plugin/plugin.json`，59 个 skill，适配器源文件 `docs/harness/workbuddy-ai.md`，并内嵌到 22 个 skill 的 `references/workbuddy-adapter.md`）。
配置根：`~/.workbuddy-ai`。本方案不修改现有插件缓存；安装只在 `~/.workbuddy-ai/skills/` 下新增 59 个 skill 目录（回滚时删除这 59 个目录）。

## 0. 前置检查（无需安装）

```bash
cd /Users/zhoupeng/dev/plugins
node scripts/generate-pstack-harness-trees.mjs --check
node scripts/validate-plugins.mjs
```

验收：两条命令都退出 0，分别输出 `harness/pstack is up to date.` 与 `All plugins validated successfully.`。

## 1. 安装

两端都不支持插件，唯一安装路线是把 `skills/` 下的 59 个目录复制到用户技能目录：

```bash
cd /Users/zhoupeng/dev/plugins
cp -R harness/pstack/workbuddy-ai/skills/* ~/.workbuddy-ai/skills/
ls ~/.workbuddy-ai/skills | wc -l
```

复制后重启 WorkBuddy AI。本方案不改动 `~/.workbuddy-ai` 下任何现有插件缓存；回滚时删掉这 59 个目录即可。

验收：
- 新对话里技能列表能看到 `poteto-mode`、`setup-pstack`、`arena`、`swarm`、`interrogate`、`how`、`no-comments` 等 59 个 skill；**看不到** `make-bot-ui`。
- 每个目录都有 `SKILL.md`，frontmatter `name` 与目录名一致（可用 `node scripts/validate-plugins.mjs` 复核清单）。
- 引用适配器的 22 个 skill 目录下都有 `references/workbuddy-adapter.md`（如 `~/.workbuddy-ai/skills/how/references/workbuddy-adapter.md`），内容与 `harness/pstack/workbuddy-ai/docs/harness/workbuddy-ai.md` 一致；`SKILL.md` 中写的是 `references/workbuddy-adapter.md`，不再出现 `../../docs/harness/`。
- `~/.workbuddy-ai/docs/harness/` 即使不存在也不影响任何 skill 读取适配器（只复制了 `skills/` 时的真实状态）。
- 不要同时保留旧版本同名目录，否则同名 skill 会出现两份。

## 2. skill 发现与调用

1. 新开对话，输入：`/poteto-mode 帮我看看这个仓库怎么跑测试`（也可用自然语言「用 poteto-mode skill …」）。
2. 观察是否加载了 `poteto-mode`，回复里是否出现适配器行提到的多对话协议说明。

验收：
- `/poteto-mode` 直接调用成功；输入 `/` 时菜单列出已安装的 pstack skill；自然语言点名 `poteto-mode` 也能加载。
- 调用 `/how`、`/arena` 等已安装 skill 同样生效；`/loop`、`/deslop`、`/create-skill` 不是这里的 skill，不应出现在 `/` 菜单的 pstack 项中。
- `poteto-mode` 的 frontmatter 保留 `disable-model-invocation: true`，因此它不会被自动触发，只在显式点名时加载。
- 调用 `how` 时，`SKILL.md` 首段的 `references/workbuddy-adapter.md` 能在 skill 目录内读到，不报 `docs/harness/workbuddy-ai.md` 缺失。
- `poteto-help` 里不再有指向 `../../docs/guide/*.md` 或 `../../README.md` 的失效链接。

## 3. 模型自选行为

1. 在项目里创建 `.workbuddy/pstack-models.json`，内容：
   ```json
   { "defaults": 3, "budget": "large", "roles": { "feature, refactoring": "session", "bug-fix": "session" } }
   ```
2. 新开对话，调用 `setup-pstack`，确认它读取该文件、指出哪些值需要迁移，并且**不**写入 `~/.workbuddy-ai` 下的任何 rules 文件。
3. 把某个角色改成模型选择器里的真实 slug（如 `glm-5.4`），再调用 `setup-pstack`，确认它接受该值；改成不存在的 slug（如 `claude-opus-5-5-xhigh-fast`），确认它拒绝并提示重置为 `session`。
4. 删除 `.workbuddy/pstack-models.json`，再调用 `setup-pstack`，确认它说明「所有角色跟随会话模型」且不写文件。

验收：
- 默认角色值为 `session`；产物中不出现任何 `claude-*`、`gemini-*`、`gpt-*`、`grok-*` slug。
- 模型选择由 WorkBuddy 自己的模型选择器决定；`pstack-models.json` 只被 skill 读取，WorkBuddy 本身不读它。
- `setup-pstack` 在用户未要求覆盖时不写文件。

## 4. 单 Agent 多对话筛选流程

1. 在一个有 git 仓库的测试项目里调用 `arena` skill，给一个可评分的任务（例如「写一个解析 CSV 的函数，含 3 个测试」）。
2. 观察主对话是否输出：2 张候选任务卡、统一 rubric、每个候选的输出路径 `pstack-runs/<日期>-<slug>/candidates/<id>.md`。
3. 按提示新开 2 个对话，各粘贴一张任务卡，让它们把结果写到指定路径（可分别选不同模型）。
4. 回到主对话，让它读候选、按 rubric 打分、写 `decision.md`。

验收：
- 主对话**不**调用 `Agent`/子代理工具，而是输出任务卡并等待用户开对话。
- `pstack-runs/<日期>-<slug>/candidates/` 下有候选文件，`decision.md` 里逐条 rubric 打分并写明 base、graft、reject。
- 用户不开对话时主对话不阻塞，继续用已有结果并说明缺了什么。
- 同样方式抽查 `interrogate`（N 张攻击者卡）与 `swarm`（N 张 worker 卡）。

## 5. 路径与历史记录映射

1. 调用 `recall` 或 `session-pickup` playbook。
2. 观察它是否读取 `~/.workbuddy-ai/projects/<slug>/*.jsonl`，而不是 `agent-transcripts`。

验收：读取路径正确，且只读当前工作区对应的目录；找不到时明确说明而不是报错。

## 6. 跳过项与改写项

| 项 | 预期行为 | 验收 |
| --- | --- | --- |
| `make-bot-ui` | 不存在于树中 | 技能列表无此项；`SKIPPED.md` 有记录 |
| `/loop` | 改写为续跑协议 | `autonomous-run` 回复末尾有 `NEXT:` 行 |
| Bugbot | 改写为普通 PR review 线程 | `babysit` 用 `gh pr view --comments` 或 GitHub 连接器 |
| benny | 两个定时任务提示词模板 | `automations/benny/README.md` 说明轮询与 `benny-config/state.json`；无 webhook/secret 步骤 |
| `cursor-team-kit` | `/deslop`→`unslop`；control-* 去掉 | 生成的 skill 中无 `control-ui`/`control-cli` 引用 |
| `agents/` | 不生成 agents 目录 | 角色卡位于 `skills/poteto-mode/references/worker-persona.md` 与 `skills/no-comments/references/comment-reviewer.md` |

## 7. 回归

- 运行 `node scripts/generate-pstack-harness-trees.mjs --check` 必须仍然通过（改完 pstack 源或覆盖文件后）。
- 运行 `node scripts/validate-plugins.mjs` 必须通过（含两端 `.codebuddy-plugin/plugin.json` 的版本一致性与 skill 列表完整性）。

## 8. 本环境无法自动验证的部分

- WorkBuddy AI 内的真实技能发现、`disable-model-invocation` 行为、模型选择器交互、插件页启用流程：需要人工在应用内执行第 1–3 步确认。
- 定时任务（Automation）实际触发：需要在应用内创建并等待至少一个周期。
