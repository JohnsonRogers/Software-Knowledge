// Flash cards in Leitner boxes: each success waits longer, a miss starts again.
const WAIT = [0, 1, 3, 7, 14, 30]; // days
const ROUND = 15; // short rounds are easier to finish
const pick = { book: '', ch: '', kind: '' };
let queue = null, flipped = false;

const cardsOf = (b, ch) => [
  ...ch.concepts.flatMap(c => c.cards.map(k => ({ b, kind: 'ideas', id: `${b.id}/${c.id}/${k.id}`, from: tr(c.title),
    q: rich(tr(k.q)), a: paras(k.a), href: link(b, c), see: t('seeConcept') }))),
  ...ch.terms.map(w => ({ b, kind: 'terms', id: `${b.id}/term/${w.id}`, from: tr(ch.title), q: t('whatIs', esc(tr(w.name))),
    a: `${paras(w.def)}<p class="small">${pages(b, ch, w.p)}</p>`, href: link(b, ch), see: t('seeWords') })),
];
const deck = () => BOOKS.filter(b => !pick.book || b.id === pick.book).flatMap(b => b.chapters
  .filter(ch => !pick.ch || `${b.id}/${ch.id}` === pick.ch).flatMap(ch => cardsOf(b, ch)))
  .filter(x => !pick.kind || x.kind === pick.kind);
const ready = id => !(D.cards[id]?.due > day());
// Cards already met whose day has come, over all books
const dueCards = () => Object.keys(D.cards).filter(ready);
// Cards already met come first, then new ones in book order
const deal = every => {
  queue = deck().filter(x => every || ready(x.id)).sort((x, y) => !!D.cards[y.id] - !!D.cards[x.id]).slice(0, ROUND);
  flipped = false;
};
const reviseChapter = (b, ch) => { Object.assign(pick, { book: b.id, ch: `${b.id}/${ch.id}`, kind: '' }); deal(); location.hash = '#review'; };

const select = (id, label, options, value) => `<select id="${id}" aria-label="${label}">
  <option value="">${label}</option>${options.map(([v, n]) => `<option value="${esc(v)}" ${v === value ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;

function review() {
  if (!BOOKS.length) {
    main.innerHTML = `<div class="page"><h1>${t('noCards')}</h1><p>${t('noCardsText')}</p></div>`;
    return;
  }
  if (!queue) deal();
  // Rebuild from the deck so that a language switch changes the card in hand
  const fresh = new Map(deck().map(x => [x.id, x]));
  queue = queue.map(x => fresh.get(x.id));
  const x = queue[0], waiting = !x && [...fresh.keys()].some(ready);
  main.innerHTML = `<div class="page cards"><h1>${t('review')}</h1>
    <p class="filters">${select('f-book', t('allBooks'), BOOKS.map(b => [b.id, tr(b.title)]), pick.book)}
    ${select('f-ch', t('allChapters'), BOOKS.filter(b => !pick.book || b.id === pick.book).flatMap(b => b.chapters.map(ch => [`${b.id}/${ch.id}`, `${ch.n}. ${tr(ch.title)}`])), pick.ch)}
    ${select('f-kind', t('allKinds'), [['ideas', t('onlyIdeas')], ['terms', t('onlyTerms')]], pick.kind)}</p>
    ${x ? `<p class="small">${t('left', queue.length)}</p><div class="panel card">
        <p class="small">${esc(x.from)}</p><p class="lead">${x.q}</p>
        ${flipped ? `<div class="answer">${x.a}<a href="${x.href}">${x.see}</a></div>` : ''}</div>
      <div class="controls">${flipped
        ? `<button type="button" data-a="0">${t('again')}</button><button type="button" class="btn" data-a="1">${t('good')}</button>`
        : `<button type="button" class="btn" data-a="flip">${t('flip')}</button>`}</div>`
    : waiting ? `<p class="lead">${t('roundDone')}</p><div class="controls"><button type="button" class="btn" data-a="more">${t('more')}</button></div>`
    : `<p class="lead">${t('allDone')}</p>${nextDue()}<div class="controls"><button type="button" data-a="all">${t('practice')}</button></div>`}</div>`;
  for (const [id, key] of [['f-book', 'book'], ['f-ch', 'ch'], ['f-kind', 'kind']]) {
    $('#' + id).onchange = e => { pick[key] = e.target.value; if (key === 'book') pick.ch = ''; deal(); review(); };
  }
  $('.controls').onclick = e => { if (e.target.dataset.a) act(e.target.dataset.a); };
}
const nextDue = () => {
  const d = deck().map(x => D.cards[x.id]?.due).filter(Boolean).sort()[0];
  return d ? `<p>${t('nextDue', new Date(d + 'T12:00').toLocaleDateString(D.lang, { day: 'numeric', month: 'long' }))}</p>` : '';
};
function act(a) {
  if (a === 'flip') flipped = true;
  else if (a === 'all') deal(true);
  else if (a === 'more') deal();
  else {
    const x = queue.shift(), ok = a === '1', due = ready(x.id);
    const box = ok ? Math.min((D.cards[x.id]?.box || 0) + 1, WAIT.length - 1) : 0;
    D.cards[x.id] = { box, due: day(WAIT[box]) };
    save();
    if (ok && due) earn(5); // practising early earns nothing
    if (!ok) queue.push(x);
    flipped = false;
  }
  review();
  $('.controls button:last-child').focus();
}
