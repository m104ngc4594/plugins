export const meta = { id: 'ch06', num: '06' };

export default [
  { t: 'h1', en: 'Verify the result and open a PR', zh: '验证结果，提交 PR' },

  { t: 'p',
    en: `"It compiles" is not evidence. The <a href="../../skills/principle-prove-it-works/SKILL.md">Prove It Works principle</a> makes the agent check the real artifact before it reports success, and your job is to make "the real artifact" checkable. This page covers stating a finish condition, vetting a measured number, generating a verification skill for your app, formally verifying a property tests rarely reach, opening the PR, and driving it to merged.`,
    zh: `“能编译”不是证据。<a href="../../skills/principle-prove-it-works/SKILL.md">“证明它有效”原则</a>要求 Agent 在汇报成功之前检查真实产物，而你的任务是让“真实产物”变得可检查。这一章讲：如何说清完成条件、如何审查测量出来的数字、为你的应用生成验证技能、对测试很少触达的性质做形式化验证、提交 PR，以及把它一路推进到合并。` },

  { t: 'p',
    en: `Verification is the slowest step in most agent work, because it's the step that usually waits on a human. Make the agent able to do it, and you stop being the bottleneck. Skip it, and running more agents only gets you more unchecked work to review.`,
    zh: `在大多数 Agent 工作里，验证是最慢的一步，因为它通常要等人。让 Agent 自己会验证，你就不再是瓶颈。跳过验证，多跑几个 Agent 只会给你堆出更多未经检查、等着你审的活。` },

  { t: 'img', src: 'images/verification.jpg',
    en: `A prototype plane flies a real test course while she times it with a stopwatch and robots film and checklist the run; the terminal reads verify: pass, evidence: captured.`,
    zh: `一架原型飞机正在真实赛道上试飞，她拿着秒表计时，机器人负责拍摄并逐项核对清单；终端上显示 verify: pass, evidence: captured。` },

  { t: 'h2', en: 'State the finish condition up front', zh: '一开始就说清完成条件' },

  { t: 'p',
    en: `Put what done means in the first prompt, in whatever words fit:`,
    zh: `在第一条提示词里就写清怎样算完成，用什么措辞都行：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode add json output to this command. text output stays byte-identical, the json parses, both run against the sample project. show me the evidence.` },

  { t: 'p',
    en: `Now the agent has three checks it can run, not a mood to satisfy. When the reply comes back, it should carry the exact commands and outputs. If a check couldn't run, a good reply says "inconclusive". A confident reply without evidence is a warning sign.`,
    zh: `现在 Agent 手里有三项可以执行的检查，而不是一种要去讨好的心情。回复回来时，应该带着确切的命令和输出。如果某项检查没能跑起来，好的回复会写“尚无结论”。没有证据却很自信的回复，是个危险信号。` },

  { t: 'p', en: `Match the check to the change:`, zh: `检查方式要和改动类型匹配：` },

  { t: 'ul',
    en: [
      `A CLI change runs the real command.`,
      `A UI change walks the changed flow in the running app. When it must match a reference pixel for pixel, the <a href="../../skills/poteto-mode/playbooks/visual-parity.md">Visual parity playbook</a> diffs screenshots against a frozen baseline instead of judging by eye.`,
      `A parser or migration replays a saved input.`,
      `A perf change compares before and after profiles.`,
      `A storage change reads back the written value.`,
    ],
    zh: [
      `CLI 改动：跑真实命令。`,
      `UI 改动：在运行中的应用里走一遍改动过的流程。如果必须和参考稿逐像素一致，<a href="../../skills/poteto-mode/playbooks/visual-parity.md">视觉对齐剧本</a>会把截图和冻结的基线做差异对比，而不是靠肉眼判断。`,
      `解析器或迁移：回放一份保存好的输入。`,
      `性能改动：对比改动前后的 profile。`,
      `存储改动：读回写入的值。`,
    ] },

  { t: 'p',
    en: `Ask for the proof as an artifact you can inspect yourself: the failing test and then the passing one, a before-and-after video, the trace, the screenshot. If the fix already merged, ask for the same check again on main. An artifact beats a plausible explanation, because you can challenge it without replaying the whole run.`,
    zh: `要一份你自己能检查的证据产物：先失败后通过的测试、改动前后的视频、trace、截图。如果修复已经合并，就让它在 main 上把同样的检查再跑一遍。证据产物胜过听起来合理的解释，因为你可以直接质疑它，不用把整场运行重放一遍。` },

  { t: 'p',
    en: `For a small diff you don't fully trust, <a href="../../skills/blast-radius/SKILL.md"><code>/blast-radius</code></a> finds what it could break elsewhere. It finds the one fact that makes the change safe and proves that fact by running code, not by arguing for it.`,
    zh: `对于一份你不太放心的小 diff，<a href="../../skills/blast-radius/SKILL.md"><code>/blast-radius</code></a> 会找出它可能在别处弄坏什么。它会找到那个能让这次改动安全的关键事实，并通过运行代码来证明这个事实，而不是靠嘴论证。` },

  { t: 'h2', en: 'Vet a measured number with /benchmark-checklist', zh: '用 /benchmark-checklist 审查测量数字' },

  { t: 'p',
    en: `A before-and-after number is the easiest evidence to get wrong by accident. A warm cache, a debug build on one side, or work that never ran inside the timed region can each produce a convincing speedup. Before you report or act on a number, type:`,
    zh: `改动前后的数字，是最容易无意中搞错的证据。热缓存、一侧用了 debug 构建、或者计时段里根本没干那件活，任何一条都能造出一个看起来很可信的加速比。在汇报或依据某个数字行动之前，先输入：` },

  { t: 'code', lang: 'text',
    en: `/benchmark-checklist vet the export speedup before it goes in the pr` },

  { t: 'p',
    en: `<a href="../../skills/benchmark-checklist/SKILL.md"><code>/benchmark-checklist</code></a> asks seven questions and wants evidence from a run for each:`,
    zh: `<a href="../../skills/benchmark-checklist/SKILL.md"><code>/benchmark-checklist</code></a> 会问七个问题，每个都要求拿出一次真实运行作证据：` },

  { t: 'ol',
    en: [
      `What limits the number, and why isn't it double?`,
      `Did every side run tuned the way production runs?`,
      `Does the result break a physical limit, like disk bandwidth or core count?`,
      `Did anything error or return wrong output?`,
      `Does it reproduce over alternating runs, with a median and a range?`,
      `Does it matter end to end, on the path a user waits on?`,
      `Did the work actually happen inside the timed region?`,
    ],
    zh: [
      `限制这个数字的瓶颈是什么？为什么不是它的两倍？`,
      `对比的每一侧，是否都按生产环境的方式调优过？`,
      `结果有没有突破物理上限，比如磁盘带宽或 CPU 核数？`,
      `有没有报错，或者返回了错误输出？`,
      `交替多次运行时能否复现？有没有给出中位数和范围？`,
      `它在端到端上重要吗？是否落在用户需要等待的路径上？`,
      `该做的工作真的发生在计时段里吗？`,
    ] },

  { t: 'p',
    en: `The verdict comes back as faster, slower, no measurable difference, or inconclusive, with the run count, range, and limiter. It says inconclusive when it can't name the limiter or a side ran untuned. <code>/poteto-mode</code> already runs the checklist inside the Perf issue and Hillclimb playbooks, so you type it yourself when you measured something outside them, or when someone else's number looks too good. It's the working form of the <a href="../../skills/principle-explain-the-number/SKILL.md">Explain the Number principle</a>.`,
    zh: `结论会是“更快”“更慢”“没有可测量的差异”或“尚无结论”，并附上运行次数、范围和限制因素。如果它说不出限制因素，或者有一侧没按生产配置调优，就会给“尚无结论”。<code>/poteto-mode</code> 在性能问题和爬坡剧本里已经自动跑了这份清单，所以只有当你在这两个剧本之外测了数字，或者别人给的数字好得可疑时，才需要自己输入。它是<a href="../../skills/principle-explain-the-number/SKILL.md">“解释这个数字”原则</a>的可操作形式。` },

  { t: 'h2', en: 'Create a project verification skill', zh: '创建项目验证技能' },

  { t: 'p',
    en: `The UI bullet above hides a real requirement. The agent needs a scripted way to drive your app. If your project has one, great. If not, run:`,
    zh: `上面 UI 那一条藏着一个硬性要求：Agent 需要一种用脚本驱动你应用的办法。项目里已经有最好；没有就运行：` },

  { t: 'code', lang: 'text', en: `/create-verification-skill` },

  { t: 'p',
    en: `<a href="../../skills/create-verification-skill/SKILL.md"><code>/create-verification-skill</code></a> interviews the repository, not you. It works out what a user touches, how the app launches locally, what can drive it (an existing harness first, otherwise browser and CDP, a PTY, or plain HTTP), what evidence proves behavior, and whether two instances can run side by side. It asks you only what the code can't answer.`,
    zh: `<a href="../../skills/create-verification-skill/SKILL.md"><code>/create-verification-skill</code></a> 采访的是仓库，不是你。它会弄清楚：用户会碰到什么、应用在本地怎么启动、能用什么来驱动（优先用现有验证框架，否则用浏览器加 CDP、PTY 或纯 HTTP）、什么证据能证明行为、以及两个实例能不能并排运行。只有代码回答不了的问题才会问你。` },

  { t: 'p',
    en: `It writes <code>.cursor/skills/verify-&lt;app&gt;/</code>, agent-facing instructions with exact Launch, Doctor, Drive, Evidence, and Cleanup sections, a Helpers section for any script it ships, plus a feature map under <code>features/</code> that indexes what the app does and what result proves each feature works. The skill ships a <a href="../../skills/create-verification-skill/references/feature-map-example/">worked feature-map example</a> with a README index and one file per feature using the four required H2s. Before handing it over, the generator proves the skill once end to end: launch, doctor check, drive one feature, capture evidence, clean up, then confirm the evidence survived the cleanup. If that proof fails, don't use the output.`,
    zh: `它会写出 <code>.cursor/skills/verify-&lt;app&gt;/</code>，一份面向 Agent 的说明，包含确切的 Launch、Doctor、Drive、Evidence 和 Cleanup 各节，一个介绍随附脚本的 Helpers 节，以及 <code>features/</code> 下的功能地图，索引应用有哪些功能、什么结果能证明每个功能正常。技能还附带一份<a href="../../skills/create-verification-skill/references/feature-map-example/">完整的功能地图示例</a>，带 README 索引，每个功能一个文件，使用规定的四个 H2 标题。交付之前，生成器会端到端地证明一次：启动、doctor 检查、驱动一个功能、采集证据、清理，然后确认证据在清理后仍然保留。如果这次证明失败，就不要用它的产出。` },

  { t: 'p',
    en: `From then on, "verify it in the app" is a step any agent can execute, in this repo, with no setup conversation. Name it in the prompt when you want the proof in a specific form:`,
    zh: `从那以后，“在应用里验证一下”就成了任何 Agent 在这个仓库里都能执行的步骤，不需要再交代怎么搭环境。想要特定形式的证据时，就在提示词里点名它：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode build the bulk-archive action. use /verify-<app> to verify your changes and show me a video and screenshots as proof.` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode repro this with /verify-<app>. if it repros on main, fix it and show me a video as proof.` },

  { t: 'p',
    en: `Once the verify skill works, a <a href="../../skills/swarm/SKILL.md"><code>/swarm</code></a> can split a full pass by feature-map entry and aggregate the results. A swarm of verifiers also confirms a perf win over a big enough sample, or fuzzes the app for regressions before a PR ships.`,
    zh: `验证技能跑通之后，<a href="../../skills/swarm/SKILL.md"><code>/swarm</code></a> 可以按功能地图的条目把一整轮验证拆开并行，再汇总结果。一群验证者还能用足够大的样本确认性能收益，或者在 PR 交付前对应用做模糊测试找回归。` },

  { t: 'p',
    en: `Treat the verification skill as infrastructure, not a one-off. Commit it, so every person and every agent on the team drives the app the same way. Then <a href="../../skills/principle-build-the-lever/SKILL.md">build the lever</a>. When agents keep writing throwaway scripts to click through the app, ask for a small control CLI that the skill calls instead. Agents spend fewer tokens, and every run becomes repeatable. A CLI that agents use well has these traits:`,
    zh: `把验证技能当作基础设施，而不是一次性的东西。把它提交进仓库，让团队里每个人、每个 Agent 都用同一种方式驱动应用。然后去<a href="../../skills/principle-build-the-lever/SKILL.md">打造杠杆</a>：当 Agent 反复写一次性脚本来点击应用时，就让它们改做一个小型控制 CLI，供技能调用。这样 Agent 花的 token 更少，每次运行也都可复现。一个好用的、面向 Agent 的 CLI 有这些特点：` },

  { t: 'ul',
    en: [
      `A few composable commands, each doing real work, rather than many thin ones.`,
      `A <code>--dry-run</code> option on anything destructive.`,
      `Subcommands that reveal features gradually instead of all at once.`,
      `Error messages that say what to do instead.`,
      `Rich <code>--help</code> text.`,
      `Machine-readable output, such as JSON.`,
    ],
    zh: [
      `少数几个可组合的命令，每个都干实事，而不是一大堆薄封装。`,
      `任何破坏性操作都提供 <code>--dry-run</code>。`,
      `子命令循序渐进地暴露功能，而不是一次全摊开。`,
      `错误信息会告诉你接下来该怎么做。`,
      `内容详实的 <code>--help</code> 文本。`,
      `机器可读的输出，比如 JSON。`,
    ] },

  { t: 'p',
    en: `While you're there, make the dev setup repeatable too: seeded data, test users, and one command that brings the environment up the same way every time.`,
    zh: `顺手也把开发环境搭建成可复现的：预置数据、测试用户，再加一条命令，每次都能以同样的方式把环境拉起来。` },

  { t: 'h2', en: 'Keep the verification skill honest', zh: '让验证技能保持诚实' },

  { t: 'p',
    en: `Apps change, and feature maps go out of date. Run this at least once a day, ideally from a scheduled automation so nobody has to remember:`,
    zh: `应用在变，功能地图会过期。至少每天跑一次，最好挂在一个定时自动化上，省得有人惦记：` },

  { t: 'code', lang: 'text', en: `/maintain-verification-skill` },

  { t: 'p',
    en: `<a href="../../skills/maintain-verification-skill/SKILL.md"><code>/maintain-verification-skill</code></a> audits the generated skill: one read-only source reader per feature in parallel, then one live pass that drives every mapped feature. It ends in exactly one of three outcomes. <code>clean</code> means full coverage and nothing to ship. <code>changed</code> means one PR of proven corrections, confined to the verification skill's own directory. <code>blocked</code> names the blocker. It never edits product code. If the live pass catches a product regression, it reports the regression instead of hiding it with a doc edit.`,
    zh: `<a href="../../skills/maintain-verification-skill/SKILL.md"><code>/maintain-verification-skill</code></a> 会审计生成的技能：先为每个功能并行跑一个只读源码阅读器，再跑一轮实时检查，驱动地图上的每个功能。结果只会是三种之一：<code>clean</code> 表示覆盖完整、无需提交；<code>changed</code> 表示生成一个只包含已验证修正的 PR，且只改验证技能自己的目录；<code>blocked</code> 会指明卡在哪里。它从不修改产品代码。如果实时检查抓到产品回归，它会如实报告回归，而不是改文档把它盖过去。` },

  { t: 'h2', en: 'Prove a property with a formal verification skill', zh: '用形式化验证技能证明一条性质' },

  { t: 'p',
    en: `A verification skill proves the paths you drive. Some bugs live on paths nobody drives: two retries that overlap, a lock that expires mid-write, a state change that arrives out of order. Tests rarely reach those cases. For code where such a bug is costly, run:`,
    zh: `验证技能证明的是你驱动到的那些路径。有些 bug 住在没人驱动的路径上：两次重试重叠、锁在写入中途过期、状态变更乱序到达。测试很少能碰到这些情况。如果这类 bug 在你的代码里代价很高，就运行：` },

  { t: 'code', lang: 'text', en: `/create-formal-verification-skill` },

  { t: 'p',
    en: `<a href="../../skills/create-formal-verification-skill/SKILL.md"><code>/create-formal-verification-skill</code></a> picks the target from the code: a promise the code makes, where a break harms users and tests rarely reach the case that breaks it. It picks the strongest target, not the easiest to verify. Name an area or a bug to start there instead:`,
    zh: `<a href="../../skills/create-formal-verification-skill/SKILL.md"><code>/create-formal-verification-skill</code></a> 会从代码里挑目标：一条代码许下的承诺，一旦被打破就会伤害用户，而测试又很少能触达打破它的情形。它会挑最强的目标，而不是最好验证的。你也可以点名一个领域或一个 bug 作为起点：` },

  { t: 'code', lang: 'text',
    en: `/create-formal-verification-skill the job lease and retry logic. a job must never run twice at once.` },

  { t: 'p',
    en: `The question picks the tool. Whether events can happen in a bad order suits a model checker over a small model of the design, and TLA+ is the default for that in any language. Whether the code behaves for every input suits a verifier that runs on the code. If no verifier runs on your language, the agent says so and tests the real code with generated inputs, not a hand-written model of the function. A property that must hold at every size can need a proof. The agent tells you which tool it chose and why.`,
    zh: `问题决定工具。要问的是“事件会不会以糟糕的顺序发生”，适合对设计的一个小模型跑模型检验器，这类问题在任何语言里默认都用 TLA+。要问的是“代码对每个输入是否都表现正确”，适合用直接在代码上运行的验证器。如果某种语言上没有可用的验证器，Agent 会直说，并用生成的输入去测试真实代码，而不是手写一个函数模型。必须在任意规模下都成立的性质，可能需要形式化证明。Agent 会告诉你它选了哪个工具，以及为什么。` },

  { t: 'p',
    en: `It verifies one property and shows that property failing on a broken variant of the code, because a check you've never seen fail proves nothing. When the current code already breaks the property, you get the counterexample as a short sequence of steps in your code's terms. The property stays as stated, so the finding stays a finding. Product code doesn't change unless you ask.`,
    zh: `它只验证一条性质，并且会先在这段代码的一个故意弄坏的变体上展示这条性质确实会失败——因为一个你从没见过失败的检查，什么也证明不了。如果当前代码本身就已经违反这条性质，你会拿到一个用你代码里的术语表述的短步骤序列作为反例。性质保持原样不改，所以发现仍然是发现。除非你要求，产品代码不会被改动。` },

  { t: 'p',
    en: `It writes a project-local skill that tells the next agent whether a change touches the verified code, how to run the check with one command, and how to tell a real bug from a modeling error. Before handing it over, the generator follows that skill once on a scratch change that breaks the property, and the check must catch it. The handoff says what was verified, with which tool and bounds, what the check found, and what it doesn't cover. A pass covers the model or the bound, not the whole system.`,
    zh: `它会写出一个项目内技能，告诉下一个 Agent：这次改动是否碰到了被验证的代码、如何用一条命令跑检查、以及如何区分真正的 bug 和建模错误。交付之前，生成器会按这个技能对一次故意破坏该性质的临时改动走一遍，检查必须能抓住它。交接说明会写清楚：验证了什么、用的什么工具和边界、检查发现了什么、以及它不覆盖什么。检查通过，覆盖的是模型或边界，不是整个系统。` },

  { t: 'p',
    en: `The skill also records which code each check covers and the commit where the check last matched it. Merges and refactors that skip the skill can leave the check passing on a description of code that's gone. After them, run <a href="../../skills/maintain-formal-verification-skill/SKILL.md"><code>/maintain-formal-verification-skill</code></a>. It updates the verification from the code, reruns it, shows that each updated check can still fail, and tells you whether each failure is drift in the verification or a bug in the code.`,
    zh: `技能还会记录每项检查覆盖哪些代码，以及它最后一次与代码匹配时的提交。绕过这个技能的合并和重构，可能让检查继续对着一段已经不存在的代码描述报通过。做这类改动之后，运行 <a href="../../skills/maintain-formal-verification-skill/SKILL.md"><code>/maintain-formal-verification-skill</code></a>。它会依据当前代码更新验证、重新运行、证明每项更新后的检查仍然能够失败，并告诉你每个失败是验证本身漂移了，还是代码真的有 bug。` },

  { t: 'h2', en: 'Show the behavior as a statechart', zh: '用状态图展示行为' },

  { t: 'code', lang: 'text',
    en: `/statechart what the user sees when they edit a note offline` },

  { t: 'p',
    en: `<a href="../../skills/statechart/SKILL.md"><code>/statechart</code></a> draws a Mermaid statechart of what the user sees, generated from a TLA+ model, so the picture and the checked model can't drift apart. The reader's rules ("you never see Synced while you're offline") become invariants. The chart marks each state that breaks a rule, and the report gives the shortest path to it in the reader's words. Before the hand-off, the agent reproduces each bug path in the real code, so a modeling error doesn't reach the reader as a bug. It also compiles a Lean 4 proof into a lemma dependency flowchart and proof tree, flagging unproven gaps, failing steps, native code, and custom axioms.`,
    zh: `<a href="../../skills/statechart/SKILL.md"><code>/statechart</code></a> 会画一张 Mermaid 状态图，展示用户实际看到的状态，而且是从 TLA+ 模型生成的，这样图和被检查的模型就不会各说各话。读者的规则（“离线时你永远不会看到 Synced”）会变成不变量。图上会标出每个违反规则的状态，报告则用读者的语言给出到达它的最短路径。交接之前，Agent 会在真实代码里复现每条 bug 路径，免得建模错误被当成 bug 递给读者。它还能把 Lean 4 证明编译成引理依赖流程图和证明树，标出未证明的缺口、失败的步骤、原生代码和自定义公理。` },

  { t: 'h2', en: 'Open the PR', zh: '提交 PR' },

  { t: 'code', lang: 'text',
    en: `/poteto-mode open the pr. small ordered commits, evidence in the description.` },

  { t: 'p',
    en: `The <a href="../../skills/poteto-mode/playbooks/opening-a-pr.md">Opening a PR playbook</a> works from a worktree, rebases the work into small landable commits, cleans the diff, writes a one-minute briefing as the body, and opens the PR ready. Stacked follow-ups beat a growing branch.`,
    zh: `<a href="../../skills/poteto-mode/playbooks/opening-a-pr.md">提交 PR 剧本</a>从工作树开始，把工作变基成一个个小的、可合入的提交，清理 diff，把正文写成一份一分钟能读完的简报，然后直接开好 PR。后续改动叠成新的堆叠 PR，好过一个不断膨胀的分支。` },

  { t: 'h2', en: 'Drive the PR to merge-ready with Babysit', zh: '用 Babysit 把 PR 推进到可合并' },

  { t: 'p',
    en: `An open PR starts collecting blockers immediately. Checks fail, reviewers comment, trunk moves. Hand that churn to the <a href="../../skills/poteto-mode/playbooks/babysit.md">Babysit playbook</a>:`,
    zh: `PR 一开出去就开始攒阻碍：检查失败、评审留言、主干前进。把这些琐碎的变动交给<a href="../../skills/poteto-mode/playbooks/babysit.md">盯守剧本</a>：` },

  { t: 'code', lang: 'text', en: `/poteto-mode babysit this pr. get it green.` },

  { t: 'p',
    en: `Babysit watches the PR, with a bundled watcher on GitHub or the Origin CLI when it's available, and takes blockers in order: conflicts, then review threads, then CI. It never rebases or force-pushes. A conflict or a stale base comes back to you with the branch that needs the rebase. The comment triage is skeptical, because humans and bots file real catches and noise in the same list. A real finding gets a fix, and noise gets dismissed with the disproof posted on the thread. When all you want is status, ask smaller and Babysit answers without starting the loop:`,
    zh: `Babysit 会盯着这个 PR——在 GitHub 上用自带的 watcher，有 Origin CLI 时用它——并按顺序处理阻碍：先冲突，再评审讨论串，最后 CI。它从不做 rebase 或 force-push。遇到冲突或基线过期，它会把需要 rebase 的分支交还给你。评论分流是带着怀疑的，因为人和机器人会把真问题和噪音混在同一张列表里。真问题给修复，噪音则驳回，并把反驳证据贴在讨论串里。如果你只想要个状态，问得小一点，Babysit 会直接回答，不会启动循环：` },

  { t: 'code', lang: 'text', en: `/poteto-mode check on pr 123. anything outstanding?` },

  { t: 'p',
    en: `Babysit stops at merge-ready. It never merges, even with everything green, because merging is a different decision.`,
    zh: `Babysit 停在“可合并”这一步。即使全绿它也绝不合并，因为合并是另一个决策。` },

  { t: 'h2', en: 'Land the stack with Shipping', zh: '用 Shipping 把堆叠 PR 合入' },

  { t: 'p', en: `Green is not the same as safe. When you're ready to land, say so:`, zh: `全绿不等于安全。准备好合入时，明说：` },

  { t: 'code', lang: 'text', en: `/poteto-mode land the stack.` },

  { t: 'p',
    en: `The <a href="../../skills/poteto-mode/playbooks/shipping.md">Shipping playbook</a> verifies each PR independently before it arms anything. One fresh agent per PR proves the behavior live, and the agent that judges a change is never the one that wrote it. Then Shipping lands only the contiguous verified run from the bottom, one PR at a time through GitHub by default or Origin when its CLI is available, and reports the first PR that breaks the chain. A verified PR sitting above an unverified one waits, because merging it would pull the gap in underneath.`,
    zh: `<a href="../../skills/poteto-mode/playbooks/shipping.md">交付剧本</a>在动手合入之前，会先独立验证每个 PR。每个 PR 由一名全新的 Agent 实地证明其行为，而且评判改动的 Agent 绝不是写它的那一个。然后 Shipping 只从最底层开始，合入连续通过验证的那一段，一次一个 PR，默认走 GitHub，有 Origin CLI 时走 Origin，并报告第一个断链的 PR。一个已验证的 PR 如果压在未验证的 PR 上面，就得等着，因为合并它会把下面的缺口一起带进去。` },

  { t: 'p',
    en: `Next: <a href="./07-overnight.md">Run work while you sleep</a>.`,
    zh: `下一章：<a href="./07-overnight.md">睡觉时也能让工作继续跑</a>。` },
];
