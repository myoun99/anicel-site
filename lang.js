// The language a page is read in: the one its buttons pick, kept for every
// page of the site; on a first visit, the browser's.
(function () {
  const buttons = document.querySelectorAll('[data-set-lang]');
  // A code is the app's own name for a language (AppLanguage.name, the
  // guide's folder names too); <html lang> takes its BCP 47 tag, which
  // differs only for Chinese — the tag is what picks a Chinese face.
  const TAGS = { zhHans: 'zh-Hans', zhHant: 'zh-Hant' };
  const tagOf = (lang) => TAGS[lang] ?? lang;
  // The tab's name is the page's own, in that language.
  const apply = (lang) => {
    document.documentElement.lang = tagOf(lang);
    const name = document.querySelector(`main .section-label [data-lang="${lang}"]`);
    if (name) document.title = `${name.textContent} — Anicel`;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    try { localStorage.setItem('anicel-lang', lang); } catch (_) {}
  };
  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.setLang)));
  try {
    // The app's window sends its reader here in the language it is read in
    // (?lang=, lib/src/services/whats_new_text.dart).
    const sent = new URLSearchParams(location.search).get('lang');
    const saved = localStorage.getItem('anicel-lang');
    const reader = navigator.language;
    if ([...buttons].some((b) => b.dataset.setLang === sent)) apply(sent);
    else if (saved) apply(saved);
    else if (reader.startsWith('ko')) apply('ko');
    else if (reader.startsWith('fr')) apply('fr');
    // As the app reads the OS's Chinese (AppLanguage.fromLocale, I-230).
    else if (/^zh-(hant|tw|hk|mo)/i.test(reader)) apply('zhHant');
    else if (reader.startsWith('zh')) apply('zhHans');
    else if (!reader.startsWith('ja')) apply('en');
  } catch (_) {}
})();
