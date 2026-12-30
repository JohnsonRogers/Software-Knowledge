{
  const main = document.getElementById('main');
  const $ = q => main.querySelector(q);
  const D = store.data;
  const go = hash => { location.hash = hash; };
  const link = (b, c) => `#book-${b.id}${c ? '--' + c.id : ''}`;
  const doneKey = (b, c) => `${b.id}/${c.id}`;
  const doneCount = b => b.concepts.filter(c => D.done[doneKey(b, c)]).length;
  const progress = b => t('chaptersDone', doneCount(b), b.concepts.length);
  let pendingIdea = null; // idea to open once the concept page is drawn

  // ---------- shelf ----------
  function home() {
    main.innerHTML = `<section class="shelf-band"><h1>${t(BOOKS.length ? 'homeTitle' : 'emptyTitle')}</h1>
      ${BOOKS.length ? '' : `<p>${t('emptyText')}</p>`}
      <div class="shelf">${BOOKS.map(b => `<a href="${link(b)}" style="--c:${esc(b.color)}">
        <b>${esc(tr(b.title))}</b><span>${esc(b.author)}</span><span>${progress(b)}</span></a>`).join('')
        || '<i></i><i></i><i></i><i></i>'}</div></section>`;
  }

  // ---------- one book ----------
  function book(b) {
    main.innerHTML = `<section class="hero" style="--c:${esc(b.color)}"><h1>${esc(tr(b.title))}</h1>
        <p>${rich(tr(b.line))}</p>
        <p class="small">${esc(b.author)}. <a href="${esc(b.url)}">${t('readAt')}</a></p></section>
      <section><h2>${t('bigPicture')}</h2>${paras(b.story)}<p class="small">${t('mapHelp')}</p><div id="map"></div></section>
      <section><h2>${t('path')}</h2><p class="small">${progress(b)}</p>
      <ol class="path">${b.concepts.map(c => `<li class="${D.done[doneKey(b, c)] ? 'done' : ''}">
        <a href="${link(b, c)}"><b>${esc(tr(c.title))}</b><span>${rich(tr(c.line))}</span></a></li>`).join('')}</ol></section>`;
    mindmap($('#map'), { root: tr(b.title), branches: b.concepts.map(c => ({
      label: tr(c.title),
      leaves: [{ label: `**${t('open')}**`, go: () => go(link(b, c)) },
        ...c.ideas.map((i, n) => ({ label: tr(i.label), go: () => { pendingIdea = n; D.level = 3; go(link(b, c)); } }))],
    })) });
  }

  // ---------- one concept, at four depths ----------
  // A quote is labelled as our translation when the book has no published edition in that language.
  const proof = (b, i) => {
    const ours = !b.editions.includes(D.lang);
    const orig = b.editions[0];
    return `<blockquote>${rich(tr(i.quote))}</blockquote>
      ${ours ? `<p class="small">${t('ours')}. ${t('original')}: <q lang="${orig}">${rich(i.quote[orig])}</q></p>` : ''}
      <p class="small">${i.url ? `<a href="${esc(tr(i.url))}">${esc(tr(i.ref))}</a>` : esc(tr(i.ref))}</p>`;
  };

  function concept(b, c) {
    const at = b.concepts.indexOf(c), next = b.concepts[at + 1];
    main.innerHTML = `<section class="hero slim" style="--c:${esc(b.color)}">
        <p class="small"><a href="${link(b)}">${esc(tr(b.title))}</a> · ${at + 1}/${b.concepts.length}</p>
        <h1>${esc(tr(c.title))}</h1></section>
      <div class="depth" role="group" aria-label="${t('depth')}">${t('levels').map((n, i) =>
        `<button type="button" data-level="${i + 1}">${n}</button>`).join('')}</div>
      <section id="level"></section>
      <section class="quiz"><h2>${t('check')}</h2><p>${rich(tr(c.quiz.q))}</p>
        <div class="options">${c.quiz.options.map((o, i) => `<button type="button" data-o="${i}">${rich(tr(o))}</button>`).join('')}</div>
        <p id="verdict" aria-live="polite"></p>
        <p class="onward"><a href="${link(b)}">${t('back')}</a>
          ${next ? `<a class="btn" href="${link(b, next)}">${t('next')}: ${esc(tr(next.title))}</a>` : ''}</p></section>`;

    const showLevel = n => {
      D.level = n; store.save();
      main.querySelectorAll('[data-level]').forEach(x => x.setAttribute('aria-pressed', x.dataset.level == n));
      const box = $('#level');
      if (n === 1) box.innerHTML = `<p class="big">${rich(tr(c.line))}</p><div id="scene"></div>`;
      if (n === 2) box.innerHTML = `<div class="story">${paras(c.story)}</div><p class="small">${t('story')}</p><div id="scene"></div>`;
      if (n === 3) {
        box.innerHTML = `<div id="map"></div><div class="ideas">${c.ideas.map((i, k) => `<article id="idea-${k}" tabindex="-1">
          <h3>${rich(tr(i.label))}</h3><p>${rich(tr(i.text))}</p>
          <details><summary>${t('proof')}</summary>${proof(b, i)}</details></article>`).join('')}</div>`;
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
        box.innerHTML = `<p class="big"><a href="${esc(tr(c.url))}">${esc(tr(c.ref))}</a></p>` + (c.source
          ? `<div class="full">${paras(c.source)}</div>`
          : `<h2>${t('passages')}</h2>${c.ideas.map(i => proof(b, i)).join('')}`);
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
  let filter = '', queue = null, flipped = false;
  const deck = () => BOOKS.filter(b => !filter || b.id === filter)
    .flatMap(b => b.concepts.flatMap(c => c.cards.map(k => ({ b, c, k, id: `${b.id}/${c.id}/${k.id}` }))));
  const deal = all => { queue = deck().filter(x => all || !(D.cards[x.id]?.due > today())); flipped = false; };

  function review() {
    if (!BOOKS.length) {
      main.innerHTML = `<section class="shelf-band"><h1>${t('noCards')}</h1><p>${t('noCardsText')}</p>
        <div class="pile"><i></i><i></i><i></i></div></section>`;
      return;
    }
    if (!queue) deal();
    const x = queue[0];
    main.innerHTML = `<section class="cards"><h1>${t('review')}</h1>
      <p><select id="filter" aria-label="${t('allBooks')}"><option value="">${t('allBooks')}</option>
      ${BOOKS.map(b => `<option value="${esc(b.id)}" ${b.id === filter ? 'selected' : ''}>${esc(tr(b.title))}</option>`).join('')}</select>
      ${x ? t('left', queue.length) : ''}</p>
      ${x ? `<div class="card ${flipped ? 'flipped' : ''}" style="--c:${esc(x.b.color)}">
          <p class="small">${esc(tr(x.b.title))} · ${esc(tr(x.c.title))}</p>
          <p class="big">${rich(tr(x.k.q))}</p>
          ${flipped ? `<div class="answer">${paras(x.k.a)}<a href="${link(x.b, x.c)}">${t('seeConcept')}</a></div>` : ''}</div>
        <div class="controls">${flipped
          ? `<button type="button" data-a="0">${t('again')}</button><button type="button" data-a="1">${t('good')}</button>`
          : `<button type="button" data-a="flip">${t('flip')}</button>`}</div>`
      : `<p class="big">${t('allDone')}</p>${nextDue()}<div class="controls"><button type="button" data-a="all">${t('practice')}</button></div>`}</section>`;
    $('#filter').onchange = e => { filter = e.target.value; deal(); review(); };
    $('.controls').onclick = e => { if (e.target.dataset.a) act(e.target.dataset.a); };
  }
  const nextDue = () => {
    const d = deck().map(x => D.cards[x.id]?.due).filter(Boolean).sort()[0];
    return d ? `<p>${t('nextDue', new Date(d + 'T12:00').toLocaleDateString(D.lang, { day: 'numeric', month: 'long' }))}</p>` : '';
  };
  function act(a) {
    if (a === 'flip') flipped = true;
    else if (a === 'all') deal(true);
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
    const b = BOOKS.find(x => x.id === bid), c = b?.concepts.find(x => x.id === cid);
    if (hash === 'review') { if (last !== 'review') queue = null; review(); }
    else if (hash === 'home') home();
    else if (c) concept(b, c);
    else if (b && !cid) book(b);
    else main.innerHTML = `<section><h1>${t('missing')}</h1><a href="#home">${t('shelf')}</a></section>`;
    if (last !== null && last !== hash && !document.activeElement?.closest('article')) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
    last = hash;
  }
  document.getElementById('lang').onclick = () => { D.lang = D.lang === 'fr' ? 'en' : 'fr'; store.save(); render(); };
  addEventListener('hashchange', render);
  render();
}
