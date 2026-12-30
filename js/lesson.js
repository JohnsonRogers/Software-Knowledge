// A lesson: outline on the left, text in the middle, something to play with on the right.
// Four steps: the story, the ideas, a check, and the way back to the book.
let step = 1, stepOf = null; // the step survives a language switch, not a change of lesson

// A quote is labelled as our translation when the book has no published edition in that language
const proof = (b, c, i) => {
  const orig = b.editions[0];
  return `<blockquote>${rich(tr(i.quote))}</blockquote>
    ${b.editions.includes(D.lang) ? '' : `<p class="small">${t('ours')}. ${t('original')}: <q lang="${orig}">${rich(i.quote[orig])}</q></p>`}
    <p class="small">${pages(b, chapterOf(b, c), i.p)}</p>`;
};

// Where this lesson sits in the chapter's tree
const near = (b, ch, c) => {
  const to = (x, how) => `<a href="${link(b, x)}">${esc(tr(x.title))}</a>${how ? ` (${rich(how)})` : ''}`;
  const up = ch.concepts.find(x => x.id === c.parent), down = ch.concepts.filter(x => x.parent === c.id);
  return (up ? `<p class="small">${t('comesFrom')}: ${to(up, tr(c.link))}</p>` : '')
    + (down.length ? `<p class="small">${t('leadsTo')}: ${down.map(x => to(x, tr(x.link))).join(' · ')}</p>` : '');
};

function lesson(b, c) {
  const ch = chapterOf(b, c), list = all(b), at = ch.concepts.indexOf(c), next = list[list.indexOf(c) + 1];
  const last = at === ch.concepts.length - 1, words = termsOf(b).filter(w => c.terms.includes(w.id));
  if (stepOf !== c) { stepOf = c; step = 1; }
  D.last[b.id] = c.id; save();
  const narrow = matchMedia('(max-width: 1099px)').matches;
  main.innerHTML = `<div class="lesson">
    <details class="outline" ${narrow ? '' : 'open'}><summary>${t('chapterN', ch.n)} · ${at + 1}/${ch.concepts.length}</summary>
      <p class="small"><a href="${link(b)}">${esc(tr(b.title))}</a></p><h2><a href="${link(b, ch)}">${ch.n}. ${esc(tr(ch.title))}</a></h2>
      ${bar(countDone(b, ch.concepts), ch.concepts.length)}<ol class="lessons">${ch.concepts.map(x => lessonRow(b, x, c)).join('')}</ol></details>
    <article class="text"><h1>${esc(tr(c.title))}</h1>
      <div class="tabs" role="group">${t(c.kind === 'case' ? 'stepsCase' : 'steps').map((n, i) => `<button type="button" data-step="${i + 1}">${n}</button>`).join('')}</div>
      <div id="body"></div></article>
    <div class="stage" id="stage"></div>
    <div class="onward"><button type="button" id="back">${t('back')}</button><button type="button" class="btn" id="next"></button></div></div>`;

  const openIdea = k => {
    const a = $(`#idea-${k}`);
    a.querySelector('details').open = true;
    a.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
    a.focus({ preventScroll: true });
  };
  const ideasMap = el => {
    const groups = [];
    c.ideas.forEach((i, k) => {
      const label = tr(i.group);
      let g = groups.find(x => x.label === label);
      if (!g) groups.push(g = { label, level: 1, kids: [] });
      g.kids.push({ label: tr(i.label), level: 2, note: tr(i.text), href: `#idea-${k}`, open: t('proof') });
    });
    mindmap(el, { label: tr(c.title), level: 0, kids: groups }, { start: 1, levels: [
      { label: t('vBranches'), level: 1 }, { label: t('vIdeas'), level: 2 }, { label: t('vAll'), level: 2, notes: true }] });
    el.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a) return;
      e.preventDefault();
      if (step !== 2) show(2);
      openIdea(a.hash.slice(6));
    });
  };
  const quiz = body => {
    let missed = false;
    body.innerHTML = `<h2>${rich(tr(c.quiz.q))}</h2><div class="options">${c.quiz.options.map((o, i) => ({ o, i, r: Math.random() })).sort((x, y) => x.r - y.r)
      .map(({ o, i }) => `<button type="button" data-o="${i}">${rich(tr(o))}</button>`).join('')}</div><p id="verdict" aria-live="polite"></p>`;
    body.querySelector('.options').onclick = e => {
      const o = e.target.closest('button');
      if (!o) return;
      if (+o.dataset.o !== c.quiz.answer) { missed = true; o.className = 'no'; o.disabled = true; $('#verdict').textContent = t('wrong'); return; }
      o.className = 'yes';
      body.querySelectorAll('.options button').forEach(x => { x.disabled = true; });
      const gain = isDone(b, c) ? 0 : missed ? 30 : 50;
      $('#verdict').innerHTML = `<strong>${t('right')}</strong> ${rich(tr(c.quiz.why))} <span class="gain">${gain ? t('gained', gain) : t('already')}</span>`;
      if (gain) {
        D.done[`${b.id}/${c.id}`] = 1;
        earn(gain);
        $('.outline .bar').outerHTML = bar(countDone(b, ch.concepts), ch.concepts.length);
        $('.outline [aria-current]').classList.add('done');
      }
      $('#next').focus();
    };
  };

  const show = n => {
    step = n;
    $('.text .tabs').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.step == n));
    const body = $('#body'), stage = $('#stage');
    $('.lesson').dataset.step = n;
    stage.className = 'stage';
    stage.innerHTML = '';
    if (n === 1) {
      body.innerHTML = `<div class="gist"><p class="small">${t('gist')}</p><p>${rich(tr(c.line))}</p></div>${paras(c.story)}
        ${c.kind === 'case' ? '' : `<p class="small">${t('story')}</p>`}${near(b, ch, c)}`;
      const el = stage.appendChild(document.createElement('div'));
      if (c.scene) scene(el, c.scene); else ideasMap(el);
      if (words.length) stage.insertAdjacentHTML('beforeend', `<h2>${t('terms')}</h2>${wordList(b, words)}`);
    }
    if (n === 2) {
      body.innerHTML = c.ideas.map((i, k) => `<section class="idea" id="idea-${k}" tabindex="-1"><h2>${rich(tr(i.label))}</h2><p>${rich(tr(i.text))}</p>
        <details><summary>${t('proof')}</summary>${proof(b, c, i)}</details></section>`).join('');
      ideasMap(stage.appendChild(document.createElement('div')));
    }
    if (n === 3) quiz(body);
    if (n === 4) {
      body.innerHTML = `<p>${t('fullText')}</p><p class="lead">${pages(b, ch, c.p)}</p>
        <h2>${t('passages')}</h2>${c.ideas.map(i => `<h3>${rich(tr(i.label))}</h3>${proof(b, c, i)}`).join('')}`;
    }
    // "The book" is a reference, so the path goes story, ideas, check, then the next lesson
    $('#next').textContent = n < 3 ? t('nextIs', t(c.kind === 'case' ? 'stepsCase' : 'steps')[n]) : last ? t('endChapter') : t('nextLesson');
    $('#back').disabled = n === 1 && list[0] === c;
  };
  const move = n => { show(n); scrollTo(0, 0); };
  $('.text .tabs').onclick = e => { if (e.target.dataset.step) move(+e.target.dataset.step); };
  $('#next').onclick = () => {
    if (step < 3) return move(step + 1);
    if (last) { reviseChapter(b, ch); return; }
    location.hash = link(b, next);
  };
  $('#back').onclick = () => {
    if (step > 1) return move(step - 1);
    location.hash = link(b, list[list.indexOf(c) - 1]);
  };
  show(step);
}
