// mindmap(element, root, { levels, start, hide, tall })
// A tree: main card -> branch -> branch -> leaf. A node is
//   { label, level, link, note, href, open, kids, next }
//   link   words on the line from its parent, saying how the two relate
//   note   its leaf: a short text shown when the card is tapped, with a link to href named "open"
//   next   words between this node and the sibling below it
//   level  how deep the node sits for the buttons: { label, level, notes } in levels; "start" is the first one shown
// hide: that level and deeper show "?" until tapped. tall: the main card stays at the top.
// Boxes are plain HTML, so text wraps and stays selectable. Only the curves are SVG.
function mindmap(el, root, { levels, start, hide = Infinity, tall = false }) {
  const nodes = [];
  const html = (n, depth, hue) => {
    const id = nodes.push(n) - 1, kids = n.kids || [], secret = n.level >= hide;
    return `<div class="node d${Math.min(depth, 4)}" style="--h:${hue}" data-n="${id}"><div class="self">
      ${n.link ? `<span class="rel">${rich(n.link)}</span>` : ''}
      <div class="card-row"><button type="button" class="face${secret ? ' hide' : ''}" ${n.note ? 'aria-expanded="false"' : ''}>${secret ? '?' : rich(n.label)}</button>
      ${kids.length ? `<button type="button" class="fold" aria-label="${esc(t('unfold'))}: ${secret ? '?' : esc(n.label)}"></button>` : ''}</div>
      ${n.note ? `<div class="leaf" hidden><p>${rich(n.note)}</p>${n.href ? `<a href="${n.href}">${esc(n.open)}</a>` : ''}</div>` : ''}</div>
      ${kids.length ? `<div class="kids">${kids.map((k, i) => html(k, depth + 1, depth ? hue : (i * 67 + 225) % 360)
        + (k.next && i < kids.length - 1 ? `<p class="then">${rich(k.next)}</p>` : '')).join('')}</div>` : ''}</div>`;
  };
  el.className = `map${tall ? ' tall' : ''}`;
  el.innerHTML = `<div class="map-tools" role="group" aria-label="${esc(t('mapDepth'))}">${levels.map((v, i) => `<button type="button" data-v="${i}">${esc(v.label)}</button>`).join('')}</div>
    <div class="map-view"><div class="tree"><svg aria-hidden="true"></svg>${html(root, 0, 0)}</div></div>`;
  const tree = el.querySelector('.tree'), svg = el.querySelector('svg');
  const part = (node, cls) => node.querySelector(`:scope > .self ${cls}`);
  const kidsOf = node => node.querySelector(':scope > .kids');

  const draw = () => {
    el.classList.toggle('narrow', el.clientWidth < 860);
    const narrow = el.classList.contains('narrow'), o = tree.getBoundingClientRect();
    svg.innerHTML = [...tree.querySelectorAll('.node .node')].map(node => {
      const to = part(node, '.card-row').getBoundingClientRect();
      if (!to.width) return '';
      const from = part(node.parentElement.parentElement, '.card-row').getBoundingClientRect();
      const y2 = to.top + to.height / 2 - o.top, x2 = to.left - o.left;
      let d;
      if (narrow) {
        const x = from.left - o.left + 10;
        d = `M${x} ${from.bottom - o.top}V${y2 - 10}Q${x} ${y2} ${x2} ${y2}`;
      } else {
        const x1 = from.right - o.left, y1 = from.top + from.height / 2 - o.top, m = (x1 + x2) / 2;
        d = `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
      }
      return `<path d="${d}" style="--h:${node.style.getPropertyValue('--h')}"/>`;
    }).join('');
  };
  const setKids = (node, on) => {
    const k = kidsOf(node);
    if (!k) return;
    k.hidden = !on;
    const f = part(node, '.fold');
    f.textContent = on ? '−' : `+${nodes[node.dataset.n].kids.length}`;
    f.setAttribute('aria-expanded', on);
  };
  const setNote = (node, on) => {
    const l = part(node, '.leaf');
    if (l) { l.hidden = !on; part(node, '.face').setAttribute('aria-expanded', on); }
  };
  const show = i => {
    const v = levels[i];
    el.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v == i));
    tree.querySelectorAll('.node').forEach(node => {
      const n = nodes[node.dataset.n];
      setKids(node, (n.kids || []).some(k => k.level <= v.level));
      setNote(node, !!v.notes && !part(node, '.hide'));
    });
    draw();
  };
  el.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.v) return show(+b.dataset.v);
    const node = b.closest('.node'), n = nodes[node.dataset.n];
    if (b.classList.contains('hide')) { b.classList.remove('hide'); b.innerHTML = rich(n.label); setNote(node, true); }
    else if (b.classList.contains('face') && n.note) setNote(node, part(node, '.leaf').hidden);
    else if (n.kids?.length) setKids(node, kidsOf(node).hidden);
    draw();
  };
  show(start);
  const seen = new ResizeObserver(draw);
  seen.observe(el);
}
