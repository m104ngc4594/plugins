export const meta = { id: 'ch02', num: '02' };

const L = {
  en: {
    a: 'Your prompt', b: 'poteto-mode', c: ['Read the Principles', 'section'], d: 'Match the task', e: 'Verify and report',
    rows: [
      ['Read-only question', 'Investigation'],
      ['Defect', 'Bug fix'],
      ['New behavior', 'Feature'],
      ['Structure only', 'Refactoring'],
      ['Measured slowness', 'Perf issue'],
      ['Large work or no match', 'figure-it-out'],
    ],
  },
  zh: {
    a: '你的提示词', b: 'poteto-mode', c: ['读取 Principles', '部分'], d: '匹配任务', e: '验证并汇报',
    rows: [
      ['只读提问', '调查'],
      ['缺陷', '修 Bug'],
      ['新行为', '新功能'],
      ['仅结构', '重构'],
      ['测得的变慢', '性能问题'],
      ['大型工作或无匹配', 'figure-it-out'],
    ],
  },
};

function svg(l, id) {
  const rows = l.rows.map((r, i) => {
    const y = 8 + i * 50;
    const cy = y + 19;
    return `
      <rect class="box" x="230" y="${y}" width="170" height="38" rx="8"/>
      <text class="lbl" x="315" y="${y + 15}" text-anchor="middle">${r[0]}</text>
      <text class="main" x="315" y="${y + 30}" text-anchor="middle">${r[1]}</text>
      <path class="edge" d="M188 ${cy} H226" marker-end="url(#${id})"/>
      <path class="edge" d="M400 ${cy} H420"/>`;
  }).join('');
  return `<svg viewBox="0 0 460 366" role="img">
    <defs><marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 z" fill="currentColor"/></marker></defs>
    <rect class="box hot" x="15" y="20" width="130" height="34" rx="8"/>
    <text class="node" x="80" y="42" text-anchor="middle">${l.a}</text>
    <path class="edge" d="M80 54 V70" marker-end="url(#${id})"/>
    <rect class="box hot" x="15" y="74" width="130" height="34" rx="8"/>
    <text class="node" x="80" y="96" text-anchor="middle">${l.b}</text>
    <path class="edge" d="M80 108 V124" marker-end="url(#${id})"/>
    <rect class="box" x="15" y="128" width="130" height="46" rx="8"/>
    <text class="main" x="80" y="148" text-anchor="middle">${l.c[0]}</text>
    <text class="main" x="80" y="163" text-anchor="middle">${l.c[1]}</text>
    <path class="edge" d="M80 174 V204" marker-end="url(#${id})"/>
    <polygon class="box hot" points="80,208 145,240 80,272 15,240"/>
    <text class="node" x="80" y="244" text-anchor="middle">${l.d}</text>
    <path class="edge" d="M145 240 H188"/>
    <path class="edge" d="M188 27 V277"/>
    ${rows}
    <path class="edge" d="M420 27 V336 H404" marker-end="url(#${id})"/>
    <rect class="box hot" x="230" y="318" width="170" height="36" rx="8"/>
    <text class="node" x="315" y="341" text-anchor="middle">${l.e}</text>
  </svg>`;
}

export default [
  { t: 'h1', en: 'Route work through /poteto-mode', zh: '用 /poteto-mode 调度工作' },

  { t: 'p',
    en: `<code>/poteto-mode</code> is the front door. You give it a goal, it matches one of twenty-two playbooks, copies that playbook's steps into the todo list, and calls the other skills as the steps need them. In this page you learn what a good prompt looks like, and how little of one you actually need.`,
    zh: `<code>/poteto-mode</code> 是总入口。你给它一个目标，它会从二十二个剧本里匹配一个，把剧本的步骤抄进待办清单，并在步骤需要时调用其他技能。这一章你会看到一条好的提示词长什么样，以及它其实可以短到什么程度。` },

  { t: 'img', src: 'images/router.jpg',
    en: `A dispatcher pulls a switch lever to route robots on rail handcars toward lit gates, under a /poteto-mode departure board listing BUG FIX, FEATURE, and INVESTIGATION.`,
    zh: `调度员扳动道岔，把轨道上的机器人引向亮灯的闸口；头顶的 /poteto-mode 发车板上写着 BUG FIX、FEATURE、INVESTIGATION。` },

  { t: 'h2', en: 'What happens to your prompt', zh: '你的提示词会经历什么' },

  { t: 'diagram', en: svg(L.en, 'arr-en'), zh: svg(L.zh, 'arr-zh') },

  { t: 'p',
    en: `The diagram shows the common routes. There are also playbooks for hillclimbing a metric, diagnosing runtime symptoms and captured traces, prototypes, visual parity, authoring and evaluating skills, autonomous runs, opening a PR, babysitting a PR or stack to merge-ready, shipping a verified stack, running a PR queue or a stack on autopilot, session pickup, pausing safely, multi-phase plans, and worktree cleanup. The <a href="../../skills/poteto-mode/playbooks/">playbook directory</a> has the full set.`,
    zh: `图里画的是常见路由。除此之外，还有这些剧本：针对某个指标持续爬坡、诊断运行时症状与已采集的 trace、做原型、视觉像素级对齐、编写与评估技能、自主运行、提交 PR、盯守 PR 或堆叠 PR 直到可合并、交付已验证的堆叠 PR、用自动驾驶处理 PR 队列或堆叠 PR、接手之前的会话、安全暂停、多阶段计划，以及清理工作树。完整列表见<a href="../../skills/poteto-mode/playbooks/">剧本目录</a>。` },

  { t: 'h2', en: 'Say the goal, not the ceremony', zh: '说目标，别说客套' },

  { t: 'p',
    en: `You don't write a spec. You say what's wrong or what you want, plus anything you already know that saves the agent time:`,
    zh: `你不用写规格文档。说出哪里不对、或者你想要什么，再补上你已知的、能帮 Agent 省时间的信息：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode users get two notifications after a retry. repro first, then fix and verify.` },

  { t: 'p',
    en: `That's a Bug fix prompt. "repro first" is a real constraint, not politeness, and the playbook honors it. Watch the todo list fill with the Bug fix steps.`,
    zh: `这是一条“修 Bug”提示词。“先复现”是实打实的约束，不是客套，剧本会照做。看着待办清单被“修 Bug”的步骤填满吧。` },

  { t: 'h2', en: 'What goes in a prompt', zh: '一条提示词里该放什么' },

  { t: 'p',
    en: `A useful prompt carries up to five things, and each one fits in a sentence:`,
    zh: `一条好用的提示词最多包含五样东西，每样一句话就能说完：` },

  { t: 'ul',
    en: [
      `<strong>The goal.</strong> Say what's wrong, or what you want.`,
      `<strong>The done check.</strong> It must be able to pass or fail. "Make it better" and "work on it for an hour" aren't checks.`,
      `<strong>The proof you want to see.</strong> Ask for the real command output, a video of the flow, the stored value, or a before-and-after number.`,
      `<strong>What you already know.</strong> A symptom, a repro step, a log line, or a link saves the agent a search.`,
      `<strong>The real constraints.</strong> "repro first", "don't change any code yet", "zero behavior change", and "let me review before proceeding" each change what the agent does.`,
    ],
    zh: [
      `<strong>目标。</strong>说清楚哪里不对，或者你想要什么。`,
      `<strong>完成标准。</strong>它必须能判定通过或失败。“把它做好一点”“做上一个小时”都不算标准。`,
      `<strong>你想看到的证据。</strong>要真实的命令输出、流程录屏、写入后的存储值，或者改动前后的数字。`,
      `<strong>你已知的信息。</strong>一个现象、一个复现步骤、一行日志或一个链接，都能让 Agent 少查一轮。`,
      `<strong>真正的约束。</strong>“先复现”“先别改任何代码”“行为零变化”“继续之前先让我审”，每一条都会改变 Agent 的做法。`,
    ] },

  { t: 'p', en: `Here's one prompt with all five:`, zh: `下面这条提示词五样俱全：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode the csv export drops its last row since yesterday's deploy. failing job id is 4812. repro first, then fix. done means the 60k-row fixture exports every row. show me the row counts before and after.` },

  { t: 'p', en: `Two things are worth leaving out:`, zh: `有两样东西最好别写进去：` },

  { t: 'ul',
    en: [
      `<strong>The how.</strong> Say what to achieve, and leave the agent room to find a better path than the one you'd pick. The same goes for a list of skills, covered in the pitfall below.`,
      `<strong>Your theory of the cause, at first.</strong> A stated guess narrows the search to wherever you pointed. Let the agent restate the problem before you share your hunch.`,
    ],
    zh: [
      `<strong>怎么做。</strong>只说达成什么，留出空间让 Agent 找到比你选的更好的路径。列一串技能也一样，下面的避坑提示会讲。`,
      `<strong>你猜测的原因（至少一开始别写）。</strong>一旦说出猜测，搜索范围就被圈在你指的地方。先让 Agent 用自己的话复述问题，再讲你的直觉。`,
    ] },

  { t: 'p',
    en: `For a noisy report, such as a long thread or a vague bug, make the restatement the first step:`,
    zh: `遇到信息很杂的报告，比如一长串讨论或描述模糊的 bug，就把复述作为第一步：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode read this thread. restate the underlying issue in your own words, in plain english. don't change any code yet.` },

  { t: 'p',
    en: `A misreading shows up in the restatement, before any code exists. Correct it there, and it costs you one message instead of one wrong fix. For the restatement alone, with no playbook, run <a href="../../skills/in-your-own-words/SKILL.md"><code>/in-your-own-words</code></a>. It restates what the agent thinks your goals are and what problem you're trying to solve.`,
    zh: `理解偏了，会在复述里露出来，而那时一行代码都还没写。在那里纠正，只花一条消息，而不是一次改错。如果只要复述、不要剧本，就用 <a href="../../skills/in-your-own-words/SKILL.md"><code>/in-your-own-words</code></a>。它会复述 Agent 认为你的目标是什么、你想解决的问题是什么。` },

  { t: 'p',
    en: `When you're unsure whether a prompt is aimed right, run <a href="../../skills/sharpen/SKILL.md"><code>/sharpen</code></a> on it before you send it:`,
    zh: `拿不准提示词有没有瞄准，发送前先用 <a href="../../skills/sharpen/SKILL.md"><code>/sharpen</code></a> 打磨一下：` },

  { t: 'code', lang: 'text',
    en: `/sharpen write a migration guide for the v2 config format.` },

  { t: 'p',
    en: `The agent says what a top professional would do that you didn't ask for, the rawest material they would start from, the methods and tools they would use, and what other than you or the agent would show the result is right. Then it rewrites your prompt to ask for exactly that, deeper but not bigger. The rewrite asks the agent to prototype any choice an experiment can settle and to recommend an option from what it observed, and it leaves product and preference choices to you. It doesn't do the task. Read the rewrite, then send it, for example with <code>/poteto-mode</code>.`,
    zh: `Agent 会告诉你：一位顶尖专家会做哪些你没要求的事、他们会从什么最原始的材料入手、会用哪些方法和工具，以及除了你或 Agent 自己之外还有什么能证明结果是对的。然后它会把你的提示词改写成正好要求这些内容——更深，而不是更大。改写后的提示词会要求 Agent 用原型验证任何能靠实验定夺的选择，并根据观察结果推荐方案，而把产品和偏好类的取舍留给你。它不会替你做任务。读一遍改写稿，再发出去，比如配上 <code>/poteto-mode</code>。` },

  { t: 'p',
    en: `When you can't name what you're after, run <a href="../../skills/reframe/SKILL.md"><code>/reframe</code></a> on your own description and files first:`,
    zh: `如果你说不清自己到底想要什么，先对自己的描述和文件用 <a href="../../skills/reframe/SKILL.md"><code>/reframe</code></a>：` },

  { t: 'code', lang: 'text',
    en: `/reframe the settings page saves some fields right away and others only on submit, and people lose edits.` },

  { t: 'p',
    en: `The agent gives 8 to 12 expert terms, ranked by how much each would change what you build. Each comes with the part of your description it names, a real project that uses it, with the link checked, and what it lets you ask an agent for. It also borrows terms from 2 or 3 neighboring fields that solved the same problem under other names, and says where each analogy breaks. Then it rewrites your description with the new words. Send the rewrite, or run <code>/sharpen</code> on it.`,
    zh: `Agent 会给出 8 到 12 个专业术语，按它们对你最终要做的东西影响多大排序。每个术语都会附上：它对应你描述里的哪一部分、一个真实使用它的项目（链接经过核实），以及有了它你可以向 Agent 要求什么。它还会从两三个相邻领域借来用别的名字解决过同类问题的术语，并说明每个类比在哪里不成立。最后用这些新词重写你的描述。把改写稿发出去，或者再对它跑一次 <code>/sharpen</code>。` },

  { t: 'h2', en: 'Follow up short', zh: '追问可以很短' },

  { t: 'p',
    en: `When the conversation already carries the context, the prompt shrinks to almost nothing. All of these are enough:`,
    zh: `对话里已经有上下文时，提示词可以短到几乎不存在。下面这些就够了：` },

  { t: 'code', lang: 'text', en: `/poteto-mode do it` },
  { t: 'code', lang: 'text', en: `continue` },
  { t: 'code', lang: 'text', en: `keep going until done` },

  { t: 'p',
    en: `Short works because the playbook holds the structure, and a Custom Mode keeps <code>/poteto-mode</code> in context on every turn. <a href="./01-setup.md#run-your-first-task">Set up pstack</a> shows how to start one. Your words carry the intent, and the skill carries the rigor.`,
    zh: `短之所以管用，是因为结构由剧本撑着，而自定义模式会让 <code>/poteto-mode</code> 每一轮都在上下文里。<a href="./01-setup.md#run-your-first-task">配置 pstack</a>讲过怎么开启。你的话负责意图，技能负责严谨。` },

  { t: 'h2', en: `Switch tasks with "new task"`, zh: `换任务时说“new task”` },

  { t: 'p',
    en: `A long chat accumulates context from the last task. When you change subjects, say so:`,
    zh: `长对话会积累上一个任务的上下文。换话题时要明说：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode new task. figure out why the cache entry survives logout. don't change any code yet.` },

  { t: 'p',
    en: `<code>"new task"</code> tells <code>/poteto-mode</code> to re-match rather than continue the prior playbook. "don't change any code yet" pins this one to Investigation. Without those two phrases, a mode mid-Feature tends to treat your question as the next feature step.`,
    zh: `“new task”告诉 <code>/poteto-mode</code> 重新匹配剧本，而不是继续上一个。“先别改任何代码”把这次任务钉在“调查”剧本上。少了这两句，一个正跑到一半的“新功能”流程，很容易把你的问题当成功能的下一步。` },

  { t: 'h2', en: 'Give parallel work its own machine', zh: '给并行任务各自独立的机器' },

  { t: 'p',
    en: `If you run several agents against one repository on one computer, they will fight over the working tree, the ports, and the build output. The cleanest isolation is a <a href="https://cursor.com/docs/subagents#cloud-subagents">cloud subagent</a>. Each one gets its own VM and branch, so it can install dependencies, run your app, and record video of the result without touching your machine. Type <code>/in-cloud</code> before the task, or ask the parent chat to hand work to cloud subagents.`,
    zh: `在同一台电脑上对同一个仓库跑多个 Agent，它们会抢工作树、端口和构建产物。最干净的隔离是<a href="https://cursor.com/docs/subagents#cloud-subagents">云端子代理</a>。每个子代理有自己的虚拟机和分支，可以自行安装依赖、运行应用、录制结果视频，完全不碰你的机器。在任务前输入 <code>/in-cloud</code>，或者让主对话把工作交给云端子代理。` },

  { t: 'p',
    en: `When the work has to stay local, ask for a worktree up front:`,
    zh: `工作必须留在本地时，一开始就要一个独立工作树：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode new task. branch off <base> in a fresh worktree, then port the parser change there.` },

  { t: 'p',
    en: `Each task in its own branch and worktree means no agent stomps another's files. Worktrees cost disk and machine resources, so a laptop runs only a handful at once. The <a href="../../skills/poteto-mode/playbooks/opening-a-pr.md">Opening a PR playbook</a> already works from a worktree for code changes, so mostly you only say this when a specific base or location matters.`,
    zh: `每个任务有自己的分支和工作树，Agent 之间就不会互相踩文件。工作树要占磁盘和机器资源，笔记本上同时跑几个就到头了。<a href="../../skills/poteto-mode/playbooks/opening-a-pr.md">提交 PR 剧本</a>在改代码时本来就会从工作树开始，所以通常只有在基线或位置有特定要求时才需要特意说。` },

  { t: 'p', en: `Worktrees accumulate. When disk gets tight, ask:`, zh: `工作树会越攒越多。磁盘紧张时，可以问：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode what's eating my disk? prune the worktrees that are safe to prune.` },

  { t: 'p',
    en: `The <a href="../../skills/poteto-mode/playbooks/worktree-cleanup.md">Worktree cleanup playbook</a> classifies every worktree by merge state, uncommitted work, and which chats still touch it. It deletes only what that evidence clears and pauses for your call on anything holding uncommitted work.`,
    zh: `<a href="../../skills/poteto-mode/playbooks/worktree-cleanup.md">清理工作树剧本</a>会按合并状态、未提交改动、以及哪些对话还在使用，给每个工作树分类。它只删除证据表明可以删的，遇到有未提交改动的工作树会停下来交给你决定。` },

  { t: 'h2', en: 'Leave it running', zh: '放着让它自己跑' },

  { t: 'p', en: `When you step away, say what done means and go:`, zh: `你要离开时，说清楚怎样算完成，然后走人：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode im stepping away. keep going until the migration check reports zero old callers. log your decisions.` },

  { t: 'p',
    en: `Work you'll review later routes through <a href="../../skills/figure-it-out/SKILL.md"><code>/figure-it-out</code></a>, which designs the run's phases and keeps a <a href="../../skills/show-me-your-work/SKILL.md"><code>/show-me-your-work</code></a> decision log. <a href="./07-overnight.md">Run work while you sleep</a> covers the full overnight contract.`,
    zh: `你之后要审的工作会走 <a href="../../skills/figure-it-out/SKILL.md"><code>/figure-it-out</code></a>，由它设计这次运行的阶段，并维护一份 <a href="../../skills/show-me-your-work/SKILL.md"><code>/show-me-your-work</code></a> 决策日志。<a href="./07-overnight.md">睡觉时也能让工作继续跑</a>讲了完整的过夜契约。` },

  { t: 'pit',
    en: `<strong>Pitfall:</strong> don't enumerate skills in your prompt ("use /architect, then /arena, then /interrogate..."). The playbook already sequences them, and a hand-written sequence usually reorders or drops steps the playbook would have kept. Name a skill only when you want to override a specific choice.`,
    zh: `不要在提示词里罗列技能（“先用 /architect，再用 /arena，再用 /interrogate……”）。剧本本身已经排好顺序，手写的顺序往往会打乱或漏掉剧本原本会保留的步骤。只有想覆盖某个具体选择时，才点名技能。` },

  { t: 'p',
    en: `Read <a href="../../skills/poteto-mode/SKILL.md"><code>poteto-mode</code></a> itself for the full routing rules.`,
    zh: `完整路由规则见 <a href="../../skills/poteto-mode/SKILL.md"><code>poteto-mode</code></a> 本身。` },

  { t: 'p',
    en: `Next: <a href="./03-understand.md">Understand the code</a>.`,
    zh: `下一章：<a href="./03-understand.md">读懂代码</a>。` },
];
