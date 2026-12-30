// Everything except the lesson itself: home, book, chapter, maps, glossary.
const lessonRow = (b, c, now) => `<li><a class="lesson-row${isDone(b, c) ? ' done' : ''}" href="${link(b, c)}" ${c === now ? 'aria-current="page"' : ''}>
  <span>${esc(tr(c.title))}</span>${c.kind === 'case' ? `<em>${t('isCase')}</em>` : ''}</a></li>`;

function stats() {
  const p = points(), lv = Math.floor(p / LEVEL) + 1, due = dueCards().length;
  return `<aside class="stats">
    <div class="panel"><h2>${t('level', lv)}</h2>${bar(p % LEVEL, LEVEL)}<p class="small">${t('toNext', LEVEL - (p % LEVEL), lv + 1)}</p></div>
    <div class="panel"><h2>${t('streak', streak())}</h2><p class="small">${t('thisWeek')}</p><div class="week">${[-6, -5, -4, -3, -2, -1, 0].map(i =>
      `<span class="${D.days[day(i)] ? 'on' : ''}">${new Date(day(i) + 'T12:00').toLocaleDateString(D.lang, { weekday: 'narrow' })}</span>`).join('')}</div></div>
    <div class="panel"><h2>${t('due')}</h2>${due ? `<p class="figure">${due}</p><a class="btn quiet" href="#review">${t('revise')}</a>` : `<p class="small">${t('nothingDue')}</p>`}</div></aside>`;
}

function home() {
  if (!BOOKS.length) {
    main.innerHTML = `<div class="page"><h1>${t('emptyTitle')}</h1><p>${t('emptyText')}</p></div>`;
    return;
  }
  const b = BOOKS.find(x => D.last[x.id] && nextUp(x)) || BOOKS.find(nextUp) || BOOKS[0], c = nextUp(b), ch = c && chapterOf(b, c);
  main.innerHTML = `<div class="page home"><div>
    <h1>${t(Object.keys(D.last).length ? 'welcome' : 'begin')}</h1>
    ${c ? `<div class="panel go"><p class="small">${esc(tr(b.title))} · ${t('chapterN', ch.n)}</p><h2>${esc(tr(c.title))}</h2><p>${rich(tr(c.line))}</p>
      <a class="btn" href="${link(b, c)}">${t(D.last[b.id] ? 'resume' : 'start')}</a></div>` : ''}
    <h2>${t('books')}</h2><div class="books">${BOOKS.map(x => `<a class="panel book" href="${link(x)}"><i style="background:${esc(x.color)}"></i><div>
      <h3>${esc(tr(x.title))}</h3><p class="small">${esc(x.author)}</p>${bar(countDone(x, all(x)), all(x).length)}
      <p class="small">${t('lessonsDone', countDone(x, all(x)), all(x).length)}</p></div></a>`).join('')}</div></div>${stats()}</div>`;
}

const bookTabs = (b, now) => `<nav class="tabs" aria-label="${esc(tr(b.title))}">${[['lessons', link(b)], ['mainMap', `#map-${b.id}`], ['cases', `#cases-${b.id}`], ['glossary', `#terms-${b.id}`]]
  .map(([k, h]) => `<a href="${h}" ${k === now ? 'aria-current="page"' : ''}>${t(k)}</a>`).join('')}</nav>`;
const bookHead = (b, now) => `<p class="small"><a href="${link(b)}">${esc(tr(b.title))}</a></p>${bookTabs(b, now)}`;

function book(b) {
  const list = all(b), c = nextUp(b);
  main.innerHTML = `<div class="page"><h1>${esc(tr(b.title))}</h1>
    <p class="lead">${rich(tr(b.line))}</p><p class="small">${esc(b.author)}. ${esc(b.edition)} <a href="${esc(b.url)}">${t('site')}</a></p>
    <div class="row">${bar(countDone(b, list), list.length)}<span class="small">${t('lessonsDone', countDone(b, list), list.length)}</span>
      ${c ? `<a class="btn" href="${link(b, c)}">${t(D.last[b.id] ? 'resume' : 'start')}</a>` : `<strong>${t('finished')}</strong>`}</div>
    ${bookTabs(b, 'lessons')}${paras(b.story)}
    ${b.parts.map((p, i) => {
      const chs = b.chapters.filter(ch => p.chapters.includes(ch.id));
      return chs.length ? `<h2>${t('partN', i + 1)}. ${esc(tr(p.title))}</h2>${chs.map(ch => `<details class="panel chapter" ${c && chapterOf(b, c) === ch ? 'open' : ''}>
        <summary><b>${ch.n}. ${esc(tr(ch.title))}</b><span class="small">${countDone(b, ch.concepts)}/${ch.concepts.length}</span>${bar(countDone(b, ch.concepts), ch.concepts.length)}</summary>
        <p>${rich(tr(ch.line))}</p><p><a href="${link(b, ch)}">${t('chapterMap')}</a></p><ol class="lessons">${ch.concepts.map(x => lessonRow(b, x)).join('')}</ol></details>`).join('')}` : '';
    }).join('')}</div>`;
}

function cases(b) {
  main.innerHTML = `<div class="page">${bookHead(b, 'cases')}<h1>${t('cases')}</h1><ul class="tiles">${all(b).filter(c => c.kind === 'case').map(c =>
    `<li><a class="panel${isDone(b, c) ? ' done' : ''}" href="${link(b, c)}"><span class="small">${t('chapterN', chapterOf(b, c).n)}</span><b>${esc(tr(c.title))}</b><span>${rich(tr(c.line))}</span></a></li>`).join('')}</ul></div>`;
}

// ---------- mind maps ----------
// Concepts nest under the concept they grow out of, inside their chapter
const branches = (b, ch, parent) => ch.concepts.filter(c => c.parent === parent).map(c => ({
  label: tr(c.title), level: 3, link: tr(c.link), note: tr(c.line), href: link(b, c), open: t('open'), kids: branches(b, ch, c.id) }));

let recall = false;
function mainMap(b) {
  main.innerHTML = `<div class="page wide">${bookHead(b, 'mainMap')}<h1>${t('mainMap')}</h1>
    <div class="switch">${[['read', false], ['recall', true]].map(([k, v]) => `<button type="button" data-recall="${v ? 1 : ''}" aria-pressed="${v === recall}">${t(k)}</button>`).join('')}</div>
    <p class="small">${rich(t(recall ? 'recallHelp' : 'mapHelp'))}</p><div id="map"></div></div>`;
  const parts = b.parts.map(x => ({ label: tr(x.title), level: 1, note: tr(x.line), link: tr(x.link),
    kids: b.chapters.filter(ch => x.chapters.includes(ch.id)).map(ch => {
      const f = b.flow[ch.id];
      return { label: `${ch.n}. ${tr(ch.title)}`, level: 2, link: tr(f.q), next: tr(f.next), href: link(b, ch), open: t('open'),
        note: `${tr(f.a)} (${pages(b, ch, f.p)})`, kids: branches(b, ch) };
    }) })).filter(x => x.kids.length);
  mindmap($('#map'), { label: tr(b.title), level: 0, kids: parts }, { tall: true, hide: recall ? 3 : undefined, start: recall ? 2 : 1,
    levels: [{ label: t('vParts'), level: 1 }, { label: t('vChapters'), level: 2 }, { label: t('vConcepts'), level: 3 },
      ...(recall ? [] : [{ label: t('vAll'), level: 3, notes: true }])] });
  $('.switch').onclick = e => {
    if (e.target.dataset.recall === undefined) return;
    recall = !!e.target.dataset.recall;
    mainMap(b);
  };
}

function chapterPage(b, ch) {
  const c = ch.concepts.find(x => !isDone(b, x)) || ch.concepts[0];
  main.innerHTML = `<div class="page wide"><p class="small"><a href="${link(b)}">${esc(tr(b.title))}</a> · ${pages(b, ch, ch.p)}</p>
    <h1>${ch.n}. ${esc(tr(ch.title))}</h1><p class="lead">${rich(tr(ch.line))}</p>${paras(ch.story)}
    <div class="row">${bar(countDone(b, ch.concepts), ch.concepts.length)}<span class="small">${t('lessonsDone', countDone(b, ch.concepts), ch.concepts.length)}</span>
      <a class="btn" href="${link(b, c)}">${t(countDone(b, ch.concepts) ? 'resume' : 'start')}</a></div>
    <h2>${t('chapterMap')}</h2><p class="small">${rich(t('mapHelp'))}</p><div id="map"></div>
    <h2>${t('terms')}</h2>${wordList(b, ch.terms.map(w => ({ ...w, ch })))}</div>`;
  mindmap($('#map'), { label: tr(ch.title), level: 0, kids: branches(b, ch) },
    { start: 0, levels: [{ label: t('vConcepts'), level: 3 }, { label: t('vAll'), level: 3, notes: true }] });
}

const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function glossary(b) {
  const list = termsOf(b).sort((x, y) => tr(x.name).localeCompare(tr(y.name), D.lang));
  main.innerHTML = `<div class="page">${bookHead(b, 'glossary')}<h1>${t('glossary')}</h1>
    <p><input id="find" type="search" placeholder="${t('findTerm')}" aria-label="${t('findTerm')}"></p><div id="words"></div></div>`;
  const show = () => {
    const q = plain($('#find').value.trim());
    const hit = list.filter(w => plain(`${w.name.en} ${w.name.fr} ${tr(w.def)}`).includes(q));
    $('#words').innerHTML = hit.length ? wordList(b, hit) : `<p>${t('noTerm')}</p>`;
  };
  $('#find').oninput = show;
  show();
}
