// The guide's pages, made of its Markdown. Every <lang>/<page>.md gets a
// <lang>/<page>.html beside it: an address of its own that says all its words
// without a script, so that a search engine or an assistant can read it. (Till
// 12-24 the browser drew the Markdown behind one address, guide/#/…, and 240
// pages were one page with nothing on it to them. Those addresses still open:
// index.html sends them on.)
//
//   node guide/build.mjs            write the pages that changed
//   node guide/build.mjs --check    write nothing, exit 1 if one is behind
//
// Run it after any edit of the Markdown, a picture, keys.json, guide.css or
// guide.js; an edit in GitHub's own editor shows once somebody has run it.
// ⛔The .html, search.json and ../sitemap.xml are written here, never by hand.
// GitHub Pages hands <page>.html out at /<page>, the address the pages say.
// A folder's menu is its own _sidebar.md.
//
// It knows the Markdown the guide uses and stops at anything else, at a link
// that leads nowhere and at a picture that is not there.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://myoun99.github.io/anicel-site/';
const EDIT = 'https://github.com/myoun99/anicel-site/edit/main/guide/';

// A folder is named by the app's own language name; the page says a tag.
const LANGS = {
  ja: { tag: 'ja', name: '日本語', guide: '使い方', edit: 'このページを編集', menu: '目次', search: '検索', none: '見つかりません' },
  ko: { tag: 'ko', name: '한국어', guide: '사용법', edit: '이 페이지 편집', menu: '목차', search: '검색', none: '결과 없음' },
  en: { tag: 'en', name: 'English', guide: 'Guide', edit: 'Edit this page', menu: 'Contents', search: 'Search', none: 'No results' },
  fr: { tag: 'fr', name: 'Français', guide: 'Guide', edit: 'Modifier cette page', menu: 'Sommaire', search: 'Rechercher', none: 'Aucun résultat' },
  zhHans: { tag: 'zh-Hans', name: '简体中文', guide: '使用指南', edit: '编辑此页', menu: '目录', search: '搜索', none: '未找到结果' },
  zhHant: { tag: 'zh-Hant', name: '繁體中文', guide: '使用指南', edit: '編輯此頁', menu: '目錄', search: '搜尋', none: '找不到結果' },
};
const FRONT = 'README';

const read = (...p) => fs.readFileSync(path.join(HERE, ...p), 'utf8').replaceAll('\r\n', '\n');
const escape = (s) => s.replace(/&(?!#?\w+;)/g, '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const plain = (html) => html.replace(/<(kbd|span)[^>]*class="k-mac"[^>]*>[^<]*<\/\1>/g, '').replace(/<[^>]+>/g, '')
  .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&nbsp;', ' ').replaceAll('&amp;', '&');
const keymap = JSON.parse(read('keys.json'));
const lost = [];

// ---- the Markdown ---------------------------------------------------------

class Page {
  constructor(lang, name) {
    this.lang = lang;
    this.name = name;
    this.file = `${lang}/${name}.md`;
    this.ids = new Map();
    this.headings = [];
    this.links = [];
    this.keys = new Set();
    this.html = this.blocks(read(this.file).split('\n'), 1);
  }

  stop(line, why) {
    throw new Error(`guide/${this.file}:${line}: ${why}`);
  }

  // One that leads nowhere is told with all the others, before anything is written.
  lost(line, why) {
    lost.push(`guide/${this.file}:${line}: ${why}`);
  }

  blocks(lines, from) {
    const out = [];
    const starts = /^(#{1,6} |```|>|- |\d+\. |<!--|<\/?(div|p)\b)/;
    let i = 0;
    const at = () => from + i;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) {
        i++;
      } else if (line.startsWith('<!--')) {
        if (!line.trimEnd().endsWith('-->')) this.stop(at(), 'a comment of more than one line');
        i++;
      } else if (line.startsWith('```')) {
        const start = at();
        const lang = line.slice(3).trim();
        const code = [];
        while (++i < lines.length && lines[i] !== '```') code.push(lines[i]);
        if (i >= lines.length) this.stop(start, 'a code block that does not end');
        i++;
        out.push(`<pre data-lang="${lang}"><code class="lang-${lang}">${escape(code.join('\n'))}</code></pre>`);
      } else if (/^#{1,6} /.test(line)) {
        out.push(this.heading(line, at()));
        i++;
      } else if (/^---+$/.test(line)) {
        out.push('<hr>');
        i++;
      } else if (line.startsWith('|')) {
        const start = at();
        const rows = [];
        while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
        out.push(this.table(rows, start));
      } else if (line.startsWith('>')) {
        const start = at();
        const quoted = [];
        while (i < lines.length && lines[i].startsWith('>')) quoted.push(lines[i++].replace(/^> ?/, ''));
        out.push(`<blockquote>${this.blocks(quoted, start)}</blockquote>`);
      } else if (/^<\/?(div|p)\b/.test(line)) {
        const start = at();
        const html = [];
        while (i < lines.length && lines[i].trim()) html.push(lines[i++]);
        out.push(html.join('\n').replace(/href="([^"]*)"/g, (_, href) => `href="${this.link(href.replace(/^#/, ''), start)}"`));
      } else if (/^(- |\d+\. )/.test(line)) {
        const start = at();
        const items = [];
        while (i < lines.length && lines[i].trim()) items.push(lines[i++]);
        out.push(this.list(items, start));
        let next = i;
        while (next < lines.length && !lines[next].trim()) next++;
        if (/^ +\S/.test(lines[next] ?? '') || (line.startsWith('- ') && lines[next]?.startsWith('- '))) this.stop(from + next, 'a list that goes on past an empty line');
      } else if (/^\s/.test(line)) {
        this.stop(at(), 'an indented line on its own');
      } else {
        const start = at();
        const text = [line];
        while (++i < lines.length && lines[i].trim() && !starts.test(lines[i])) text.push(lines[i]);
        out.push(`<p>${this.inline(text.join('\n'), start)}</p>`);
      }
    }
    return out.join('\n');
  }

  heading(line, at) {
    const [, marks, words, , named] = /^(#+) (.*?)( :id=([\w-]+))?$/.exec(line);
    const inner = this.inline(words, at);
    const id = named ?? this.slug(inner);
    const level = marks.length;
    if (this.headings.some((h) => h.id === id)) this.stop(at, `a second heading named #${id}`);
    this.headings.push({ level, id, inner });
    return `<h${level} id="${id}"><a href="#${id}" class="anchor"><span>${inner}</span></a></h${level}>`;
  }

  // The names docsify gave the headings, which links written till 12-24 say:
  // it read an apostrophe as &#39; and left the number standing.
  slug(inner) {
    const slug = inner.trim().replace(/[A-Z]+/g, (s) => s.toLowerCase()).replace(/<[^>]+>/g, '').replaceAll("'", '39')
      .replace(/[\u2000-\u206F\u2E00-\u2E7F\\'!"#$%&()*+,./:;<=>?@[\]^`{|}~]/g, '')
      .replace(/\s/g, '-').replace(/-+/g, '-').replace(/^(\d)/, '_$1');
    const n = this.ids.has(slug) ? this.ids.get(slug) + 1 : 0;
    this.ids.set(slug, n);
    return n ? `${slug}-${n}` : slug;
  }

  table(rows, at) {
    const cells = (row) => row.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replaceAll('\\|', '|'));
    const [head, rule, ...body] = rows.map(cells);
    if (!rule?.every((c) => /^-+$/.test(c))) this.stop(at + 1, 'a table without its |---| line');
    const row = (tag, line) => (r, i) => {
      if (r.length !== head.length) this.stop(line + i, `${r.length} cells under a head of ${head.length}`);
      return `<tr>${r.map((c) => `<${tag}>${this.inline(c, line + i)}</${tag}>`).join('')}</tr>`;
    };
    return `<table>\n<thead>${row('th', at)(head, 0)}</thead>\n<tbody>\n${body.map(row('td', at + 2)).join('\n')}\n</tbody></table>`;
  }

  // One level at a time: what stands further in belongs to the item above it.
  list(lines, at) {
    const marker = /^( *)(-|\d+\.) (.*)$/;
    const [, indent, first] = marker.exec(lines[0]) ?? this.stop(at, 'a list whose first line is no item');
    const items = [];
    lines.forEach((line, i) => {
      const m = marker.exec(line);
      if (m && m[1].length === indent.length) items.push({ text: [m[3]], inner: [], at: at + i });
      else if (m && m[1].length > indent.length) items.at(-1).inner.push(line);
      else if (!m && !items.at(-1).inner.length) items.at(-1).text.push(line.trim());
      else this.stop(at + i, 'a line that belongs to no item');
    });
    const html = items.map(({ text, inner, at: line }) =>
      `<li>${this.inline(text.join('\n'), line)}${inner.length ? this.list(inner, line + text.length) : ''}</li>`);
    if (first === '-') return `<ul>${html.join('')}</ul>`;
    const start = parseInt(first, 10);
    return `<ol${start === 1 ? '' : ` start="${start}"`}>${html.join('')}</ol>`;
  }

  inline(s, at) {
    let out = '';
    let i = 0;
    const closing = (from) => { // the ] of the [ at from
      let depth = 0;
      for (let j = from; j < s.length; j++) {
        if (s[j] === '[') depth++;
        else if (s[j] === ']' && --depth === 0) return j;
      }
      return -1;
    };
    while (i < s.length) {
      const rest = s.slice(i);
      const c = s[i];
      let m;
      if (c === '`') {
        m = /^(`+)([\s\S]*?[^`])\1(?!`)/.exec(rest) ?? this.stop(at, 'a ` that does not close');
        out += `<code>${escape(m[2].replace(/^ (.*) $/, '$1'))}</code>`;
        i += m[0].length;
      } else if (c === '[' || rest.startsWith('![')) {
        const picture = c === '!';
        const end = closing(picture ? i + 1 : i);
        m = end < 0 ? null : /^\(([^\s()]*)(?: (?:'([^']*)'|"([^"]*)"))?\)/.exec(s.slice(end + 1));
        if (!m) {
          if (picture) this.stop(at, 'a picture without its address');
          out += c;
          i++;
          continue;
        }
        const words = s.slice(picture ? i + 2 : i + 1, end);
        out += picture ? this.picture(m[1], words, m[2] ?? m[3] ?? '', at) : this.anchor(m[1], words, m[2] ?? m[3] ?? '', at);
        i = end + 1 + m[0].length;
      } else if (rest.startsWith('**')) {
        const end = s.indexOf('**', i + 2);
        if (end < 0) this.stop(at, 'a ** that does not close');
        out += `<strong>${this.inline(s.slice(i + 2, end), at)}</strong>`;
        i = end + 2;
      } else if ((m = /^\*([^\s*][^*]*)\*/.exec(rest))) {
        out += `<em>${this.inline(m[1], at)}</em>`;
        i += m[0].length;
      } else if (c === '<') {
        m = /^<\/?(kbd|span|b|br|i|a)\b[^>]*>/.exec(rest);
        if (!m && /^<[a-z/]/i.test(rest)) this.stop(at, `a tag this does not know: ${rest.slice(0, 20)}`);
        const spot = /^<span data-k="([^"]*)"( data-k-paren)?><\/span>/.exec(rest);
        out += spot ? this.keySpot(spot[1], Boolean(spot[2])) : m ? m[0] : '&lt;';
        i += (spot ?? m ?? c)[0].length;
      } else if (c === '\\' && /^\\[!-/:-@[-`{-~]/.test(rest)) {
        out += escape(s[i + 1]);
        i += 2;
      } else if (c === '&') {
        m = /^&#?\w+;/.exec(rest);
        out += m ? m[0] : '&amp;';
        i += m ? m[0].length : 1;
      } else {
        if (/^~~/.test(rest) || /^https?:\/\//.test(rest)) this.stop(at, `not written this way in the guide: ${rest.slice(0, 24)}`);
        out += c === '>' ? '&gt;' : c === '"' ? '&quot;' : c;
        i++;
      }
    }
    return out;
  }

  // ':class=icon :no-zoom' — what docsify let a picture's title say. ':half':
  // drawn at two pixels to the app's one, it stands as large as in the app.
  // ↩️The pages wrote that width as a number (':size=248'), and 46 of 162 were
  // another picture's by 1.0.1 — the scenes draw a menu anew as it grows.
  picture(src, alt, title, at) {
    const said = Object.fromEntries(title.split(/\s+/).filter(Boolean).map((w) => {
      const m = /^:(class|half|no-zoom)(?:=([\w.-]+))?$/.exec(w) ?? this.stop(at, `a picture told "${w}"`);
      return [m[1], m[2] ?? true];
    }));
    let own = src;
    // A picture the Traditional pages do not have yet is the English one.
    if (this.lang === 'zhHant' && !fs.existsSync(path.join(HERE, this.lang, src))) own = `../en/${src}`;
    const file = path.join(HERE, this.lang, own);
    if (!fs.existsSync(file)) return this.lost(at, `no picture ${src}`);
    const [width, height] = sizeOf(file);
    // Its size is said, so that nothing below moves when it comes in.
    const size = said.half ? [width / 2, height / 2] : [width, height];
    const attrs = [`src="${own}"`, `alt="${escape(alt)}"`, `width="${size[0]}"`, `height="${size[1]}"`];
    if (said.class) attrs.push(`class="${said.class}"`);
    if (said['no-zoom']) attrs.push('data-no-zoom');
    return `<img ${attrs.join(' ')}>`;
  }

  anchor(href, words, title, at) {
    if (title) this.stop(at, `a link told "${title}"`);
    const inner = this.inline(words, at);
    if (/^https?:/.test(href)) return `<a href="${escape(href)}" target="_blank" rel="noopener">${inner}</a>`;
    return `<a href="${this.link(href, at)}">${inner}</a>`;
  }

  // The Markdown says /ko/tools?id=eraser; the page, beside its own, tools#eraser.
  link(href, at) {
    const m = /^\/(\w+)\/([\w-]*)(?:\?id=(.+))?$/.exec(href);
    if (!m || !LANGS[m[1]]) this.stop(at, `a link this does not know: ${href}`);
    const [, lang, page, id] = m;
    this.links.push({ lang, page: page || FRONT, id: id && decodeURIComponent(id), at });
    return `${lang === this.lang ? '' : `../${lang}/`}${page || (lang === this.lang ? './' : '')}${id ? `#${id}` : ''}`;
  }

  // A page names an action, never its key: <span data-k="edit-undo">. Its keys
  // come from keys.json, which the app's own shortcut list writes for every
  // preset the app ships. The page says those of the preset an install opens
  // on, and carries the others for a reader who picks one (guide.js).
  keySpot(ids, paren) {
    for (const id of ids.split(/\s+/)) this.keys.add(id);
    return `<span data-k="${ids}"${paren ? ' data-k-paren' : ''}>${keysOf(ids, paren, keymap.default, keymap, this.lang)}</span>`;
  }
}

const sizeOf = (file) => {
  const b = Buffer.alloc(24);
  const f = fs.openSync(file, 'r');
  fs.readSync(f, b, 0, 24, 0);
  fs.closeSync(f);
  if (b.toString('latin1', 1, 4) !== 'PNG') throw new Error(`${file} is no PNG`);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

// The page is written the same way here and when a reader picks a preset.
const { keysOf } = createRequire(import.meta.url)('./guide.js');

// ---- the page around it ---------------------------------------------------

const stamp = (file) => `${file}?v=${crypto.createHash('sha256').update(read(file)).digest('hex').slice(0, 8)}`;
const address = (lang, name) => `guide/${lang}/${name === FRONT ? '' : name}`;
const alternates = (name) => [
  ...Object.entries(LANGS).map(([l, { tag }]) => [tag, SITE + address(l, name)]),
  ['x-default', name === FRONT ? `${SITE}guide/` : SITE + address('en', name)],
];

// What a result says under the title: the page's own first words.
const firstWords = (page) => {
  const words = [...page.html.matchAll(/<(p|li)>([\s\S]*?)<\/\1>/g)].map((m) => plain(m[2]).replace(/\s+/g, ' ').trim()).filter(Boolean);
  const wide = page.lang === 'en' || page.lang === 'fr' ? 150 : 80;
  let said = '';
  for (const w of words) if ((said = said ? `${said} ${w}` : w).length >= wide) break;
  return said.length <= wide * 1.3 ? said : `${said.slice(0, wide).replace(/\s+\S*$/, '')}…`;
};

const switches = (page) => {
  const bar = (what, pairs) => `<div class="keys-switch">${pairs.map(([v, words, on]) => `<button type="button" ${what}="${v}" aria-pressed="${on}">${words}</button>`).join('')}</div>`;
  return `<div class="keys-bars">${bar('data-preset', keymap.presets.map((p) => [p, keymap.names[page.lang][p], p === keymap.default]))}${bar('data-keys', [['pc', 'Windows', true], ['mac', 'Mac', false]])}</div>`;
};

const layOut = (page, sidebar) => {
  const L = LANGS[page.lang];
  const here = page.name === FRONT ? './' : page.name;
  const h1 = page.headings.find((h) => h.level === 1);
  const title = page.name === FRONT ? `Anicel ${L.guide}` : `${plain(h1.inner)} — Anicel ${L.guide}`;
  const description = firstWords(page);
  const link = `<a href="${here}">`;
  if (sidebar.split(link).length !== 2) throw new Error(`guide/${page.lang}/_sidebar.md: ${page.name} should stand there once`);
  const sub = page.headings.filter((h) => h.level === 2);
  const side = sidebar.replace(new RegExp(`<li>(${link.replace(/[.?/]/g, '\\$&')}[\\s\\S]*?</a>)`), (_, a) =>
    `<li class="active">${a.replace('<a ', '<a aria-current="page" ')}${sub.length ? `<ul class="app-sub-sidebar">${sub.map((h) => `<li><a class="section-link" href="#${h.id}">${plain(h.inner).replaceAll('<', '&lt;')}</a></li>`).join('')}</ul>` : ''}`);
  let body = page.html;
  let carried = '';
  if (page.keys.size) {
    body = body.replace(/<\/h1>(\s*<p>[\s\S]*?<\/p>)?/, (m) => `${m}\n${switches(page)}`);
    const keys = Object.fromEntries([...page.keys].filter((id) => keymap.keys[id]).map((id) => [id, keymap.keys[id]]));
    carried = `<script type="application/json" id="keymap">${JSON.stringify({ default: keymap.default, or: { [page.lang]: keymap.or[page.lang] }, keys }).replaceAll('<', '\\u003c')}</script>\n`;
  }
  return `<!DOCTYPE html>
<html lang="${L.tag}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${SITE}${address(page.lang, page.name)}">
${alternates(page.name).map(([tag, url]) => `<link rel="alternate" hreflang="${tag}" href="${url}">`).join('\n')}
<meta property="og:type" content="article">
<meta property="og:site_name" content="Anicel">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${SITE}${address(page.lang, page.name)}">
<meta property="og:image" content="${SITE}media/card.jpg">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/docsify@4/lib/themes/vue.css">
<link rel="stylesheet" href="../${stamp('guide.css')}">
<script src="../${stamp('guide.js')}"></script>
</head>
<body class="ready sticky">
<nav class="app-nav no-badge"><ul>${Object.entries(LANGS).map(([l, { tag, name }]) => `<li><a href="../${l}/${page.name === FRONT ? '' : page.name}" hreflang="${tag}" lang="${tag}"${l === page.lang ? ' class="active"' : ''}>${name}</a></li>`).join('')}</ul></nav>
<main>
<button class="sidebar-toggle" aria-label="${L.menu}"><div class="sidebar-toggle-button"><span></span><span></span><span></span></div></button>
<aside class="sidebar">
<div class="search" data-none="${L.none}"><div class="input-wrap"><input type="search" aria-label="${L.search}" placeholder="${L.search}"><div class="clear-button"><svg width="26" height="24"><circle cx="12" cy="12" r="11" fill="#ccc"/><path stroke="white" stroke-width="2" d="M8.25,8.25,15.75,15.75"/><path stroke="white" stroke-width="2" d="M8.25,15.75,15.75,8.25"/></svg></div></div><div class="results-panel"></div></div>
<h1 class="app-name"><a class="app-name-link" href="../../">Anicel</a></h1>
<div class="sidebar-nav">${side}</div>
</aside>
<script>AnicelGuide.sidebar();</script>
<section class="content"><article class="markdown-section" id="main">
${body}
<hr>
<p><a href="${EDIT}${page.file}" target="_blank" rel="noopener">${L.edit}</a></p>
</article></section>
</main>
${carried}<script src="../../picture-view.js"></script>
<script>AnicelGuide.page();</script>
</body>
</html>
`;
};

// ---- all of them ----------------------------------------------------------

const check = process.argv.includes('--check');
const behind = [];
const put = (rel, text) => {
  const file = path.join(HERE, rel);
  if (fs.existsSync(file) && read(rel) === text) return;
  behind.push(rel);
  if (!check) fs.writeFileSync(file, text);
};

const names = fs.readdirSync(path.join(HERE, 'en')).filter((f) => f.endsWith('.md') && f !== '_sidebar.md').map((f) => f.slice(0, -3)).sort((a, b) => (b === FRONT) - (a === FRONT) || a.localeCompare(b));
const pages = {};
for (const lang of Object.keys(LANGS)) {
  const own = fs.readdirSync(path.join(HERE, lang)).filter((f) => f.endsWith('.md') && f !== '_sidebar.md').map((f) => f.slice(0, -3));
  const odd = [...own.filter((n) => !names.includes(n)), ...names.filter((n) => !own.includes(n))];
  if (odd.length) throw new Error(`guide/${lang}: not the same pages as en: ${odd.join(' ')}`);
  pages[lang] = Object.fromEntries(names.map((name) => [name, new Page(lang, name)]));
}

const sidebars = Object.fromEntries(Object.keys(LANGS).map((lang) => [lang, new Page(lang, '_sidebar')]));
for (const page of [...Object.values(pages).flatMap((p) => Object.values(p)), ...Object.values(sidebars)])
  for (const { lang, page: to, id, at } of page.links) {
    const there = pages[lang][to];
    if (!there) page.lost(at, `a link to a page that is not there: ${lang}/${to}`);
    else if (id && !there.headings.some((h) => h.id === id)) page.lost(at, `a link to a heading that is not there: ${lang}/${to} #${id}`);
  }
if (lost.length) {
  console.error(lost.join('\n'));
  process.exit(1);
}

for (const lang of Object.keys(LANGS)) {
  for (const name of names) put(`${lang}/${name === FRONT ? 'index' : name}.html`, layOut(pages[lang][name], sidebars[lang].html));
  for (const f of fs.readdirSync(path.join(HERE, lang)))
    if (f.endsWith('.html') && f !== 'index.html' && !names.includes(f.slice(0, -5))) {
      behind.push(`${lang}/${f} (its page is gone)`);
      if (!check) fs.rmSync(path.join(HERE, lang, f));
    }
  // For the search box: each heading with the words under it.
  put(`${lang}/search.json`, `${JSON.stringify(names.flatMap((name) => {
    const page = pages[lang][name];
    const title = plain(page.headings[0].inner);
    return page.html.split(/(?=<h[1-6] id=)/).filter((s) => s.trim()).map((s) => {
      const id = /^<h(\d) id="([^"]*)"/.exec(s);
      const [head, ...rest] = s.split(/<\/h[1-6]>/);
      return [name === FRONT ? './' : name, id?.[1] === '1' ? '' : id?.[2] ?? '', title, plain(head), plain(rest.join('').replace(/<\/(p|li|t[dhr]|pre)>/g, ' ')).replace(/\s+/g, ' ').trim()];
    });
  }))}\n`);
}

const url = (loc, alts = []) => `<url><loc>${loc}</loc>${alts.map(([tag, href]) => `<xhtml:link rel="alternate" hreflang="${tag}" href="${href}"/>`).join('')}</url>`;
put('../sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['', 'updates.html', 'roadmap.html', 'privacy.html'].map((p) => url(SITE + p)).join('\n')}
${names.flatMap((name) => Object.keys(LANGS).map((lang) => url(SITE + address(lang, name), alternates(name)))).join('\n')}
</urlset>
`);

console.log(behind.length ? `${check ? 'behind' : 'written'}: ${behind.length} (${behind.slice(0, 6).join(', ')}${behind.length > 6 ? ', …' : ''})` : `same: ${names.length} pages in ${Object.keys(LANGS).length} languages`);
if (check && behind.length) process.exit(1);
