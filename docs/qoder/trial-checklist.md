# pstack on Qoder 试用清单（Qoder CN 0.6.11）

左列命令在仓库根执行；`<ROOT>` = `~/.qoder-cn`，`<TREE>` = `harness/pstack/qoder-cn`。

## A. 生成与校验

- [ ] `node scripts/generate-pstack-harness-trees.mjs --check` → `harness/pstack is up to date.`
- [ ] `node scripts/validate-plugins.mjs` → `All plugins validated successfully.`

## B. 安装（复制 skills + agents，不走插件安装）

- [ ] `mkdir -p ~/.qoder-cn/skills ~/.qoder-cn/agents`
- [ ] `cp -R harness/pstack/qoder-cn/skills/* ~/.qoder-cn/skills/`
- [ ] `cp -R harness/pstack/qoder-cn/agents/* ~/.qoder-cn/agents/`
- [ ] `ls ~/.qoder-cn/skills | wc -l` → 59，且没有 `make-bot-ui`
- [ ] `ls ~/.qoder-cn/agents` → `poteto-agent.md`、`comment-sicko.md`，均为 `model: inherit`
- [ ] `ls ~/.qoder-cn/skills/how/references/qoder-adapter.md` 存在（共 22 个 skill 自带该副本）
- [ ] 重启 Qoder CN

## C. 冒烟

- [ ] 新对话输入 `/poteto-mode …` → 加载成功，名称不带 `pstack:` 前缀
- [ ] 输入 `/` 时菜单列出已安装的 pstack skill
- [ ] 用自然语言「用 how skill 解释一下 X」→ 读到 `references/qoder-adapter.md`，无找不到适配器的错误
- [ ] 「用 setup-pstack skill」→ 说明默认 `inherit`；未要求覆盖时不写 `settings.json`
- [ ] 在 `~/.qoder-cn/settings.json` 写 `agents.overrides.poteto-agent.modelConfig.model = "Qwen3.8-Max"` → `setup-pstack` 保留；写 `claude-opus-5-5-xhigh-fast` → 重置为 `inherit`
- [ ] 调用 `arena`：spawn 2 个 `poteto-agent`（`run_in_background: true`），judge 用 `Explore`/`general-purpose`
- [ ] 调用 `swarm` / `interrogate`：子代理类型为 `poteto-agent`，编辑走 `isolation: "worktree"`
- [ ] 调用 `how`：`subagent_type: "general-purpose"` 且不编辑，之后 `git status` 干净
- [ ] 调用 `no-comments`：`subagent_type: "comment-sicko"`
- [ ] 调用 `recall` → 读取 `~/.qoder-cn/projects/<slug>/*.jsonl`
- [ ] 调用 `autonomous-run` → 回复末尾有 `NEXT:` 行
- [ ] `bash ~/.qoder-cn/skills/poteto-mode/scripts/worktree-audit.sh` 不引用 `.cursor`
- [ ] 查看 `SKIPPED.md`：`make-bot-ui` 未随树发布，其余改写项有说明
- [ ] （可选）按 `automations/benny/README.md` 在「自动化」页建两个任务（10/15 分钟），状态放 `benny-config/`

## D. 差异点确认

- [ ] 子代理工具是 `Agent`，调用参数无 `model`；模型覆盖走 `agents.overrides`，思考强度用 `/effort`
- [ ] 只读审查用 `Explore`；需要会话模型或 MCP 的只读任务用 `general-purpose` + 不编辑
- [ ] 对话记录路径为 `~/.qoder-cn/projects/<slug>/<uuid>.jsonl`（slug 为路径 `/`→`-`）
- [ ] 适配器随 22 个 skill 安装（`skills/<name>/references/qoder-adapter.md`）；`<ROOT>/docs/harness/` 不存在也不影响
- [ ] `<TREE>/docs/harness/qoder-cn.md` 保留作参考，内容与各 skill 内副本一致
- [ ] `.qoder-plugin/plugin.json` 仅作清单；未用插件安装（否则技能名会变成 `pstack:poteto-mode`）

## E. 回滚

- [ ] 删除 `~/.qoder-cn/skills/` 下对应 59 个目录（名字取自 `<TREE>/skills/`）
- [ ] 删除 `~/.qoder-cn/agents/poteto-agent.md`、`~/.qoder-cn/agents/comment-sicko.md`
- [ ] 删除 `~/.qoder-cn/settings.json` 中的 `agents.overrides`（若测试时写入）
- [ ] 删除项目里的 `benny-config/`、`.audit/` 等运行产物
