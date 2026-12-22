export const meta = { id: 'ch09', num: '09' };

export default [
  { t: 'h1', en: 'Make it yours', zh: '打造你自己的版本' },

  { t: 'p',
    en: `poteto-mode is one person's style. The playbooks, routing, and model roles underneath it work just as well with yours. This page covers generating a personal mode, capturing lessons from a session, fixing the repo so agents stop repeating mistakes, pruning agent-facing prose, authoring a focused skill, and testing a skill change before you trust it.`,
    zh: `poteto-mode 是一个人的风格。它底下的剧本、路由和模型角色，换成你的风格一样好用。这一章讲：生成个人模式、从一次会话里提炼教训、修好仓库让 Agent 不再重复犯错、精简面向 Agent 的文字、编写一个聚焦的技能，以及在信任一个技能改动之前先测试它。` },

  { t: 'p',
    en: `Start smaller than you think. You don't need many skills on day one, or even this whole plugin. Prompt plainly, watch where agents fail, and add a skill or a check when the same failure shows up twice.`,
    zh: `起步要比你以为的更小。第一天不需要很多技能，甚至不需要整个插件。就用平常的话下提示词，观察 Agent 在哪里出错，同一种错误出现两次时，再加一个技能或一道检查。` },

  { t: 'h2', en: 'Generate your own mode with /automate-me', zh: '用 /automate-me 生成你自己的模式' },

  { t: 'code', lang: 'text', en: `/automate-me` },

  { t: 'p',
    en: `You don't describe your style, because <a href="../../skills/automate-me/SKILL.md"><code>/automate-me</code></a> reads it out of your history. It mines your recent transcripts in the active workspace for repeated preferences, in how you like replies, delegation, verification, code, prose, and process, then asks you which patterns are really you. It drafts <code>.cursor/skills/&lt;your-name&gt;-mode/SKILL.md</code> through Cursor's built-in <code>create-skill</code> flow, runs the draft through <a href="../../skills/unslop/SKILL.md"><code>/unslop</code></a>, and opens a PR from a worktree so you review it like any other change.`,
    zh: `你不用描述自己的风格，因为 <a href="../../skills/automate-me/SKILL.md"><code>/automate-me</code></a> 会从你的历史记录里读出来。它挖掘你在当前工作区最近的对话，找出你在回复方式、委派、验证、代码、文字和流程上的重复偏好，然后问你哪些模式确实像你。它会通过 Cursor 内置的 <code>create-skill</code> 流程起草 <code>.cursor/skills/&lt;your-name&gt;-mode/SKILL.md</code>，把草稿过一遍 <a href="../../skills/unslop/SKILL.md"><code>/unslop</code></a>，并从工作树开一个 PR，让你像审其他改动一样审它。` },

  { t: 'p', en: `Run it again whenever your habits drift:`, zh: `习惯变了就再跑一次：` },

  { t: 'code', lang: 'text',
    en: `/automate-me update my mode skill with everything since its last edit` },

  { t: 'p',
    en: `Update mode mines only the history since the skill last changed. It keeps rules you haven't contradicted, revises the ones with new evidence, and adds sections only for new patterns.`,
    zh: `更新模式只挖掘这个技能上次修改之后的历史。它保留你还没推翻的规则，用新证据修订已有规则，只针对新模式增加新章节。` },

  { t: 'h2', en: 'Capture a session\'s lessons with /reflect', zh: '用 /reflect 提炼一次会话的教训' },

  { t: 'p', en: `Right after a task that taught you something, run:`, zh: `刚做完一个让你学到东西的任务，马上运行：` },

  { t: 'code', lang: 'text',
    en: `/reflect that took way too long. capture what we learned so the next run doesn't repeat it.` },

  { t: 'p',
    en: `<a href="../../skills/reflect/SKILL.md"><code>/reflect</code></a> reads the transcript, keeps only lessons that would change a future agent's work, and sorts the proposals into <code>Accepted</code>, <code>Rejected</code>, and <code>Backlog</code>. It waits for your approval before any skill changes. Approve a proposal only if it would change a future decision. One weird session is an anecdote, not a rule.`,
    zh: `<a href="../../skills/reflect/SKILL.md"><code>/reflect</code></a> 会读对话记录，只留下能改变未来 Agent 行为的教训，并把建议分成 <code>Accepted</code>、<code>Rejected</code> 和 <code>Backlog</code> 三类。任何技能改动都要等你批准。只有会改变未来决策的建议才值得批准。一次奇怪的会话只是轶事，不是规则。` },

  { t: 'h2', en: 'Fix the environment with /correct', zh: '用 /correct 修好环境' },

  { t: 'p',
    en: `When you correct agents for the same mistake again and again, the fix belongs in the repo, not in your next prompt. Rank the options by how well they hold:`,
    zh: `当你一次又一次纠正 Agent 同一个错误时，修复应该落在仓库里，而不是你下一条提示词里。按约束力从强到弱排：` },

  { t: 'ol',
    en: [
      `Make the mistake impossible with architecture or a better data structure.`,
      `Block it with types, or with a lint or CI check whose error names the fix.`,
      `Catch it with a test.`,
      `Write it down as a doc or agent rule. Nothing fails when an agent skips a rule, so this comes last.`,
    ],
    zh: [
      `用架构或更好的数据结构让这个错误根本不可能发生。`,
      `用类型拦住它，或者用一条 lint / CI 检查拦住它，报错信息里直接写明怎么改。`,
      `用测试抓住它。`,
      `写成文档或 Agent 规则。Agent 跳过规则时不会有任何东西失败，所以这条排最后。`,
    ] },

  { t: 'p',
    en: `Human review isn't on the list. A reviewer who must catch the same mistake on every PR is the problem this fixes. <a href="../../skills/correct/SKILL.md"><code>/correct</code></a> does the work:`,
    zh: `人工评审不在清单上。需要审阅者在每个 PR 上抓同一个错误，本身就是这套机制要解决的问题。<a href="../../skills/correct/SKILL.md"><code>/correct</code></a> 负责干活：` },

  { t: 'code', lang: 'text',
    en: `/correct agents keep calling the database client directly instead of going through the repository layer` },

  { t: 'p',
    en: `It reads recent commits, reverts, review comments, and comments that explain workarounds, then groups the mistakes into classes. A class counts once it has happened twice. It fixes the most frequent classes one commit each, at the highest level that works, and proves each new check fails on a real past mistake. It also keeps a table in the agent instruction file that pairs each rule with what enforces it, so a rule that nothing enforces shows up as a repeat. The reply lists each class with its evidence, the level chosen, and why a higher level didn't work.`,
    zh: `它会读最近的提交、回滚、评审意见和解释变通的注释，然后把错误归成类。同一类错误出现两次才计入。它按出现频率从高到低修，每类一个提交，采用能奏效的最高约束层级，并证明每条新增的检查都会在一个真实的历史错误上失败。它还会在 Agent 指令文件里维护一张表，把每条规则和对应的执行机制配成对，这样没有任何东西兜底的规则就会以重复出现的形式暴露出来。回复会列出每个错误类、证据、选用的层级，以及为什么更高层级行不通。` },

  { t: 'p',
    en: `Run it with no argument and it finds the classes from history on its own. <code>/reflect</code> and <code>/correct</code> split the work. <code>/reflect</code> improves skills from one session. <code>/correct</code> changes the repo so a mistake class can't come back. Pair it with <code>/architect</code> when the fix is a new boundary. <a href="./07-overnight.md#run-many-projects-in-parallel">Run many projects in parallel</a> has a prompt that does both across a whole repo.`,
    zh: `不带参数运行，它会自己从历史里找出错误类。<code>/reflect</code> 和 <code>/correct</code> 分工明确：<code>/reflect</code> 从一次会话改进技能；<code>/correct</code> 改造仓库，让一类错误再也回不来。如果修复需要划一条新边界，就把它和 <code>/architect</code> 配起来。<a href="./07-overnight.md#run-many-projects-in-parallel">并行跑多个项目</a>里有一条提示词，能在整个仓库上同时做这两件事。` },

  { t: 'h2', en: 'Prune agent-facing prose with /no-prose', zh: '用 /no-prose 精简面向 Agent 的文字' },

  { t: 'code', lang: 'text', en: `/no-prose` },

  { t: 'p',
    en: `<a href="../../skills/no-prose/SKILL.md"><code>/no-prose</code></a> audits unstructured agent-facing markdown in scope (<code>AGENTS.md</code>, <code>CLAUDE.md</code>, <code>.cursor/rules/**</code>, <code>.cursor/skills/**</code>, and architecture docs), encodes mechanically enforceable claims as code, types, lints, or tests, and deletes claims that code or existing checks already enforce. If prose survives, it runs a 3-arm blinded ablation following the <a href="../../skills/poteto-mode/playbooks/eval.md">Eval playbook</a> and deletes any text that misses the pre-registered prune bar.`,
    zh: `<a href="../../skills/no-prose/SKILL.md"><code>/no-prose</code></a> 会审计范围内非结构化的、面向 Agent 的 markdown（<code>AGENTS.md</code>、<code>CLAUDE.md</code>、<code>.cursor/rules/**</code>、<code>.cursor/skills/**</code> 以及架构文档），把能机械执行的断言编码成代码、类型、lint 或测试，并删掉代码或现有检查已经在强制执行的断言。如果还有文字留下来，它会按<a href="../../skills/poteto-mode/playbooks/eval.md">评估剧本</a>跑一次三组盲法消融，把没达到预先登记的精简标准的文字删掉。` },

  { t: 'p',
    en: `<code>/correct</code> and <code>/no-prose</code> split the work. <code>/correct</code> starts from recurring agent mistakes and encodes fixes. <code>/no-prose</code> audits existing docs, rules, and skills top-down and deletes prose that fails blinded ablation.`,
    zh: `<code>/correct</code> 和 <code>/no-prose</code> 也是分工的：<code>/correct</code> 从反复出现的 Agent 错误出发，把修复编码下来；<code>/no-prose</code> 自上而下审计现有的文档、规则和技能，删掉没通过盲法消融的文字。` },

  { t: 'h2', en: 'Author a focused skill', zh: '编写一个聚焦的技能' },

  { t: 'p', en: `When you already know the workflow you want to capture:`, zh: `当你已经清楚想沉淀的工作流程：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode write a skill for verifying database migrations in this repo` },

  { t: 'p',
    en: `Writing a skill matches the <a href="../../skills/poteto-mode/playbooks/authoring-a-skill.md">Authoring or modifying a skill playbook</a>, which routes through Cursor's built-in <code>create-skill</code>, validates the frontmatter and links, and ships the result through the Opening a PR playbook. Agent-facing prose has a higher bar than human prose, because an unhelpful sentence becomes an instruction some future agent follows. Let the playbook hold that bar rather than writing a <code>SKILL.md</code> freehand.`,
    zh: `写技能会匹配到<a href="../../skills/poteto-mode/playbooks/authoring-a-skill.md">编写或修改技能剧本</a>，它通过 Cursor 内置的 <code>create-skill</code> 走流程，校验 frontmatter 和链接，再经“提交 PR 剧本”交付结果。面向 Agent 的文字比给人看的文字标准更高，因为一句没用的话会变成未来某个 Agent 要遵守的指令。让剧本来守住这条标准，不要徒手写 <code>SKILL.md</code>。` },

  { t: 'p',
    en: `Two special cases have their own generators. A skill that must drive your app and prove behavior is a verification skill, so use <a href="../../skills/create-verification-skill/SKILL.md"><code>/create-verification-skill</code></a> and <a href="../../skills/maintain-verification-skill/SKILL.md"><code>/maintain-verification-skill</code></a> instead. A skill that checks a property of your code with a model checker, a proof, or another verifier is a formal verification skill, so use <a href="../../skills/create-formal-verification-skill/SKILL.md"><code>/create-formal-verification-skill</code></a> and <a href="../../skills/maintain-formal-verification-skill/SKILL.md"><code>/maintain-formal-verification-skill</code></a>. <a href="./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill">Verify and ship</a> covers both kinds.`,
    zh: `有两种特殊情况有专属生成器。要驱动你的应用并证明行为的技能是验证技能，改用 <a href="../../skills/create-verification-skill/SKILL.md"><code>/create-verification-skill</code></a> 和 <a href="../../skills/maintain-verification-skill/SKILL.md"><code>/maintain-verification-skill</code></a>。用模型检验器、形式化证明或其他验证器检查代码性质的技能是形式化验证技能，改用 <a href="../../skills/create-formal-verification-skill/SKILL.md"><code>/create-formal-verification-skill</code></a> 和 <a href="../../skills/maintain-formal-verification-skill/SKILL.md"><code>/maintain-formal-verification-skill</code></a>。<a href="./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill">验证并交付</a>两种都讲了。` },

  { t: 'h2', en: 'Write docs to a standard with /technical-writing', zh: '用 /technical-writing 按标准写文档' },

  { t: 'p',
    en: `Skills aren't the only prose you ship. For docs, RFCs, readmes, PR descriptions, and commit messages:`,
    zh: `技能不是你唯一要交付的文字。文档、RFC、README、PR 描述和提交说明都可以用：` },

  { t: 'code', lang: 'text', en: `/technical-writing review the readme changes` },

  { t: 'p',
    en: `<a href="../../skills/technical-writing/SKILL.md"><code>/technical-writing</code></a> applies a layered standard. Its goal is prose that a tired engineer understands on the first read. It picks the document's mode first (tutorial, how-to, reference, or explanation), then works sentence by sentence: who does what, one thought per sentence, nothing readable two ways. Use it to review what you or an agent just wrote, or name it up front when you ask for a doc.`,
    zh: `<a href="../../skills/technical-writing/SKILL.md"><code>/technical-writing</code></a> 应用的是一套分层标准。它的目标是让一个疲惫的工程师一遍就能读懂。它先确定文档的模式（教程、操作指南、参考或解释），再逐句打磨：谁做什么、一句一个意思、没有能被读成两种意思的句子。用它来审你或 Agent 刚写好的东西，或者在要文档时一开始就点名它。` },

  { t: 'h2', en: 'Test a skill change blind', zh: '盲测一次技能改动' },

  { t: 'p',
    en: `A skill edit affects every future session, so test it like the experiment it is. The same goes for adopting someone else's skill. Check that it makes the agent better on your work before you keep it.`,
    zh: `一次技能修改会影响之后的所有会话，所以要像做实验一样测试它。采纳别人的技能也一样。先确认它确实让你工作里的 Agent 变好了，再留下来。` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode run the eval playbook on this skill change. same task for both variants, candidates stay blind.` },

  { t: 'p',
    en: `When a skill keeps missing and you know what it should do, change and test it in one task:`,
    zh: `当一个技能总是漏掉某件事、而你知道它应该怎么做时，把修改和测试放在一个任务里：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode update the review skill so it flags missing migrations, and eval the change.` },

  { t: 'p',
    en: `Asking for the eval up front keeps the edit honest. A fix written from one bad session tends to overfit that session, and over many edits the skill drifts. The eval catches the drift before it ships.`,
    zh: `一开始就要评估，能让改动保持诚实。根据一次糟糕会话写出的修复，很容易对那次会话过拟合，改得多了技能就会漂移。评估能在漂移上线前抓住它。` },

  { t: 'p',
    en: `The <a href="../../skills/poteto-mode/playbooks/eval.md">Eval playbook</a> is built around one failure mode, the observer effect. An agent that knows it's being evaluated behaves differently. So candidate agents get an organic-looking task in sanitized directories, never the words "eval" or "candidate", and never each other's existence. One judge scores all outputs under neutral labels, and chain-following gets graded from which files each candidate actually read, not from what it claims.`,
    zh: `<a href="../../skills/poteto-mode/playbooks/eval.md">评估剧本</a>围绕一种失效模式设计：观察者效应。知道自己正在被评估的 Agent 会表现不一样。所以候选 Agent 拿到的是一个看起来像日常工作、发生在净化过的目录里的任务，从头到尾不出现“eval”或“candidate”这些词，也绝不知道彼此的存在。由一位裁判在匿名标签下给所有输出打分；“是否按链路读了该读的文件”根据每个候选实际读了哪些文件来评定，而不是听它自己怎么说。` },

  { t: 'p',
    en: `Read every output yourself before accepting the verdict. If you disagree with the judge, suspect the rubric before you suspect your judgment.`,
    zh: `接受结论之前，每一份输出都自己读一遍。如果你不同意裁判，先怀疑评分量表，再怀疑自己的判断。` },

  { t: 'h2', en: 'Build a bot UI with /make-bot-ui', zh: '用 /make-bot-ui 搭一个机器人界面' },

  { t: 'p',
    en: `One situational skill is for Grok Bot users. <a href="../../skills/make-bot-ui/SKILL.md"><code>/make-bot-ui</code></a> builds a small page whose buttons wake a bot over a webhook routine. For example, you could swipe through a review queue and have each swipe ask the bot to act on that item. A server on your machine holds the webhook's sender key, so the key never reaches the browser or the chat. The skill also covers exposing the page on Tailscale.`,
    zh: `有一个场景技能是给 Grok Bot 用户准备的。<a href="../../skills/make-bot-ui/SKILL.md"><code>/make-bot-ui</code></a> 会搭一个小页面，页面上的按钮通过 webhook 例程唤醒机器人。比如你可以像刷卡片一样滑过一列待审项，每滑一次就请机器人处理那一项。你本机上的一个服务器持有 webhook 的发送密钥，所以密钥永远不会进入浏览器或对话。技能还讲了怎么用 Tailscale 把这个页面暴露出去。` },

  { t: 'pit',
    en: `<strong>Pitfall:</strong> don't edit a skill mid-task because it's misbehaving. Fix it in its own PR and keep the task moving. A skill edit that ships tangled into feature work is invisible to review and impossible to evaluate.`,
    zh: `不要在任务中途因为技能表现不好就顺手改它。把修复放到单独的 PR 里，让当前任务继续推进。和功能代码搅在一起交付的技能修改，评审看不见，也没法评估。` },

  { t: 'p',
    en: `Next: <a href="./10-recipes-and-pitfalls.md">Recipes and pitfalls</a>.`,
    zh: `下一章：<a href="./10-recipes-and-pitfalls.md">实用配方与避坑清单</a>。` },
];
