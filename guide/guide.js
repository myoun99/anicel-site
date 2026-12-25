// What a guide page does beyond saying its words, which it does without this
// (build.mjs lays the pages out): the keys of another preset, the search box,
// the menu on a phone. In the head, so that nothing changes once it is seen.
(function () {
  // The keys of the actions a spot names, in a preset's keys: each as a PC and
  // as a Mac or an iPad spell it, and a dash where the preset puts no key on
  // it, which is all keys.json says of an action no preset has a key for: it
  // leaves that one out. A spot may name several actions, written one after another; one in
  // brackets follows an action's name in a sentence, so it is the keys in
  // brackets, or nothing when the preset has none. build.mjs writes the pages
  // with this too.
  function keysOf(ids, paren, preset, keymap, lang) {
    const kbd = (text, cls) =>
      `<kbd${cls ? ` class="${cls}"` : ''}>${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</kbd>`;
    const groups = ids.split(/\s+/).map((id) => (keymap.keys[id] || {})[preset] || []);
    if (!groups.some((pairs) => pairs.length)) return paren ? '' : kbd('—', 'k-none');
    const said = groups.map((pairs) => pairs
      .map(([pc, mac]) => (pc === mac ? kbd(pc) : kbd(pc, 'k-pc') + kbd(mac, 'k-mac')))
      .join(` ${keymap.or[lang]} `) || kbd('—', 'k-none')).join(' · ');
    return paren ? `(${said})` : said;
  }

  if (typeof document === 'undefined') {
    module.exports = { keysOf };
    return;
  }

  // Every myoun99.github.io site shares one localStorage.
  const saved = (key) => { try { return localStorage.getItem(`anicel-guide-${key}`); } catch (_) { return null; } };
  const save = (key, value) => { try { localStorage.setItem(`anicel-guide-${key}`, value); } catch (_) {} };
  const all = (selector, from = document) => [...from.querySelectorAll(selector)];

  // The language read last is the one guide/ opens (index.html) for a reader
  // who picked none; a pick is the whole site's (lang.js). ↩️Till 12-26 it was
  // the guide's alone, so a reader who took the home to another language had
  // the guide open in the one before.
  const langOf = (path) => (/\/guide\/(\w+)\//.exec(path) || [])[1];
  const lang = langOf(location.pathname);
  if (lang) save('lang', lang);
  const pick = (link) => { try { localStorage.setItem('anicel-lang', langOf(link.pathname)); } catch (_) {} };

  // A key reads the way the reader's own computer spells it: ⌘ and ⇧ on a Mac
  // or an iPad (iPadOS reports itself as a Mac), Ctrl and Shift elsewhere. Both
  // spellings are in the page; a class on <html> picks one, and a pick from the
  // switch above the tables is kept.
  const onApple = /mac|iphone|ipad|ipod/i.test(
    (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '');
  let spelling = saved('keys');
  if (spelling !== 'mac' && spelling !== 'pc') spelling = onApple ? 'mac' : 'pc';
  const press = (what, value) => all(`.keys-switch button[${what}]`).forEach((b) =>
    b.setAttribute('aria-pressed', String(b.getAttribute(what) === value)));
  const spell = () => {
    document.documentElement.classList.toggle('keys-mac', spelling === 'mac');
    press('data-keys', spelling);
  };
  spell();

  const phone = matchMedia('(max-width: 768px)');

  // Called as soon as the menu stands, before it is drawn.
  function sidebar() {
    const menu = document.querySelector('.sidebar');
    const languages = document.querySelector('.app-nav');
    all('a', languages).forEach((a) => a.addEventListener('click', () => pick(a)));
    const place = () => (phone.matches ? menu.querySelector('.search').after(languages) : document.body.prepend(languages));
    place();
    phone.addEventListener('change', place);
    // The menu stays where it stood when one of its links was pressed; a page
    // come to otherwise shows its own line in it. On a phone it opens from its
    // top, where the search box and the languages are.
    const stood = sessionStorage.getItem('anicel-guide-menu');
    sessionStorage.removeItem('anicel-guide-menu');
    menu.scrollTop = Number(stood);
    const { top } = menu.querySelector('li.active').getBoundingClientRect();
    if (!phone.matches && (top < 0 || top > menu.clientHeight - 40)) menu.scrollTop += top - menu.clientHeight / 3;
    menu.addEventListener('click', (e) => {
      if (!phone.matches && e.target.closest('.sidebar-nav a')) sessionStorage.setItem('anicel-guide-menu', menu.scrollTop);
    });
    document.querySelector('.sidebar-toggle').addEventListener('click', (e) => {
      e.stopPropagation();
      document.body.classList.toggle('close');
    });
    // On a phone the menu lies over the page: a press beside it, or on one of
    // its links, puts it away.
    document.body.addEventListener('click', (e) => {
      if (phone.matches && !e.target.closest('.search')) document.body.classList.remove('close');
    });
  }

  // The reader picks the preset as they pick a language: the one an install
  // opens on, which the page is written in, until they do.
  function keys() {
    const carried = document.getElementById('keymap');
    if (!carried) return;
    const keymap = JSON.parse(carried.textContent);
    const show = (preset) => {
      all('[data-k]').forEach((spot) => {
        spot.innerHTML = keysOf(spot.dataset.k, 'kParen' in spot.dataset, preset, keymap, lang);
      });
      press('data-preset', preset);
    };
    const buttons = all('.keys-switch button[data-preset]');
    const picked = saved('preset');
    if (picked !== keymap.default && buttons.some((b) => b.dataset.preset === picked)) show(picked);
    buttons.forEach((b) => b.addEventListener('click', () => { save('preset', b.dataset.preset); show(b.dataset.preset); }));
    all('.keys-switch button[data-keys]').forEach((b) =>
      b.addEventListener('click', () => { spelling = b.dataset.keys; save('keys', spelling); spell(); }));
    spell();
  }

  function search() {
    const box = document.querySelector('.search');
    const input = box.querySelector('input');
    const panel = box.querySelector('.results-panel');
    let words = null; // [page, heading's id, page's title, heading, the words under it]
    const load = () => (words ||= fetch('search.json', { cache: 'no-cache' }).then((r) => r.json()).catch(() => { words = null; return []; }));
    const safe = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const marked = (s, asked) => {
      const any = new RegExp(asked.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'gi');
      let out = '';
      let last = 0;
      for (const m of s.matchAll(any)) {
        out += `${safe(s.slice(last, m.index))}<em class="search-keyword">${safe(m[0])}</em>`;
        last = m.index + m[0].length;
      }
      return out + safe(s.slice(last));
    };
    const find = async () => {
      const typed = input.value;
      const asked = typed.toLowerCase().split(/\s+/).filter(Boolean);
      const phrase = asked.join(' ');
      const rows = asked.length ? await load() : [];
      if (typed !== input.value) return;
      // Every word has to stand there; a heading comes before the words under
      // it, and the words as they were typed before the same ones apart.
      const rank = ([, , title, heading, body]) => {
        const [t, h, b] = [title, heading, body].map((s) => s.toLowerCase());
        if (!asked.every((w) => t.includes(w) || h.includes(w) || b.includes(w))) return 0;
        if (h.includes(phrase)) return 5;
        if (asked.every((w) => h.includes(w))) return 4;
        if (b.includes(phrase)) return 3;
        return asked.some((w) => h.includes(w)) ? 2 : asked.some((w) => b.includes(w)) ? 1 : 0;
      };
      const found = rows.map((r) => [rank(r), r]).filter(([n]) => n).sort((a, b) => b[0] - a[0]).map(([, r]) => r);
      box.querySelector('.clear-button').classList.toggle('show', asked.length > 0);
      panel.classList.toggle('show', asked.length > 0);
      panel.innerHTML = found.map(([page, id, title, heading, body]) => {
        const under = body.toLowerCase();
        const at = [phrase, ...asked].map((w) => under.indexOf(w)).find((n) => n >= 0) ?? 0;
        const start = Math.max(0, at - 30);
        return `<div class="matching-post"><a href="${page}${id ? `#${id}` : ''}"><h2>${marked(title === heading ? title : `${title} › ${heading}`, asked)}</h2><p>${start ? '…' : ''}${marked(body.slice(start, start + 110), asked)}</p></a></div>`;
      }).join('') || (asked.length ? `<p class="empty">${box.dataset.none}</p>` : '');
    };
    input.addEventListener('focus', load, { once: true });
    input.addEventListener('input', find);
    box.querySelector('.clear-button').addEventListener('click', () => { input.value = ''; find(); input.focus(); });
  }

  // The menu's line under the page is the heading being read.
  function follow() {
    const links = new Map(all('.app-sub-sidebar .section-link').map((a) => [decodeURIComponent(a.hash.slice(1)), a.parentNode]));
    if (!links.size) return;
    const page = document.querySelector('.sidebar li.active');
    const headings = all('.markdown-section h2[id]');
    const mark = () => {
      const read = headings.filter((h) => h.getBoundingClientRect().top < 80).pop();
      const now = (read && links.get(read.id)) || page;
      if (now.classList.contains('active')) return;
      all('.sidebar li.active').forEach((li) => li.classList.remove('active'));
      now.classList.add('active');
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }

  window.AnicelGuide = {
    sidebar,
    page() {
      keys();
      search();
      follow();
      // A screenshot of the timeline is as wide as the app's window and the
      // page column is not; a click opens it at full size.
      AnicelPictureView.watch('.markdown-section img:not([data-no-zoom])');
    },
  };
})();
