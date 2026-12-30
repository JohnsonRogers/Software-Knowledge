// mindmap(element, { root, branches: [{ label, open, hide, leaves: [{ label, go }] }] })
// A branch with "hide" shows only a question mark until it is tapped.
// Boxes are plain HTML, so text wraps and stays selectable. Only the curves are SVG.
function mindmap(el, { root, branches }) {
  const half = Math.ceil(branches.length / 2);
  const branch = (b, i) => `<div class="branch" style="--h:${(i * 67 + 225) % 360}">
    <button type="button" data-b="${i}" aria-expanded="${!!b.open}"${b.hide ? ` class="hide">?` : `>${rich(b.label)}`}</button>
    <ul ${b.open ? '' : 'hidden'}>${b.leaves.map((l, j) =>
      `<li><button type="button" data-b="${i}" data-l="${j}">${rich(l.label)}</button></li>`).join('')}</ul></div>`;
  el.className = 'map';
  el.innerHTML = `<svg aria-hidden="true"></svg>
    <div class="root">${rich(root)}</div>
    <div class="side left">${branches.slice(0, half).map(branch).join('')}</div>
    <div class="side right">${branches.slice(half).map((b, i) => branch(b, i + half)).join('')}</div>`;

  const svg = el.querySelector('svg'), rootEl = el.querySelector('.root');
  const draw = () => {
    const o = el.getBoundingClientRect(), r = rootEl.getBoundingClientRect();
    const narrow = getComputedStyle(el).getPropertyValue('--narrow').trim() === '1';
    svg.innerHTML = [...el.querySelectorAll('.branch')].map(b => {
      const n = b.firstElementChild.getBoundingClientRect();
      const y2 = n.top + n.height / 2 - o.top;
      let d;
      if (narrow) {
        const x = r.left - o.left + 14, x2 = n.left - o.left;
        d = `M${x} ${r.bottom - o.top}V${y2 - 14}Q${x} ${y2} ${x2} ${y2}`;
      } else {
        const left = n.left < r.left;
        const x1 = (left ? r.left : r.right) - o.left, x2 = (left ? n.right : n.left) - o.left;
        const y1 = r.top + r.height / 2 - o.top, m = (x1 + x2) / 2;
        d = `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
      }
      return `<path d="${d}" style="--h:${b.style.getPropertyValue('--h')}"/>`;
    }).join('');
  };
  el.onclick = e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const b = branches[btn.dataset.b];
    if (btn.dataset.l) return b.leaves[btn.dataset.l].go();
    if (btn.classList.contains('hide')) { btn.classList.remove('hide'); btn.innerHTML = rich(b.label); }
    const list = btn.nextElementSibling;
    list.hidden = !list.hidden;
    btn.setAttribute('aria-expanded', !list.hidden);
    draw();
  };
  new ResizeObserver(draw).observe(el);
  draw();
}
