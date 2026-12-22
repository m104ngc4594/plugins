export const meta = { id: 'ch00', num: '00' };

export default [
  { t: 'h1', en: 'The pstack guide', zh: 'pstack 指南' },

  { t: 'p',
    en: `pstack works best when you stop micromanaging the agent. You describe what you want and how you'll know it's done. <code>/poteto-mode</code> picks the playbook, runs the other skills as the steps need them, and shows you the evidence. This guide teaches that habit with realistic prompts.`,
    zh: `使用 pstack 的最佳方式，是别再事无巨细地指挥 Agent。你只要说清楚想要什么，以及怎样才算完成。<code>/poteto-mode</code> 会挑好剧本，在需要时调用其他技能，并把证据摆到你面前。本指南用贴近真实的提示词，带你练成这个习惯。` },

  { t: 'p', en: `Here's what you'll learn:`, zh: `你会学到这些内容：` },

  { t: 'ol',
    en: [
      `<a href="./01-setup.md">Set up pstack</a>. Install the plugin and pick your models.`,
      `<a href="./02-poteto-mode.md">Route work through <code>/poteto-mode</code></a>. Give it a goal and watch it pick a playbook.`,
      `<a href="./03-understand.md">Understand the code</a>. A read-only investigation, then <code>/how</code>, <code>/why</code>, <code>/teach</code>, and <code>/recall</code> before you edit anything.`,
      `<a href="./04-design.md">Design the change</a>. <code>/architect</code>, <code>/arena</code>, <code>/swarm</code>, <code>/interrogate</code>, prototypes, and plans before code locks in a shape.`,
      `<a href="./05-build-and-clean.md">Build and clean the change</a>. The build playbooks, <code>/tdd</code>, <code>/unslop</code>, and <code>/no-comments</code>.`,
      `<a href="./06-verify-and-ship.md">Verify and ship</a>. Prove behavior on the real app, formally verify what tests rarely reach, vet numbers with <code>/benchmark-checklist</code>, then open a focused PR and drive it to merged.`,
      `<a href="./07-overnight.md">Run work while you sleep</a>. Trust before loops, an overnight contract, a decision log you can audit, and Projects and automations that scale past one agent.`,
      `<a href="./08-principles.md">Steer with principle names</a>. The 24 names that redirect an agent mid-task.`,
      `<a href="./09-make-it-yours.md">Make it yours</a>. Your own mode, <code>/correct</code> for repeated mistakes, and how to test a skill change.`,
      `<a href="./10-recipes-and-pitfalls.md">Recipes and pitfalls</a>. Prompts to copy and mistakes to skip.`,
    ],
    zh: [
      `<a href="./01-setup.md">配置 pstack</a>。安装插件，选好模型。`,
      `<a href="./02-poteto-mode.md">用 <code>/poteto-mode</code> 调度工作</a>。给它一个目标，看它自己挑剧本。`,
      `<a href="./03-understand.md">读懂代码</a>。先做只读调查，动代码之前再用 <code>/how</code>、<code>/why</code>、<code>/teach</code> 和 <code>/recall</code>。`,
      `<a href="./04-design.md">设计改动</a>。在代码把形态定死之前，用 <code>/architect</code>、<code>/arena</code>、<code>/swarm</code>、<code>/interrogate</code>、原型和计划把方案想清楚。`,
      `<a href="./05-build-and-clean.md">实现并清理改动</a>。构建类剧本，以及 <code>/tdd</code>、<code>/unslop</code>、<code>/no-comments</code>。`,
      `<a href="./06-verify-and-ship.md">验证并交付</a>。在真实应用上证明行为，对测试很少覆盖的部分做形式化验证，用 <code>/benchmark-checklist</code> 审查数字，然后提交聚焦的 PR 并推进到合并。`,
      `<a href="./07-overnight.md">睡觉时也能让工作继续跑</a>。先建立信任再开循环，写好过夜契约，留下可审计的决策日志，再用 Projects 和自动化把规模扩展到单个 Agent 之外。`,
      `<a href="./08-principles.md">用原则名称给 Agent 纠偏</a>。24 个能在任务中途把 Agent 拉回正轨的名字。`,
      `<a href="./09-make-it-yours.md">打造你自己的版本</a>。生成你自己的模式，用 <code>/correct</code> 根治重复错误，以及如何测试技能改动。`,
      `<a href="./10-recipes-and-pitfalls.md">实用配方与避坑清单</a>。可以直接抄的提示词，和不必再踩的坑。`,
    ] },

  { t: 'p',
    en: `Read the pages in order the first time. After that, each page stands alone.`,
    zh: `第一次请按顺序读。之后每一页都可以单独看。` },

  { t: 'p',
    en: `When you're stuck, or can't tell which skill fits, type <a href="../../skills/poteto-help/SKILL.md"><code>/poteto-help</code></a> with your question:`,
    zh: `卡住了，或者不知道该用哪个技能，就带上你的问题输入 <a href="../../skills/poteto-help/SKILL.md"><code>/poteto-help</code></a>：` },

  { t: 'code', lang: 'text',
    en: `/poteto-help which skill should i use to review this branch?` },

  { t: 'p',
    en: `It answers, hands you a prompt to send, and links the skill or guide page the answer came from. It doesn't start the work, because a pstack run spends real tokens, so you send the prompt when you're ready. It runs only when you type it.`,
    zh: `它会给出回答，递给你一段可以直接发送的提示词，并附上答案出处的技能或指南页面链接。它不会直接开工，因为跑一次 pstack 要花真金白银的 token，所以等你准备好了再发那段提示词。而且它只在你手动输入时才会运行。` },

  { t: 'h2', en: 'If you only remember one thing', zh: '如果只记住一件事' },

  { t: 'p',
    en: `Give the agent a goal and a way to check it, in your own words:`,
    zh: `用你自己的话，给 Agent 一个目标，再给它一个验收办法：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode the export writes duplicate rows when a retry lands mid-run. repro first, then fix and verify.` },

  { t: 'p',
    en: `You don't need to name a playbook or list skills. "repro first" and a checkable outcome are all the routing signal <code>/poteto-mode</code> needs. It matches the Bug fix playbook, copies the steps into a todo list, and calls the right skills as each step fires.`,
    zh: `你不需要点名剧本，也不用罗列技能。“先复现”加上一个可检查的结果，就是 <code>/poteto-mode</code> 做路由所需的全部信号。它会匹配到“修 Bug”剧本，把步骤抄进待办清单，并在每一步触发时调用对应的技能。` },

  { t: 'p',
    en: `Next: <a href="./01-setup.md">Set up pstack</a>.`,
    zh: `下一章：<a href="./01-setup.md">配置 pstack</a>。` },
];
