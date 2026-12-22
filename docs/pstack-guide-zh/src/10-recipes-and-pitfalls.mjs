export const meta = { id: 'ch10', num: '10' };

export default [
  { t: 'h1', en: 'Recipes and pitfalls', zh: '实用配方与避坑清单' },

  { t: 'p',
    en: `Prompts worth copying, then the mistakes everyone makes once. Swap in your own paths and finish conditions. The recipes are deliberately informal. That's how they get typed in practice, and the skills read intent fine.`,
    zh: `值得抄下来的提示词，加上每个人都会犯一次的错误。把路径和完成条件换成你自己的。这些配方故意写得很口语——实际打字时就是这样，而技能读得懂意图。` },

  { t: 'img', src: 'images/recipes.jpg',
    en: `She tastes a finished dish while robots cook from a recipe box, with pinned cards reading /how, /tdd, and /loop above the counter.`,
    zh: `她正在尝一道做好的菜，机器人们照着食谱盒做饭，操作台上方钉着写着 /how、/tdd 和 /loop 的卡片。` },

  { t: 'h2', en: 'Understand an unfamiliar subsystem', zh: '理解一个陌生的子系统' },

  { t: 'code', lang: 'text',
    en: `use /how first to understand how this initialization works. then use /why to figure out why it broke recently.` },

  { t: 'p',
    en: `Mechanics first, history second. Each skill's report tells you which sources it searched, so you know what the answer is grounded in.`,
    zh: `先看机制，再看历史。每个技能的报告都会告诉你它查了哪些来源，这样你就知道答案建立在什么之上。` },

  { t: 'h2', en: 'Restate a noisy report before touching code', zh: '碰代码之前，先复述一份杂乱的报告' },

  { t: 'code', lang: 'text',
    en: `/poteto-mode read this thread. restate the underlying issue in your own words, in plain english. don't change any code yet.` },

  { t: 'p',
    en: `A misreading shows up in the restatement, where it costs one message to correct. Keep your own theory to yourself until the agent has stated its own. <code>/in-your-own-words</code> asks for the restatement alone, with no playbook.`,
    zh: `理解偏了会在复述里现形，那时纠正只花一条消息。在 Agent 说出它自己的判断之前，先藏好你的理论。<code>/in-your-own-words</code> 只要复述，不带剧本。` },

  { t: 'h2', en: 'Sharpen a prompt before you send it', zh: '发送前先打磨提示词' },

  { t: 'code', lang: 'text', en: `/sharpen write the onboarding doc for the new billing service.` },

  { t: 'p',
    en: `The agent names what an expert would do that you didn't ask for, the raw material they'd start from, their methods and tools, and an outside check that the result is right. It hands back your prompt rewritten to ask for that and doesn't do the task. Send the rewrite when it reads right.`,
    zh: `Agent 会指出：专家会做哪些你没要求的事、他们会从什么原始材料起步、用什么方法和工具，以及有什么外部检查能证明结果正确。它把改写后的提示词交还给你，不会去做任务。读着顺了再发。` },

  { t: 'h2', en: 'Prototype before you pick', zh: '先做原型再选' },

  { t: 'code', lang: 'text',
    en: `/poteto-mode prototype a few options for the settings layout. put them behind a switcher and send me screenshots of each.` },

  { t: 'p',
    en: `You pick from things that run, not from descriptions. The agent answers its own layout and timing questions along the way.`,
    zh: `你从能跑的东西里挑，而不是从文字描述里挑。布局和时序问题，Agent 会在做原型的过程中自己回答。` },

  { t: 'h2', en: 'Turn a settled design into a plan', zh: '把定了型的设计变成计划' },

  { t: 'code', lang: 'text',
    en: `/poteto-mode turn this design into a plan. small verifiable PRs, each with its own proof.` },

  { t: 'p',
    en: `Ask only after the design settles. The plan is the deliverable, and it names the playbook that will execute it.`,
    zh: `等设计定下来再要。交付物就是计划本身，计划里会写明由哪个剧本去执行。` },

  { t: 'h2', en: 'Get a second opinion on a design', zh: '给设计找第二意见' },

  { t: 'code', lang: 'text',
    en: `ask /arena for a second opinion on this thread and our approach` },

  { t: 'p',
    en: `Your current design becomes one candidate among several, and the synthesis tells you whether the panel found something better or confirmed what you had. It costs little next to a design that is expensive to reverse.`,
    zh: `你现在的设计会成为几个候选之一，综合结果会告诉你评审团是找到了更好的方案，还是确认了你已有的方案。比起一个事后难以推翻的设计，这点成本微不足道。` },

  { t: 'h2', en: 'Check independent slices in parallel', zh: '并行检查相互独立的切片' },

  { t: 'code', lang: 'text',
    en: `/swarm check every package under packages/ against its check.sh. one worker per package. one report.` },

  { t: 'p',
    en: `Each worker owns one package. The parent waits for every slice and returns one <code>PASS</code>, <code>ISSUES</code>, or <code>BLOCKED</code> report instead of raw worker dumps.`,
    zh: `每个工作单元负责一个包。父级等所有切片结束，返回一份 <code>PASS</code>、<code>ISSUES</code> 或 <code>BLOCKED</code> 报告，而不是把各个工作单元的原始输出一股脑倒给你。` },

  { t: 'h2', en: 'Review a branch skeptically', zh: '带着怀疑审一个分支' },

  { t: 'code', lang: 'text',
    en: `/interrogate the whole branch, but skeptically. don't change anything yet. no nitpicks unless it's an actual bug or regression in behavior.` },

  { t: 'p',
    en: `The qualifiers do real work. "don't change anything yet" keeps it read-only, and the nitpick rule pre-filters the noise so the verified findings are worth your time.`,
    zh: `这些限定词都在干实事。“先别改任何东西”让它保持只读，而“不挑刺”规则提前滤掉噪音，让经过验证的发现值得你花时间看。` },

  { t: 'h2', en: 'Fix a bug through a failing test', zh: '通过一个失败的测试修 bug' },

  { t: 'code', lang: 'text',
    en: `/poteto-mode repro the duplicate write first. if there's a cheap test path, /tdd it. then fix and rerun.` },

  { t: 'p',
    en: `<code>"if there's a cheap test path"</code> matters. Forcing a test through brittle mocks proves less than running the real command, and the playbook is allowed to say so.`,
    zh: `“如果有便宜的测试路径”这半句很重要。硬用脆弱的 mock 凑出一个测试，能证明的东西还不如跑一遍真命令，剧本有权直说这一点。` },

  { t: 'h2', en: 'Repro and fix a report with proof', zh: '复现并修复一份报告，附上证据' },

  { t: 'code', lang: 'text',
    en: `/poteto-mode repro this with /verify-<app>. if it repros on main, fix it and show me a video as proof.` },

  { t: 'p',
    en: `<code>"if it repros on main"</code> lets the run stop early when the bug is already gone. The video lets you check the fix before you read the diff.`,
    zh: `“如果在 main 上能复现”让这次运行在 bug 已经消失时能提前收工。视频则让你在读 diff 之前就能先核对修复效果。` },

  { t: 'h2', en: 'Prove a property tests rarely reach', zh: '证明一条测试很少触达的性质' },

  { t: 'code', lang: 'text',
    en: `/create-formal-verification-skill the retry queue. a message must never be delivered twice.` },

  { t: 'p',
    en: `You get one property checked in every case within a stated scope, a counterexample in your code's terms if the code already breaks it, and a project skill the next agent runs on any change to that code.`,
    zh: `你会得到：一条性质在给定范围内的所有情况下都经过检查；如果现有代码已经违反它，会拿到一个用你代码术语表述的反例；以及一个项目内技能，下一个 Agent 在改动那段代码时就能运行它。` },

  { t: 'h2', en: 'Vet a number before you post it', zh: '发布数字之前先审查它' },

  { t: 'code', lang: 'text',
    en: `/benchmark-checklist vet this 40% speedup before it goes in the pr description` },

  { t: 'p',
    en: `You get faster, slower, no measurable difference, or inconclusive, with the run count, the range, and what limits the number.`,
    zh: `你会得到“更快”“更慢”“没有可测量的差异”或“尚无结论”，并附上运行次数、范围和限制这个数字的因素。` },

  { t: 'h2', en: 'Stop correcting the same mistake', zh: '别再纠正同一个错误' },

  { t: 'code', lang: 'text',
    en: `/correct agents keep adding new config flags without registering them in the schema` },

  { t: 'p',
    en: `The fix lands in the repo as architecture, a type, a lint, or a test, so the next agent can't make the mistake.`,
    zh: `修复会以架构、类型、lint 或测试的形式落进仓库，下一个 Agent 想犯这个错也犯不了。` },

  { t: 'h2', en: 'Ask how without starting the work', zh: '只问怎么做，不启动工作' },

  { t: 'code', lang: 'text',
    en: `/poteto-help how do i get poteto-mode to stay on every turn?` },

  { t: 'p',
    en: `You get an answer, a prompt to send, and a link to the source. Nothing runs until you send that prompt.`,
    zh: `你会得到答案、一段可以发送的提示词，以及出处链接。在你发送那段提示词之前，什么都不会跑。` },

  { t: 'h2', en: 'Keep a run honest while you\'re away', zh: '离开时让运行保持诚实' },

  { t: 'code', lang: 'text',
    en: `im going to bed, keep going autonomously until every fixture passes. do not stop. keep a decision log i can audit in the morning.` },

  { t: 'p',
    en: `The full contract is on the <a href="./07-overnight.md">overnight page</a>. The short form works once the task and finish condition are already in the conversation.`,
    zh: `完整契约在<a href="./07-overnight.md">过夜那一章</a>。任务和完成条件已经在对话里时，这个短版本就够用。` },

  { t: 'h2', en: 'Redirect a drifting run', zh: '把跑偏的运行拉回来' },

  { t: 'p', en: `Steering prompts are one line:`, zh: `纠偏的提示词只有一行：` },

  { t: 'code', lang: 'text', en: `i said the goal is to repro. i did not ask for a fix yet.` },
  { t: 'code', lang: 'text', en: `apply prove it works. show me the real output, not the build log.` },
  { t: 'code', lang: 'text', en: `/unslop that, no emdashes` },

  { t: 'p',
    en: `You rarely need more words. You need the right name, and <a href="./08-principles.md">the principles page</a> is the vocabulary.`,
    zh: `你很少需要更多的话，你需要的是对的名字，而<a href="./08-principles.md">原则那一章</a>就是词汇表。` },

  { t: 'h2', en: 'Get the reply in plain words', zh: '让回复说人话' },

  { t: 'code', lang: 'text', en: `/bro` },

  { t: 'p',
    en: `That's the whole prompt. <a href="../../skills/bro/SKILL.md"><code>/bro</code></a> restates the last message like one human talking to another, no jargon, shorter. Use it when a reply is technically thorough and you still don't know what it said.`,
    zh: `整条提示词就这一个词。<a href="../../skills/bro/SKILL.md"><code>/bro</code></a> 会把上一条消息重述成一个人跟另一个人说话的样子，不用行话，还更短。当一条回复技术上很详尽，你却还是不知道它在说什么时，就用它。` },

  { t: 'h2', en: 'Catch up on a chat you left running', zh: '补看一个你放着跑了一阵的对话' },

  { t: 'code', lang: 'text', en: `/ketchup` },

  { t: 'p',
    en: `<a href="../../skills/ketchup/SKILL.md"><code>/ketchup</code></a> tells you in plain words what changed since your last message, then lists each call waiting on you with its pick, evidence, and risk. It changes nothing while it reports.`,
    zh: `<a href="../../skills/ketchup/SKILL.md"><code>/ketchup</code></a> 用大白话告诉你自你上一条消息以来发生了什么，然后列出每个等你拍板的事项，附上它的推荐、证据和风险。它在汇报时不做任何改动。` },

  { t: 'p',
    en: `To watch the catch-up instead, run <a href="../../skills/ketchup-video/SKILL.md"><code>/ketchup-video</code></a>. It shows what happened in a short subtitled video of slides, and lists the calls waiting on you as text under it.`,
    zh: `如果想“看”这个补课，就运行 <a href="../../skills/ketchup-video/SKILL.md"><code>/ketchup-video</code></a>。它用一段带字幕的短幻灯片视频展示发生了什么，并在下面用文字列出等你拍板的事项。` },

  { t: 'h2', en: 'The pitfalls', zh: '避坑清单' },

  { t: 'ul',
    en: [
      `<strong>Enumerating skills in the prompt.</strong> "use /architect then /arena then /interrogate" reorders steps the playbook already sequences. State the goal and constraints. Name a skill only to override a default.`,
      `<strong>A vague finish condition.</strong> "make it better" gives <code>/loop</code> nothing to check. Give a command or artifact that can pass or fail.`,
      `<strong>Leading with your theory of the cause.</strong> The agent searches wherever you pointed. Ask it to restate the problem first, then share your hunch.`,
      `<strong>Taking the first design.</strong> One attempt locks in the first shape the model thought of. Ask for prototypes or <code>/architect</code> and pick from evidence.`,
      `<strong>Polishing an abstract plan.</strong> Adversarial review of a plan with no code behind it invents risks that will never happen. Settle the open questions with prototypes, then review what got built.`,
      `<strong>Parallel agents in one worktree.</strong> They overwrite each other, and nobody can tell which agent changed what. Run them as cloud agents, or say "own worktree per attempt".`,
      `<strong>Looping before you trust the loop.</strong> A loop that can't verify its own work only makes unchecked work faster. Get the verification skill working first.`,
      `<strong>Trusting an unvetted number.</strong> A warm cache or a skipped code path can fake a speedup. Run <code>/benchmark-checklist</code> before the number goes anywhere.`,
      `<strong>Correcting the same mistake by hand.</strong> A correction in chat helps one run. <code>/correct</code> fixes the repo so no later run repeats it.`,
      `<strong>Using <code>/arena</code> for coverage.</strong> <code>/arena</code> repeats one design or code brief, then picks a base and grafts the best parts. <code>/swarm</code> partitions slices or declared race arms and aggregates one report.`,
      `<strong>Accepting every review comment.</strong> Bots and humans both file real catches and noise in one list. <code>/interrogate</code> keeps only the findings a rerun proves and lists what it dropped and why, and you can override either way.`,
      `<strong>Treating <code>auto</code> as a model slug.</strong> <code>auto</code> and <code>inherit-parent</code> mean "omit the model field so the subagent inherits the parent chat model." <a href="./01-setup.md">Setup</a> covers the roles.`,
      `<strong>Reporting success off a green build.</strong> A build proves it compiles. Ask for the real command, flow, stored value, or profile, and expect the evidence in the reply.`,
      `<strong>Writing a <code>SKILL.md</code> freehand.</strong> Route it through the <a href="../../skills/poteto-mode/playbooks/authoring-a-skill.md">Authoring or modifying a skill playbook</a> so validation and review happen.`,
    ],
    zh: [
      `<strong>在提示词里罗列技能。</strong>“先用 /architect 再用 /arena 再用 /interrogate”会打乱剧本已经排好的步骤。说清目标和约束就好，只有想覆盖默认行为时才点名技能。`,
      `<strong>完成条件含糊。</strong>“把它做好一点”没给 <code>/loop</code> 任何可检查的东西。给一条能判定通过或失败的命令或产物。`,
      `<strong>一上来就讲你猜的原因。</strong>你指哪，Agent 就只查哪。先让它复述问题，再分享你的直觉。`,
      `<strong>直接采用第一个设计。</strong>一次尝试就把模型想到的第一个形状定死了。要原型或用 <code>/architect</code>，从证据里挑。`,
      `<strong>打磨一份抽象计划。</strong>对没有代码支撑的计划做对抗评审，只会凭空发明永远不会发生的风险。先用原型把开放问题定下来，再去审真正造出来的东西。`,
      `<strong>多个 Agent 共用一个工作树。</strong>它们会互相覆盖，而且没人分得清哪个 Agent 改了什么。用云端代理，或者说“每个尝试用自己的工作树”。`,
      `<strong>还没信任循环就开循环。</strong>一个不能自检的循环，只是更快地产出没检查的活。先把验证技能跑通。`,
      `<strong>相信没审查过的数字。</strong>热缓存或被跳过的代码路径都能伪造出加速。数字出现在任何地方之前，先跑 <code>/benchmark-checklist</code>。`,
      `<strong>靠手工纠正同一个错误。</strong>在对话里纠正只帮得了这一次。<code>/correct</code> 改造仓库，让之后的运行不再重犯。`,
      `<strong>用 <code>/arena</code> 做覆盖。</strong><code>/arena</code> 是重复同一份设计或编码任务，再选基线、嫁接最佳部分。<code>/swarm</code> 才是切分不同切片或事先声明的竞速分支，并汇总成一份报告。`,
      `<strong>每条评审意见都照单全收。</strong>机器人和人都会把真问题和噪音混在同一张列表里。<code>/interrogate</code> 只保留重跑能证明的发现，并列出丢弃了什么、为什么丢弃；两个方向你都可以推翻。`,
      `<strong>把 <code>auto</code> 当成模型名。</strong><code>auto</code> 和 <code>inherit-parent</code> 的意思是“省略 model 字段，让子代理继承主对话模型”。各个角色见<a href="./01-setup.md">配置 pstack</a>。`,
      `<strong>凭构建通过就汇报成功。</strong>构建只证明它能编译。要真实命令、真实流程、写入后的值或 profile，并且要求回复里带上证据。`,
      `<strong>徒手写 <code>SKILL.md</code>。</strong>走<a href="../../skills/poteto-mode/playbooks/authoring-a-skill.md">编写或修改技能剧本</a>，让校验和评审发生。`,
    ] },

  { t: 'p',
    en: `That's the guide. If you skipped ahead, go back to <a href="./01-setup.md">setup</a> and run one real task. The habits stick from use, not from reading.`,
    zh: `指南到此结束。如果你刚才跳着读了，回到<a href="./01-setup.md">配置 pstack</a>，真正跑一个任务。习惯是靠用出来的，不是靠读出来的。` },

  { t: 'p',
    en: `Back to the <a href="./README.md">guide index</a>.`,
    zh: `返回<a href="./README.md">指南目录</a>。` },
];
