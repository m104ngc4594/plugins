export const meta = { id: 'ch01', num: '01' };

export default [
  { t: 'h1', en: 'Set up pstack', zh: '配置 pstack' },

  { t: 'p',
    en: `In this page you install the plugin, pick which models pstack uses, and run your first task. Setup is one command plus a short conversation.`,
    zh: `这一章你会安装插件、选定 pstack 使用的模型，并跑通第一个任务。配置过程只有一条命令，加一段简短的对话。` },

  { t: 'h2', en: 'Install the plugin', zh: '安装插件' },

  { t: 'p', en: `In a Cursor chat, run:`, zh: `在 Cursor 聊天框里运行：` },

  { t: 'code', lang: 'text', en: `/add-plugin pstack` },

  { t: 'p', en: `Cursor confirms the plugin is installed.`, zh: `Cursor 会提示插件已安装。` },

  { t: 'p',
    en: `In Claude Code, run <code>/plugin marketplace add cursor/plugins</code>, then <code>/plugin install pstack@cursor-plugins</code>. Claude Code prefixes plugin commands, so each command in this guide takes a <code>pstack:</code> prefix there, such as <code>/pstack:setup-pstack</code>, which writes its model rule to <code>~/.claude/rules/pstack-models.md</code>. The <a href="../harness/claude-code.md">Claude Code adapter</a> covers the other differences.`,
    zh: `在 Claude Code 中，先运行 <code>/plugin marketplace add cursor/plugins</code>，再运行 <code>/plugin install pstack@cursor-plugins</code>。Claude Code 会给插件命令加前缀，所以本指南里的每条命令在那里都要带上 <code>pstack:</code> 前缀，例如 <code>/pstack:setup-pstack</code>，它会把模型规则写到 <code>~/.claude/rules/pstack-models.md</code>。其他差异见 <a href="../harness/claude-code.md">Claude Code 适配说明</a>。` },

  { t: 'h2', en: 'Pick your models', zh: '选择模型' },

  { t: 'p', en: `Run:`, zh: `运行：` },

  { t: 'code', lang: 'text', en: `/setup-pstack` },

  { t: 'p',
    en: `<a href="../../skills/setup-pstack/SKILL.md"><code>/setup-pstack</code></a> detects the models you have access to, asks for a reasoning budget, shows you each role (code delegates, judgment, the review panels), and asks what you want. Answer the questions. It writes <code>~/.cursor/rules/pstack-models.mdc</code>, a small rule every pstack skill reads.`,
    zh: `<a href="../../skills/setup-pstack/SKILL.md"><code>/setup-pstack</code></a> 会检测你能用哪些模型，询问推理预算，逐个展示各个角色（代码执行、判断、评审团），再问你想怎么配。照着问题回答就行。它会写出 <code>~/.cursor/rules/pstack-models.mdc</code>，这是一条很小的规则文件，所有 pstack 技能都会读取它。` },

  { t: 'p',
    en: `The defaults are the same as the <code>large</code> budget. Code, prose, and judgment run on Opus 5.5 at <code>xhigh</code> reasoning, and the review panels and swarm workers run at <code>high</code>. No role runs above <code>xhigh</code>. Outside a review panel, Fable 5.2 runs only when you name it for a task or after two Opus 5.5 runs of the same brief fail their check. <code>medium</code> lowers each role one level and <code>small</code> lowers it two, and both spend fewer tokens.`,
    zh: `默认配置等同于 <code>large</code> 预算。代码、文案和判断由 Opus 5.5 以 <code>xhigh</code> 推理档运行，评审团和 swarm 工作单元用 <code>high</code> 档。任何角色都不会高于 <code>xhigh</code>。评审团之外，Fable 5.2 只在两种情况下出场：你在任务里点名用它，或者同一份任务说明交给 Opus 5.5 跑了两次都没通过检查。<code>medium</code> 把每个角色降一级，<code>small</code> 降两级，两者都更省 token。` },

  { t: 'p',
    en: `You only override what you care about. A role with no line in the rule keeps the skill's default. To restore a default, delete that role's line. A rerun of <code>/setup-pstack</code> keeps any role whose model differs from the default. When a default changes, a rule written before the change still pins the old default until you run <code>/setup-pstack</code> again. That run replaces the old defaults it recognizes, tells you which, and keeps your other choices. To drop a pin it does not recognize, delete that role's line or the file first.`,
    zh: `你只需要覆盖自己在意的角色。规则文件里没写某一行，该角色就沿用技能的默认值。想恢复默认，删掉对应那一行即可。再次运行 <code>/setup-pstack</code> 时，凡是模型与默认值不同的角色都会被保留。如果默认值后来变了，你之前写的规则仍会钉住旧默认值，直到你再跑一次 <code>/setup-pstack</code>。这次运行会替换它能识别出的旧默认值，告诉你替换了哪些，同时保留你的其他选择。要是某个钉住的旧值它认不出来，就手动删掉那一行或整个文件。` },

  { t: 'p',
    en: `You might be wondering what happens if you use Auto. Set a role to <code>inherit-parent</code> or <code>auto</code> and pstack omits the subagent <code>model</code> field, so the subagent inherits your parent chat model. Both values mean the same thing, and neither is a model slug. For a panel role the value is a list, and one subagent runs per entry, so the list length sets the panel size. Setup also configures <code>swarm workers</code>, the default model for every <code>/swarm</code> worker unless a race names a model for each arm.`,
    zh: `你可能想知道用 Auto 会怎样。把某个角色设成 <code>inherit-parent</code> 或 <code>auto</code>，pstack 就会省略子代理的 <code>model</code> 字段，让子代理继承主对话的模型。两个值含义相同，都不是具体的模型名。评审团类角色的值是列表，每个条目运行一个子代理，所以列表长度决定评审团人数。配置还会设置 <code>swarm workers</code>，它是每个 <code>/swarm</code> 工作单元的默认模型，除非某场竞速给每个分支单独指定了模型。` },

  { t: 'h2', en: `Accept the verification offers, or don't`, zh: '接受验证技能的邀请，或者拒绝' },

  { t: 'p',
    en: `At the end of setup, <code>/setup-pstack</code> looks for a way to prove app behavior in your project, either a <code>verify-*</code> skill or an existing harness. If it finds neither, it offers once to generate one with <a href="../../skills/create-verification-skill/SKILL.md"><code>/create-verification-skill</code></a>.`,
    zh: `配置快结束时，<code>/setup-pstack</code> 会在你的项目里找一种能证明应用真实行为的办法：要么已有 <code>verify-*</code> 技能，要么已有现成的验证框架。两样都没找到，它会问一次要不要用 <a href="../../skills/create-verification-skill/SKILL.md"><code>/create-verification-skill</code></a> 生成一个。` },

  { t: 'p',
    en: `Say yes and it writes <code>.cursor/skills/verify-&lt;app&gt;/</code>, a project-local skill that teaches agents to drive your app the way a user does. It proves the skill works once before handing it over. Say no and setup moves on. You can run <code>/create-verification-skill</code> yourself any time. <a href="./06-verify-and-ship.md#create-a-project-verification-skill">Verify and ship</a> covers it in depth.`,
    zh: `答应的话，它会写出 <code>.cursor/skills/verify-&lt;app&gt;/</code>，这是一个项目内技能，教 Agent 像用户一样操作你的应用。交付前，它会先完整证明这个技能能跑通一次。拒绝的话，配置继续往下走。你随时可以自己运行 <code>/create-verification-skill</code>。<a href="./06-verify-and-ship.md#create-a-project-verification-skill">验证并交付</a>有更详细的说明。` },

  { t: 'p',
    en: `If you're new to pstack, say yes. An agent that can check its own work keeps going until the check passes. An agent that can't hands every result back to you to check by hand. Of everything in this guide, the verification skill pays off the most.`,
    zh: `如果你刚接触 pstack，建议答应。能自己检查工作的 Agent，会一直干到检查通过为止；不能自检的 Agent，只会把每个结果都丢回给你人工核对。本指南讲的所有东西里，验证技能带来的回报最大。` },

  { t: 'p',
    en: `Then setup offers once to generate a formal verification skill with <a href="../../skills/create-formal-verification-skill/SKILL.md"><code>/create-formal-verification-skill</code></a>, unless the project already has one. Tests check the cases someone thought to write. A formal verification skill checks one key property of your code, such as "a job never runs twice at once", in every case within a stated scope. Say yes when your code has concurrency, retries, a state machine, or a parser, where a bug is costly and tests rarely reach the case that breaks. Otherwise say no, and run it later if that changes. <a href="./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill">Verify and ship</a> covers it.`,
    zh: `接着，配置还会问一次要不要用 <a href="../../skills/create-formal-verification-skill/SKILL.md"><code>/create-formal-verification-skill</code></a> 生成形式化验证技能，除非项目里已经有。测试只能检查有人想到要写的那些用例；形式化验证技能则针对代码的一条关键性质（比如“同一个任务绝不会同时运行两次”），在给定范围内检查所有情况。如果你的代码涉及并发、重试、状态机或解析器——这类地方出了 bug 代价高，测试又很少覆盖到出问题的情形——就答应。否则可以拒绝，以后情况变了再跑。<a href="./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill">验证并交付</a>有详细介绍。` },

  { t: 'p',
    en: `After setup, start a new chat. The model rule applies to new sessions.`,
    zh: `配置完成后，新开一个对话。模型规则只对新会话生效。` },

  { t: 'h2', en: 'Keep the cost in check', zh: '控制成本' },

  { t: 'p',
    en: `pstack spends extra tokens on subagents and review panels. That's the price of the rigor. To spend fewer:`,
    zh: `pstack 会在子代理和评审团上多花一些 token，这是严谨的代价。想省一点可以：` },

  { t: 'ul',
    en: [
      `Rerun <code>/setup-pstack</code> and pick a smaller reasoning budget or cheaper models. A strong model in the main chat with cheaper, faster models in the code roles is a good split.`,
      `Set a role to <code>auto</code> or <code>inherit-parent</code> so it runs on the chat's own model.`,
      `Shorten a panel list. Each entry runs one subagent.`,
      `Save <code>/poteto-mode</code> for work that needs rigor. A small, obvious edit doesn't.`,
    ],
    zh: [
      `重新运行 <code>/setup-pstack</code>，选更小的推理预算或更便宜的模型。主对话用强模型、代码角色用更便宜更快的模型，是个不错的搭配。`,
      `把某个角色设为 <code>auto</code> 或 <code>inherit-parent</code>，让它直接沿用主对话的模型。`,
      `缩短评审团列表。列表里每一项都会跑一个子代理。`,
      `把 <code>/poteto-mode</code> 留给真正需要严谨的工作。小而明显的改动不必用它。`,
    ] },

  { t: 'h2', en: 'Run your first task', zh: '跑通第一个任务' },

  { t: 'p',
    en: `Pick something real but small, and describe it the way you'd describe it to a colleague:`,
    zh: `挑一件真实但很小的任务，像跟同事交代那样描述它：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode add a --json flag to this command. text output stays byte-identical. verify both.` },

  { t: 'p',
    en: `Watch the todo list. Its first items are the matched playbook's steps copied in, the Feature playbook for this prompt.`,
    zh: `留意待办清单。最前面的条目就是匹配到的剧本步骤，这条提示词会匹配到“新功能”剧本。` },

  { t: 'p',
    en: `From here you can type normal follow-ups. To keep <code>/poteto-mode</code> on for the whole chat, pick it from the <code>/</code> menu with Option+Enter (Mac) or Alt+Enter (Windows) instead of Enter. That makes it a <a href="https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode">Custom Mode</a>, which stays in context on every turn until you exit it. Custom Modes are available in the Agents Window and the CLI. Plain Enter attaches the skill to one message, and it fades as the chat moves on.`,
    zh: `接下来正常追问就行。想让 <code>/poteto-mode</code> 在整个对话里一直生效，在 <code>/</code> 菜单里选它时用 Option+Enter（Mac）或 Alt+Enter（Windows），而不是回车。这样它会变成<a href="https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode">自定义模式</a>，每一轮都在上下文里，直到你退出。自定义模式在 Agents Window 和 CLI 里都能用。直接按回车只会把技能挂在这一条消息上，对话往下走就淡出了。` },

  { t: 'p',
    en: `Next: <a href="./02-poteto-mode.md">Route work through <code>/poteto-mode</code></a>.`,
    zh: `下一章：<a href="./02-poteto-mode.md">用 <code>/poteto-mode</code> 调度工作</a>。` },
];
