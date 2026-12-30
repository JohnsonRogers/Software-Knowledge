{
  const main = document.getElementById('main');
  const $ = q => main.querySelector(q);
  const D = store.data;
  const go = hash => { location.hash = hash; };
  const link = (b, c) => `#book-${b.id}${c ? '--' + c.id : ''}`;
  const doneKey = (b, c) => `${b.id}/${c.id}`;
  const progress = (b, list = all(b)) => t('chaptersDone', list.filter(c => D.done[doneKey(b, c)]).length, list.length);
  const all = b => b.chapters.flatMap(ch => ch.concepts);
  const termsOf = b => b.chapters.flatMap(ch => ch.terms.map(w => ({ ...w, ch })));
  const chapterOf = (b, c) => b.chapters.find(ch => ch.concepts.includes(c));
  // Pages are the printed numbers: 12, or [12, 14] for a range
  const pages = (b, ch, p) => {
    const [x, y] = [].concat(p), span = n => (y && y !== x ? `${x + n}–${y + n}` : x + n);
    return `${t('chapterN', ch.n)}, ${t('page', span(0), span(b.pdfOffset))}`;
  };
  let pendingIdea = null; // idea to open once the concept page is drawn

  // ---------- shelf ----------
  function home() {
    main.innerHTML = `<section class="shelf-band"><h1>${t(BOOKS.length ? 'homeTitle' : 'emptyTitle')}</h1>
      ${BOOKS.length ? '' : `<p>${t('emptyText')}</p>`}
      <div class="shelf">${BOOKS.map(b => `<a href="${link(b)}" style="--c:${esc(b.color)}">
        <b>${esc(tr(b.title))}</b><span>${esc(b.author)}</span><span>${progress(b)}</span></a>`).join('')
        || '<i></i><i></i><i></i><i></i>'}</div></section>`;
  }

  // ---------- one book, then one chapter ----------
  const tile = (b, c) => `<li class="${D.done[doneKey(b, c)] ? 'done' : ''}"><a href="${link(b, c)}">
    <b>${esc(tr(c.title))}</b>${c.kind === 'case' ? `<em>${t('isCase')}</em>` : ''}<span>${rich(tr(c.line))}</span></a></li>`;
  const jump = (b, c, n) => () => { pendingIdea = n; D.level = 3; go(link(b, c)); };

  function book(b) {
    const cases = all(b).filter(c => c.kind === 'case');
    main.innerHTML = `<section class="hero" style="--c:${esc(b.color)}"><h1>${esc(tr(b.title))}</h1>
        <p>${rich(tr(b.line))}</p>
        <p class="small">${esc(b.author)}. ${esc(b.edition)} <a href="${esc(b.url)}">${t('site')}</a></p></section>
      <section><h2>${t('bigPicture')}</h2>${paras(b.story)}<p class="row"><a class="btn" href="#map-${b.id}">${t('mainMap')}</a> <a href="#terms-${b.id}">${t('allTerms', termsOf(b).length)}</a></p>
        <p class="small">${t('mapHelp')}</p><div id="map"></div></section>
      <section><h2>${t('chapters')}</h2><p class="small">${progress(b)}</p>
        <ol class="path">${b.chapters.map(ch => `<li class="${ch.concepts.every(c => D.done[doneKey(b, c)]) ? 'done' : ''}"><a href="${link(b, ch)}">
          <b>${ch.n}. ${esc(tr(ch.title))}</b><span>${rich(tr(ch.line))}</span><span>${progress(b, ch.concepts)}</span></a></li>`).join('')}</ol></section>
      <section><h2>${t('cases')}</h2><ol class="path">${cases.map(c => tile(b, c)).join('')}</ol></section>`;
    mindmap($('#map'), { root: tr(b.title), branches: b.chapters.map(ch => ({
      label: `${ch.n}. ${tr(ch.title)}`,
      leaves: [{ label: `**${t('open')}**`, go: () => go(link(b, ch)) },
        ...ch.concepts.map(c => ({ label: tr(c.title), go: () => go(link(b, c)) }))],
    })) });
  }

  // The whole book as one unfolding story: question, answer, concepts, then what it leads to
  let recall = false;
  function mainMap(b) {
    main.innerHTML = `<section class="hero slim" style="--c:${esc(b.color)}"><p class="small"><a href="${link(b)}">${esc(tr(b.title))}</a></p>
        <h1>${t('mainMap')}</h1><p>${t('mainMapText')}</p></section>
      <div class="depth two">${[['read', false], ['recall', true]].map(([k, v]) => `<button type="button" data-recall="${v ? 1 : ''}" aria-pressed="${v === recall}">${t(k)}</button>`).join('')}</div>
      <section class="journey"><p>${t(recall ? 'recallHelp' : 'readHelp')}</p>${b.parts.map((part, i) => {
        const list = b.chapters.filter(ch => part.chapters.includes(ch.id));
        return list.length ? `<h2>${t('part', i + 1)}. ${esc(tr(part.title))}</h2><p class="small">${rich(tr(part.line))}</p>${list.map(ch => {
          const f = b.flow[ch.id];
          return `<div class="stop"><h3><a href="${link(b, ch)}">${ch.n}. ${esc(tr(ch.title))}</a></h3><p class="big">${rich(tr(f.q))}</p>
            ${recall ? `<button type="button" class="reveal">${t('showAnswer')}</button>` : ''}
            <p class="reply" ${recall ? 'hidden' : ''}>${rich(tr(f.a))} <span class="small">${pages(b, ch, f.p)}</span></p>
            <div data-ch="${ch.id}"></div></div>
            ${f.next && ch !== b.chapters.at(-1) ? `<p class="then">${rich(tr(f.next))}</p>` : ''}`;
        }).join('')}` : '';
      }).join('')}</section>`;
    for (const el of main.querySelectorAll('[data-ch]')) {
      const ch = b.chapters.find(x => x.id === el.dataset.ch);
      mindmap(el, { root: tr(ch.title), branches: ch.concepts.map(c => ({
        label: tr(c.title), hide: recall, leaves: [{ label: tr(c.line), go: () => go(link(b, c)) }] })) });
    }
    $('.depth').onclick = e => {
      if (e.target.dataset.recall === undefined) return;
      recall = !!e.target.dataset.recall;
      const y = scrollY; mainMap(b); scrollTo(0, y);
    };
    $('.journey').onclick = e => {
      if (!e.target.classList.contains('reveal')) return;
      e.target.nextElementSibling.hidden = false;
      e.target.remove();
    };
  }

  function chapterPage(b, ch) {
    main.innerHTML = `<section class="hero slim" style="--c:${esc(b.color)}">
        <p class="small"><a href="${link(b)}">${esc(tr(b.title))}</a> · ${pages(b, ch, ch.p)}</p>
        <h1>${esc(tr(ch.title))}</h1><p>${rich(tr(ch.line))}</p></section>
      <section>${paras(ch.story)}<p class="small">${t('mapHelp')}</p><div id="map"></div></section>
      <section><h2>${t('path')}</h2><p class="small">${progress(b, ch.concepts)}</p>
        <ol class="path">${ch.concepts.map(c => tile(b, c)).join('')}</ol></section>
      <section><h2>${t('terms')}</h2>${wordList(b, ch.terms.map(w => ({ ...w, ch })))}</section>`;
    mindmap($('#map'), { root: tr(ch.title), branches: ch.concepts.map(c => ({
      label: tr(c.title),
      leaves: [{ label: `**${t('open')}**`, go: () => go(link(b, c)) },
        ...c.ideas.map((i, n) => ({ label: tr(i.label), go: jump(b, c, n) }))],
    })) });
  }

  // ---------- glossary ----------
  // Work happens in English, so the French page keeps the English word beside the French one.
  const word = w => esc(tr(w.name)) + (D.lang === 'fr' && w.name.fr !== w.name.en ? ` <span lang="en">(${esc(w.name.en)})</span>` : '');
  const wordList = (b, list) => `<dl>${list.map(w => `<div id="word-${w.id}"><dt>${word(w)}</dt>
    <dd>${rich(tr(w.def))} <span class="small">${pages(b, w.ch, w.p)}</span></dd></div>`).join('')}</dl>`;
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function glossary(b) {
    const list = termsOf(b).sort((x, y) => tr(x.name).localeCompare(tr(y.name), D.lang));
    main.innerHTML = `<section class="hero slim" style="--c:${esc(b.color)}"><p class="small"><a href="${link(b)}">${esc(tr(b.title))}</a></p>
      <h1>${t('terms')}</h1></section><section><p><input id="find" type="search" placeholder="${t('findTerm')}" aria-label="${t('findTerm')}"></p>
      <div id="words"></div></section>`;
    const show = () => {
      const q = plain($('#find').value.trim());
      const hit = list.filter(w => plain(`${w.name.en} ${w.name.fr} ${tr(w.def)}`).includes(q));
      $('#words').innerHTML = hit.length ? wordList(b, hit) : `<p>${t('noTerm')}</p>`;
    };
    $('#find').oninput = show;
    show();
  }

  // ---------- one concept, at four depths ----------
  // A quote is labelled as our translation when the book has no published edition in that language.
  const proof = (b, c, i) => {
    const ours = !b.editions.includes(D.lang);
    const orig = b.editions[0];
    return `<blockquote>${rich(tr(i.quote))}</blockquote>
      ${ours ? `<p class="small">${t('ours')}. ${t('original')}: <q lang="${orig}">${rich(i.quote[orig])}</q></p>` : ''}
      <p class="small">${pages(b, chapterOf(b, c), i.p)}</p>`;
  };

  function concept(b, c) {
    const list = all(b), at = list.indexOf(c), next = list[at + 1], ch = chapterOf(b, c), isCase = c.kind === 'case';
    const words = termsOf(b).filter(w => c.terms.includes(w.id));
    main.innerHTML = `<section class="hero slim" style="--c:${esc(b.color)}">
        <p class="small"><a href="${link(b)}">${esc(tr(b.title))}</a> · <a href="${link(b, ch)}">${t('chapterN', ch.n)}</a>${isCase ? ` · ${t('isCase')}` : ''}</p>
        <h1>${esc(tr(c.title))}</h1></section>
      <div class="depth" role="group" aria-label="${t('depth')}">${t(isCase ? 'levelsCase' : 'levels').map((n, i) =>
        `<button type="button" data-level="${i + 1}">${n}</button>`).join('')}</div>
      <section id="level"></section>
      ${words.length ? `<section class="words"><h2>${t('terms')}</h2>${wordList(b, words)}</section>` : ''}
      <section class="quiz"><h2>${t('check')}</h2><p>${rich(tr(c.quiz.q))}</p>
        <div class="options">${c.quiz.options.map((o, i) => ({ o, i, r: Math.random() })).sort((x, y) => x.r - y.r)
          .map(({ o, i }) => `<button type="button" data-o="${i}">${rich(tr(o))}</button>`).join('')}</div>
        <p id="verdict" aria-live="polite"></p>
        <p class="onward"><a href="${link(b, ch)}">${t('chapterN', ch.n)}</a>
          ${next ? `<a class="btn" href="${link(b, next)}">${t('next')}: ${esc(tr(next.title))}</a>` : ''}</p></section>`;

    const showLevel = n => {
      D.level = n; store.save();
      main.querySelectorAll('[data-level]').forEach(x => x.setAttribute('aria-pressed', x.dataset.level == n));
      const box = $('#level');
      if (n === 1) box.innerHTML = `<p class="big">${rich(tr(c.line))}</p><div id="scene"></div>`;
      if (n === 2) box.innerHTML = `<div class="story">${paras(c.story)}</div>${isCase ? '' : `<p class="small">${t('story')}</p>`}<div id="scene"></div>`;
      if (n === 3) {
        box.innerHTML = `<div id="map"></div><div class="ideas">${c.ideas.map((i, k) => `<article id="idea-${k}" tabindex="-1">
          <h3>${rich(tr(i.label))}</h3><p>${rich(tr(i.text))}</p>
          <details><summary>${t('proof')}</summary>${proof(b, c, i)}</details></article>`).join('')}</div>`;
        const groups = [];
        c.ideas.forEach((i, k) => {
          const label = tr(i.group);
          let g = groups.find(x => x.label === label);
          if (!g) groups.push(g = { label, open: true, leaves: [] });
          g.leaves.push({ label: tr(i.label), go: () => openIdea(k) });
        });
        mindmap($('#map'), { root: tr(c.title), branches: groups });
      }
      if (n === 4) {
        box.innerHTML = `<p>${t('fullText')}</p><p class="big">${pages(b, ch, c.p)}</p>
          <h2>${t('passages')}</h2>${c.ideas.map(i => `<h3>${rich(tr(i.label))}</h3>${proof(b, c, i)}`).join('')}`;
      }
      if (n < 3) c.scene ? scene($('#scene'), c.scene) : $('#scene').remove();
    };
    const openIdea = k => {
      const a = $(`#idea-${k}`);
      a.querySelector('details').open = true;
      a.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
      a.focus({ preventScroll: true });
    };

    $('.depth').onclick = e => { const n = e.target.dataset.level; if (n) showLevel(+n); };
    $('.options').onclick = e => {
      const o = e.target.closest('button');
      if (!o) return;
      const ok = +o.dataset.o === c.quiz.answer;
      o.className = ok ? 'yes' : 'no';
      $('#verdict').innerHTML = `<strong>${t(ok ? 'right' : 'wrong')}</strong> ${ok ? rich(tr(c.quiz.why)) : ''}`;
      if (ok) { D.done[doneKey(b, c)] = 1; store.save(); }
    };
    showLevel(D.level);
    if (pendingIdea !== null) { openIdea(pendingIdea); pendingIdea = null; }
  }

  // ---------- flash cards ----------
  // Leitner boxes: each success waits longer, a miss starts again.
  const WAIT = [0, 1, 3, 7, 14, 30];
  const today = (plus = 0) => {
    const d = new Date(); d.setDate(d.getDate() + plus);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const ROUND = 15; // short rounds are easier to finish
  const pick = { book: '', ch: '', kind: '' };
  let queue = null, flipped = false;
  const deck = () => BOOKS.filter(b => !pick.book || b.id === pick.book).flatMap(b => b.chapters
    .filter(ch => !pick.ch || `${b.id}/${ch.id}` === pick.ch).flatMap(ch => [
      ...(pick.kind === 'terms' ? [] : ch.concepts.flatMap(c => c.cards.map(k => ({
        b, id: `${b.id}/${c.id}/${k.id}`, from: tr(c.title), q: rich(tr(k.q)), a: paras(k.a), href: link(b, c) })))),
      ...(pick.kind === 'ideas' ? [] : ch.terms.map(w => ({
        b, id: `${b.id}/term/${w.id}`, from: tr(ch.title), q: t('whatIs', esc(tr(w.name))),
        a: `${paras(w.def)}<p class="small">${pages(b, ch, w.p)}</p>`, href: link(b, ch) }))),
    ]));
  // Cards already met and due come first, then new ones in book order
  const deal = every => {
    queue = deck().filter(x => every || !(D.cards[x.id]?.due > today()))
      .sort((x, y) => !!D.cards[y.id] - !!D.cards[x.id]).slice(0, ROUND);
    flipped = false;
  };
  const select = (id, label, options, value) => `<select id="${id}" aria-label="${label}">
    <option value="">${label}</option>${options.map(([v, n]) => `<option value="${esc(v)}" ${v === value ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;

  function review() {
    if (!BOOKS.length) {
      main.innerHTML = `<section class="shelf-band"><h1>${t('noCards')}</h1><p>${t('noCardsText')}</p>
        <div class="pile"><i></i><i></i><i></i></div></section>`;
      return;
    }
    if (!queue) deal();
    // Rebuild from the deck so that a language switch changes the card in hand
    const fresh = new Map(deck().map(x => [x.id, x]));
    queue = queue.map(x => fresh.get(x.id));
    const x = queue[0], waiting = !x && [...fresh.values()].some(y => !(D.cards[y.id]?.due > today()));
    main.innerHTML = `<section class="cards"><h1>${t('review')}</h1>
      <p class="filters">${select('f-book', t('allBooks'), BOOKS.map(b => [b.id, tr(b.title)]), pick.book)}
      ${select('f-ch', t('allChapters'), BOOKS.filter(b => !pick.book || b.id === pick.book).flatMap(b => b.chapters.map(ch => [`${b.id}/${ch.id}`, `${ch.n}. ${tr(ch.title)}`])), pick.ch)}
      ${select('f-kind', t('allKinds'), [['ideas', t('onlyIdeas')], ['terms', t('onlyTerms')]], pick.kind)}</p>
      ${x ? `<p>${t('left', queue.length)}</p><div class="card ${flipped ? 'flipped' : ''}" style="--c:${esc(x.b.color)}">
          <p class="small">${esc(x.from)}</p><p class="big">${x.q}</p>
          ${flipped ? `<div class="answer">${x.a}<a href="${x.href}">${t('seeConcept')}</a></div>` : ''}</div>
        <div class="controls">${flipped
          ? `<button type="button" data-a="0">${t('again')}</button><button type="button" data-a="1">${t('good')}</button>`
          : `<button type="button" data-a="flip">${t('flip')}</button>`}</div>`
      : waiting ? `<p class="big">${t('roundDone')}</p><div class="controls"><button type="button" data-a="more">${t('more')}</button></div>`
      : `<p class="big">${t('allDone')}</p>${nextDue()}<div class="controls"><button type="button" data-a="all">${t('practice')}</button></div>`}</section>`;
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
      const x = queue.shift(), ok = a === '1';
      const box = ok ? Math.min((D.cards[x.id]?.box || 0) + 1, WAIT.length - 1) : 0;
      D.cards[x.id] = { box, due: today(WAIT[box]) };
      store.save();
      if (!ok) queue.push(x);
      flipped = false;
    }
    review();
    $('.controls button:last-child').focus();
  }

  // ---------- routing ----------
  let last = null;
  function render() {
    const hash = location.hash.slice(1) || 'home';
    if (hash === 'main') return main.focus();
    document.documentElement.lang = D.lang;
    document.querySelector('[data-nav=home]').textContent = t('shelf');
    document.querySelector('[data-nav=review]').textContent = t('review');
    document.getElementById('lang').textContent = t('otherLang');
    document.querySelectorAll('[data-nav]').forEach(a =>
      a.toggleAttribute('aria-current', a.dataset.nav === (hash === 'review' ? 'review' : 'home')));

    const [, bid, cid] = hash.match(/^book-(.+?)(?:--(.+))?$/) || [];
    const b = BOOKS.find(x => x.id === bid), c = b && all(b).find(x => x.id === cid), ch = b?.chapters.find(x => x.id === cid);
    const words = BOOKS.find(x => 'terms-' + x.id === hash), whole = BOOKS.find(x => 'map-' + x.id === hash);
    if (hash === 'review') { if (last !== 'review') queue = null; review(); }
    else if (hash === 'home') home();
    else if (words) glossary(words);
    else if (whole) mainMap(whole);
    else if (c) concept(b, c);
    else if (ch) chapterPage(b, ch);
    else if (b && !cid) book(b);
    else main.innerHTML = `<section><h1>${t('missing')}</h1><a href="#home">${t('shelf')}</a></section>`;
    if (last !== null && last !== hash && !document.activeElement?.closest('article')) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
    last = hash;
  }
  document.getElementById('lang').onclick = () => { D.lang = D.lang === 'fr' ? 'en' : 'fr'; store.save(); render(); };
  addEventListener('hashchange', render);
  render();
}
