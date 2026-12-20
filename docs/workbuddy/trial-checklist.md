# pstack on WorkBuddy 试用清单（两端通用）

左列命令在仓库根执行；`<ROOT>` 取值：国际版 `~/.workbuddy-ai`，国内版 `~/.workbuddy`；`<TREE>` 取值：国际版 `harness/pstack/workbuddy-ai`，国内版 `harness/pstack/workbuddy-cn`。

## A. 生成与校验（两端都做一次）

- [ ] `node scripts/generate-pstack-harness-trees.mjs --check` → `harness/pstack is up to date.`
- [ ] `node scripts/validate-plugins.mjs` → `All plugins validated successfully.`

## B. 安装（两端都不支持插件，只有复制 skills 这一条路线）

- [ ] `cp -R <TREE>/skills/* <ROOT>/skills/`（单行，fish/zsh/bash 通用）
- [ ] `ls <ROOT>/skills | wc -l` 增加 59（国际版原目录为空时即 59）
- [ ] 重启 WorkBuddy
- [ ] 技能列表出现 59 个 pstack skill，且没有 `make-bot-ui`
- [ ] `ls <ROOT>/skills/how/references/workbuddy-adapter.md` 存在（共 22 个 skill 自带该副本）
- [ ] 不保留同名旧目录（避免重复 skill）

## C. 冒烟（每项一个勾）

- [ ] 新对话输入 `/poteto-mode …` → 加载成功，回复带多对话协议提示；输入 `/` 时菜单能看到已安装的 pstack skill
- [ ] 用自然语言「用 poteto-mode skill …」也能加载
- [ ] 新对话输入「用 how skill 解释一下 X」→ 能读到 `references/workbuddy-adapter.md`，不出现找不到适配器的错误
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
- [ ] 两端：适配器随每个引用它的 skill 一起安装（`skills/<name>/references/workbuddy-adapter.md`），`SKILL.md` 里的链接指向该副本；`<ROOT>/docs/harness/` 不存在也不影响读取
- [ ] 两端：`<TREE>/docs/harness/workbuddy-<build>.md` 仍保留作参考，内容与各 skill 内的副本一致

## E. 回滚

- [ ] 删除 `<ROOT>/skills/` 下对应 59 个目录（名字取自 `<TREE>/skills/`）
- [ ] 删除项目里的 `.workbuddy/pstack-models.json` 与 `pstack-runs/`
