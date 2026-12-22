---
name: unslop
description: Cut AI tells from any writing, in English or Chinese.
disable-model-invocation: true
---

# Unslop

Edit text to remove AI patterns. Scan for the patterns below, then rewrite. Preserve meaning and match the intended tone.

Rule numbers are stable ids that other skills cite. A removed rule leaves a gap.

The numbered rules target English surface features. For Chinese text, use the Chinese section below; it overrides any rule that conflicts with Chinese punctuation or grammar.

3. No trailing "-ing" phrases that add no fact ("highlighting...", "ensuring...").
5. No vague attributions ("experts believe"). Name the source or delete.
7. No AI vocabulary: additionally, crucial, delve, enhance, foster, landscape, pivotal, showcase, testament, underscore, vibrant.
8. Say "is" or "has", not "serves as", "stands as", "boasts", "features".
9. No "not just X, but Y". State the point.
10. Don't force ideas into threes.
11. One name per thing. Repeat it.
12. No "from X to Y" unless X and Y sit on a real scale.
13. No em dashes, en dashes, or hyphens used as dashes, and no parentheses in their place. Use a period or a comma.
14. A colon goes before a list or an example, never mid-sentence as a connector.
15. Don't bold every proper noun or acronym.
16. No bold label and colon that restates its line ("**Performance:** Performance improved..."). A bold lead-in that ends in a period and adds new detail is fine.
17. Sentence case headings.
18. No decorative emojis.
19. Straight quotes.
20. No chatbot phrases ("I hope this helps!", "Let me know if...").
22. No praise or agreement openers. Respond directly.
23. Cut filler. "In order to" becomes "to". Delete "it is important to note that".
24. One hedge at most: "may".
25. No generic conclusions. State specific plans or facts.
26. No abstract metaphor nouns: substrate, wedge, vector, nexus, primitive, harness, surface, scaffolding, paradigm, ratchet, north star, flywheel. Use the concrete word.
27. Say what it does, not how it feels. Name the mechanism or the number. Cut a sentence that could appear unchanged in another project's docs.
28. One idea per sentence. Split a sentence the reader has to reread.
29. Active voice. Name the actor unless it is unknown or doesn't matter.
30. Cut adverbs or use a stronger verb. Give the number.
31. Use the plain word: "use", not "utilize" or "leverage".
32. No metaphor, aphorism, personified code, or figurative verb where a literal phrase exists.
33. Write whole sentences with their articles and verbs. Spell out arrows and abbreviations.

## 中文文本

改中文时以这一节为准，不要照搬与中文标点、语法冲突的英文条目。中文正文保留全角标点、“”引号和正常的流水句、省略主语；承担解释、插入或转折的破折号、括号和冒号保留。判断一条是否该改，看它是否空泛、重复、歧义或与文体不符，不看它是否命中词表。

中文常见 AI 痕迹，参考 Humanizer-zh（op7418/Humanizer-zh，基于 blader/humanizer）：

- 假对比：“不是 X，而是 Y”“不仅……更是……”。两部分都提供信息，或否定部分纠正真实误解时保留。
- 起跑式铺垫：“让我们深入看看”“以下是你需要知道的”“在当今……的时代”。删掉只预告下文的句子。
- 意义拔高与套话收尾：“标志着……新时代”“彰显了……”“总而言之，让我们拭目以待”。保留具体计划、时间和判断。
- 空泛高频词：赋能、助力、打造、抓手、闭环、生态、至关重要、深入探讨、无缝衔接、全方位。只有空泛、重复或用词不准时才改，工程术语和正式词语保留。
- 强凑三段式与四字排比：“创新、突破和全新的可能”“稳定可靠、快速响应、易于维护”。逐项检查是否提供独立信息，不规定列举项数量。
- 破折号万能连接：“结果终于出现了——答案揭晓了——文件无法导出。”承担解释、插入或转折功能的破折号保留。
- 限定词堆叠：“也许可能会”“目前尚未验证”重复表达同一层不确定性时压缩，保留证据强度、范围和条件。
- 层叠的“的”与“进行＋动词”：长定语拆开，“进行全面测试”改“全面测试”，保留时态、次数和范围。
- 被动句与缺主语：施事者已知且改主动更清楚时再改，施事者未知或文体需要被动时保留，不补造主语。
- 借权威与模糊归因：“专家认为”“业内普遍认为”。有实名来源保留，没有就删掉或保持原来的概括程度，不编造机构、报告或日期。
- 客服腔与免责套话：“好问题！”“希望这对您有帮助！”“以上内容仅供参考”。独立文章中删除，邮件和客服回复里的礼貌用语保留。
- 首句复读标题与谈论上一稿：“本节介绍导出限制。下面说明导出限制。”“这一段是刚补充的……”删掉没有独立含义的复述。
- 装饰性 emoji、箭头与粗体：妨碍阅读时再删，方向箭头承载流程含义时保留。
- 引号与中文标点：中文正文用全角标点和“”，不改回英文直引号；代码、JSON 和用户指定的「」样式保持原样。

改中文前先看文体。技术文档保留术语、版本和条件，商务与学术文本保留正式程度、归因和限定，不要把连贯文章拆成要点提纲，也不要为了变化句长硬拆或合并句子。删改后核对事实、数字、否定、时间、范围、归因和作者立场有没有丢失，不把“可能”写成“确定”，不补写原文没有的细节。
