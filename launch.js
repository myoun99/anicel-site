// The app's launch-window files on the site (launch/, copied from the app's
// assets/launch/<language>/ by the release round): written once, shown by
// the app and by these pages alike.
//   AnicelLaunch.render(md, at)        the markdown, as HTML; its pictures are
//                                      files under `at`
//   AnicelLaunch.fill(el, pathOf)      every language's file into el, one
//                                      data-lang block each
//   AnicelLaunch.fileUrl(build, name)  where a build's file is downloaded
(function () {
  const LANGS = ['ja', 'ko', 'en', 'fr', 'zhHans', 'zhHant'];

  const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // `**…**` in bold; a marker left without its pair stays a literal, as the
  // app's MarkdownSubset reads it.
  const inline = (s) => {
    const parts = escape(s).split('**');
    const paired = parts.length % 2 === 1 ? parts.length : parts.length - 1;
    let out = '';
    for (let i = 0; i < paired; i++) out += i % 2 ? `<strong>${parts[i]}</strong>` : parts[i];
    if (paired < parts.length) out += `**${parts[parts.length - 1]}`;
    return out;
  };

  // A picture, alone on its line: `![what it shows](name.png)`. It stands
  // under the bullet or paragraph it follows, beside the one before it, and
  // what it shows is written under it. It is drawn at two pixels to one, as
  // the guide's are, on a screen of any density: a `2x` beside a `src` would
  // hand a plain screen the `src` at its full size.
  const PICTURE = /^!\[([^\]]*)\]\(([a-z0-9-]+\.(?:png|webp|jpg))\)$/;

  // The app's subset — `## ` headings, `- ` bullets and paragraphs a blank
  // line apart; a line that is none of these carries on the bullet or
  // paragraph above it — and the pictures, which the app leaves out.
  const render = (md, at = '') => {
    const blocks = [];
    let open = null;
    for (const raw of md.replace(/\r\n/g, '\n').split('\n')) {
      const line = raw.trim();
      if (!line) { open = null; continue; }
      const picture = line.match(PICTURE);
      if (picture && open) (open.pictures ||= []).push(picture);
      else if (line.startsWith('## ')) { blocks.push({ kind: 'h', text: line.slice(3) }); open = null; }
      else if (line.startsWith('- ')) blocks.push(open = { kind: 'li', text: line.slice(2) });
      else if (open) open.text += ' ' + line;
      else blocks.push(open = { kind: 'p', text: line });
    }
    const pictures = (b) => (b.pictures ? `<div class="pictures">${b.pictures.map(([, shows, name]) =>
      `<figure><img src="${at}${name}" onload="this.style.width = this.naturalWidth / 2 + 'px'" alt="" loading="lazy"><figcaption>${escape(shows)}</figcaption></figure>`).join('')}</div>` : '');
    let html = '';
    let inList = false;
    for (const b of blocks) {
      if (b.kind === 'li' && !inList) { html += '<ul>'; inList = true; }
      if (b.kind !== 'li' && inList) { html += '</ul>'; inList = false; }
      if (b.kind === 'h') html += `<h3>${inline(b.text)}</h3>`;
      else if (b.kind === 'li') html += `<li>${inline(b.text)}${pictures(b)}</li>`;
      else html += `<p>${inline(b.text)}</p>${pictures(b)}`;
    }
    return html + (inList ? '</ul>' : '');
  };

  const fetchText = (url) =>
    fetch(url, { cache: 'no-cache' }).then((r) => (r.ok ? r.text() : null)).catch(() => null);

  const fill = async (el, pathOf) => {
    const texts = await Promise.all(LANGS.map((l) => fetchText(pathOf(l))));
    el.innerHTML = LANGS.map((l, i) => (texts[i] ? `<div data-lang="${l}">${render(texts[i])}</div>` : '')).join('');
  };

  // Where a build's file is: an asset of this repository's GitHub Release
  // build-<n>, which counts every download (I-70-Q1 「둘 다」). `name` is as
  // the release round writes it under `files` — a platform that followed
  // later names its own build's release (build-<m>/<file>).
  const RELEASES = 'https://github.com/myoun99/anicel-site/releases';
  const fileUrl = (build, name) => {
    const [tag, file] = name.includes('/') ? name.split('/') : [`build-${build.n}`, name];
    return `${RELEASES}/download/${tag}/${encodeURIComponent(file)}`;
  };

  window.AnicelLaunch = { LANGS, render, fetchText, fill, fileUrl };
})();
