export const meta = { id: 'ch04', num: '04' };

const L = {
  en: { a: 'One task', b: 'Configured panel', c: ['Candidate 1', 'Candidate 2', 'Candidate N'], d: 'Cross-judge', e: 'Pick a base', f: 'Graft the best parts', g: 'Verify' },
  zh: { a: '一个任务', b: '已配置的评审团', c: ['候选 1', '候选 2', '候选 N'], d: '交叉评审', e: '选出基线', f: '嫁接最佳部分', g: '验证' },
};

function svg(l, id) {
  const c = l.c.map((t, i) => {
    const x = 20 + i * 135;
    const cx = x + 65;
    return `
      <rect class="box" x="${x}" y="102" width="130" height="32" rx="8"/>
      <text class="node" x="${cx}" y="123" text-anchor="middle">${t}</text>
      <path class="edge" d="M${cx} 134 V142"/>`;
  }).join('');
  return `<svg viewBox="0 0 440 252" role="img">
    <defs><marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 z" fill="currentColor"/></marker></defs>
    <rect class="box hot" x="150" y="6" width="140" height="32" rx="8"/>
    <text class="node" x="220" y="27" text-anchor="middle">${l.a}</text>
    <path class="edge" d="M220 38 V50" marker-end="url(#${id})"/>
    <rect class="box" x="150" y="54" width="140" height="32" rx="8"/>
    <text class="node" x="220" y="75" text-anchor="middle">${l.b}</text>
    <path class="edge" d="M220 86 V94 H85 M220 86 V94 H355"/>
    <path class="edge" d="M85 94 V98" marker-end="url(#${id})"/>
    <path class="edge" d="M220 94 V98" marker-end="url(#${id})"/>
    <path class="edge" d="M355 94 V98" marker-end="url(#${id})"/>
    ${c}
    <path class="edge" d="M85 142 H355 M220 142 V158" marker-end="url(#${id})"/>
    <rect class="box" x="150" y="162" width="140" height="32" rx="8"/>
    <text class="node" x="220" y="183" text-anchor="middle">${l.d}</text>
    <path class="edge" d="M220 194 V204 H81 V213" marker-end="url(#${id})"/>
    <rect class="box" x="20" y="214" width="122" height="32" rx="8"/>
    <text class="node" x="81" y="235" text-anchor="middle">${l.e}</text>
    <path class="edge" d="M142 230 H155" marker-end="url(#${id})"/>
    <rect class="box" x="159" y="214" width="122" height="32" rx="8"/>
    <text class="node" x="220" y="235" text-anchor="middle">${l.f}</text>
    <path class="edge" d="M281 230 H294" marker-end="url(#${id})"/>
    <rect class="box hot" x="298" y="214" width="122" height="32" rx="8"/>
    <text class="node" x="359" y="235" text-anchor="middle">${l.g}</text>
  </svg>`;
}

export default [
  { t: 'h1', en: 'Design before you write code', zh: '先设计，再写代码' },

  { t: 'p',
    en: `One attempt at a hard design locks in the first shape the model thought of. <code>/architect</code> settles types and boundaries before implementation. <code>/arena</code> runs several attempts at the same brief and merges the best parts. <code>/interrogate</code> has other models try to break the result. When the job is coverage rather than design synthesis, <code>/swarm</code> fans out slices or races and aggregates their results.`,
    zh: `面对困难的设计，只做一次尝试，等于把模型脑子里想到的第一个形状定死。<code>/architect</code> 在动手实现前先把类型和边界定下来。<code>/arena</code> 让多个尝试按同一份任务说明并行去做，再合并各自最好的部分。<code>/interrogate</code> 让其他模型来试着攻破结果。如果任务要的是覆盖而不是设计综合，<code>/swarm</code> 会把切片或竞速分发给多个工作单元，再汇总结果。` },

  { t: 'p',
    en: `The two most common design mistakes are taking the agent's first design and polishing a plan that no code has tested. This page fixes both. You plan through code. Prototypes answer the open questions, a README or tutorial sets the target, and the written plan comes last.`,
    zh: `最常见的两个设计错误：一是直接采用 Agent 的第一个设计，二是打磨一份没有任何代码验证过的计划。这一章把这两个毛病一起治。你要通过代码来做计划：用原型回答悬而未决的问题，用 README 或教程设定目标，书面计划放在最后写。` },

  { t: 'img', src: 'images/design.jpg',
    en: `Three robots draft competing bridge models at their own tables under /architect, /arena, and /interrogate panels, while a judge robot with a clipboard inspects skeptically.`,
    zh: `三个机器人各自在 /architect、/arena、/interrogate 牌子下伏案画着互相竞争的桥梁模型，一位拿着记录板的裁判机器人一脸怀疑地巡视。` },

  { t: 'h2', en: 'Settle the shape with /architect', zh: '用 /architect 把形态定下来' },

  { t: 'code', lang: 'text',
    en: `/architect design the import pipeline before writing any code. i care most about how callers use it.` },

  { t: 'p',
    en: `<a href="../../skills/architect/SKILL.md"><code>/architect</code></a> traces every system the change touches first. Then it sketches two different shapes, each with types, signatures, and module boundaries, and picks the one where each piece of state has one owner, each task has one way to do it, and callers need to know least. For a large or contested design, it runs <code>/arena</code> instead of sketching alone. If you want to see the design before any code, say so in the prompt.`,
    zh: `<a href="../../skills/architect/SKILL.md"><code>/architect</code></a> 会先追踪这次改动涉及的每一个系统，然后画出两种不同的形态，各自给出类型、签名和模块边界，再选出满足以下条件的那一个：每份状态只有一个归属者，每件事只有一种做法，调用方需要知道的东西最少。如果设计规模大或有争议，它会改为运行 <code>/arena</code>，而不是自己单独画。如果你想在写任何代码之前先看设计，就在提示词里说明。` },

  { t: 'p',
    en: `The design isn't sacred once code starts. If the same workaround keeps coming back, <code>/architect</code> redesigns instead of patching around it.`,
    zh: `代码开工之后，设计也不是碰不得的圣物。如果同一种变通反复出现，<code>/architect</code> 会重新设计，而不是继续打补丁绕过去。` },

  { t: 'h2', en: 'Fan out attempts with /arena', zh: '用 /arena 并行发散多个尝试' },

  { t: 'code', lang: 'text',
    en: `/arena take my prompt to the arena verbatim. i want to compare their proposals with yours.` },

  { t: 'p',
    en: `<a href="../../skills/arena/SKILL.md"><code>/arena</code></a> is the general tool underneath. N subagents attempt the same design or code brief in parallel, each writing to its own worktree or directory. A read-only judge from a different model vendor scores every candidate against a rubric. When no model from another vendor can run, the coordinator skips the judge and picks the base itself. The coordinator reads each candidate end to end, picks a base, grafts in the best ideas from the losers, and verifies the result.`,
    zh: `<a href="../../skills/arena/SKILL.md"><code>/arena</code></a> 是底层的通用工具。N 个子代理并行尝试同一份设计或编码任务，各自写到自己的工作树或目录里。一位来自不同模型厂商的只读裁判按评分量表给每个候选打分。如果另一家厂商的模型都跑不起来，协调者就跳过裁判，自己选基线。协调者会从头到尾读完每个候选，选出一个基线，把落选方案里最好的想法嫁接进来，然后验证结果。` },

  { t: 'diagram', en: svg(L.en, 'arr4-en'), zh: svg(L.zh, 'arr4-zh') },

  { t: 'p',
    en: `The panel comes from your <a href="../../skills/setup-pstack/SKILL.md"><code>/setup-pstack</code></a> configuration, and you can adjust it per task. Ask for more candidates when the decision matters, fewer when it doesn't:`,
    zh: `评审团来自你的 <a href="../../skills/setup-pstack/SKILL.md"><code>/setup-pstack</code></a> 配置，也可以按任务临时调整。这个决定越重要，就要越多候选；不重要就少要几个：` },

  { t: 'code', lang: 'text',
    en: `/arena this, 5 candidates. the cache key format is expensive to change later.` },

  { t: 'h2', en: 'Cover slices and races with /swarm', zh: '用 /swarm 覆盖切片与竞速' },

  { t: 'code', lang: 'text',
    en: `/swarm check every package under packages/ against its check.sh. one worker per package. one report.` },

  { t: 'p',
    en: `<a href="../../skills/swarm/SKILL.md"><code>/swarm</code></a> fans N workers across independent slices, coverage matrices, gauntlet lanes, exploration partitions, or declared race arms. Each worker gets its own scope and check, then reports <code>PASS</code>, <code>ISSUES</code>, or <code>BLOCKED</code>. The parent waits for the workers and returns one compact report with any gaps or dropouts.`,
    zh: `<a href="../../skills/swarm/SKILL.md"><code>/swarm</code></a> 把 N 个工作单元分发到相互独立的切片、覆盖矩阵、关卡通道、探索分区，或者事先声明的竞速分支上。每个工作单元有自己的范围和检查项，完成后汇报 <code>PASS</code>、<code>ISSUES</code> 或 <code>BLOCKED</code>。父级会等所有工作单元结束，再返回一份紧凑的报告，并标明缺口或掉队者。` },

  { t: 'p',
    en: `Reach for it when parallelism buys coverage or lets independent checks race. <code>/arena</code> gives every worker the same design or code brief, then picks a base and grafts the best parts. <code>/swarm</code> covers slices or runs a race with a selection rule declared up front. It does not use the base-selection and grafting ceremony.`,
    zh: `当你需要并行来扩大覆盖面，或者让彼此独立的检查同场竞速时，就用它。<code>/arena</code> 给每个工作单元的是同一份设计或编码任务，然后选基线、嫁接最佳部分；<code>/swarm</code> 则是覆盖不同切片，或者按事先声明的选择规则跑一场竞速，不走选基线、嫁接那套流程。` },

  { t: 'h2', en: 'Break it with /interrogate', zh: '用 /interrogate 试着攻破它' },

  { t: 'code', lang: 'text',
    en: `/interrogate the whole branch, but skeptically. no nitpicks unless it's an actual bug or regression.` },

  { t: 'p',
    en: `<a href="../../skills/interrogate/SKILL.md"><code>/interrogate</code></a> gives the change and its intent to adversaries on the configured models, and each tries to break it with a run against the real code. Adversaries find different failures. A finding survives only when rerunning its command shows a failure that breaks the intent. The report lists every verified finding with the adversaries that found it, then what each adversary dropped and why, and applies nothing.`,
    zh: `<a href="../../skills/interrogate/SKILL.md"><code>/interrogate</code></a> 把改动及其意图交给配置好的模型上的对抗代理，每个对抗代理都要用一次针对真实代码的运行来攻破它。不同的对抗代理会发现不同的失败。只有重跑它的命令后确实出现违背意图的失败，这条发现才能留下。报告会列出每一条已验证的发现以及发现它的对抗代理，再列出每个对抗代理丢弃了什么、为什么丢弃，并且不做任何改动。` },

  { t: 'p',
    en: `Read the Dropped list too. You can override the verdict.`,
    zh: `“已丢弃”列表也要看。你可以推翻它的裁定。` },

  { t: 'h2', en: 'Prototype instead of debating', zh: '用原型代替争论' },

  { t: 'p',
    en: `Never take the first design. Ask for a few, and pick from evidence you can see:`,
    zh: `永远不要直接接受第一个设计。要几个方案，从看得见的证据里挑：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode prototype a few options for the new dropdown menu. take screenshots or videos for me to compare.` },

  { t: 'p',
    en: `The <a href="../../skills/poteto-mode/playbooks/prototype.md">Prototype playbook</a> builds throwaway sketches in a scratch directory, puts the variants behind one switcher, drives each one, and captures screenshots or timings. It also works for behavior and algorithms, not just UI. Prototypes are planning with code. They let the agent answer its own open questions by running something instead of asking you, and they leave room for an option you wouldn't have thought of.`,
    zh: `<a href="../../skills/poteto-mode/playbooks/prototype.md">原型剧本</a>会在临时目录里搭一次性的草图，把各个变体放在同一个切换开关后面，逐个驱动，并截屏或记录耗时。它不只适用于 UI，也适用于行为和算法。原型就是用代码做计划：Agent 靠跑点东西来回答自己的开放问题，而不是来问你；同时也给那些你根本想不到的方案留出了位置。` },

  { t: 'p',
    en: `The same idea scales up to a real design. Pair <code>/architect</code> with prototypes and keep a review gate:`,
    zh: `同样的思路可以放大到真实设计上。把 <code>/architect</code> 和原型配起来，再留一道评审关卡：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode we need rate limiting for external webhooks. /architect it first, and answer open questions with prototypes. let me review before proceeding.` },

  { t: 'p',
    en: `Don't spend adversaries on an abstract plan. <code>/interrogate</code> drops every finding a run does not prove, so a plan with no code behind it gives them little to break. Let prototypes settle the questions, then review what got built.`,
    zh: `不要把对抗代理浪费在抽象计划上。<code>/interrogate</code> 会丢掉每一条没有经过运行证明的发现，而一份背后没有代码的计划，几乎没什么可攻破的。先让原型把问题定下来，再去审真正造出来的东西。` },

  { t: 'h2', en: 'Write the README first for shared code', zh: '共享代码先写 README' },

  { t: 'p',
    en: `For a package or API that other code will use, start with the doc a user would read:`,
    zh: `如果是别的代码要用的包或 API，先从用户会读到的那份文档开始：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode write a tutorial for how i would use the new config package first. then /teach me why it beats the current one.` },

  { t: 'p',
    en: `Writing the tutorial first forces the caller's view. You describe the API to a hypothetical user and work back to the implementation. The doc also becomes a concrete target the agent checks its own work against. Name <a href="../../skills/technical-writing/SKILL.md"><code>/technical-writing</code></a> when the doc itself matters, so a tutorial stays a tutorial instead of drifting into reference and explanation at once.`,
    zh: `先写教程会逼着你站在调用方的角度。你要向一个假想的用户描述这套 API，再倒推回实现。这份文档还会变成 Agent 自查工作的具体靶子。如果文档本身就是交付物，就点名 <a href="../../skills/technical-writing/SKILL.md"><code>/technical-writing</code></a>，免得教程写着写着同时变成参考手册和原理解释。` },

  { t: 'h2', en: 'Plan after the design settles', zh: '等设计定了再写计划' },

  { t: 'p',
    en: `pstack has no planning skill, on purpose. When you do want a written plan, ask for it once the design is settled:`,
    zh: `pstack 故意没有提供“写计划”的技能。如果你确实想要一份书面计划，等设计定下来再要：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode turn this design into a plan. small verifiable PRs, each with its own verification steps.` },

  { t: 'p',
    en: `The <a href="../../skills/poteto-mode/playbooks/multi-phase-plan.md">Multi-phase plan playbook</a> settles any remaining open questions by prototype, then writes one section per PR, each ending in proof that the change works. A passing test suite alone doesn't count as that proof. The plan is the deliverable. The playbook doesn't implement it, and execution starts only when you say go.`,
    zh: `<a href="../../skills/poteto-mode/playbooks/multi-phase-plan.md">多阶段计划剧本</a>会先用原型把剩余问题定下来，然后每个 PR 写一节，每节最后都要给出这次改动确实有效的证明。光有测试套件全绿不算证明。计划的交付物就是计划本身：剧本不会去实现它，只有你说开始才执行。` },

  { t: 'p',
    en: `For a migration, state the bar in the prompt:`,
    zh: `如果是迁移，把验收标准写进提示词：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode plan the migration of our ui library to the new styling system. small verifiable PRs, each with visual regression checks. the result must match the original exactly, bugs included.` },

  { t: 'p',
    en: `<code>"bugs included"</code> keeps the migration from quietly fixing things on the way, which would make the old and new output impossible to compare. For a project that spans many days, you can commit the plan to the repo for a while so other agents see the work in progress. Delete it when the work lands.`,
    zh: `“连 bug 一起保留”是为了防止迁移途中顺手把一些问题悄悄修掉——那样新旧输出就没法比较了。对于要跨很多天的项目，可以先把计划提交进仓库放一阵子，让其他 Agent 看到进展。工作落地后再删掉。` },

  { t: 'h2', en: 'How much design work does a task deserve?', zh: '一个任务配多少设计工作？' },

  { t: 'p',
    en: `You might be wondering whether every change needs this. No. Most changes need none of it. A rough ladder:`,
    zh: `你可能会问：每个改动都需要这么折腾吗？不需要。大多数改动一样都不用。粗略的分级是这样：` },

  { t: 'ul',
    en: [
      `A small, finished change you're unsure about needs <code>/interrogate</code> alone.`,
      `A change that crosses function boundaries or moves ownership earns <code>/architect</code>, which brings <code>/arena</code> with it when the design is large or contested.`,
      `A standalone decision where independent attempts would help, like naming, formats, or an algorithm, is <code>/arena</code> directly.`,
      `A coverage matrix, set of parallel checks, or race with declared arms is <code>/swarm</code>.`,
      `An open question you could answer by running something, like a layout, a timing, or an approach, gets a prototype, not a debate.`,
      `A contested design that's expensive to reverse gets <code>/architect</code>, then <code>/interrogate</code> before shipping.`,
      `Work that spans several PRs gets a plan, written after the design settles.`,
    ],
    zh: [
      `一个已完成的小改动，你拿不准它有没有问题：只需要 <code>/interrogate</code>。`,
      `跨函数边界或改变归属的改动：值得 <code>/architect</code>；设计大或有争议时，它会顺带拉上 <code>/arena</code>。`,
      `独立决策，且多路尝试有帮助，比如命名、格式或算法：直接用 <code>/arena</code>。`,
      `覆盖矩阵、一组并行检查，或者有明确分支的竞速：用 <code>/swarm</code>。`,
      `跑一下就能回答的开放问题，比如布局、时序或某条路线：做原型，不要辩论。`,
      `有争议且事后很难推翻的设计：先 <code>/architect</code>，交付前再 <code>/interrogate</code>。`,
      `横跨多个 PR 的工作：等设计定了再写计划。`,
    ] },

  { t: 'p',
    en: `<code>/poteto-mode</code> already applies this ladder. Boundary-crossing work triggers <code>/architect</code> on its own, so you reach for these directly mainly when you want more or less scrutiny than the default.`,
    zh: `<code>/poteto-mode</code> 自己就会按这个梯子来。跨边界的活会自动触发 <code>/architect</code>，所以你直接点名这些技能，主要是想要比默认更多或更少的审视。` },

  { t: 'p',
    en: `Next: <a href="./05-build-and-clean.md">Build and clean the change</a>.`,
    zh: `下一章：<a href="./05-build-and-clean.md">实现改动并清理 diff</a>。` },
];
