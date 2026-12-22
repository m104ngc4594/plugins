export const meta = { id: 'ch03', num: '03' };

export default [
  { t: 'h1', en: 'Understand the code before changing it', zh: '改代码之前，先读懂代码' },

  { t: 'p',
    en: `Editing code you don't understand is how subtle regressions ship, and that's as true for the agent as for you. Agents usually fail in one of two ways. They misread what you want, or they don't have the context to do the work right. <a href="./02-poteto-mode.md#what-goes-in-a-prompt">What goes in a prompt</a> handles the first. This page handles the second.`,
    zh: `改动自己没读懂的代码，是隐蔽回归上线的常见途径——对 Agent 和对人一样成立。Agent 失败通常就两种方式：要么误解了你的意图，要么缺少把活干对的上下文。<a href="./02-poteto-mode.md#what-goes-in-a-prompt">一条提示词里该放什么</a>解决第一种，这一章解决第二种。` },

  { t: 'p',
    en: `pstack gives you four ways in. <code>/how</code> explains what the code does now. <code>/why</code> digs up the reasons it's shaped that way. <code>/teach</code> blends both into one explanation. <code>/recall</code> rebuilds your own recent context on a topic. Each one also makes the agent explain itself in words you can check. That's how you supervise an agent that may know the code better than you do.`,
    zh: `pstack 给了你四条入口。<code>/how</code> 解释代码现在在做什么；<code>/why</code> 挖出它为什么长成现在这样；<code>/teach</code> 把两者揉成一份讲解；<code>/recall</code> 重建你自己最近在某件事上的上下文。它们都会让 Agent 用你能核对的文字解释自己——这就是你监督一个可能比你更懂代码的 Agent 的方式。` },

  { t: 'img', src: 'images/understanding.jpg',
    en: `A detective studies a machine blueprint with a magnifying glass while robots fetch case files; the evidence board behind her links clues under /how and /why.`,
    zh: `侦探举着放大镜研究机器蓝图，机器人抱来一份份案卷；身后的证据板把线索分别挂在 /how 和 /why 下面。` },

  { t: 'h2', en: 'Start with a read-only investigation', zh: '从只读调查开始' },

  { t: 'p',
    en: `When the cause is unclear, ask for findings, not a fix:`,
    zh: `原因不明时，先要调查结果，不要修复：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode investigate why background jobs time out every few hours. give me what we know, what data you used, and your best hypotheses. don't change any code yet.` },

  { t: 'p',
    en: `<code>"don't change any code yet"</code> routes this to the <a href="../../skills/poteto-mode/playbooks/investigation.md">Investigation playbook</a>. It traces the code, adds <code>/why</code> for questions about motivation, and returns a cited explanation. For a choice between options, it returns a recommendation with a trade-offs table. Asking "what data you used" makes the agent separate its evidence from its guesses. When the findings point at a fix, start the fix as a new task.`,
    zh: `“先别改任何代码”会把这次任务路由到<a href="../../skills/poteto-mode/playbooks/investigation.md">调查剧本</a>。它会沿着代码追踪，遇到动机类问题会补上 <code>/why</code>，最后返回一份带引用的解释。如果是在几个方案之间做选择，它会给出推荐并附一张取舍对照表。特意问一句“你用了哪些数据”，会促使 Agent 把证据和猜测分开写。等调查结论指向某个修复时，另开一个新任务去修。` },

  { t: 'h2', en: 'Trace behavior with /how', zh: '用 /how 追踪行为' },

  { t: 'code', lang: 'text',
    en: `/how do we dedupe notifications? is there an n+1 when we look up subscribers?` },

  { t: 'p',
    en: `Ask the question you actually have. <a href="../../skills/how/SKILL.md"><code>/how</code></a> reads the code and answers at the level of a senior engineer onboarding you onto the subsystem, with the runtime flow, the key types, and the non-obvious parts. It starts one read-only subagent that explores the code and writes the explanation.`,
    zh: `问你真的想问的问题。<a href="../../skills/how/SKILL.md"><code>/how</code></a> 会读代码，再以资深工程师带你熟悉这个子系统的口吻回答：运行时流程、关键类型，以及那些不显眼的地方。它会启动一个只读子代理去探索代码并写出解释。` },

  { t: 'h2', en: 'Dig up history with /why', zh: '用 /why 挖历史' },

  { t: 'code', lang: 'text',
    en: `/why was the retry limit set to five? does the reason still hold?` },

  { t: 'p',
    en: `<a href="../../skills/why/SKILL.md"><code>/why</code></a> answers from the record, not the code. It reads the commits and PR discussions that introduced the code and each later change, and looks at other sources when that trail is thin. The answer cites what the authors wrote, marks the agent's own inferences as inferences, and says what the record does not answer, because "nobody wrote down why" is itself an answer.`,
    zh: `<a href="../../skills/why/SKILL.md"><code>/why</code></a> 依据的是记录，不是代码。它会读引入这段代码的提交和 PR 讨论，以及之后的每一次改动；记录不够时再查其他来源。答案会引用作者原话，把 Agent 自己的推断明确标成推断，并说明记录里没有回答什么——因为“没人写下原因”本身也是一个答案。` },

  { t: 'p',
    en: `The two compose naturally. <code>do why first then how</code> is a good prompt when you suspect the history explains the mess.`,
    zh: `两者可以自然组合。如果你怀疑这团乱麻的根源在历史里，<code>do why first then how</code> 就是一条好提示词。` },

  { t: 'h2', en: 'Actually understand it with /teach', zh: '用 /teach 真正弄懂' },

  { t: 'code', lang: 'text',
    en: `/teach me how this PR changes retries. convince me it fixes the cause and not the symptom.` },

  { t: 'p',
    en: `<a href="../../skills/teach/SKILL.md"><code>/teach</code></a> is for when a summary isn't enough. It runs <code>/how</code> and <code>/why</code>, for a small change maybe just one of them, and weaves the findings into a plain explanation that builds up diagram by diagram. The "convince me" framing is worth reusing. It turns the explanation into an argument you can test instead of a tour.`,
    zh: `<a href="../../skills/teach/SKILL.md"><code>/teach</code></a> 适合摘要不够用的时候。它会跑 <code>/how</code> 和 <code>/why</code>（小改动可能只跑其中一个），把发现编织成一份朴素的讲解，用一张张图逐步搭起来。“说服我”这个说法很值得复用：它把讲解变成一场你可以检验的论证，而不是走马观花。` },

  { t: 'p', en: `It works on the agent's own choices too:`, zh: `它也能用来审视 Agent 自己的选择：` },

  { t: 'code', lang: 'text',
    en: `/teach me why you implemented it this way and not with a queue. what did you trade off, and why?` },

  { t: 'p',
    en: `Teaching helps the agent as much as you. An agent that has to explain its work must read the code and back each claim with evidence, instead of stating it confidently and moving on.`,
    zh: `教的过程对 Agent 的好处不亚于对你。一个必须解释自己工作的 Agent，就得去读代码、为每个说法找证据，而不是自信地断言一句就往下走。` },

  { t: 'h2', en: 'Rebuild your own context with /recall', zh: '用 /recall 重建你自己的上下文' },

  { t: 'code', lang: 'text', en: `/recall catch me up on the export work from last week` },

  { t: 'p',
    en: `<a href="../../skills/recall/SKILL.md"><code>/recall</code></a> mines your own recent chats plus the shared record (issues, prior fixes, errors still firing) and hands back a brief on where things stand and what's next. Your old chats hold context that a fresh agent lacks, so start new work on an old topic by loading it first, then hand over the new input:`,
    zh: `<a href="../../skills/recall/SKILL.md"><code>/recall</code></a> 会挖掘你最近的对话，加上共享记录（issue、之前的修复、仍在报错的错误），交给你一份简报：现在进展到哪，下一步是什么。旧对话里有新 Agent 缺少的上下文，所以重新捡起老话题时，先加载它，再给新的输入：` },

  { t: 'code', lang: 'text',
    en: `/recall my work on the virtualized list from yesterday, then read this bug report.` },

  { t: 'p',
    en: `If you want to resume one specific chat, that's the Session pickup playbook below, not <code>/recall</code>.`,
    zh: `如果你想恢复某一个具体的对话，那是下面的“接手会话”剧本，不是 <code>/recall</code>。` },

  { t: 'h2', en: 'Take over prior work with Session pickup', zh: '用“接手会话”接管之前的工作' },

  { t: 'p',
    en: `When another agent (or you, last week) left a branch mid-flight:`,
    zh: `当另一个 Agent（或者上周的你自己）把一个分支干到一半就停了：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode take over this branch. read the decision log, figure out what's done, and continue from there. don't redo finished work.` },

  { t: 'p',
    en: `The <a href="../../skills/poteto-mode/playbooks/session-pickup.md">Session pickup playbook</a> treats the prior trail as authoritative. It reconstructs the branch state and decisions, names the resume point, and verifies inherited claims against the original goal instead of re-deriving everything from scratch.`,
    zh: `<a href="../../skills/poteto-mode/playbooks/session-pickup.md">接手会话剧本</a>把前人留下的轨迹当作权威依据。它会重建分支状态和当时的决策，指明从哪继续，并对照原始目标核实继承下来的说法，而不是从头再推一遍。` },

  { t: 'pit',
    en: `<strong>Pitfall:</strong> don't skip this page's skills because "the agent will read the code anyway." An agent that starts editing without a traced model tends to fix the symptom at the first plausible spot. <code>/how</code> first is cheaper than the second bug.`,
    zh: `别因为“反正 Agent 会读代码”就跳过这一章的技能。没有先建立可追踪的模型就动手改代码的 Agent，往往会在第一个看起来像的地方修表面症状。先跑 <code>/how</code>，比事后再修第二个 bug 便宜得多。` },

  { t: 'p',
    en: `Next: <a href="./04-design.md">Design the change</a>.`,
    zh: `下一章：<a href="./04-design.md">设计改动</a>。` },
];
