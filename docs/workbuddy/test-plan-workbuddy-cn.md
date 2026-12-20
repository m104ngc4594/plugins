# 国内版测试方案（WorkBuddy 5.13.2）

被测产物：`harness/pstack/workbuddy-cn/`（插件清单 `.codebuddy-plugin/plugin.json`，59 个 skill，适配器源文件 `docs/harness/workbuddy-cn.md`，并内嵌到 22 个 skill 的 `references/workbuddy-adapter.md`）。
配置根：`~/.workbuddy`。本方案不改动已有插件缓存；安装只在 `~/.workbuddy/skills/` 下新增 59 个 skill 目录（回滚时删除这 59 个目录）。

## 0. 前置检查（无需安装）

```bash
cd /Users/zhoupeng/dev/plugins
node scripts/generate-pstack-harness-trees.mjs --check
node scripts/validate-plugins.mjs
```

验收：两条命令都退出 0。

## 1. 安装

两端都不支持插件，唯一安装路线是把 `skills/` 下的 59 个目录复制到用户技能目录：

```bash
cd /Users/zhoupeng/dev/plugins
cp -R harness/pstack/workbuddy-cn/skills/* ~/.workbuddy/skills/
ls ~/.workbuddy/skills | wc -l
```

复制后重启 WorkBuddy。本方案不改动 `~/.workbuddy` 下任何现有插件缓存；回滚时删掉这 59 个目录即可。

验收：
- 技能页能看到 59 个 pstack skill，`~/.workbuddy/.skill-list-cache.json` 中它们的 `source` 为 `userSettings`，`filePath` 指向 `~/.workbuddy/skills/<name>/SKILL.md`。
- 不出现 `make-bot-ui`。
- 若在技能页关闭某个 skill，它只是不再被列出，磁盘文件仍在（`settings.json` 的 `skillOverrides`）。
- 引用适配器的 22 个 skill 目录下都有 `references/workbuddy-adapter.md`（如 `~/.workbuddy/skills/how/references/workbuddy-adapter.md`），内容与 `harness/pstack/workbuddy-cn/docs/harness/workbuddy-cn.md` 一致；`SKILL.md` 中写的是 `references/workbuddy-adapter.md`，不再出现 `../../docs/harness/`。
- `~/.workbuddy/docs/harness/` 即使不存在也不影响任何 skill 读取适配器（只复制了 `skills/` 时的真实状态）。
- 不要同时保留旧版本同名目录，否则同名 skill 会出现两份。

## 2. skill 发现与调用

1. 新开对话，输入：`/poteto-mode 分析这个仓库的测试结构`（也可用自然语言「用 poteto-mode skill …」）。
2. 观察是否加载 `poteto-mode`，回复是否遵循多对话协议。

验收：
- `/poteto-mode` 直接调用成功；输入 `/` 时菜单列出已安装的 pstack skill；自然语言点名 `poteto-mode` 也能加载。
- 调用 `/how`、`/arena` 等已安装 skill 同样生效。
- 技能页开启/关闭后行为符合预期（关闭即不列出）。
- 调用 `how` 时，`SKILL.md` 首段的 `references/workbuddy-adapter.md` 能在 skill 目录内读到，不报 `docs/harness/workbuddy-cn.md` 缺失。
- `poteto-help` 里不再有指向 `../../docs/guide/*.md` 或 `../../README.md` 的失效链接。

## 3. 模型自选行为

1. 创建 `.workbuddy/pstack-models.json`（项目级），内容同国际版方案。
2. 调用 `setup-pstack`，确认它读取该文件、不写 rules 文件、不写 `~/.workbuddy` 下的全局文件（除非用户要求用户级）。
3. 用国内版模型选择器里的真实 slug（如 `deep-model`、`glm-5.4`、`kimi-k3.1-pro`）覆盖某角色，确认被接受；用 `claude-opus-5-5-xhigh-fast`、`gpt-6-astra` 等国内版不存在的 slug，确认被拒绝并重置为 `session`。
4. 删除配置文件后调用 `setup-pstack`，确认只说明默认跟随会话模型、不落盘。

验收：
- 默认全部为 `session`；产物不含 `claude-*`、`gpt-*`、`gemini-*`、`grok-*`。
- 国内版三档 `fast-model`/`balanced-model`/`deep-model` 被视为合法 slug，但默认仍写 `session`。
- 不读取也不写入 `~/.workbuddy/models.json` 里的自定义模型密钥（适配器只把它们视为「选择器里可选的模型」）。

## 4. 单 Agent 多对话筛选流程

1. 在测试仓库调用 `arena`，给可评分任务。
2. 确认主对话输出 2 张任务卡、rubric、输出路径 `pstack-runs/<日期>-<slug>/candidates/<id>.md`。
3. 用户新开 2 个对话分别粘贴任务卡（可在每个对话的模型选择器里选不同模型），写结果到指定路径。
4. 主对话按 rubric 打分并写 `decision.md`。

验收：
- 不调用子代理工具；不阻塞；`decision.md` 含逐条打分、base、graft、reject。
- 抽查 `interrogate`、`swarm` 的同类流程。

## 5. 路径与历史记录映射

调用 `recall` / `session-pickup`，确认读取 `~/.workbuddy/projects/<slug>/*.jsonl`，而不是 `agent-transcripts`；只读当前工作区目录。

## 6. 跳过项与改写项

| 项 | 预期行为 | 验收 |
| --- | --- | --- |
| `make-bot-ui` | 不存在 | 技能列表无此项；`SKIPPED.md` 有记录 |
| `/loop` | 续跑协议 | `autonomous-run` 末尾有 `NEXT:` 行 |
| Bugbot | 普通 PR review 线程 | `babysit` 用 `gh` 或 GitHub 连接器 |
| benny | 定时任务模板 | 说明国内版定时任务可本地/项目/云端运行、可推企业微信；**明确写出国内版市场没有 Slack 连接器**，需换成企微/飞书/钉钉并改两处通道调用 |
| `cursor-team-kit` | `/deslop`→`unslop`，去掉 control-* | 生成物无 `control-ui`/`control-cli` |
| `agents/` | 不生成 | 角色卡在两处 references 下 |
| Worktree | 用 `git worktree` 或应用内 Worktree Task | 两处均可被 `git worktree list` 看到 |

## 7. 国内版特有检查

- 适配器与 skill 中的配置根必须是 `~/.workbuddy`（不是 `~/.workbuddy-ai`）。
- 定时任务说明需覆盖国内版三种来源（本地/项目/云端）与企微推送；说明云端任务不能驱动本地 checkout。
- 连接器差异：国内版市场没有 `slack-mcp`，benny 文档必须写明替换方式。

## 8. 回归

`node scripts/generate-pstack-harness-trees.mjs --check` 与 `node scripts/validate-plugins.mjs` 均通过。

## 9. 本环境无法自动验证的部分

- 应用内真实技能发现、插件页启用、技能页开关、模型选择器、定时任务触发、企微推送：需人工在 WorkBuddy 国内版执行。
