export const meta = { id: 'ch05', num: '05' };

export default [
  { t: 'h1', en: 'Build the change and clean the diff', zh: '实现改动，清理 diff' },

  { t: 'p',
    en: `The build playbooks share one discipline. Say what you observed, and let the playbook demand the evidence. This page shows what to put in the prompt for each common build task, then the cleanup habit that keeps diffs reviewable.`,
    zh: `构建类剧本遵循同一条纪律：你说出观察到的现象，让剧本去索要证据。这一章会告诉你每种常见构建任务的提示词里该放什么，以及让 diff 保持可审的清理习惯。` },

  { t: 'h2', en: 'Prompt each build playbook with what you know', zh: '把你知道的告诉对应的构建剧本' },

  { t: 'p',
    en: `A bug prompt states the symptom and asks for a reproduction first:`,
    zh: `修 bug 的提示词要说清症状，并要求先复现：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode this command emits two records after a retry. repro first, then fix and verify.` },

  { t: 'p',
    en: `A feature prompt states the behavior and what must not change:`,
    zh: `新功能的提示词要说清行为，以及什么绝不能变：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode add a --json flag. text output stays byte-identical. verify both forms.` },

  { t: 'p',
    en: `A refactoring prompt pins behavior before structure moves:`,
    zh: `重构的提示词要在结构变动前先把行为钉住：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode move parsing into one module, zero behavior change. record the current output first and prove it's unchanged after.` },

  { t: 'p',
    en: `A perf prompt states the measurement, not an impression:`,
    zh: `性能的提示词给的是测量数据，不是感觉：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode startup takes 1.8s on this fixture. trace it, fix the measured cause, show me before and after.` },

  { t: 'p',
    en: `Each of these routes to its playbook (<a href="../../skills/poteto-mode/playbooks/bug-fix.md">Bug fix</a>, <a href="../../skills/poteto-mode/playbooks/feature.md">Feature</a>, <a href="../../skills/poteto-mode/playbooks/refactoring.md">Refactoring</a>, <a href="../../skills/poteto-mode/playbooks/perf-issue.md">Perf issue</a>), and the playbook supplies the steps you didn't type: reproduce before fixing, name the data shape before implementing, pin behavior before restructuring, profile before optimizing.`,
    zh: `每一条都会路由到对应的剧本（<a href="../../skills/poteto-mode/playbooks/bug-fix.md">修 Bug</a>、<a href="../../skills/poteto-mode/playbooks/feature.md">新功能</a>、<a href="../../skills/poteto-mode/playbooks/refactoring.md">重构</a>、<a href="../../skills/poteto-mode/playbooks/perf-issue.md">性能问题</a>），剧本会补上你没写出来的步骤：修之前先复现，实现之前先给数据形态命名，重构之前先钉住行为，优化之前先做性能剖析。` },

  { t: 'p',
    en: `For sustained improvement of one number, there's the <a href="../../skills/poteto-mode/playbooks/hillclimb.md">Hillclimb playbook</a>. Give it the metric, a target, and a floor on attempts, and it loops one hypothesis at a time with a frozen measurement harness. It keeps wins and reverts everything else.`,
    zh: `如果要持续改善某一个数字，可以用<a href="../../skills/poteto-mode/playbooks/hillclimb.md">爬坡剧本</a>。给它指标、目标，以及尝试次数的下限，它会用一套冻结的测量框架一次循环验证一个假设，只保留有效的改动，其余全部回滚。` },

  { t: 'p',
    en: `Both perf playbooks run <a href="../../skills/benchmark-checklist/SKILL.md"><code>/benchmark-checklist</code></a> on their numbers. Perf issue vets its baseline and every number after it, and Hillclimb vets its harness before freezing it. <a href="./06-verify-and-ship.md#vet-a-measured-number-with-benchmark-checklist">Verify and ship</a> shows when to type it yourself.`,
    zh: `两个性能类剧本都会用 <a href="../../skills/benchmark-checklist/SKILL.md"><code>/benchmark-checklist</code></a> 审查自己的数字：性能问题剧本审查基线和之后的每个数字，爬坡剧本在冻结测量框架之前先审查框架本身。<a href="./06-verify-and-ship.md#vet-a-measured-number-with-benchmark-checklist">验证并交付</a>讲了什么时候需要你自己输入它。` },

  { t: 'p',
    en: `Sometimes you want the cause before any fix. For a live symptom, such as a leak, an idle CPU spin, or a visual glitch, the <a href="../../skills/poteto-mode/playbooks/runtime-forensics.md">Runtime forensics playbook</a> instruments the running process. For a profile you already captured, the <a href="../../skills/poteto-mode/playbooks/trace-forensics.md">Trace forensics playbook</a> reads the artifact and maps the hot frame to source. Both return a diagnosis, not a fix:`,
    zh: `有时你想在修复之前先知道原因。对于运行时症状，比如内存泄漏、空闲时 CPU 空转或画面闪烁，<a href="../../skills/poteto-mode/playbooks/runtime-forensics.md">运行时取证剧本</a>会给运行中的进程加探针。对于你已经采集好的 profile，<a href="../../skills/poteto-mode/playbooks/trace-forensics.md">trace 取证剧本</a>会读取分析文件，把热点帧映射回源码。两者给出的都是诊断，不是修复：` },

  { t: 'code', lang: 'text',
    en: `/poteto-mode here's a cpuprofile from the slow startup. tell me where the time goes and which source lines own it. no fix yet.` },

  { t: 'h2', en: 'Write the failing test first with /tdd', zh: '用 /tdd 先写一个会失败的测试' },

  { t: 'p',
    en: `When a bug has a cheap local test path, the whole prompt can be two words:`,
    zh: `如果 bug 有一条便宜的本地测试路径，整条提示词可以只有两个词：` },

  { t: 'code', lang: 'text', en: `/tdd implement` },

  { t: 'p',
    en: `In context, that's enough. <a href="../../skills/tdd/SKILL.md"><code>/tdd</code></a> writes the smallest test that fails for the intended reason, then the fix, then reruns the test. If a test would need broad harness setup or brittle mocks, the skill says so and uses the closest executable check instead. Don't force a test where a real command is stronger evidence.`,
    zh: `在上下文里，这就够了。<a href="../../skills/tdd/SKILL.md"><code>/tdd</code></a> 会先写一个最小的、因预期原因而失败的测试，再写修复，然后重跑测试。如果写测试需要大动干戈搭框架或依赖脆弱的 mock，技能会直说，并改用最接近的可执行检查。真命令能给出更强证据的地方，不必硬凑测试。` },

  { t: 'h2', en: 'Load the TypeScript rules by name', zh: '按名字加载 TypeScript 规则' },

  { t: 'p',
    en: `<a href="../../skills/typescript-best-practices/SKILL.md"><code>typescript-best-practices</code></a> turns the type-system principles into concrete rules: discriminated unions, <code>unknown</code> at boundaries, exhaustive variants, schema-derived types. It doesn't load on its own, so type <code>/typescript-best-practices</code> when a task touches <code>.ts</code> or <code>.tsx</code> files.`,
    zh: `<a href="../../skills/typescript-best-practices/SKILL.md"><code>typescript-best-practices</code></a> 把类型系统原则变成具体规则：可辨识联合、边界处用 <code>unknown</code>、穷尽所有变体、从 schema 推导类型。它不会自动加载，所以任务涉及 <code>.ts</code> 或 <code>.tsx</code> 文件时，手动输入 <code>/typescript-best-practices</code>。` },

  { t: 'h2', en: 'Clean before you commit', zh: '提交前先清理' },

  { t: 'p',
    en: `The <a href="../../skills/poteto-mode/playbooks/opening-a-pr.md">Opening a PR playbook</a> runs <code>/deslop</code> on the diff before each commit, and poteto-mode applies <a href="../../skills/unslop/SKILL.md"><code>/unslop</code></a> to the PR description and commit bodies. <code>/deslop</code> ships in the <code>cursor-team-kit</code> plugin, not in pstack. If you don't have it, ask for the same outcome in plain words: remove narrating comments, unsupported guards, dead compatibility paths, and unrelated edits.`,
    zh: `<a href="../../skills/poteto-mode/playbooks/opening-a-pr.md">提交 PR 剧本</a>会在每次提交前对 diff 运行 <code>/deslop</code>，poteto-mode 还会把 <a href="../../skills/unslop/SKILL.md"><code>/unslop</code></a> 用在 PR 描述和提交说明上。<code>/deslop</code> 在 <code>cursor-team-kit</code> 插件里，不在 pstack 里。如果没有它，就用大白话要同样的结果：删掉旁白式注释、没有依据的防御性检查、已经死掉的兼容路径，以及与本次无关的改动。` },

  { t: 'p',
    en: `For prose, <code>/unslop</code> takes a target and any extra rules you have:`,
    zh: `处理文字时，<code>/unslop</code> 接受一个目标和你附加的任何规则：` },

  { t: 'code', lang: 'text', en: `/unslop the readme changes, no emdashes` },

  { t: 'p',
    en: `You'll develop your own shorthand. The skill reads intent fine from terse prompts like <code>unslop that, tighten it</code>.`,
    zh: `你会慢慢形成自己的简写。像 <code>unslop that, tighten it</code> 这样简短的提示词，技能也能读懂意图。` },

  { t: 'h2', en: 'Strip the comments with /no-comments', zh: '用 /no-comments 清掉注释' },

  { t: 'p',
    en: `Comments need their own pass, and not from the agent that wrote them. An author defends its comments the way you'd defend yours. So before review, hand them to fresh eyes:`,
    zh: `注释需要单独过一遍，而且不能交给写注释的那个 Agent。作者维护自己注释的样子，跟你维护自己的注释一模一样。所以评审之前，把它们交给一双新的眼睛：` },

  { t: 'code', lang: 'text', en: `/no-comments the diff` },

  { t: 'p',
    en: `<a href="../../skills/no-comments/SKILL.md"><code>/no-comments</code></a> spawns <a href="../../agents/comment-sicko.md">Comment Sicko</a>, a read-only reviewer with a short keep list: license headers, doc comments on a public API, links that explain what code can't, behavior forced by an external dependency you can't reshape. Everything else goes. A surprise in your own code gets no such pass. The comment comes back as a refactor flag, and <code>/no-comments</code> fixes the flags it accepts at the root cause. When a comment claims a constraint, "do not remove", the skill offers to encode the claim as a type, test, or lint. Either way, the comment comes out.`,
    zh: `<a href="../../skills/no-comments/SKILL.md"><code>/no-comments</code></a> 会启动 <a href="../../agents/comment-sicko.md">Comment Sicko</a>——一个只读审查者，它的保留清单很短：许可证头、公共 API 上的文档注释、解释代码本身说不清的链接，以及由你无法改变的外部依赖所强加的行为。其余一律删掉。你自己代码里的“意外之处”也不在豁免范围：它会被当成重构信号退回来，<code>/no-comments</code> 会从根因上修掉它接受的信号。如果某条注释声称一个约束（比如“不要删”），技能会提议把这个约束编码成类型、测试或 lint 规则。不管走哪条路，注释最终都会被拿掉。` },

  { t: 'p',
    en: `The division of labor is worth keeping straight. <code>/deslop</code> cleans slop out of the code, <code>/unslop</code> cleans it out of prose, and <code>/no-comments</code> hands the comments to a reviewer who didn't write them.`,
    zh: `分工要记清：<code>/deslop</code> 清代码里的垃圾，<code>/unslop</code> 清文字里的垃圾，<code>/no-comments</code> 把注释交给一个没写过它的审查者。` },

  { t: 'pit',
    en: `<strong>Pitfall:</strong> cleanup is not optional polish. A diff with narrating comments and defensive dead weight reads as unfinished to reviewers, and the extra code is where the next bug hides. If the diff feels padded, say <code>deslop it</code> before you commit, not after review calls it out.`,
    zh: `清理不是可做可不做的润色。带着旁白注释和防御性冗余的 diff，在审查者眼里就是半成品，而且多出来的代码正是下一个 bug 的藏身处。如果 diff 看起来注水，提交前就说 <code>deslop it</code>，别等评审指出来。` },

  { t: 'p',
    en: `Next: <a href="./06-verify-and-ship.md">Verify and ship</a>.`,
    zh: `下一章：<a href="./06-verify-and-ship.md">验证结果并提交 PR</a>。` },
];
