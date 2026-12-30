// The top bar and the routes. Links look like #book-ddia--faults, #map-ddia, #terms-ddia, #cases-ddia, #review.
let last = null;
function header() {
  document.documentElement.lang = D.lang;
  document.documentElement.dataset.look = D.look;
  const set = (q, text) => { document.querySelector(q).textContent = text; };
  set('[data-nav=home]', t('learn'));
  set('[data-nav=review]', t('review'));
  set('#score', `${t('level', Math.floor(points() / LEVEL) + 1)} · ${t('streak', streak())}`);
  set('#look', t(D.look === 'dark' ? 'lightLook' : 'darkLook'));
  set('#lang', t('otherLang'));
  document.getElementById('lang').setAttribute('aria-label', t('otherLangLong'));
}
function render() {
  const hash = location.hash.slice(1) || 'home';
  header();
  document.querySelectorAll('[data-nav]').forEach(a => {
    if ((a.dataset.nav === 'review') === (hash === 'review')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  const [, kind, bid, cid] = hash.match(/^(book|map|terms|cases)-(.+?)(?:--(.+))?$/) || [];
  const b = BOOKS.find(x => x.id === bid), c = b && all(b).find(x => x.id === cid), ch = b?.chapters.find(x => x.id === cid);
  if (hash === 'review') review();
  else if (hash === 'home') home();
  else if (b && kind !== 'book') ({ map: mainMap, terms: glossary, cases })[kind](b);
  else if (c) lesson(b, c);
  else if (ch) chapterPage(b, ch);
  else if (b && !cid) book(b);
  else main.innerHTML = `<div class="page"><h1>${t('missing')}</h1><a href="#home">${t('learn')}</a></div>`;
  if (hash !== 'review') queue = null;
  if (last !== null && last !== hash) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
  last = hash;
}
document.getElementById('lang').onclick = () => { D.lang = D.lang === 'fr' ? 'en' : 'fr'; save(); render(); };
document.getElementById('look').onclick = () => { D.look = D.look === 'dark' ? 'light' : 'dark'; save(); header(); };
document.querySelector('.skip').onclick = e => { e.preventDefault(); main.focus(); };
addEventListener('hashchange', render);
render();
