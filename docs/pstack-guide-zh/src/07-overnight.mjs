export const meta = { id: 'ch07', num: '07' };

const L = {
  en: { a: 'Check the finish condition', b: 'Make the smallest justified change', c: 'Verify against the real artifact', d: 'Progress?', yes: 'Yes', no: 'No', commit: 'Commit', discard: 'Discard', log: 'Log one decision row' },
  zh: { a: '检查完成条件', b: '做出最小且有依据的改动', c: '对照真实产物验证', d: '有进展？', yes: '是', no: '否', commit: '提交', discard: '丢弃', log: '记录一行决策' },
};

function svg(l, id) {
  return `<svg viewBox="0 0 420 320" role="img">
    <defs><marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 z" fill="currentColor"/></marker></defs>
    <rect class="box hot" x="110" y="8" width="200" height="32" rx="8"/>
    <text class="node" x="210" y="29" text-anchor="middle">${l.a}</text>
    <path class="edge" d="M210 40 V52" marker-end="url(#${id})"/>
    <rect class="box" x="110" y="56" width="200" height="32" rx="8"/>
    <text class="node" x="210" y="77" text-anchor="middle">${l.b}</text>
    <path class="edge" d="M210 88 V100" marker-end="url(#${id})"/>
    <rect class="box" x="110" y="104" width="200" height="32" rx="8"/>
    <text class="node" x="210" y="125" text-anchor="middle">${l.c}</text>
    <path class="edge" d="M210 136 V146" marker-end="url(#${id})"/>
    <polygon class="box hot" points="210,150 280,176 210,202 140,176"/>
    <text class="node" x="210" y="180" text-anchor="middle">${l.d}</text>
    <path class="edge" d="M280 176 H314" marker-end="url(#${id})"/>
    <text class="lbl" x="296" y="169" text-anchor="middle">${l.yes}</text>
    <rect class="box" x="318" y="160" width="90" height="32" rx="8"/>
    <text class="node" x="363" y="181" text-anchor="middle">${l.commit}</text>
    <path class="edge" d="M363 192 V272 H314" marker-end="url(#${id})"/>
    <path class="edge" d="M210 202 V212" marker-end="url(#${id})"/>
    <text class="lbl" x="226" y="212">${l.no}</text>
    <rect class="box" x="150" y="216" width="120" height="28" rx="8"/>
    <text class="node" x="210" y="235" text-anchor="middle">${l.discard}</text>
    <path class="edge" d="M210 244 V252" marker-end="url(#${id})"/>
    <rect class="box" x="110" y="256" width="200" height="32" rx="8"/>
    <text class="node" x="210" y="277" text-anchor="middle">${l.log}</text>
    <path class="edge" d="M210 288 V304 H50 V24 H106" marker-end="url(#${id})"/>
  </svg>`;
}

export default [
  { t: 'h1', en: 'Run work while you sleep', zh: '睡觉时也能让工作继续跑' },

  { t: 'p',
    en: `This is the payoff for everything before it. An agent you can trust to verify its own work is an agent you can leave alone with a hard task. What makes that safe isn't hope. It's a checkable finish condition, an isolated worktree or cloud agent, and a decision log you audit in the morning.`,
    zh: `这是前面所有内容换来的回报。一个你能放心让它自检的 Agent，就是一个你能丢给它难题然后走开的 Agent。让这件事安全的不是希望，而是：可检查的完成条件、隔离的工作树或云端代理，以及一份你早上能审计的决策日志。` },

  { t: 'img', src: 'images/overnight.jpg',
    en: `She waves goodnight from the door while robots keep the factory running, one updating a DECISION LOG wall board under a BUILD LOOP ACTIVE sign.`,
    zh: `她在门口挥手道晚安，机器人们继续让工厂运转，其中一个正在 BUILD LOOP ACTIVE 牌子下更新墙上的 DECISION LOG 看板。` },

  { t: 'h2', en: 'Earn the trust before the loop', zh: '先赢得信任，再开循环' },

  { t: 'p',
    en: `A loop you don't trust just produces unchecked work faster, and the mess compounds with every iteration. Before you leave one running, check that it has earned it:`,
    zh: `一个你不信任的循环，只是更快地产出没检查过的活，而且每一轮都会让烂摊子越滚越大。在放着让它自己跑之前，先确认它已经配得上这份信任：` },

  { t: 'ul',
    en: [
      `You've done the task once by hand, or watched an agent do it, so you know what good looks like.`,
      `The agent has the tools and signals you'd use yourself: the verification skill, the profiler, the logs.`,
      `Every stage proves its work and can stop the line when the work misses the bar.`,
      `You've read a few transcripts and turned the repeated failures into tools, skills, or checks.`,
    ],
    zh: [
      `这件事你亲手做过一遍，或者看 Agent 做过一遍，所以你知道“好”长什么样。`,
      `Agent 手里有你本来会用的工具和信号：验证技能、性能剖析器、日志。`,
      `每个阶段都能证明自己的工作，并且在没达标时能让整条线停下来。`,
      `你读过几份运行记录，并且已经把反复出现的失败变成了工具、技能或检查。`,
    ] },

  { t: 'p',
    en: `Make the loop autonomous only after all four hold. Until then, run it while you watch.`,
    zh: `四条都满足之后，再让循环自主运行。在那之前，盯着它跑。` },

  { t: 'h2', en: 'The overnight contract', zh: '过夜契约' },

  { t: 'p',
    en: `A good handoff has the goal, the finish condition, permissions, and an escape hatch. It doesn't need to be long:`,
    zh: `一份好的交接包含四样东西：目标、完成条件、权限，以及一个逃生口。不需要写长：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode im going to bed. migrate every caller to the new parser in a fresh worktree off <base>.
done means zero old callers, all parser fixtures pass, old api deleted.
keep a decision log. don't ask me before committing.
/loop until done. if you're truly stuck after a few hours, stop and write up why.` },

  { t: 'p', en: `Walk through what each line buys you:`, zh: `逐行看看每一句给你换来了什么：` },

  { t: 'ul',
    en: [
      `<code>"im going to bed"</code> is a session override. The agent stops asking and keeps going.`,
      `<code>"done means..."</code> turns the goal into checks every iteration can run.`,
      `<code>"fresh worktree off &lt;base&gt;"</code> keeps the run from colliding with anything else you have open.`,
      `<code>"don't ask me before committing"</code> pre-answers the permission the agent would otherwise block on.`,
      `<code>/loop</code> is Cursor's built-in wake mechanism, not a pstack skill. The <a href="../../skills/poteto-mode/playbooks/autonomous-run.md">Autonomous run playbook</a> uses it to re-check the finish condition on events or a heartbeat.`,
      `The escape hatch lets it stop at a genuine dead end and write up why, which beats eight hours of creative goal reinterpretation.`,
    ],
    zh: [
      `“im going to bed”是一次会话级覆盖：Agent 不再问你，自己往下走。`,
      `“done means……”把目标变成每一轮都能跑的检查。`,
      `“fresh worktree off <code>&lt;base&gt;</code>”让这次运行不会和你开着的其他东西撞车。`,
      `“don't ask me before committing”提前回答了 Agent 本来会卡住等你的权限问题。`,
      `<code>/loop</code> 是 Cursor 内置的唤醒机制，不是 pstack 的技能。<a href="../../skills/poteto-mode/playbooks/autonomous-run.md">自主运行剧本</a>用它来在事件发生时或按心跳重新检查完成条件。`,
      `逃生口让它在真正走不通时停下来、写下原因——这比让它花八个小时创造性地曲解目标强得多。`,
    ] },

  { t: 'p',
    en: `Because you'll review this work after stepping away, <code>/poteto-mode</code> routes it through <a href="../../skills/figure-it-out/SKILL.md"><code>/figure-it-out</code></a>, which designs the run's phases before any code and wires in the decision log.`,
    zh: `因为你要在离开之后审这些工作，<code>/poteto-mode</code> 会把它交给 <a href="../../skills/figure-it-out/SKILL.md"><code>/figure-it-out</code></a>，由它在写任何代码之前先设计好本次运行的阶段，并接上决策日志。` },

  { t: 'p',
    en: `To stop a run on purpose, tell the agent to pause, or that you're about to go offline or restart Cursor. The <a href="../../skills/poteto-mode/playbooks/pause-safely.md">Pause safely playbook</a> finishes or backs out of the current step, commits a work-in-progress checkpoint, and writes a resume note. A fresh chat picks the work up from that note through the Session pickup playbook. Saying "keep going" never triggers a pause.`,
    zh: `想主动停下一个运行，就告诉 Agent 暂停，或者告诉它你马上要离线、要重启 Cursor。<a href="../../skills/poteto-mode/playbooks/pause-safely.md">安全暂停剧本</a>会完成或退出当前步骤，提交一个进行中的检查点，并写一份续接说明。新对话会通过“接手会话”剧本从这份说明接着干。说“keep going”永远不会触发暂停。` },

  { t: 'h2', en: 'What the loop does all night', zh: '循环一整夜都在干什么' },

  { t: 'diagram', en: svg(L.en, 'arr7-en'), zh: svg(L.zh, 'arr7-zh') },

  { t: 'p',
    en: `One change, one check, one log row, every iteration. Changes that didn't help get discarded, not left to ride. A plateau means pivot, not stop, and the finish condition never quietly relaxes to declare victory.`,
    zh: `每一轮：一个改动、一次检查、一行日志。没起作用的改动会被丢弃，不会留着搭便车。进入平台期意味着换方向，而不是停下来；完成条件也永远不会悄悄放宽来宣布胜利。` },

  { t: 'h2', en: 'The morning audit', zh: '早上的审计' },

  { t: 'p',
    en: `<a href="../../skills/show-me-your-work/SKILL.md"><code>/show-me-your-work</code></a> is what makes the run reviewable. Each row records the time, phase, decision, reason, an evidence pointer, and the result, in a TSV at <code>decisions.tsv</code> (or <code>.audit/&lt;task-slug&gt;.tsv</code> when several runs share a directory). It stays local by default. Commit it when the work is ambitious enough that a reviewer needs the trail to trust the result.`,
    zh: `<a href="../../skills/show-me-your-work/SKILL.md"><code>/show-me-your-work</code></a> 是让这次运行可被审阅的关键。每一行记录时间、阶段、决策、原因、证据指针和结果，存在 <code>decisions.tsv</code>（多个运行共用一个目录时放在 <code>.audit/&lt;task-slug&gt;.tsv</code>）里，格式为 TSV。它默认只留在本地。如果工作足够大，审阅者需要靠这条轨迹才敢相信结果，就把它提交进仓库。` },

  { t: 'p', en: `When you're back, ask for the run in review form:`, zh: `回来之后，用“审阅”的口吻要一份汇报：` },

  { t: 'code', lang: 'text',
    en: `/show-me-your-work catch me up on what you did last night` },

  { t: 'p',
    en: `Before the skill hands back its summary, it spawns a reviewer on a different model family to read the trail and the transcript, and the reply ends with an Attention section listing what deserves your scrutiny. Read that section first, then the log rows it points at. You're auditing decisions, not re-reading the whole night.`,
    zh: `技能交出摘要之前，会先启动一个来自不同模型家族的审阅者去读轨迹和对话记录；回复的最后会有一个 Attention 小节，列出值得你重点看的地方。先读这一节，再顺着它指出的日志行去看。你是在审计决策，不是把一整夜重读一遍。` },

  { t: 'p',
    en: `For a quick status instead of an audit, run <a href="../../skills/ketchup/SKILL.md"><code>/ketchup</code></a> in the chat that ran the work. It reads only, and tells you in plain words what changed since your last message, with the screenshots and small diagrams the work produced. Then it lists each call waiting on you, such as a merge, an approval, or a choice between options, with its pick, the evidence, and the risk, so you can decide from the reply alone.`,
    zh: `如果只想要个快速状态而不是审计，就在跑这项工作的那个对话里运行 <a href="../../skills/ketchup/SKILL.md"><code>/ketchup</code></a>。它只读不写，用大白话告诉你自你上一条消息以来发生了什么，并附上工作过程中产出的截图和小图。然后它会列出每一个等你拍板的事项，比如合并、批准或在几个选项里做选择，并给出它的推荐、证据和风险，让你光看这条回复就能做决定。` },

  { t: 'h2', en: 'When the night holds a queue, not a task', zh: '当夜晚面对的是一个队列，而不是一个任务' },

  { t: 'p',
    en: `The contract above drives one task to one finish condition. Some nights hold more, a queue of independent changes or a whole program. Two playbooks and one skill scale the same trust up.`,
    zh: `上面的契约是把一个任务推进到一个完成条件。有些夜晚要装下更多：一队彼此独立的改动，或者一整个项目。两个剧本和一个技能可以把同样的信任放大。` },

  { t: 'p',
    en: `<a href="../../skills/poteto-mode/playbooks/autopilot-full.md">Autopilot-full</a> runs a queue of independent PRs to merged. Each PR gets one owner agent that carries it from build through merge, and no owner merges on its own verdict. A swarm of fresh verifiers checks the owner's code-ready head. A later rebase or minor fix gets one fresh verifier, and only new behavior or a large new diff calls the full swarm again. Only a clean verdict on the patch that merges authorizes the merge:`,
    zh: `<a href="../../skills/poteto-mode/playbooks/autopilot-full.md">Autopilot-full</a> 会把一队独立的 PR 一路推进到合并。每个 PR 有一个负责 Agent，从构建一路跟到合并，但任何负责人都不能凭自己的结论合并。由一群全新的验证者检查负责人提交的“代码就绪”版本。之后的变基或小修只需一名新的验证者；只有出现新行为或大块新 diff 时，才再次动用整个验证群。只有对真正要合并的那个补丁给出干净的结论，才授权合并：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode full autopilot on this queue. each item is independent. i want them merged by morning.` },

  { t: 'p',
    en: `<a href="../../skills/poteto-mode/playbooks/autopilot-stack.md">Autopilot-stack</a> is Autopilot-full without the merge. You wake up to verified PRs, each with its verdict, and you review and land them yourself. A PR stacks only on a PR it builds on. Pick it over Autopilot-full when you want your own eyes on the work before anything merges:`,
    zh: `<a href="../../skills/poteto-mode/playbooks/autopilot-stack.md">Autopilot-stack</a> 是去掉合并环节的 Autopilot-full。你醒来会看到一组已验证的 PR，每个都带着结论，由你自己审阅并合入。PR 只会叠在它所依赖的 PR 之上。如果你希望任何东西合并前都先过你的眼睛，就选它而不是 Autopilot-full：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode autopilot these five changes, but don't merge. i'll land them in the morning.` },

  { t: 'p',
    en: `A whole program, such as a migration across many packages, has no playbook of its own. <code>/poteto-mode</code> routes large or cross-cutting work to <a href="../../skills/figure-it-out/SKILL.md"><code>/figure-it-out</code></a>, which designs one rigorous run for it:`,
    zh: `一整个项目，比如横跨许多包的迁移，没有专属剧本。<code>/poteto-mode</code> 会把大型或跨领域的工作路由给 <a href="../../skills/figure-it-out/SKILL.md"><code>/figure-it-out</code></a>，由它为这项工作设计一次严谨的运行：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode migrate every package to the new store. own it until each one is converted and merged. i'll check in twice a day.` },

  { t: 'h2', en: 'Run many projects in parallel', zh: '并行跑多个项目' },

  { t: 'p',
    en: `A <a href="https://cursor.com/blog/projects">Cursor Project</a> gives one coordinator agent a persistent thread. The coordinator doesn't write code. It directs subagents, which run in the cloud by default, so the work continues when your laptop is closed. Start your prompts to the coordinator with <code>/poteto-mode</code>, and the subagents it spawns follow the playbooks. Each agent it starts reads <a href="../../skills/poteto-mode/worker.md"><code>worker.md</code></a> first, so workers hold to the kickoff's bar, decide reversible calls instead of asking you, and open PRs ready for review.`,
    zh: `一个 <a href="https://cursor.com/blog/projects">Cursor Project</a> 给协调者 Agent 一条持久的线程。协调者不写代码，它指挥子代理——子代理默认在云端运行，所以你的笔记本合上了，工作还在继续。给协调者的提示词以 <code>/poteto-mode</code> 开头，它派生的子代理就会遵循剧本。它启动的每个 Agent 都会先读 <a href="../../skills/poteto-mode/worker.md"><code>worker.md</code></a>，因此工作者会守住启动时定下的标准，对可逆的决定自己拍板而不是来问你，并且开出可以直接审阅的 PR。` },

  { t: 'p', en: `A few habits help:`, zh: `有几个习惯会有帮助：` },

  { t: 'ul',
    en: [
      `Give each body of work its own Project, such as a feature, a migration, a perf push, or a tech-debt cleanup. Several can run side by side.`,
      `Drag related chats into the Project, finished ones included. They become context for every agent in it.`,
      `Give each PR a verification swarm before it merges, and let Autopilot-stack or Autopilot-full carry the queue.`,
      `Ask the coordinator for a plan backed by data, and have it answer open questions with prototypes before it asks you.`,
    ],
    zh: [
      `给每一摊工作单独开一个 Project，比如一个功能、一次迁移、一轮性能攻坚或一次技术债清理。几个 Project 可以并排跑。`,
      `把相关的对话拖进这个 Project，已经结束的也算。它们会成为 Project 里每个 Agent 的上下文。`,
      `每个 PR 合并前都配一群验证者，再让 Autopilot-stack 或 Autopilot-full 来推队列。`,
      `向协调者要一份有数据支撑的计划，并要求它在来问你之前先用原型回答开放问题。`,
    ] },

  { t: 'p', en: `One prompt can carry a whole Project, from research through execution:`, zh: `一条提示词可以扛起一整个 Project，从调研直到执行：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode refactor this repo so its architecture is more agent friendly. use /correct and /architect on past commits and review comments to find the mistakes agents make most here. use /recall for context from past chats. answer open questions with prototypes instead of asking me. come back with a plan backed by real data. once i approve it, run it with autopilot-stack or autopilot-full, and ask me which.` },

  { t: 'h2', en: 'Let loops start themselves', zh: '让循环自己启动' },

  { t: 'p',
    en: `Every loop above still waits for you to start it. A scheduled or event-driven automation removes that step. Software maintenance splits into stages that suit this well: triage a report, reproduce it, fix it, verify the fix. Two rules keep such a line trustworthy:`,
    zh: `上面每个循环都还在等你启动。定时或事件驱动的自动化可以省掉这一步。软件维护天然分成几个适合这种方式的阶段：分诊一份报告、复现它、修复它、验证修复。两条规则让这样一条流水线值得信任：` },

  { t: 'ul',
    en: [
      `Every stage can stop the line. Triage can decide the report is expected behavior, repro can fail to reproduce it, and the fixer can judge the change too risky. Each of those outcomes is useful, because it keeps bad work from reaching the next stage, where it costs more to undo.`,
      `Every stage hands over evidence. Repro attaches screenshots and video of the broken state, and the fix attaches before-and-after proof. A human can then check that the agent fixed the right thing before reading a line of code.`,
    ],
    zh: [
      `每个阶段都能叫停整条线。分诊可以判定报告描述的是预期行为，复现可以复现不出来，修复者可以判断改动风险太大。这些结果都有用，因为它们防止坏工作流到下一阶段——到了那里再撤销，代价更高。`,
      `每个阶段都交出证据。复现阶段附上故障状态的截图和视频，修复阶段附上改动前后的证明。这样人不用读一行代码，就能先核对 Agent 修的是不是对的东西。`,
    ] },

  { t: 'p',
    en: `pstack ships this as a dormant <a href="../../automations/benny/README.md">automation pack</a> for Slack issue reports. One automation triages each report. The other reproduces confirmed bugs and may prepare a small draft fix. Point an agent at its <a href="../../automations/benny/FOR_AGENTS.md"><code>FOR_AGENTS.md</code></a> and name the target repository to set it up.`,
    zh: `pstack 把它作为一套休眠的<a href="../../automations/benny/README.md">自动化包</a>提供，面向 Slack 里的问题报告。一个自动化给每份报告分诊，另一个复现已确认的 bug，并可能准备一个小型修复草稿。让一个 Agent 去读它的 <a href="../../automations/benny/FOR_AGENTS.md"><code>FOR_AGENTS.md</code></a>，并指明目标仓库，就能把它搭起来。` },

  { t: 'pit',
    en: `<strong>Pitfall:</strong> a duration is not a finish condition. "work on this for 4 hours" gives the agent nothing to check, and you'll wake up to four hours of motion instead of a result. Give <code>/loop</code> a predicate that can pass or fail.`,
    zh: `时长不是完成条件。“做上 4 个小时”没有给 Agent 任何可检查的东西，你醒来得到的会是四个小时的动作，而不是一个结果。给 <code>/loop</code> 一个能判定通过或失败的谓词。` },

  { t: 'p',
    en: `Next: <a href="./08-principles.md">Steer with principle names</a>.`,
    zh: `下一章：<a href="./08-principles.md">用原则名称给 Agent 纠偏</a>。` },
];
