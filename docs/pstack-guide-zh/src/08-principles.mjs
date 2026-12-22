export const meta = { id: 'ch08', num: '08' };

export default [
  { t: 'h1', en: 'Steer with principle names', zh: '用原则名称给 Agent 纠偏' },

  { t: 'p',
    en: `pstack ships 24 principles as individual skills. <code>/poteto-mode</code> reads their index at the start of every multi-step task, applies the ones the task triggers, and names each applied principle in its reply along with the decision it changed.`,
    zh: `pstack 把 24 条原则各自做成了独立的技能。每个多步骤任务开始时，<code>/poteto-mode</code> 会先读一遍原则索引，应用任务触发的那些原则，并在回复里点名每一条用到的原则，以及它改变了哪个决定。` },

  { t: 'p',
    en: `You don't invoke principles. You use their names to steer. Each name points at a complete rule the agent has already read, so one phrase redirects the work more precisely than a paragraph of instructions.`,
    zh: `原则不是用来“调用”的，而是用名字来给 Agent 纠偏。每个名字都对应一条 Agent 已经读过的完整规则，所以一个短语比一整段说明还能精准地把工作拨回正轨。` },

  { t: 'h2', en: 'Steering in practice', zh: '纠偏实战' },

  { t: 'p',
    en: `Say the agent is about to bolt a new adapter onto three existing ones:`,
    zh: `假设 Agent 正准备在三个现有适配器旁边再硬加一个新适配器：` },

  { t: 'code', lang: 'text',
    en: `use subtract before you add. delete the obsolete adapters first, then design what's left.` },

  { t: 'p', en: `Say it claims success because the build passed:`, zh: `假设它因为构建通过就宣称成功了：` },

  { t: 'code', lang: 'text',
    en: `apply prove it works. run the real import flow and show me the written records.` },

  { t: 'p', en: `Say two parallel attempts are about to write to the same branch:`, zh: `假设两个并行尝试即将写同一个分支：` },

  { t: 'code', lang: 'text',
    en: `separate before serializing shared state. give each attempt its own worktree, no locks.` },

  { t: 'p',
    en: `Each phrase lands because the rule behind it is specific. The agent still has to say, in its reply, which decision the rule changed. A principle citation with no decision behind it means the agent named the rule without applying it.`,
    zh: `每一句都能奏效，是因为背后的规则足够具体。Agent 仍然必须在回复里说明这条规则改变了哪个决定。如果只引用原则却说不清改变了什么决定，就说明它只是报了个名字，并没有真的应用。` },

  { t: 'h2', en: 'The 24, briefly', zh: '24 条原则速览' },

  { t: 'p', en: `The core principles decide how much to build and when to rethink the design:`, zh: `核心原则决定要造多少东西，以及什么时候该重新想设计：` },

  { t: 'ul',
    en: [
      `<a href="../../skills/principle-laziness-protocol/SKILL.md">Laziness Protocol</a> prefers deletion and the smallest change that solves the problem.`,
      `<a href="../../skills/principle-foundational-thinking/SKILL.md">Foundational Thinking</a> chooses the core data structures before writing logic.`,
      `<a href="../../skills/principle-redesign-from-first-principles/SKILL.md">Redesign from First Principles</a> integrates a new requirement as if it had been there from day one.`,
      `<a href="../../skills/principle-attack-the-premise/SKILL.md">Attack the Premise</a> writes down the premise that two or more failed fixes shared and tests it directly before the next fix.`,
      `<a href="../../skills/principle-subtract-before-you-add/SKILL.md">Subtract Before You Add</a> removes dead weight before building on top of it.`,
      `<a href="../../skills/principle-minimize-reader-load/SKILL.md">Minimize Reader Load</a> collapses layers and hidden state a reader must hold in their head.`,
      `<a href="../../skills/principle-outcome-oriented-execution/SKILL.md">Outcome-Oriented Execution</a> converges rewrites on the target design instead of preserving throwaway compatibility states.`,
      `<a href="../../skills/principle-experience-first/SKILL.md">Experience First</a> chooses the user's result over implementation convenience.`,
      `<a href="../../skills/principle-exhaust-the-design-space/SKILL.md">Exhaust the Design Space</a> builds two or three competing prototypes when there's no precedent.`,
      `<a href="../../skills/principle-build-the-lever/SKILL.md">Build the Lever</a> builds the script that does or proves the work, so a reviewer can rerun it. When an agent keeps doing the same thing by hand, have it write the tool or skill it wishes it had. If a script can do a step the same way every time, use the script, and save agents for the judgment calls.`,
    ],
    zh: [
      `<a href="../../skills/principle-laziness-protocol/SKILL.md">懒惰协议</a>：优先删除，优先用能解决问题的最小改动。`,
      `<a href="../../skills/principle-foundational-thinking/SKILL.md">基础思维</a>：写逻辑之前先把核心数据结构选好。`,
      `<a href="../../skills/principle-redesign-from-first-principles/SKILL.md">从第一性原理重新设计</a>：把新需求当成第一天就存在的那样整合进来。`,
      `<a href="../../skills/principle-attack-the-premise/SKILL.md">攻击前提</a>：写下两次或多次失败修复共同依赖的前提，在下一次修复前直接检验它。`,
      `<a href="../../skills/principle-subtract-before-you-add/SKILL.md">先减后加</a>：先把死重去掉，再在其上构建。`,
      `<a href="../../skills/principle-minimize-reader-load/SKILL.md">最小化读者负担</a>：收掉读者必须在脑子里记住的层次和隐藏状态。`,
      `<a href="../../skills/principle-outcome-oriented-execution/SKILL.md">结果导向执行</a>：重写要收敛到目标设计，而不是保留一次性的兼容状态。`,
      `<a href="../../skills/principle-experience-first/SKILL.md">体验优先</a>：用户得到的结果优先于实现上的省事。`,
      `<a href="../../skills/principle-exhaust-the-design-space/SKILL.md">穷尽设计空间</a>：没有先例时，做两三个互相竞争的原型。`,
      `<a href="../../skills/principle-build-the-lever/SKILL.md">打造杠杆</a>：把干活或证明工作的过程做成脚本，让审阅者可以重跑。当 Agent 反复手工做同一件事时，让它把想要的那个工具或技能写出来。如果一个步骤能用脚本每次都按同样的方式完成，就用脚本，把 Agent 留给需要判断的地方。`,
    ] },

  { t: 'p', en: `The architecture principles decide where state, validation, and compatibility live:`, zh: `架构原则决定状态、校验和兼容性放在哪里：` },

  { t: 'ul',
    en: [
      `<a href="../../skills/principle-model-the-domain/SKILL.md">Model the Domain</a> encodes repeated rules in one structure, not scattered conditionals.`,
      `<a href="../../skills/principle-boundary-discipline/SKILL.md">Boundary Discipline</a> validates at the boundary and trusts internal types.`,
      `<a href="../../skills/principle-type-system-discipline/SKILL.md">Type System Discipline</a> makes illegal states unrepresentable.`,
      `<a href="../../skills/principle-make-operations-idempotent/SKILL.md">Make Operations Idempotent</a> converges retries on the same end state.`,
      `<a href="../../skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md">Migrate Callers Then Delete Legacy APIs</a> migrates and deletes in one wave.`,
      `<a href="../../skills/principle-separate-before-serializing-shared-state/SKILL.md">Separate Before Serializing Shared State</a> removes the sharing before adding coordination.`,
    ],
    zh: [
      `<a href="../../skills/principle-model-the-domain/SKILL.md">为领域建模</a>：把重复的规则编码进一个结构，而不是散落成条件分支。`,
      `<a href="../../skills/principle-boundary-discipline/SKILL.md">边界纪律</a>：在边界处校验，在内部信任类型。`,
      `<a href="../../skills/principle-type-system-discipline/SKILL.md">类型系统纪律</a>：让非法状态无法被表示出来。`,
      `<a href="../../skills/principle-make-operations-idempotent/SKILL.md">让操作幂等</a>：让重试收敛到同一个终态。`,
      `<a href="../../skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md">先迁移调用方，再删除旧 API</a>：迁移和删除在同一波里完成。`,
      `<a href="../../skills/principle-separate-before-serializing-shared-state/SKILL.md">先分离，再串行化共享状态</a>：先消除共享，再考虑加协调机制。`,
    ] },

  { t: 'p', en: `The verification principles define what counts as proof:`, zh: `验证原则定义什么才算证据：` },

  { t: 'ul',
    en: [
      `<a href="../../skills/principle-prove-it-works/SKILL.md">Prove It Works</a> verifies the real artifact, not a proxy.`,
      `<a href="../../skills/principle-fix-root-causes/SKILL.md">Fix Root Causes</a> reproduces and traces to the cause before changing code.`,
      `<a href="../../skills/principle-sequence-verifiable-units/SKILL.md">Sequence Work into Verifiable Units</a> ends each small unit in a check before starting the next.`,
      `<a href="../../skills/principle-test-behavior-not-implementation/SKILL.md">Test Behavior, Not Implementation</a> asserts what the code's users can observe, so a test fails when that behavior breaks and survives a change to the internals.`,
      `<a href="../../skills/principle-explain-the-number/SKILL.md">Explain the Number</a> names what limits a measured number and rules out that it measured something else, before anyone trusts or reports it. <a href="../../skills/benchmark-checklist/SKILL.md"><code>/benchmark-checklist</code></a> turns it into seven questions you answer from real runs.`,
    ],
    zh: [
      `<a href="../../skills/principle-prove-it-works/SKILL.md">证明它有效</a>：验证真实产物，不是替身。`,
      `<a href="../../skills/principle-fix-root-causes/SKILL.md">修复根因</a>：改代码之前先复现并追踪到根因。`,
      `<a href="../../skills/principle-sequence-verifiable-units/SKILL.md">把工作切成可验证的单元</a>：每个小单元以一次检查收尾，再开始下一个。`,
      `<a href="../../skills/principle-test-behavior-not-implementation/SKILL.md">测行为，不测实现</a>：断言代码使用者能观察到的东西，这样行为一坏测试就失败，而内部实现改动时测试仍能存活。`,
      `<a href="../../skills/principle-explain-the-number/SKILL.md">解释这个数字</a>：在任何人相信或汇报一个测量数字之前，先说明是什么限制了它，并排除它测到的是别的东西的可能。<a href="../../skills/benchmark-checklist/SKILL.md"><code>/benchmark-checklist</code></a> 把它变成七个要用真实运行来回答的问题。`,
    ] },

  { t: 'p', en: `The delegation principles keep parallel work sane:`, zh: `委派原则让并行工作保持清醒：` },

  { t: 'ul',
    en: [
      `<a href="../../skills/principle-guard-the-context-window/SKILL.md">Guard the Context Window</a> routes bulk reading to subagents and keeps findings in the main chat.`,
      `<a href="../../skills/principle-never-block-on-the-human/SKILL.md">Never Block on the Human</a> proceeds on reversible work and presents the result.`,
    ],
    zh: [
      `<a href="../../skills/principle-guard-the-context-window/SKILL.md">守住上下文窗口</a>：把大量阅读交给子代理，主对话只保留结论。`,
      `<a href="../../skills/principle-never-block-on-the-human/SKILL.md">永远不要卡在等人上</a>：可逆的工作先做下去，做完把结果摆出来。`,
    ] },

  { t: 'p', en: `And one meta principle:`, zh: `还有一条元原则：` },

  { t: 'ul',
    en: [
      `<a href="../../skills/principle-encode-lessons-in-structure/SKILL.md">Encode Lessons in Structure</a> turns advice you've repeated twice into a lint, check, or script. <a href="../../skills/correct/SKILL.md"><code>/correct</code></a> applies it to a whole repo, as shown in <a href="./09-make-it-yours.md#fix-the-environment-with-correct">Make it yours</a>.`,
    ],
    zh: [
      `<a href="../../skills/principle-encode-lessons-in-structure/SKILL.md">把教训编码进结构</a>：把重复说过两遍的建议变成 lint 规则、检查或脚本。<a href="../../skills/correct/SKILL.md"><code>/correct</code></a> 会把它应用到整个仓库，见<a href="./09-make-it-yours.md#fix-the-environment-with-correct">打造你自己的版本</a>。`,
    ] },

  { t: 'p',
    en: `Don't memorize the list. Skim it now, then come back when you catch the agent doing something a name here would have prevented. That's how the vocabulary sticks.`,
    zh: `不用背这张清单。现在扫一眼，等哪天你撞见 Agent 干了某件这里的名字本可以防住的事，再回来查。词汇就是这样记住的。` },

  { t: 'p',
    en: `Next: <a href="./09-make-it-yours.md">Make it yours</a>.`,
    zh: `下一章：<a href="./09-make-it-yours.md">打造你自己的版本</a>。` },
];
