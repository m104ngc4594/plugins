import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(here, 'src');
const outFile = path.join(here, 'index.html');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function fixLinks(html) {
  return html
    .replace(/href="\.\/(\d\d)-[^"#]*\.md(?:#[^"]*)?"/g, (m, n) => `href="#ch${n}"`)
    .replace(/href="\.\/README\.md"/g, 'href="#top"')
    .replace(/href="\.\.\/\.\.\/(skills|agents|automations)\/([^"]+)"/g,
      'href="https://github.com/cursor/plugins/blob/main/pstack/$1/$2"')
    .replace(/href="\.\.\/harness\/([^"]+)"/g,
      'href="https://github.com/cursor/plugins/blob/main/pstack/docs/harness/$1"');
}

function renderBlock(b) {
  switch (b.t) {
    case 'p':
      return `<div class="row"><div class="en"><p>${fixLinks(b.en)}</p></div><div class="zh"><p>${fixLinks(b.zh)}</p></div></div>`;
    case 'pit':
      return `<div class="row pit"><div class="en"><div class="pit-box"><span class="pit-tag">Pitfall</span>${fixLinks(b.en)}</div></div><div class="zh"><div class="pit-box"><span class="pit-tag">避坑</span>${fixLinks(b.zh)}</div></div></div>`;
    case 'h2':
      return `<div class="sec" id="${b.id || ''}"><div class="sec-en">${b.en}</div><h2 class="sec-zh">${b.zh}</h2></div>`;
    case 'ul':
    case 'ol': {
      const tag = b.t;
      const lis = (arr) => arr.map((x) => `<li>${fixLinks(x)}</li>`).join('');
      return `<div class="row"><div class="en"><${tag}>${lis(b.en)}</${tag}></div><div class="zh"><${tag}>${lis(b.zh)}</${tag}></div></div>`;
    }
    case 'code': {
      const label = b.label || (b.lang === 'text' ? 'PROMPT' : (b.lang || 'CODE').toUpperCase());
      return `<div class="codeblock"><div class="code-head"><span class="dot"></span><span class="code-label">${label}</span></div><pre><code>${esc(b.en)}</code></pre></div>`;
    }
    case 'img':
      return `<figure class="fig"><img src="${b.src}" alt="${esc(b.zh)}" loading="lazy"><figcaption><span class="cap-zh">${b.zh}</span><span class="cap-en">${esc(b.en)}</span></figcaption></figure>`;
    case 'diagram':
      return `<div class="diagram"><div class="diagram-en">${b.en}</div><div class="diagram-zh">${b.zh}</div></div>`;
    default:
      throw new Error('unknown block type: ' + b.t);
  }
}

const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.mjs')).sort();
const chapters = [];
for (const f of files) {
  const mod = await import(pathToFileURL(path.join(srcDir, f)).href);
  const blocks = mod.default;
  const h1 = blocks.find((b) => b.t === 'h1');
  const body = blocks.filter((b) => b.t !== 'h1').map(renderBlock).join('\n');
  chapters.push({ id: mod.meta.id, num: mod.meta.num, en: h1.en, zh: h1.zh, body });
}

const toc = chapters.map((c) => `<a href="#${c.id}"><span class="toc-num">${c.num}</span><span class="toc-zh">${c.zh}</span></a>`).join('\n');

const chapterHtml = chapters.map((c) => `
<article class="chapter" id="${c.id}">
  <header class="ch-head">
    <div class="ch-num">${c.num}</div>
    <div class="ch-titles">
      <div class="ch-en">${c.en}</div>
      <h1 class="ch-zh">${c.zh}</h1>
    </div>
  </header>
  ${c.body}
</article>`).join('\n');

const html = fs.readFileSync(path.join(here, 'template.html'), 'utf8')
  .replace('<!--TOC-->', toc)
  .replace('<!--CHAPTERS-->', chapterHtml);

fs.writeFileSync(outFile, html);
console.log(`built ${outFile}: ${chapters.length} chapters, ${(html.length / 1024).toFixed(0)} KB`);
