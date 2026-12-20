# pstack on WorkBuddy 试用清单（两端通用）

左列命令在仓库根执行；`<ROOT>` 取值：国际版 `~/.workbuddy-ai`，国内版 `~/.workbuddy`；`<TREE>` 取值：国际版 `harness/pstack/workbuddy-ai`，国内版 `harness/pstack/workbuddy-cn`。

## A. 生成与校验（两端都做一次）

- [ ] `node scripts/generate-pstack-harness-trees.mjs --check` → `harness/pstack is up to date.`
- [ ] `node scripts/validate-plugins.mjs` → `All plugins validated successfully.`

## B. 安装（任选一条路线）

- [ ] 路线 A（插件）：
  - [ ] `mkdir -p <ROOT>/plugins/cache/local/pstack && cp -R <TREE> <ROOT>/plugins/cache/local/pstack/0.15.51`
  - [ ] `<ROOT>/plugins/installed_plugins.json` 的 `plugins` 增加 `"pstack@local": [{ "scope": "user", "installPath": "<上一步路径>", "version": "0.15.51" }]`
  - [ ] `<ROOT>/settings.json` 的 `enabledPlugins` 增加 `"pstack@local": true`
  - [ ] 重启 WorkBuddy，插件页看到 `pstack` 已启用
- [ ] 路线 B（用户级 skill）：
  - [ ] `for d in <TREE>/skills/*/; do cp -R "$d" <ROOT>/skills/; done`
  - [ ] 技能列表出现 59 个 pstack skill，且没有 `make-bot-ui`

## C. 冒烟（每项一个勾）

- [ ] 新对话输入「用 poteto-mode skill …」→ 加载成功，回复带多对话协议提示
- [ ] 新对话输入「用 setup-pstack skill」→ 说明默认跟随会话模型；未要求覆盖时不写文件
- [ ] 新建 `.workbuddy/pstack-models.json` 写一个真实 slug（国际版如 `glm-5.4`，国内版如 `deep-model`）→ `setup-pstack` 接受；写 `claude-opus-5-5-xhigh-fast` → 被拒绝并提示重置为 `session`
- [ ] 调用 `arena`：主对话给出 2 张任务卡 + rubric + `pstack-runs/<日期>-<slug>/candidates/` 路径，不调用子代理工具
- [ ] 新开 2 个对话粘贴任务卡并写结果 → 主对话按 rubric 打分并生成 `decision.md`
- [ ] 调用 `recall` → 读取 `<ROOT>/projects/<slug>/*.jsonl`
- [ ] 调用 `autonomous-run` → 回复末尾有 `NEXT:` 行
- [ ] 查看 `SKIPPED.md`：`make-bot-ui` 未随树发布，其余改写项有说明
- [ ] （可选）按 `automations/benny/README.md` 在应用内建两个定时任务：先 triage，后 reproduce

## D. 两端差异点（对照确认）

- [ ] 国际版：配置根 `~/.workbuddy-ai`；模型池无 claude/gemini/grok 之外的国产独占项，含 `auto`/`max-model`/gpt/gemini/grok
- [ ] 国内版：配置根 `~/.workbuddy`；模型池含 `fast-model`/`balanced-model`/`deep-model`，无 `claude-*`/`gpt-*`/`gemini-*`/`grok-*`
- [ ] 国内版：定时任务说明提到本地/项目/云端与企微推送；benny 说明提到国内版无 Slack 连接器
- [ ] 两端：适配器文件分别是 `docs/harness/workbuddy-ai.md`、`docs/harness/workbuddy-cn.md`，skill 里的相对链接指向各自的适配器

## E. 回滚

- [ ] 删除 `<ROOT>/plugins/cache/local/pstack/`（路线 A）或删除 `<ROOT>/skills/` 下对应 59 个目录（路线 B）
- [ ] 去掉 `installed_plugins.json` 的 `pstack@local` 与 `settings.json` 的 `enabledPlugins` 项
- [ ] 删除项目里的 `.workbuddy/pstack-models.json` 与 `pstack-runs/`
